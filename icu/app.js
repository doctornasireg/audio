(function () {
  var app = document.getElementById('app');
  var S = (window.SPINE_V3_ON && window.SPINE_V3) ? window.SPINE_V3.sections : (window.SECTIONS || []);
  var C = window.CONTENT || {};
  var total = 0;
  S.forEach(function (s) { total += s.chapters.length; });

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  // Options are shown in a shuffled order, but the order is seeded from the question
  // itself, so a question looks the same on every reload. The shuffle never touches the
  // stored data: the buttons are drawn in the shuffled order and scoring still follows
  // the option's own identity (its original index), not where it happens to sit.
  function hashSeed(str) {
    var h = 2166136261;
    var t = String(str);
    for (var i = 0; i < t.length; i++) {
      h ^= t.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    h ^= h >>> 16; h = Math.imul(h, 2246822507) >>> 0;
    h ^= h >>> 13; h = Math.imul(h, 3266489909) >>> 0;
    h ^= h >>> 16;
    return h >>> 0;
  }
  function seededOrder(n, seedStr) {
    var order = [], i, j, r, tmp;
    for (i = 0; i < n; i++) order.push(i);
    var a = hashSeed(seedStr) >>> 0;
    function rnd() {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    for (j = n - 1; j > 0; j--) {
      r = Math.floor(rnd() * (j + 1));
      tmp = order[j]; order[j] = order[r]; order[r] = tmp;
    }
    return order;
  }
  // A part is starred when it carries additional material, with the pages it comes from.
  // rec.merged = { voice: [pages], defs: [...], recall: [...], mcqs: [...], case: [...] }
  function mergedPages(rec, part) {
    var m = rec && rec.merged;
    var pages = m && m[part];
    return pages && pages.length ? pages : null;
  }
  function mergedParts(rec) {
    var m = rec && rec.merged;
    if (!m) return [];
    return ['voice', 'recall', 'defs', 'mcqs', 'case'].filter(function (k) { return m[k] && m[k].length; });
  }
  function starEl(pages) {
    var s = el('span', 'star', '\u2605');
    s.title = pages && pages.length ? 'Additional material, printed page ' + pages.join(', ') : 'Additional material';
    return s;
  }

  // ---- who is studying: one code per user, progress recorded under that code ----
  var CODE_KEY = 'icu.code', DEV_KEY = 'icu.devid', DEVS_KEY = 'icu.devlog';
  function userCode() { try { return String(localStorage.getItem(CODE_KEY) || '').trim().toUpperCase(); } catch (e) { return ''; } }
  var NOC_KEY = 'icu.nocode';
  function codeSkipped() { try { return localStorage.getItem(NOC_KEY) === '1'; } catch (e) { return false; } }
  function setCodeSkipped(v) { try { if (v) localStorage.setItem(NOC_KEY, '1'); else localStorage.removeItem(NOC_KEY); } catch (e) {} }
  function setUserCode(c) {
    var v = String(c || '').trim().toUpperCase();
    try { if (v) localStorage.setItem(CODE_KEY, v); else localStorage.removeItem(CODE_KEY); } catch (e) {}
  }
  function progKey() { var c = userCode(); return 'icu.progress' + (c ? '.' + c : ''); }
  function prog() {
    try { return JSON.parse(localStorage.getItem(progKey())) || { chapters: {}, devices: [] }; }
    catch (e) { return { chapters: {}, devices: [] }; }
  }
  function saveProg(p) { try { localStorage.setItem(progKey(), JSON.stringify(p)); } catch (e) {} }
  function nowISO() { return new Date().toISOString(); }
  function deviceId() {
    var d = '';
    try { d = localStorage.getItem(DEV_KEY) || ''; } catch (e) {}
    if (!d) {
      d = 'D' + Math.random().toString(36).slice(2, 7).toUpperCase() + Date.now().toString(36).slice(-4).toUpperCase();
      try { localStorage.setItem(DEV_KEY, d); } catch (e) {}
    }
    return d;
  }
  function touchDevice() {
    var p = prog(), id = deviceId(), hit = null;
    for (var i = 0; i < p.devices.length; i++) if (p.devices[i].id === id) hit = p.devices[i];
    if (hit) { hit.last = nowISO(); hit.opens = (hit.opens || 1) + 1; }
    else p.devices.push({ id: id, first: nowISO(), last: nowISO(), opens: 1, ua: String(navigator.userAgent || '').slice(0, 70) });
    if (p.devices.length > 8) p.devices = p.devices.slice(-8);
    saveProg(p);
  }
  // ---- one code belongs to one device: the code is claimed on the shared sheet ----
  var SYNC_URL = 'https://script.google.com/macros/s/AKfycbz8hGBfH70KlKemhFr4zO1UkG9nNvrcu1osCQwdzMLYXme6aMwTWYrSDK55iyu8MsMk/exec';
  var OWN_KEY = 'icu.ownerdev';
  var isAdmin = false;
  function ownerDev() { try { return localStorage.getItem(OWN_KEY) || ''; } catch (e) { return ''; } }
  function setOwnerDev(v) { try { if (v) localStorage.setItem(OWN_KEY, v); else localStorage.removeItem(OWN_KEY); } catch (e) {} }
  function syncPost(body) {
    if (!SYNC_URL) return Promise.resolve(false);
    try {
      return fetch(SYNC_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), mode: 'cors' })
        .then(function (r) { return !!r.ok; }).catch(function () { return false; });
    } catch (e) { return Promise.resolve(false); }
  }
  function syncState(code, wantAdmin) {
    if (!SYNC_URL) return Promise.resolve(null);
    var url = SYNC_URL + '?app=icu&code=' + encodeURIComponent(code) + (wantAdmin ? '&admin=1' : '');
    try {
      return fetch(url, { mode: 'cors' })
        .then(function (r) { return r.json(); })
        .then(function (j) { return (j && j.ok && j.devices && j.devices.length !== undefined) ? j : null; })
        .catch(function () { return null; });
    } catch (e) { return Promise.resolve(null); }
  }
  function registerDevice(code) {
    return syncPost({ app: 'icu', code: code, dev: deviceId(), at: Date.now(), ua: String(navigator.userAgent || '').slice(0, 120), rows: [] });
  }
  // One code belongs to one device: the first device that registered since the last release,
  // unless the admin allowed that code to move between devices.
  function claimCode(code) {
    return registerDevice(code).then(function () { return syncState(code); }).then(function (st) {
      if (!st) return { ok: true, unchecked: true };
      isAdmin = !!st.admin;
      if (st.admin || st.permit) { setOwnerDev(deviceId()); return { ok: true }; }
      var released = 0;
      (st.devices || []).forEach(function (d) { if (!d.id && Number(d.at) > released) released = Number(d.at); });
      var active = (st.devices || []).filter(function (d) { return d.id && Number(d.at) > released; })
        .sort(function (a, b) { return Number(a.at) - Number(b.at); });
      var bound = active.length ? active[0].id : '';
      if (bound && bound !== deviceId()) return { ok: false, bound: bound };
      setOwnerDev(deviceId());
      return { ok: true };
    }).catch(function () { return { ok: true, unchecked: true }; });
  }
  function adminCall(action, target, allow) {
    return syncPost({ app: 'icu', code: userCode(), dev: deviceId(), at: Date.now(), ua: String(navigator.userAgent || '').slice(0, 120), rows: [], admin: { action: action, target: target, allow: !!allow } });
  }

  function markChapter(num) {
    var p = prog();
    var c = p.chapters[num] || (p.chapters[num] = { first: nowISO(), opens: 0, parts: {}, mcq: null });
    c.last = nowISO(); c.opens = (c.opens || 0) + 1;
    saveProg(p);
  }
  function markPart(num, part) {
    var p = prog();
    var c = p.chapters[num] || (p.chapters[num] = { first: nowISO(), opens: 0, parts: {}, mcq: null });
    c.parts = c.parts || {};
    c.parts[part] = (c.parts[part] || 0) + 1;
    c.last = nowISO();
    saveProg(p);
  }
  function markMCQ(num, right, total) {
    var p = prog();
    var c = p.chapters[num] || (p.chapters[num] = { first: nowISO(), opens: 0, parts: {}, mcq: null });
    var m = c.mcq || (c.mcq = { right: 0, total: 0, rounds: 0 });
    m.right += right; m.total += total; m.rounds += 1;
    c.last = nowISO();
    saveProg(p);
  }

  function findChapter(num) {
    for (var i = 0; i < S.length; i++) {
      for (var j = 0; j < S[i].chapters.length; j++) {
        if (S[i].chapters[j].num === num) return { section: S[i], chapter: S[i].chapters[j] };
      }
    }
    return null;
  }

  function header(sub) {
    var top = el('div', 'top');
    var brand = el('div', 'brand');
    brand.appendChild(el('div', 'mark', 'ICU'));
    var box = el('div');
    box.appendChild(el('h1', null, 'ICU for Study'));
    box.appendChild(el('p', 'sub', sub));
    brand.appendChild(box);
    top.appendChild(brand);
    return top;
  }

  function pickCard(num, title, sub, href) {
    var b = el('button', 'scard');
    b.type = 'button';
    b.appendChild(el('span', 'n', String(num)));
    var body = el('div', 'body');
    body.appendChild(el('h3', null, esc(title)));
    body.appendChild(el('span', 'sub', sub));
    b.appendChild(body);
    b.appendChild(el('span', 'chev', '\u203A'));
    b.addEventListener('click', function () { location.hash = href; });
    return b;
  }

  function home() {
    app.innerHTML = '';
    app.appendChild(header(S.length + ' sections \u00B7 ' + total + ' chapters'));
    app.appendChild(authorBlock());
    var pick = el('div', 'pick');
    pick.appendChild(pickCard('AMC', 'AMC exam practice', amcSub(), '#/amc'));
    S.forEach(function (s) {
      pick.appendChild(pickCard(s.n, s.title, s.chapters.length + (s.chapters.length === 1 ? ' chapter' : ' chapters'), '#/s/' + s.n));
    });
    app.appendChild(pick);
    var row = el('div', 'linkrow');
    var me = el('button', 'back', 'My progress');
    me.type = 'button';
    me.addEventListener('click', function () { location.hash = '#/me'; });
    var ab = el('button', 'back', 'About \u00B7 Contact');
    ab.type = 'button';
    ab.addEventListener('click', function () { location.hash = '#/about'; });
    row.appendChild(me);
    row.appendChild(ab);
    app.appendChild(row);
  }

  function authorBlock() {
    var a = el('div', 'author');
    a.appendChild(el('span', 'kicker', 'Designed by'));
    a.appendChild(el('span', 'name', 'Dr. Abdelnaser Elmasry'));
    a.appendChild(el('span', 'role', 'Critical care \u00B7 for study'));
    return a;
  }

  function about() {
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Home');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/'; });
    head.appendChild(back);
    head.appendChild(el('h1', null, 'About'));
    app.appendChild(head);
    app.appendChild(authorBlock());

    var c1 = el('div', 'card aboutcard');
    c1.appendChild(el('h2', null, 'What this app is'));
    c1.appendChild(el('p', null, 'A study app for critical care, built chapter by chapter: a recorded voice explanation, the definitions of the chapter, recall questions, multiple-choice questions and a step-by-step patient-decision case. Each part is written to be studied on its own, then revised without the book open.'));
    c1.appendChild(el('p', null, 'Chapters marked with a star carry additional material, and the printed page each part comes from is shown with it.'));
    app.appendChild(c1);

    var c2 = el('div', 'card aboutcard');
    c2.appendChild(el('h2', null, 'About the author'));
    c2.appendChild(el('p', null, 'Dr. Abdelnaser Elmasry, critical care. The content, the questions and the cases in this app are his design and his teaching material.'));
    app.appendChild(c2);

    var c3 = el('div', 'card aboutcard');
    c3.appendChild(el('h2', null, 'Contact'));
    c3.appendChild(el('p', null, 'For anything about this material, contact Dr. Abdelnaser Elmasry.'));
    app.appendChild(c3);

    var foot = el('p', 'note', 'Designed by Dr. Abdelnaser Elmasry');
    app.appendChild(foot);
  }

  function section(n) {
    var s = null;
    S.forEach(function (x) { if (x.n === n) s = x; });
    if (!s) { location.hash = '#/'; return; }
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'All sections');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/'; });
    head.appendChild(back);
    head.appendChild(el('h1', null, esc(s.title)));
    app.appendChild(head);

    var pick = el('div', 'pick');
    s.chapters.forEach(function (c) {
      var rec = C[c.num] || {};
      var hasWritten = !!(rec.defs || rec.recall || rec.mcqs || rec.case || (window.SUMMARIES && window.SUMMARIES[c.num]));
      var sub = rec.voice ? 'Voice explanation ready' : (hasWritten ? 'Written side ready' : 'Not built yet');
      var card = pickCard(c.num, c.title, sub, '#/c/' + c.num);
      if (rec.star) card.querySelector('h3').appendChild(starEl(null));
      pick.appendChild(card);
    });
    app.appendChild(pick);
  }

  function fmtTime(t) {
    if (!isFinite(t) || t < 0) t = 0;
    var m = Math.floor(t / 60), sec = Math.floor(t % 60);
    return m + ':' + (sec < 10 ? '0' : '') + sec;
  }

  function voiceCard(rec, num) {
    var c = el('div', 'card');
    var a = document.createElement('audio');
    a.preload = 'metadata';
    a.src = rec.voice;
    a.style.display = 'none';
    c.appendChild(a);

    var seek = el('div', 'seek');
    var track = el('div', 'track');
    var fill = el('div', 'fill');
    track.appendChild(fill);
    seek.appendChild(track);
    var segWrap = el('div', 'segs');
    seek.appendChild(segWrap);
    c.appendChild(seek);

    var times = el('div', 'times');
    var cur = el('span', 'cur', '0:00');
    var tot = el('span', 'tot', '0:00');
    times.appendChild(cur);
    times.appendChild(tot);
    c.appendChild(times);

    var row = el('div', 'ctrls');
    var back = el('button', 'cbtn', '\u21BA 15');
    var play = el('button', 'cbtn play', '\u25B6');
    var fwd = el('button', 'cbtn', '15 \u21BB');
    back.type = 'button'; play.type = 'button'; fwd.type = 'button';
    back.setAttribute('aria-label', 'Back fifteen seconds');
    fwd.setAttribute('aria-label', 'Forward fifteen seconds');
    row.appendChild(back);
    row.appendChild(play);
    row.appendChild(fwd);

    var SPEDS = [1, 1.25, 1.5, 1.75, 2];
    function curSpeed() {
      var v = 1;
      try { v = parseFloat(localStorage.getItem('icu-speed') || '1'); } catch (e) {}
      return SPEDS.indexOf(v) >= 0 ? v : 1;
    }
    function speedText(v) { return String(v) + 'x'; }
    var spd = el('button', 'cbtn spd', speedText(curSpeed()));
    spd.type = 'button';
    spd.setAttribute('aria-label', 'Playback speed');
    spd.addEventListener('click', function () {
      var i = SPEDS.indexOf(curSpeed());
      var n = SPEDS[(i + 1) % SPEDS.length];
      try { localStorage.setItem('icu-speed', String(n)); } catch (e) {}
      spd.textContent = speedText(n);
      try { a.playbackRate = n; } catch (e) {}
    });
    row.appendChild(spd);
    try { a.playbackRate = curSpeed(); } catch (e) {}
    a.addEventListener('loadedmetadata', function () { try { a.playbackRate = curSpeed(); } catch (e) {} });
    c.appendChild(row);


    var lines = null, segEls = [], fallbackTotal = 0;

    function duration() {
      if (isFinite(a.duration) && a.duration > 0) return a.duration;
      if (fallbackTotal) return fallbackTotal;
      var last = lines && lines.length ? lines[lines.length - 1].end : 0;
      return last || 0;
    }
    function seekTo(t) {
      var d = duration();
      if (t < 0) t = 0;
      if (d && t > d) t = d;
      try { a.currentTime = t; } catch (e) {}
      paint();
    }
    function lineAt(t) {
      if (!lines) return -1;
      for (var i = 0; i < lines.length; i++) {
        if (t >= lines[i].start && t < lines[i].end) return i;
      }
      return t >= (lines.length ? lines[lines.length - 1].end : 0) ? lines.length - 1 : -1;
    }
    function paint() {
      var d = duration(), t = a.currentTime || 0;
      var pct = d ? Math.min(100, (t / d) * 100) : 0;
      fill.style.width = pct + '%';
      cur.textContent = fmtTime(t);
      tot.textContent = rec.dur ? rec.dur : fmtTime(d);
      var i = lineAt(t);
      for (var k = 0; k < segEls.length; k++) {
        segEls[k].className = 'seg' + (k < i ? ' done' : '') + (k === i ? ' on' : '');
      }
      play.textContent = a.paused ? '\u25B6' : '\u275A\u275A';
    }

    play.addEventListener('click', function () {
      if (a.paused) { a.play().catch(function () {}); } else { a.pause(); }
    });
    back.addEventListener('click', function () { seekTo((a.currentTime || 0) - 15); });
    fwd.addEventListener('click', function () { seekTo((a.currentTime || 0) + 15); });

    var dragging = false;
    function fromPointer(e) {
      var r = seek.getBoundingClientRect();
      var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
      var ratio = r.width ? Math.min(1, Math.max(0, x / r.width)) : 0;
      return ratio * duration();
    }
    seek.addEventListener('pointerdown', function (e) {
      dragging = true;
      seek.setPointerCapture && seek.setPointerCapture(e.pointerId);
      seekTo(fromPointer(e));
    });
    seek.addEventListener('pointermove', function (e) { if (dragging) seekTo(fromPointer(e)); });
    seek.addEventListener('pointerup', function () { dragging = false; });
    seek.addEventListener('pointercancel', function () { dragging = false; });

    a.addEventListener('loadedmetadata', paint);
    a.addEventListener('timeupdate', paint);
    a.addEventListener('play', paint);
    a.addEventListener('pause', paint);
    a.addEventListener('ended', paint);

    if (num) {
      fetch('data/timing/ch' + num + '.json', { cache: 'no-cache' }).then(function (r) {
        return r.ok ? r.json() : null;
      }).then(function (data) {
        if (!data || !data.lines || !data.lines.length) return;
        lines = data.lines;
        fallbackTotal = data.total || 0;
        segWrap.innerHTML = '';
        segEls = [];
        var total = data.total || lines[lines.length - 1].end || 1;
        lines.forEach(function (ln, idx) {
          var seg = el('div', 'seg');
          seg.style.flexGrow = String(Math.max(1, (ln.end - ln.start) / total * 1000));
          seg.title = 'Line ' + (idx + 1);
          seg.addEventListener('click', function (e) {
            e.stopPropagation();
            seekTo(ln.start + 0.01);
          });
          segWrap.appendChild(seg);
          segEls.push(seg);
        });
        paint();
      }).catch(function () {});
    }
    return c;
  }

  function caseCard(rec, num) {
    var c = el('div', 'card');
    c.appendChild(el('h2', null, 'Patient-decision case'));
    var cs = rec.case && window[rec.case];
    if (!cs) { c.appendChild(el('p', null, 'Not built yet.')); return c; }
    var stem = el('div', 'cstem');
    cs.stem.forEach(function (p) { stem.appendChild(el('p', null, esc(p))); });
    c.appendChild(stem);
    var blocks = [];
    cs.steps.forEach(function (st, i) {
      var b = el('div', 'step');
      b.appendChild(el('div', 'rq', esc(st.q)));
      var note = el('div', 'why', '');
      note.style.display = 'none';
      seededOrder(st.o.length, 'case|' + num + '|' + st.q).forEach(function (oi) {
        var opt = st.o[oi];
        var o = el('button', 'opt', esc(opt.t));
        o.type = 'button';
        o.addEventListener('click', function () {
          if (b.getAttribute('data-done')) return;
          if (opt.ok) {
            b.setAttribute('data-done', '1');
            o.classList.add('ok');
            note.textContent = opt.why;
            note.style.display = 'block';
            var kids = b.querySelectorAll('.opt');
            for (var n = 0; n < kids.length; n++) kids[n].disabled = true;
            if (blocks[i + 1]) { blocks[i + 1].style.display = 'block'; blocks[i + 1].scrollIntoView({ block: 'center', behavior: 'smooth' }); }
          } else {
            o.classList.add('no');
            o.disabled = true;
            note.textContent = opt.why;
            note.style.display = 'block';
          }
        });
        b.appendChild(o);
      });
      b.appendChild(note);
      if (i > 0) b.style.display = 'none';
      blocks.push(b);
      c.appendChild(b);
    });
    return c;
  }

  function defsCard(rec) {
    var c = el('div', 'card');
    c.appendChild(el('h2', null, 'Definitions'));
    var items = rec.defs && window[rec.defs];
    if (!items || !items.length) { c.appendChild(el('p', null, 'Not built yet.')); return c; }
    items.forEach(function (d) {
      var b = el('div', 'def');
      b.appendChild(el('strong', null, esc(d.term)));
      b.appendChild(el('p', null, esc(d.text)));
      if (d.page) b.appendChild(el('span', 'pg', esc(d.page)));
      c.appendChild(b);
    });
    return c;
  }

  function recallCard(rec) {
    var c = el('div', 'card');
    c.appendChild(el('h2', null, 'Recall questions'));
    var items = rec.recall && window[rec.recall];
    if (!items || !items.length) { c.appendChild(el('p', null, 'Not built yet.')); return c; }
    items.forEach(function (r, i) {
      var b = el('div', 'rec');
      b.appendChild(el('div', 'rq', (i + 1) + '. ' + esc(r.q)));
      var btn = el('button', 'btn alt small', 'Show answer');
      btn.type = 'button';
      var ans = el('div', 'ra', esc(r.a));
      ans.style.display = 'none';
      btn.addEventListener('click', function () {
        var open = ans.style.display !== 'none';
        ans.style.display = open ? 'none' : 'block';
        btn.textContent = open ? 'Show answer' : 'Hide answer';
      });
      b.appendChild(btn);
      b.appendChild(ans);
      c.appendChild(b);
    });
    return c;
  }

  function mcqsCard(rec, num) {
    var c = el('div', 'card');
    c.appendChild(el('h2', null, 'MCQs'));
    var items = rec.mcqs && window[rec.mcqs];
    if (!items || !items.length) { c.appendChild(el('p', null, 'Not built yet.')); return c; }
    var answered = 0, correct = 0;
    items.forEach(function (m, i) {
      var b = el('div', 'mcq');
      b.appendChild(el('div', 'rq', (i + 1) + '. ' + esc(m.q)));
      var why = el('div', 'why', esc(m.why || ''));
      why.style.display = 'none';
      seededOrder(m.o.length, 'mcq|' + num + '|' + m.q).forEach(function (k) {
        var opt = m.o[k];
        var o = el('button', 'opt', esc(opt));
        o.type = 'button';
        o.addEventListener('click', function () {
          if (b.getAttribute('data-done')) return;
          b.setAttribute('data-done', '1');
          var kids = b.querySelectorAll('.opt');
          for (var n = 0; n < kids.length; n++) {
            kids[n].disabled = true;
            if (kids[n].getAttribute('data-oi') === String(m.a)) kids[n].classList.add('ok');
          }
          if (k !== m.a) o.classList.add('no');
          why.style.display = 'block';
          answered++; if (k === m.a) correct++;
          if (answered === items.length) markMCQ(num, correct, items.length);
        });
        o.setAttribute('data-oi', String(k));
        b.appendChild(o);
      });
      b.appendChild(why);
      c.appendChild(b);
    });
    return c;
  }


  // ---- Chapter summary: a mind map of the chapter, then a condensed summary ----
  var MAP_COLORS = ['#1d6f8b', '#8a5a2b', '#2f6b4f', '#7a3d63', '#41558a', '#8a6d1f', '#6b3b2f'];

  function wrapText(txt, max) {
    var w = String(txt).split(/\s+/), out = [], cur = '';
    for (var i = 0; i < w.length; i++) {
      var t = cur ? cur + ' ' + w[i] : w[i];
      if (t.length > max && cur) { out.push(cur); cur = w[i]; } else cur = t;
    }
    if (cur) out.push(cur);
    return out;
  }

  function svgLines(lines, x, y, lh, size, weight, fill, anchor) {
    var out = '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="' + weight +
      '" fill="' + fill + '" text-anchor="' + (anchor || 'start') +
      '" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">';
    lines.forEach(function (l, i) {
      out += '<tspan x="' + x + '" dy="' + (i === 0 ? 0 : lh) + '">' + esc(l) + '</tspan>';
    });
    return out + '</text>';
  }

  function branchLines(br) { return wrapText(br.t, 30); }
  function leafLines(br) {
    var out = [];
    (br.l || []).forEach(function (l) { out.push(wrapText(l, 42)); });
    return out;
  }
  function branchHeight(br) {
    var pl = branchLines(br).length * 30 + 22;
    var lh = 0;
    leafLines(br).forEach(function (ls) { lh += ls.length * 25 + 9; });
    return pl + 12 + lh;
  }

  function mindMap(map) {
    var W = 1000, pad = 18, gap = 26, colW = (W - pad * 2 - gap) / 2;
    var xs = [pad, pad + colW + gap];
    var headLines = wrapText(map.c, 34);
    var headH = headLines.length * 42 + 34;
    var headBottom = 8 + headH;

    // First pass: place every branch and measure the drawing.
    var rows = [], y = headBottom + 44, b = map.b || [];
    for (var r = 0; r < b.length; r += 2) {
      var row = b.slice(r, r + 2), placed = [], rowH = 0;
      for (var k = 0; k < row.length; k++) {
        var br = row[k], pl = branchLines(br), ll = leafLines(br);
        var pillH = pl.length * 30 + 22, leafH = 0;
        ll.forEach(function (ls) { leafH += ls.length * 25 + 9; });
        placed.push({ br: br, bx: xs[k], y: y, color: MAP_COLORS[(r + k) % MAP_COLORS.length], pl: pl, pillH: pillH, ll: ll, leafH: leafH });
        rowH = Math.max(rowH, pillH + 12 + leafH);
      }
      rows.push(placed);
      y += rowH + 28;
    }
    var H = y + 6, spineBottom = y - 28 + 6;

    var out = [];
    out.push('<rect x="' + pad + '" y="8" width="' + (W - pad * 2) + '" height="' + headH + '" rx="22" fill="#123b4f"/>');
    out.push(svgLines(headLines, W / 2, 8 + (headH - headLines.length * 42) / 2 + 29, 42, 33, '700', '#ffffff', 'middle'));
    // one spine down the middle, with a short branch into each side
    out.push('<path d="M' + (W / 2) + ' ' + headBottom + ' L' + (W / 2) + ' ' + spineBottom + '" stroke="#123b4f" stroke-width="3" opacity="0.35" fill="none"/>');
    rows.forEach(function (row) {
      row.forEach(function (p) {
        var midY = p.y + p.pillH / 2;
        var endX = p.bx < W / 2 ? p.bx + colW : p.bx;
        out.push('<path d="M' + (W / 2) + ' ' + midY + ' L' + endX + ' ' + midY + '" stroke="' + p.color + '" stroke-width="3" opacity="0.55" fill="none"/>');
        out.push('<rect x="' + p.bx + '" y="' + p.y + '" width="' + colW + '" height="' + p.pillH + '" rx="12" fill="' + p.color + '"/>');
        out.push(svgLines(p.pl, p.bx + colW / 2, p.y + (p.pillH - p.pl.length * 30) / 2 + 23, 30, 23, '700', '#ffffff', 'middle'));
        var ly = p.y + p.pillH + 12;
        p.ll.forEach(function (ls) {
          out.push('<circle cx="' + (p.bx + 14) + '" cy="' + (ly + 12) + '" r="4" fill="' + p.color + '" opacity="0.85"/>');
          out.push(svgLines(ls, p.bx + 30, ly + 19, 25, 19, '400', '#22303a', 'start'));
          ly += ls.length * 25 + 9;
        });
      });
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" preserveAspectRatio="xMidYMin meet" style="height:auto;display:block" role="img" aria-label="Mind map of the chapter">' + out.join('') + '</svg>';
  }


  // Flow figure: the chapter's structure drawn as a book-style flow chart, colour per branch,
  // leaves in bordered boxes on bracket connectors.
  function flowMap(map) {
    var branches = map.b || [];
    var rows = [];
    for (var r = 0; r < branches.length; r += 3) rows.push(branches.slice(r, r + 3));
    var html = '<div class="fm"><div class="fm-root">' + esc(map.c) + '</div><div class="fm-drop"></div>';
    rows.forEach(function (row, ri) {
      html += '<div class="fm-row' + (row.length === 1 ? ' n1' : (row.length === 2 ? ' n2' : '')) + '">';
      row.forEach(function (br, k) {
        var color = MAP_COLORS[(ri * 3 + k) % MAP_COLORS.length];
        html += '<div class="fm-col" style="--c:' + color + ';background:' + color + '14">';
        html += '<div class="fm-b">' + esc(br.t) + '</div><div class="fm-leaves">';
        (br.l || []).forEach(function (leaf) { html += '<div class="fm-leaf">' + esc(leaf) + '</div>'; });
        html += '</div></div>';
      });
      html += '</div>';
    });
    return html + '</div>';
  }

  function summaryBody(blocks) {
    var wrap = el('div', 'sbody');
    (blocks || []).forEach(function (bl) {
      var card = el('div', 'scard2');
      if (bl.h) card.appendChild(el('h3', 'sh', esc(bl.h)));
      if (bl.p) bl.p.forEach(function (t) { card.appendChild(el('p', 'sp', esc(t))); });
      if (bl.li) {
        var ul = el('ul', 'sl');
        bl.li.forEach(function (t) { ul.appendChild(el('li', null, esc(t))); });
        card.appendChild(ul);
      }
      if (bl.stats) {
        var row = el('div', 'sstats');
        bl.stats.forEach(function (st) {
          var t = el('div', 'stat');
          t.appendChild(el('b', null, esc(st.n)));
          t.appendChild(el('span', null, esc(st.l)));
          row.appendChild(t);
        });
        card.appendChild(row);
      }
      if (bl.flow) {
        var f = el('ol', 'sflow');
        bl.flow.forEach(function (t) { f.appendChild(el('li', null, esc(t))); });
        card.appendChild(f);
      }
      if (bl.groups) {
        var g = el('div', 'sgroups');
        bl.groups.forEach(function (gr) {
          var box = el('div', 'grp');
          box.appendChild(el('div', 'gt', esc(gr.t)));
          var chips = el('div', 'chips');
          (gr.chips || []).forEach(function (c) { chips.appendChild(el('span', 'chip', esc(c))); });
          box.appendChild(chips);
          g.appendChild(box);
        });
        card.appendChild(g);
      }
      if (bl.callouts) {
        bl.callouts.forEach(function (co) {
          var c2 = el('div', 'callout');
          c2.appendChild(el('b', null, esc(co.t)));
          c2.appendChild(el('span', null, esc(co.d)));
          card.appendChild(c2);
        });
      }
      wrap.appendChild(card);
    });
    return wrap;
  }

  function summaryCards(num) {
    var sum = (window.SUMMARIES || {})[num];
    var mapCard = el('div', 'card');
    mapCard.appendChild(el('h2', null, 'Mind map'));
    if (!sum) { mapCard.appendChild(el('p', null, 'Not built yet.')); return [mapCard]; }
    var box = el('div', 'mmap');
    box.innerHTML = sum.style === 'flow' ? flowMap(sum.map) : mindMap(sum.map);
    mapCard.appendChild(box);

    var textCard = el('div', 'card');
    textCard.appendChild(el('h2', null, 'Condensed summary'));
    textCard.appendChild(summaryBody(sum.blocks));
    return [mapCard, textCard];
  }

  function menuBtn(label, sub, href, pages) {
    var b = el('button', 'scard');
    b.type = 'button';
    var body = el('div', 'body');
    var h = el('h3', null, esc(label));
    if (pages) h.appendChild(starEl(pages));
    body.appendChild(h);
    if (sub) body.appendChild(el('span', 'sub', sub + (pages ? ' \u00B7 printed p. ' + pages.join(', ') : '')));
    b.appendChild(body);
    b.appendChild(el('span', 'chev', '\u203A'));
    b.addEventListener('click', function () { location.hash = href; });
    return b;
  }

  var PART_TITLES = {
    summary: 'Summary',
    voice: 'Voice explanation',
    defs: 'Definitions',
    recall: 'Recall questions',
    mcqs: 'MCQs',
    case: 'Patient-decision case'
  };

  function parts(rec, num) {
    var out = [];
    if (window.SUMMARIES && window.SUMMARIES[num]) out.push(['summary', 'Mind map and condensed summary']);
    if (rec.voice) out.push(['voice', rec.dur ? 'Recorded voice, ' + rec.dur : 'Recorded voice']);
    if (rec.recall && window[rec.recall]) out.push(['recall', window[rec.recall].length + ' questions']);
    if (rec.defs && window[rec.defs]) out.push(['defs', window[rec.defs].length + ' terms']);
    if (rec.mcqs && window[rec.mcqs]) out.push(['mcqs', window[rec.mcqs].length + ' questions']);
    if (rec.case && window[rec.case]) out.push(['case', 'Step by step']);
    return out;
  }

  function chapter(num) {
    var f = findChapter(num);
    if (!f) { location.hash = '#/'; return; }
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Back');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/s/' + f.section.n; });
    head.appendChild(back);
    head.appendChild(el('h1', null, 'Chapter ' + num));
    app.appendChild(head);

    var t = el('div', 'card');
    t.appendChild(el('h2', null, esc(f.chapter.title)));
    t.appendChild(el('p', null, esc(f.section.title) + ' \u00B7 Chapter ' + num));
    app.appendChild(t);

    markChapter(num);
    var rec = C[num] || {};
    var pick = el('div', 'pick');
    var list = parts(rec, num);
    list.forEach(function (p) {
      pick.appendChild(menuBtn(PART_TITLES[p[0]], p[1], '#/c/' + num + '/' + p[0], rec.star ? mergedPages(rec, p[0]) : null));
    });
    if (!list.length) pick.appendChild(el('p', 'note', 'Nothing is built for this chapter yet.'));
    app.appendChild(pick);
  }

  function partScreen(num, part) {
    var f = findChapter(num);
    if (!f) { location.hash = '#/'; return; }
    if (!PART_TITLES[part]) { location.hash = '#/c/' + num; return; }
    var rec = C[num] || {};
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Back');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/c/' + num; });
    head.appendChild(back);
    head.appendChild(el('h1', null, PART_TITLES[part]));
    app.appendChild(head);

    markPart(num, part);
    if (part === 'summary') { summaryCards(num).forEach(function (x) { app.appendChild(x); }); return; }
    if (part === 'voice') app.appendChild(voiceCard(rec, num));
    else if (part === 'defs') app.appendChild(defsCard(rec));
    else if (part === 'recall') app.appendChild(recallCard(rec));
    else if (part === 'mcqs') app.appendChild(mcqsCard(rec, num));
    else app.appendChild(caseCard(rec, num));
  }

  function codeScreen() {
    app.innerHTML = '';
    app.appendChild(header('Enter your code to start'));
    app.appendChild(authorBlock());
    var c = el('div', 'card');
    c.appendChild(el('h2', null, 'Your code'));
    c.appendChild(el('p', null, 'You get one code from Dr. Abdelnaser Elmasry. Everything you study is saved under this code, and anyone who opens the app with the same code sees the same record.'));
    var inp = document.createElement('input');
    inp.className = 'codeinput';
    inp.type = 'text';
    inp.autocomplete = 'off';
    inp.spellcheck = false;
    inp.placeholder = 'e.g. AHMED-2048';
    inp.setAttribute('autocapitalize', 'characters');
    c.appendChild(inp);
    var msg = el('p', 'note', '');
    msg.style.display = 'none';
    var go = el('button', 'btn', 'Continue');
    go.type = 'button';
    go.style.marginTop = '10px';
    c.appendChild(go);
    c.appendChild(msg);
    var skip = el('button', 'btn', 'Continue without a code');
    skip.type = 'button';
    skip.style.marginTop = '10px';
    skip.style.marginLeft = '8px';
    skip.style.background = 'transparent';
    skip.style.color = '#0b4a6f';
    skip.style.border = '1px solid #c9d6de';
    skip.addEventListener('click', function () { setCodeSkipped(true); route(); });
    c.appendChild(skip);
    c.appendChild(el('p', 'note', 'Without a code nothing is saved and no record is kept. You can add a code later from My progress.'));
    app.appendChild(c);
    function submit() {
      var v = String(inp.value || '').trim().toUpperCase().replace(/\s+/g, '');
      if (!/^[A-Z0-9-]{4,20}$/.test(v)) {
        msg.style.display = 'block';
        msg.textContent = 'The code is 4 to 20 letters or digits. Use the code exactly as you were given it.';
        return;
      }
      setUserCode(v);
      touchDevice();
      msg.style.display = 'block';
      msg.textContent = 'Checking the code…';
      go.disabled = true;
      claimCode(v).then(function (r) {
        go.disabled = false;
        if (r && r.ok === false) { codeBusy(v, r.bound); return; }
        setCodeSkipped(false);
        msg.style.display = 'none';
        location.hash = '#/';
        if (location.hash === '#/') route();
      });
    }
    go.addEventListener('click', submit);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
    try { inp.focus(); } catch (e) {}
  }

  function codeBusy(code, boundDev) {
    app.innerHTML = '';
    app.appendChild(header('Code already in use'));
    app.appendChild(authorBlock());
    var c = el('div', 'card');
    c.appendChild(el('h2', null, 'This code is already in use on another device'));
    c.appendChild(el('p', null, 'The code ' + esc(code) + ' is open on another device' + (boundDev ? ' (' + esc(boundDev) + ')' : '') + ', and it keeps working there. One code belongs to one device.'));
    c.appendChild(el('p', null, 'If this is your code and you are on a new phone or tablet, ask Dr. Abdelnaser Elmasry to release it from the other device. If you were given this code by someone else, ask him for your own code.'));
    var back = el('button', 'btn', 'Enter a different code');
    back.type = 'button';
    c.appendChild(back);
    app.appendChild(c);
    back.addEventListener('click', function () { setUserCode(''); setOwnerDev(''); codeScreen(); });
  }

  function progressPage() {
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Home');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/'; });
    head.appendChild(back);
    head.appendChild(el('h1', null, 'My progress'));
    app.appendChild(head);

    var p = prog();
    var nums = Object.keys(p.chapters).map(Number).sort(function (a, b) { return a - b; });
    var c0 = el('div', 'card');
    if (!userCode()) {
      c0.appendChild(el('h2', null, 'No code on this device'));
      c0.appendChild(el('p', null, 'Progress is only saved under a code. Enter yours to keep a record.'));
      var addc = el('button', 'btn', 'Enter a code');
      addc.type = 'button';
      addc.addEventListener('click', function () { setCodeSkipped(false); location.hash = '#/'; route(); });
      c0.appendChild(addc);
      app.appendChild(c0);
      var dv0 = el('div', 'card');
      dv0.appendChild(el('h2', null, 'Devices that opened this code'));
      dv0.appendChild(el('p', null, 'Nothing to show without a code.'));
      app.appendChild(dv0);
      return;
    }
    c0.appendChild(el('h2', null, 'Code: ' + esc(userCode())));
    c0.appendChild(el('p', null, nums.length
      ? nums.length + ' chapter' + (nums.length === 1 ? '' : 's') + ' opened. The record below is saved under this code.'
      : 'Nothing recorded yet under this code. Open a chapter and it will show here.'));
    c0.appendChild(el('p', null, 'This code is tied to this device. To use it on another phone or tablet, ask Dr. Abdelnaser Elmasry to release it.'));
    app.appendChild(c0);

    nums.forEach(function (n) {
      var c = p.chapters[n];
      var f = findChapter(n);
      var card = el('div', 'card');
      card.appendChild(el('h2', null, 'Chapter ' + n + (f ? ' · ' + esc(f.chapter.title) : '')));
      var pts = Object.keys(c.parts || {});
      var line = pts.length ? pts.map(function (k) { return (PART_TITLES[k] || k).toLowerCase() + ' × ' + c.parts[k]; }).join(' · ') : 'opened, nothing opened inside yet';
      card.appendChild(el('p', null, line));
      if (c.mcq && c.mcq.total) card.appendChild(el('p', null, 'MCQs: ' + c.mcq.right + ' right of ' + c.mcq.total + (c.mcq.rounds > 1 ? ' over ' + c.mcq.rounds + ' rounds' : '')));
      card.appendChild(el('p', null, 'Last opened ' + String(c.last || c.first || '').slice(0, 10)));
      app.appendChild(card);
    });

    var dv = el('div', 'card');
    dv.appendChild(el('h2', null, 'Devices that opened this code'));
    if (!p.devices.length) dv.appendChild(el('p', null, 'None recorded yet.'));
    p.devices.forEach(function (d) {
      dv.appendChild(el('p', null, esc(d.id) + ' · first ' + String(d.first || '').slice(0, 10) + ' · last ' + String(d.last || '').slice(0, 10) + ' · ' + (d.opens || 1) + ' opens'));
    });
    var recent = p.devices.filter(function (d) {
      return d.last && (Date.now() - Date.parse(d.last)) < 12 * 3600 * 1000;
    });
    if (recent.length > 1) {
      var warn = el('p', 'note', 'This code was used on ' + recent.length + ' devices in the last 12 hours. If that is not expected, the code is being shared.');
      warn.style.background = '#fff3cd';
      dv.appendChild(warn);
    }
    app.appendChild(dv);
    if (isAdmin) {
      var ad = el('div', 'card');
      ad.appendChild(el('h2', null, 'Codes'));
      ad.appendChild(el('p', null, 'Release a code from its device, or allow a code to move between devices.'));
      var ab = el('button', 'btn', 'Open the codes list');
      ab.type = 'button';
      ad.appendChild(ab);
      ab.addEventListener('click', function () { location.hash = '#/admin'; });
      app.appendChild(ad);
    }
  }

  var verifiedOnOpen = false;
  function verifyOnOpen() {
    if (verifiedOnOpen || !userCode()) return;
    verifiedOnOpen = true;
    claimCode(userCode()).then(function (r) {
      if (r && r.ok === false) codeBusy(userCode(), r.bound);
    });
  }

  function adminPanel() {
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Home');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/'; });
    head.appendChild(back);
    head.appendChild(el('h1', null, 'Codes'));
    app.appendChild(head);
    var wrap = el('div', 'card');
    wrap.appendChild(el('p', null, 'Every code that opened the app, the device it is tied to, and whether it may move to another device.'));
    var list = el('div', null, '');
    wrap.appendChild(list);
    app.appendChild(wrap);
    function draw(codes) {
      list.innerHTML = '';
      if (!codes.length) { list.appendChild(el('p', 'note', 'No codes yet.')); return; }
      codes.forEach(function (c) {
        var row = el('div', null, '');
        row.style.borderTop = '1px solid #e3ebf0';
        row.style.padding = '10px 0';
        row.appendChild(el('p', null, '<b>' + esc(c.code) + '</b>'));
        row.appendChild(el('p', 'note', (c.bound ? 'Device ' + esc(c.bound) : 'No device tied') + (c.last ? ' · last opened ' + String(c.last).slice(0, 10) : '') + (c.permit ? ' · may move devices' : '')));
        var rel = el('button', 'btn', 'Release the device');
        rel.type = 'button';
        var tog = el('button', 'btn', c.permit ? 'Stop allowing device moves' : 'Allow device moves');
        tog.type = 'button';
        tog.style.marginLeft = '8px';
        var msg = el('p', 'note', '');
        row.appendChild(rel);
        row.appendChild(tog);
        row.appendChild(msg);
        rel.addEventListener('click', function () {
          rel.disabled = true;
          msg.textContent = 'Releasing…';
          adminCall('release', c.code).then(function (ok) { msg.textContent = ok ? 'Released.' : 'Did not go through.'; load(); });
        });
        tog.addEventListener('click', function () {
          tog.disabled = true;
          msg.textContent = 'Saving…';
          adminCall('permit', c.code, !c.permit).then(function (ok) { msg.textContent = ok ? 'Saved.' : 'Did not go through.'; load(); });
        });
        list.appendChild(row);
      });
    }
    function load() {
      list.innerHTML = '';
      list.appendChild(el('p', 'note', 'Loading…'));
      syncState(userCode(), true).then(function (st) {
        if (!st || !st.admin || !st.codes) {
          list.innerHTML = '';
          list.appendChild(el('p', 'note', 'Could not load the list. Check the connection and try again.'));
          return;
        }
        draw(st.codes);
      });
    }
    load();
  }


  // ---- AMC exam practice: one question at a time, five options, immediate feedback ----
  function amcSets() { return window.AMC_SETS || []; }
  function amcSet(id) {
    var sets = amcSets();
    for (var i = 0; i < sets.length; i++) if (sets[i].id === id) return sets[i];
    return sets[0] || null;
  }
  function amcRecord() {
    var p = prog();
    if (!p.amc) p.amc = {};
    return p;
  }
  function amcSave(setId, res) {
    var p = amcRecord();
    var prev = p.amc[setId] || {};
    p.amc[setId] = { last: res, best: Math.max(res.score, (prev.best && prev.best.score) || 0), at: nowISO() };
    saveProg(p);
  }
  function amcSub() {
    var set = amcSet('sample');
    if (!set) return 'No questions yet';
    var p = prog(), rec = (p.amc && p.amc[set.id]) || null;
    var n = set.questions.length + (set.questions.length === 1 ? ' question' : ' questions');
    if (rec && rec.last) return n + ' \u00B7 last score ' + rec.last.score + '/' + rec.last.total;
    return n;
  }
  function amcHome() {
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Home');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/'; });
    head.appendChild(back);
    head.appendChild(el('h1', null, 'AMC exam practice'));
    app.appendChild(head);
    var sets = amcSets();
    if (!sets.length) {
      var empty = el('div', 'card');
      empty.appendChild(el('p', null, 'No question set has been loaded yet.'));
      app.appendChild(empty);
      return;
    }
    sets.forEach(function (set) {
      var c = el('div', 'card');
      c.appendChild(el('h2', null, esc(set.title)));
      c.appendChild(el('p', null, esc(set.note || '')));
      var p = prog(), rec = (p.amc && p.amc[set.id]) || null;
      var line = el('p', null, set.questions.length + ' questions');
      if (rec && rec.last) line.appendChild(el('span', 'sub', ' \u00B7 last score ' + rec.last.score + '/' + rec.last.total));
      c.appendChild(line);
      var row = el('div', 'linkrow');
      var start = el('button', 'back', 'Start');
      start.type = 'button';
      start.addEventListener('click', function () { amcStart(set.id, null); });
      row.appendChild(start);
      if (rec && rec.last && rec.last.wrong && rec.last.wrong.length) {
        var redo = el('button', 'back', 'Redo the ' + rec.last.wrong.length + ' I missed');
        redo.type = 'button';
        redo.addEventListener('click', function () { amcStart(set.id, rec.last.wrong.slice()); });
        row.appendChild(redo);
      }
      c.appendChild(row);
      app.appendChild(c);
    });
  }
  var amcRunState = null;
  function amcStart(setId, only) {
    var set = amcSet(setId);
    if (!set) return;
    var qs = set.questions.map(function (q, i) { return { q: q, i: i }; });
    if (only && only.length) qs = qs.filter(function (x) { return only.indexOf(x.i) >= 0; });
    amcRunState = { setId: setId, list: qs, at: 0, answers: [] };
    location.hash = '#/amc/run';
    amcRun();
  }
  function amcOrder(q, count) {
    var order = [];
    for (var i = 0; i < count; i++) order.push(i);
    var seed = hashSeed(q);
    for (var j = order.length - 1; j > 0; j--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      var k = seed % (j + 1);
      var t = order[j]; order[j] = order[k]; order[k] = t;
    }
    return order;
  }
  function amcRun() {
    var st = amcRunState;
    if (!st || st.at >= st.list.length) return amcResult();
    var item = st.list[st.at], q = item.q;
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Exit');
    back.type = 'button';
    back.addEventListener('click', function () { amcRunState = null; location.hash = '#/amc'; amcHome(); });
    head.appendChild(back);
    head.appendChild(el('h1', null, 'Question ' + (st.at + 1) + ' of ' + st.list.length));
    app.appendChild(head);
    var c = el('div', 'card');
    c.appendChild(el('h2', null, esc(q.q)));
    var opts = el('div', 'pick');
    var answered = st.answers[st.at];
    amcOrder(q.q, q.o.length).forEach(function (oi) {
      var b = el('button', 'opt', esc(q.o[oi]));
      b.type = 'button';
      if (answered) {
        b.disabled = true;
        if (oi === q.a) b.className = 'opt ok';
        else if (oi === answered.pick) b.className = 'opt no';
      } else {
        b.addEventListener('click', function () {
          st.answers[st.at] = { pick: oi, right: oi === q.a };
          amcRun();
        });
      }
      opts.appendChild(b);
    });
    c.appendChild(opts);
    if (answered) {
      var fb = el('div', 'card');
      fb.appendChild(el('h2', null, answered.right ? 'Correct' : 'Not correct'));
      fb.appendChild(el('p', null, esc(q.why)));
      var next = el('button', 'back', st.at + 1 >= st.list.length ? 'See result' : 'Next question');
      next.type = 'button';
      next.addEventListener('click', function () { st.at++; amcRun(); });
      fb.appendChild(next);
      c.appendChild(fb);
    }
    app.appendChild(c);
  }
  function amcResult() {
    var st = amcRunState;
    if (!st) { location.hash = '#/amc'; return amcHome(); }
    var total = st.list.length;
    var wrong = [];
    var score = 0;
    st.list.forEach(function (item, idx) {
      var a = st.answers[idx];
      if (a && a.right) score++;
      else wrong.push(item.i);
    });
    var setId = st.setId;
    amcSave(setId, { score: score, total: total, wrong: wrong, at: nowISO() });
    amcRunState = null;
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Home');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/'; });
    head.appendChild(back);
    head.appendChild(el('h1', null, 'Result'));
    app.appendChild(head);
    var c = el('div', 'card');
    c.appendChild(el('h2', null, score + ' / ' + total));
    c.appendChild(el('p', null, score === total ? 'Every question correct.' : (total - score) + ' to review below.'));
    var row = el('div', 'linkrow');
    if (wrong.length) {
      var redo = el('button', 'back', 'Redo the ' + wrong.length + ' I missed');
      redo.type = 'button';
      redo.addEventListener('click', function () { amcStart(setId, wrong.slice()); });
      row.appendChild(redo);
    }
    var again = el('button', 'back', 'Start again');
    again.type = 'button';
    again.addEventListener('click', function () { amcStart(setId, null); });
    row.appendChild(again);
    c.appendChild(row);
    app.appendChild(c);
    if (wrong.length) {
      var set = amcSet(setId);
      var w = el('div', 'card');
      w.appendChild(el('h2', null, 'Missed questions'));
      wrong.forEach(function (i) {
        var q = set.questions[i];
        var item = el('div', 'row');
        var body = el('div', 'body');
        body.appendChild(el('strong', null, esc(q.q)));
        body.appendChild(el('span', null, 'Answer: ' + esc(q.o[q.a])));
        item.appendChild(body);
        w.appendChild(item);
      });
      app.appendChild(w);
    }
  }

  function route() {
    var h = location.hash || '#/';
    if (h === '#/about') return about();
    if (h === '#/me') return progressPage();
    if (h === '#/admin') { if (!isAdmin) return home(); return adminPanel(); }
    if (h === '#/amc') return amcHome();
    if (h === '#/amc/run') return amcRun();
    if (!userCode() && !codeSkipped()) return codeScreen();
    touchDevice();
    var m = h.match(/^#\/s\/(\d+)$/);
    if (m) return section(Number(m[1]));
    m = h.match(/^#\/c\/(\d+)\/([a-z]+)$/);
    if (m) return partScreen(Number(m[1]), m[2]);
    m = h.match(/^#\/c\/(\d+)$/);
    if (m) return chapter(Number(m[1]));
    home();
  }

  window.addEventListener('hashchange', route);
  route();
  verifyOnOpen();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (r) { r.update(); }).catch(function () {});
    });
  }
})();
