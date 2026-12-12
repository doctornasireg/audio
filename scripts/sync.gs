/**
 * Results endpoint for the study apps (ICU and the lessons app).
 * One spreadsheet, two tabs created automatically: results and devices.
 *
 * POST body: { app, code, dev, at, rows: [ { lessonId, status, date, minutes, right, total, attempts } ] }
 * GET  ?app=icu&code=ABC123  ->  { ok:true, rows:[latest row per lessonId], devices:[...] }
 *
 * Deploy: Deploy > New deployment > Web app > Execute as: me > Who has access: anyone.
 * Copy the /exec URL into SYNC_URL in the app.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var ss = SpreadsheetApp.getActive();
    var res = sheet(ss, 'results', ['at', 'app', 'code', 'dev', 'lessonId', 'status', 'date', 'minutes', 'right', 'total', 'attempts']);
    var dev = sheet(ss, 'devices', ['at', 'app', 'code', 'dev', 'ua']);
    var at = new Date(Number(body.at) || Date.now());
    var app = String(body.app || 'tutor');
    var code = String(body.code || '').toUpperCase();
    var devId = String(body.dev || '');
    var ua = String(body.ua || '').slice(0, 120);
    if (code) {
      dev.appendRow([at, app, code, devId, ua]);
      (body.rows || []).forEach(function (r) {
        res.appendRow([at, app, code, devId, String(r.lessonId || ''), String(r.status || ''), r.date || '',
          Number(r.minutes) || 0, Number(r.right) || 0, Number(r.total) || 0, Number(r.attempts) || 0]);
      });
    }
    return out({ ok: true, saved: (body.rows || []).length });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (e2) {}
  }
}

function doGet(e) {
  try {
    var app = String((e && e.parameter && e.parameter.app) || 'tutor');
    var code = String((e && e.parameter && e.parameter.code) || '').toUpperCase();
    var ss = SpreadsheetApp.getActive();
    var res = sheet(ss, 'results', ['at', 'app', 'code', 'dev', 'lessonId', 'status', 'date', 'minutes', 'right', 'total', 'attempts']);
    var dev = sheet(ss, 'devices', ['at', 'app', 'code', 'dev', 'ua']);
    var latest = {}, rows = [], devices = [];
    if (code) {
      var rr = res.getDataRange().getValues();
      for (var i = 1; i < rr.length; i++) {
        var r = rr[i];
        if (String(r[2]).toUpperCase() !== code || String(r[1]) !== app) continue;
        latest[String(r[4])] = { lessonId: String(r[4]), status: String(r[5]), date: r[6], minutes: r[7], right: r[8], total: r[9], attempts: r[10] };
      }
      Object.keys(latest).forEach(function (k) { rows.push(latest[k]); });
      var dd = dev.getDataRange().getValues();
      var seen = {};
      for (var j = 1; j < dd.length; j++) {
        var d = dd[j];
        if (String(d[2]).toUpperCase() !== code || String(d[1]) !== app) continue;
        var id = String(d[3]);
        var at = d[0] instanceof Date ? d[0].getTime() : Number(d[0]) || 0;
        if (!seen[id] || seen[id].at < at) seen[id] = { id: id, at: at };
      }
      Object.keys(seen).forEach(function (k) { devices.push(seen[k]); });
    }
    return out({ ok: true, rows: rows, devices: devices });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

function sheet(ss, name, header) {
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(header);
  return sh;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
