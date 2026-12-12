/**
 * Results and device endpoint for the two study apps (ICU and the lessons app).
 * One spreadsheet; tabs are created automatically: results and devices.
 *
 * POST body: { app, code, dev, at, ua, rows: [ { lessonId, status, date, minutes, right, total, attempts } ] }
 *            dev = '' records a release: the code is free again for another device.
 * GET  ?app=icu&code=ABC123  ->  { ok:true, rows:[latest row per lessonId], devices:[{id,at}] }
 *            devices includes the release marker as id '' with its time, so the app can
 *            work out which device holds the code: the first one registered after the
 *            last release.
 *
 * Deploy: Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy.
 * The /exec URL stays the same. Execute as: me. Who has access: anyone.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var ss = SpreadsheetApp.getActive();
    var res = tab(ss, 'results', ['at', 'app', 'code', 'dev', 'lessonId', 'status', 'date', 'minutes', 'right', 'total', 'attempts']);
    var dev = tab(ss, 'devices', ['at', 'app', 'code', 'dev', 'ua']);
    var at = new Date(Number(body.at) || Date.now());
    var app = String(body.app || 'tutor');
    var code = String(body.code || '').toUpperCase();
    var devId = String(body.dev || '');
    var ua = String(body.ua || '').slice(0, 120);
    if (!code) return out({ ok: false, error: 'code' });
    dev.appendRow([at, app, code, devId, ua]);
    var saved = 0;
    (body.rows || []).forEach(function (r) {
      res.appendRow([at, app, code, devId, String(r.lessonId || ''), String(r.status || ''), r.date || '',
        Number(r.minutes) || 0, Number(r.right) || 0, Number(r.total) || 0, Number(r.attempts) || 0]);
      saved++;
    });
    return out({ ok: true, saved: saved });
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
    if (!code) return out({ ok: false, error: 'code' });
    var ss = SpreadsheetApp.getActive();
    var res = tab(ss, 'results', ['at', 'app', 'code', 'dev', 'lessonId', 'status', 'date', 'minutes', 'right', 'total', 'attempts']);
    var dev = tab(ss, 'devices', ['at', 'app', 'code', 'dev', 'ua']);
    var latest = {}, rows = [], devices = [];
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
      var id = String(d[3] == null ? '' : d[3]);
      var at = d[0] instanceof Date ? d[0].getTime() : Number(d[0]) || 0;
      if (!seen[id] || seen[id].at < at) seen[id] = { id: id, at: at };
    }
    Object.keys(seen).forEach(function (k) { devices.push(seen[k]); });
    return out({ ok: true, rows: rows, devices: devices });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

// A tab with the expected header. If a tab of that name exists with other columns,
// a second tab named <name>2 is used instead, so rows never land in the wrong columns.
function tab(ss, name, header) {
  var sh = ss.getSheetByName(name);
  if (sh && sh.getLastRow() > 0) {
    var got = sh.getRange(1, 1, 1, header.length).getValues()[0].map(function (v) { return String(v); });
    if (got.join('|') !== header.join('|')) {
      name = name + '2';
      sh = ss.getSheetByName(name);
    }
  }
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.appendRow(header);
  return sh;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
