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
    s.title = 'Additional material';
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

  var SECTION_ICONS = {
    1: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.4 20.4h15.2"/><path d="M6.6 20.4V6.2a2 2 0 0 1 2-2h6.8a2 2 0 0 1 2 2v14.2"/><path d="M10.6 11.6h4.2"/><path d="M12.7 9.5v4.2"/></svg>',
    2: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.2"/><path d="M12 7.6v4.4l3 2"/><path d="M12 3.8v1.6M20.2 12h-1.6M12 20.2v-1.6M3.8 12h1.6"/></svg>',
    3: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.8v6.4"/><path d="M12 10.2c-.9-1.9-2.8-3-4.7-2.4-1.7.5-2.7 2.2-2.7 4.2v3.4c0 1.9 1.4 3.2 3.2 3.2 2.3 0 4.2-1.9 4.2-4.2z"/><path d="M12 10.2c.9-1.9 2.8-3 4.7-2.4 1.7.5 2.7 2.2 2.7 4.2v3.4c0 1.9-1.4 3.2-3.2 3.2-2.3 0-4.2-1.9-4.2-4.2z"/></svg>',
    4: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.6c3.1 3.6 5.6 6.4 5.6 9.2A5.6 5.6 0 0 1 12 18.4a5.6 5.6 0 0 1-5.6-5.6c0-2.8 2.5-5.6 5.6-9.2z"/><path d="M10.4 12.2h3.2"/></svg>',
    5: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.6 6.4h12.8a1.8 1.8 0 0 1 1.8 1.8v2.4a1.8 1.8 0 0 1-1.8 1.8H8.2a1.8 1.8 0 0 0-1.8 1.8v2.4a1.8 1.8 0 0 0 1.8 1.8h10.2"/><path d="M5.6 6.4V4.2"/></svg>',
    6: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.6 5.2 6.2v5.4c0 4 2.9 7.3 6.8 8.8 3.9-1.5 6.8-4.8 6.8-8.8V6.2z"/><path d="M12 9.2v5.2M9.4 11.8h5.2"/></svg>',
    7: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9.2 3.8h5.6M10.4 3.8v4.4L6.6 16a3.4 3.4 0 0 0 3 5h4.8a3.4 3.4 0 0 0 3-5l-3.8-7.8V3.8"/><path d="M7.8 14.6h8.4"/></svg>',
    8: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8.4" y="3.6" width="7.2" height="16.8" rx="3.6"/><circle cx="12" cy="10.2" r="2.1" fill="currentColor" stroke="none"/></svg>',
    9: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.8c3.4 4 6.2 7.1 6.2 10.2A6.2 6.2 0 0 1 12 20.2a6.2 6.2 0 0 1-6.2-6.2C5.8 10.9 8.6 7.8 12 3.8z"/><path d="M9.4 13.6c.6 1.4 1.5 2.2 2.6 2.2s2-.8 2.6-2.2"/></svg>',
    10: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3.8h8v3.6l-1.4 2v8.4A2.4 2.4 0 0 1 12.2 20H11.8a2.4 2.4 0 0 1-2.4-2.2V9.4L8 7.4z"/><path d="M8 12.4h8"/></svg>',
    11: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19.6S4.4 15 4.4 9.6a4.2 4.2 0 0 1 7.6-2.4 4.2 4.2 0 0 1 7.6 2.4c0 5.4-7.6 10-7.6 10z"/><path d="M5.6 12h3l1.4-2.6 1.8 4.6 1.4-2h4.2"/></svg>',
    12: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.6"/><path d="M12 9.4V6.2M12 14.6v3.2M9.4 12H6.2M14.6 12h3.2"/><circle cx="12" cy="4.6" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="19.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="4.6" cy="12" r="1.1" fill="currentColor" stroke="none"/><circle cx="19.4" cy="12" r="1.1" fill="currentColor" stroke="none"/></svg>',
    13: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.8c3.4 4.2 6 7 6 9.9a6 6 0 0 1-12 0c0-2.9 2.6-5.7 6-9.9z"/><path d="M12 18.2c-1.8 0-3-1.2-3-2.8 0-1.4 1.2-2.4 3-4 1.8 1.6 3 2.6 3 4 0 1.6-1.2 2.8-3 2.8z"/></svg>',
    14: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.4A8.4 8.4 0 0 1 9.6 4a8.4 8.4 0 1 0 10.4 10.4z"/><path d="M16.6 6.4h.01M19.4 9.2h.01"/></svg>',
    15: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="7.8"/><circle cx="10.2" cy="10" r="2.1"/><circle cx="14.6" cy="14.2" r="1.5"/></svg>',
    16: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8.8" y="3.6" width="6.4" height="5.6" rx="2"/><path d="M12 9.2v2.6"/><path d="M6.8 14.6a6.2 6.2 0 0 0 10.4 0"/><path d="M9.4 18.4a2.8 2.8 0 0 0 5.2 0"/></svg>',
    rev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.9l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.7-5 2.7.9-5.6-4-4 5.6-.8z"/></svg>'
  };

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

  function pickCard(num, title, sub, href, icon) {
    var b = el('button', 'scard');
    b.type = 'button';
    if (icon) {
      var ic = el('div', 'ticon');
      ic.innerHTML = icon;
      b.appendChild(ic);
      b.appendChild(el('span', 'snum', String(num)));
    } else {
      b.appendChild(el('span', 'n', String(num)));
    }
    var body = el('div', 'body');
    body.appendChild(el('h3', null, esc(title)));
    body.appendChild(el('span', 'sub', sub));
    b.appendChild(body);
    b.appendChild(el('span', 'chev', '\u203A'));
    b.addEventListener('click', function () { location.hash = href; });
    return b;
  }

  function revList() {
    app.innerHTML = '';
    var chapters = [];
    S.forEach(function (s) { s.chapters.forEach(function (ch) { if (window.REV && window.REV[ch.num]) chapters.push(ch); }); });
    app.appendChild(header('Exam night revision \u00B7 ' + chapters.length + ' chapters'));
    var top = el('div', 'linkrow');
    var back = el('button', 'back', 'Home');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/'; });
    top.appendChild(back);
    app.appendChild(top);
    var revHost = el('div', 'pick');
    var revBox = searchField('Search topics', revHost, [], { def: 'page', page: { type: 'revList' } });
    app.appendChild(revBox);
    app.appendChild(revHost);
    var pick = el('div', 'pick home');
    revBox.searchInput.addEventListener('input', function () {
      var hide = revBox.searchInput.value.trim().length >= 2;
      pick.style.display = hide ? 'none' : '';
    });
    chapters.forEach(function (ch) {
      pick.appendChild(pickCard(ch.num, ch.title, 'One page', '#/rev/' + ch.num));
    });
    if (!chapters.length) pick.appendChild(el('p', 'note', 'Not built yet.'));
    app.appendChild(pick);
  }

  function revPage(num) {
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Exam night revision');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/rev'; });
    head.appendChild(back);
    app.appendChild(head);
    var r = window.REV && window.REV[num];
    if (!r) { app.appendChild(el('p', 'note', 'Not built yet.')); return; }
    if (!document.getElementById('revcss')) {
      var stl = document.createElement('style');
      stl.id = 'revcss';
      stl.textContent = window.REV_CSS || '';
    if (!document.getElementById('revtight')) {
      var t2 = document.createElement('style');
      t2.id = 'revtight';
      t2.textContent = '.revx .card.tight{padding:10px 12px;margin-bottom:8px}.revx .card.tight h2{font-size:12px;letter-spacing:.04em;margin:0 0 6px}.revx .chips.tight{display:flex;flex-wrap:wrap;gap:5px}.revx .chips.tight .chip{font-size:12.5px;padding:3px 7px;line-height:1.25}.searchhost{display:flex;flex-direction:column;gap:8px;margin-top:10px;width:100%}.searchhost .scard,.searchhost .card{width:100%;max-width:none}.searchrow{display:flex;gap:8px;align-items:center}.searchrow input{flex:1;min-width:0}.searchrow .scopesel{font-size:13.5px;padding:10px 4px;border-radius:12px;border:2px solid #1F5C4A;background:#FFFFFF;color:#14332A;font-family:inherit;max-width:40%}.revx .card.sheet{padding:11px 13px;margin-bottom:9px}.revx .card.sheet h2{font-size:13px;letter-spacing:.03em;margin:0 0 4px}.revx .card.sheet .gist{font-size:13.5px;color:#14332A;font-weight:700;margin:0 0 5px}.revx ul.tightlist{margin:0;padding-inline-start:16px}.revx ul.tightlist li{font-size:13px;line-height:1.35;margin-bottom:2px}.revx .fm-row{gap:10px}.revx .fm-leaves.wide{display:grid;grid-template-columns:1fr 1fr;gap:6px 10px}.revx .fm-row.n1{max-width:100%;grid-template-columns:1fr}.revx .fm-row.n2{max-width:100%;grid-template-columns:1fr 1fr}.revx .fm-row{grid-template-columns:1fr 1fr}.revx details.revfold{margin-top:10px;border:2px dashed #1F5C4A;border-radius:14px;background:#EAF2EE;padding:10px 12px}.revx details.revfold[open]{border-style:solid;background:#FFFFFF}.revx details.revfold summary .tap{display:inline-block;margin-inline-start:0;white-space:nowrap;font-size:11.5px;font-weight:700;color:#FFFFFF;background:#1F5C4A;border-radius:999px;padding:2px 9px}.revx details.revfold[open] summary .tap{display:none}.revx details.revfold summary{cursor:pointer;font-weight:700;font-size:13px;color:#1F5C4A;list-style:none;display:flex;align-items:center;gap:7px;flex-wrap:wrap}.revx details.revfold summary .ttl{flex:1 1 auto;min-width:0}.revx details.revfold summary::-webkit-details-marker{display:none}.revx details.revfold summary:before{content:"▸ ";color:#1F5C4A}.revx details.revfold[open] summary:before{content:"▾ "}.revx details.revfold h3{font-size:12.5px;letter-spacing:.03em;color:#1F5C4A;margin:10px 0 5px}.revx ul.deflist{margin:0;padding-inline-start:16px}.revx ul.deflist li{font-size:12.5px;line-height:1.4;margin-bottom:4px}.revx ul.deflist b{color:#1F5C4A}';
      document.head.appendChild(t2);
    }
      document.head.appendChild(stl);
    }
    var sheetHost = el('div', 'pick');
    var sheetBox = searchField('Search sheet', sheetHost, [], { def: 'page', page: { type: 'sheet', num: num } });
    app.appendChild(sheetBox);
    app.appendChild(sheetHost);
    var d = el('div', 'revx');
    d.innerHTML = r.html;
    app.appendChild(d);
    sheetBox.searchInput.addEventListener('input', function () {
      d.style.display = sheetBox.searchInput.value.trim().length >= 2 ? 'none' : '';
    });
  }

  function home() {
    app.innerHTML = '';
    app.appendChild(header(S.length + ' sections \u00B7 ' + total + ' chapters'));
    app.appendChild(authorBlock());
    var homeHost = el('div', 'pick');
    var homeBox = searchField('Search the book', homeHost, [], { def: 'chapters' });
    app.appendChild(homeBox);
    app.appendChild(homeHost);
    var pick = el('div', 'pick home');
    S.forEach(function (s) {
      var href = s.chapters.length === 1 ? ('#/c/' + s.chapters[0].num) : ('#/s/' + s.n);
      pick.appendChild(pickCard(s.n, s.title, s.chapters.length + (s.chapters.length === 1 ? ' chapter' : ' chapters'), href, SECTION_ICONS[s.n]));
    });
    var linkRowHome = null;
    var revb = el('button', 'scard');
    revb.type = 'button';
    revb.className = 'scard wide';
    var ric = el('div', 'ticon');
    ric.innerHTML = SECTION_ICONS.rev;
    revb.appendChild(ric);
    var rbody = el('div', 'body');
    rbody.appendChild(el('h3', null, 'Exam night revision'));
    rbody.appendChild(el('span', 'sub', 'Pick chapters and run them one by one'));
    revb.appendChild(rbody);
    revb.addEventListener('click', function () { location.hash = '#/rev'; });
    pick.appendChild(revb);
    app.appendChild(pick);
    var row = el('div', 'linkrow');
    var srch = el('button', 'back', 'Search');
    srch.type = 'button';
    srch.addEventListener('click', function () { location.hash = '#/search'; });
    row.appendChild(srch);
    var me = el('button', 'back', 'My progress');
    me.type = 'button';
    me.addEventListener('click', function () { location.hash = '#/me'; });
    var ab = el('button', 'back', 'About \u00B7 Contact');
    ab.type = 'button';
    ab.addEventListener('click', function () { location.hash = '#/about'; });
    row.appendChild(me);
    row.appendChild(ab);
    app.appendChild(row);
    homeBox.searchInput.addEventListener('input', function () {
      var hide = homeBox.searchInput.value.trim().length >= 2;
      pick.style.display = hide ? 'none' : '';
      row.style.display = hide ? 'none' : '';
    });
  }

  function authorBlock() {
    var a = el('div', 'author');
    a.appendChild(el('span', 'kicker', 'Designed by'));
    a.appendChild(el('span', 'name', 'Dr. Abdelnaser Elmasry'));
    a.appendChild(el('span', 'role', 'Critical care \u00B7 for study'));
    return a;
  }

  function aboutme() {
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Home');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/'; });
    head.appendChild(back);
    head.appendChild(el('h1', null, 'About me'));
    app.appendChild(head);
    app.appendChild(authorBlock());

    var c = el('div', 'card aboutcard');
    c.appendChild(el('h2', null, 'Contact'));
    var mail = el('a', 'cbtn', '<span class="clabel">Email</span><span class="cval">abdulnasir_ali@yahoo.com</span>');
    mail.href = 'mailto:abdulnasir_ali@yahoo.com';
    c.appendChild(mail);
    var wa = el('a', 'cbtn', '<span class="clabel">WhatsApp</span><span class="cval">+20 122 660 5742</span>');
    wa.href = 'https://wa.me/201226605742';
    wa.target = '_blank';
    wa.rel = 'noopener';
    c.appendChild(wa);
    app.appendChild(c);

    var foot = el('p', 'note', 'Designed by Dr. Abdelnaser Elmasry');
    app.appendChild(foot);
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
    c1.appendChild(el('p', null, 'A study app for critical care, built chapter by chapter: a recorded voice explanation, the definitions of the chapter, recall questions, multiple-choice questions and a step-by-step patient-decision case. Each part is written to be studied on its own.'));
    c1.appendChild(el('p', null, 'Chapters marked with a star carry additional material.'));
    app.appendChild(c1);

    var c2 = el('div', 'card aboutcard');
    c2.appendChild(el('h2', null, 'About the author'));
    c2.appendChild(el('p', null, 'Dr. Abdelnaser Elmasry, critical care. The content, the questions and the cases in this app are his design and his teaching material.'));
    app.appendChild(c2);

    var c3 = el('div', 'card aboutcard');
    c3.appendChild(el('h2', null, 'Contact'));
    c3.appendChild(el('p', null, 'For anything about this material, contact Dr. Abdelnaser Elmasry.'));
    var mail2 = el('a', 'cbtn', '<span class="clabel">Email</span><span class="cval">abdulnasir_ali@yahoo.com</span>');
    mail2.href = 'mailto:abdulnasir_ali@yahoo.com';
    c3.appendChild(mail2);
    var wa2 = el('a', 'cbtn', '<span class="clabel">WhatsApp</span><span class="cval">+20 122 660 5742</span>');
    wa2.href = 'https://wa.me/201226605742';
    wa2.target = '_blank';
    wa2.rel = 'noopener';
    c3.appendChild(wa2);
    app.appendChild(c3);

    var foot = el('p', 'note', 'Designed by Dr. Abdelnaser Elmasry');
    app.appendChild(foot);
  }

  function section(n) {
    var s = null;
    S.forEach(function (x) { if (x.n === n) s = x; });
    if (!s) { location.hash = '#/'; return; }
    if (s.chapters.length === 1) {
      var only = s.chapters[0].num;
      try { history.replaceState(null, '', '#/c/' + only); } catch (e) { location.hash = '#/c/' + only; }
      return chapter(only);
    }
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

  /* Phone widths: wide tables become stacked blocks instead of scrolling sideways.
     Labels are attached at render time; only the CSS below 560px changes the layout. */
  function stackWideTables(root) {
    var tables = root.querySelectorAll('table');
    for (var t = 0; t < tables.length; t++) {
      var tb = tables[t];
      var rows = tb.rows;
      if (!rows || !rows.length) continue;
      var hdrRows = [];
      var i, j;
      for (i = 0; i < rows.length; i++) {
        var hasTh = false;
        for (j = 0; j < rows[i].cells.length; j++) if (rows[i].cells[j].tagName === 'TH') hasTh = true;
        if (hasTh) hdrRows.push(i);
        else break;
      }
      if (!hdrRows.length) continue;
      var hdr = {};
      var occ = {};
      var colCount = 0;
      for (var h = 0; h < hdrRows.length; h++) {
        var ri = hdrRows[h];
        var c = 0;
        for (j = 0; j < rows[ri].cells.length; j++) {
          while (occ[ri + ':' + c]) c++;
          var cell = rows[ri].cells[j];
          var cs = cell.colSpan || 1, rs = cell.rowSpan || 1;
          var txt = (cell.textContent || '').replace(/\s+/g, ' ').trim();
          for (var rr = 0; rr < rs; rr++) {
            for (var cc = 0; cc < cs; cc++) {
              occ[(ri + rr) + ':' + (c + cc)] = 1;
              hdr[(ri + rr) + ':' + (c + cc)] = txt;
            }
          }
          c += cs;
          if (c > colCount) colCount = c;
        }
      }
      if (colCount < 4) continue;
      var labels = [];
      for (j = 0; j < colCount; j++) {
        var parts = [];
        for (h = 0; h < hdrRows.length; h++) {
          var v = hdr[hdrRows[h] + ':' + j];
          if (v && parts.indexOf(v) < 0) parts.push(v);
        }
        labels[j] = parts.join(' / ');
      }
      tb.setAttribute('data-rt', '1');
      for (h = 0; h < hdrRows.length; h++) rows[hdrRows[h]].classList.add('rt-head');
      var body = {};
      for (i = 0; i < rows.length; i++) {
        if (hdrRows.indexOf(i) >= 0) continue;
        var col = 0;
        var groupRow = true;
        for (j = 0; j < rows[i].cells.length; j++) {
          if ((rows[i].cells[j].colSpan || 1) < colCount) { groupRow = false; break; }
        }
        if (groupRow) rows[i].classList.add('rt-group');
        for (j = 0; j < rows[i].cells.length; j++) {
          while (body[i + ':' + col]) col++;
          var td = rows[i].cells[j];
          var tcs = td.colSpan || 1, trs = td.rowSpan || 1;
          var lab = labels[col] || '';
          if (tcs > 1) {
            var ps = [];
            for (var k = 0; k < tcs; k++) if (labels[col + k]) ps.push(labels[col + k]);
            lab = ps.join(' / ');
          }
          if (lab) td.setAttribute('data-label', lab);
          if (j > 0) td.classList.add('rt-c');
          else if (!groupRow) td.classList.add('rt-h');
          for (var r2 = 0; r2 < trs; r2++) for (var c2 = 0; c2 < tcs; c2++) body[(i + r2) + ':' + (col + c2)] = 1;
          col += tcs;
        }
      }
    }
  }

  /* A table only becomes blocks when it genuinely cannot fit: a matrix that is a
     few pixels too wide stays a grid and scrolls inside its card instead. */
  function applyStack(root) {
    window.__cv2runs = (window.__cv2runs || 0) + 1;
    var narrow = window.matchMedia && window.matchMedia('(max-width:560px)').matches;
    var list = root.querySelectorAll('table[data-rt]');
    var i;
    for (i = 0; i < list.length; i++) list[i].classList.remove('rt'), list[i].classList.remove('rt-tight');
    if (!narrow) return;
    for (i = 0; i < list.length; i++) {
      var t = list[i];
      var box = t.closest('.cv2x') || t.parentElement;
      var avail = box ? box.clientWidth : 0;
      if (!avail || !t.scrollWidth) continue;
      var ratio = t.scrollWidth / avail;
      if (ratio > 1.25) t.classList.add('rt');
      else if (ratio > 1.02) t.classList.add('rt-tight');
    }
  }

  if (!window.__cv2rt) {
    window.__cv2rt = 1;
    var cv2t = null;
    var cv2kick = function () {
      clearTimeout(cv2t);
      cv2t = setTimeout(function () {
        applyStack(document);
        setTimeout(function () { applyStack(document); }, 150);
        setTimeout(function () { applyStack(document); }, 500);
      }, 60);
    };
    window.addEventListener('resize', cv2kick);
    window.addEventListener('hashchange', cv2kick);
    try { new MutationObserver(cv2kick).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
    cv2kick();
  }

  function tablesCard(rec) {
    var c = el('div', 'card');
    c.appendChild(el('h2', null, 'Tables & Charts'));
    var v2 = rec.tables && window.CHARTS_V2 && window.CHARTS_V2[rec.tables];
    if (v2) {
      var sid = 'cv2s-' + rec.tables;
      if (!document.getElementById(sid)) {
        var stl = document.createElement('style');
        stl.id = sid;
        stl.textContent = v2.css;
        document.head.appendChild(stl);
      }
      v2.items.forEach(function (it) {
        var bb = el('div', 'tbl');
        bb.innerHTML = '<div class="cv2x">' + it.html + '</div>';
        stackWideTables(bb);
        c.appendChild(bb);
      });
      return c;
    }
    var items = rec.tables && window[rec.tables];
    if (!items || !items.length) { c.appendChild(el('p', null, 'Not built yet.')); return c; }
    items.forEach(function (it) {
      var b = el('div', 'tbl');
      b.appendChild(el('h3', null, esc(it.t)));
      if (it.keys && it.keys.length) {
        var kb = el('div', 'figkeys');
        kb.appendChild(el('div', 'kh', 'Numbers that change the decision'));
        var kul = el('ul', 'figlist');
        it.keys.forEach(function (x) { kul.appendChild(el('li', null, esc(x))); });
        kb.appendChild(kul);
        b.appendChild(kb);
      }
      if (it.head && it.rows) {
        var w = el('div', 'tw');
        var t = el('table', 'tt');
        var thead = el('thead');
        var tr = el('tr');
        it.head.forEach(function (h) { tr.appendChild(el('th', null, esc(h))); });
        thead.appendChild(tr);
        t.appendChild(thead);
        var tb = el('tbody');
        it.rows.forEach(function (r) {
          var x = el('tr');
          r.forEach(function (cell) { x.appendChild(el('td', null, esc(cell))); });
          tb.appendChild(x);
        });
        t.appendChild(tb);
        w.appendChild(t);
        b.appendChild(w);
      }
      if (it.steps) {
        var ol = el('ol', 'figsteps');
        it.steps.forEach(function (st) {
          var li = el('li');
          li.appendChild(el('div', 'figh', esc(st.h)));
          var ul = el('ul', 'figlist');
          (st.items || []).forEach(function (x) { ul.appendChild(el('li', null, esc(x))); });
          li.appendChild(ul);
          ol.appendChild(li);
        });
        b.appendChild(ol);
      }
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

  function menuBtn(label, sub, href, pages, part) {
    var b = el('button', 'scard');
    b.type = 'button';
    if (part) {
      var ic = el('div', 'ticon');
      ic.innerHTML = PART_ICONS[part] || PART_ICONS.summary;
      b.appendChild(ic);
    }
    var body = el('div', 'body');
    var h = el('h3', null, esc(label));
    if (pages) h.appendChild(starEl(pages));
    body.appendChild(h);
    if (sub) body.appendChild(el('span', 'sub', sub));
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
    case: 'Patient-decision case',
    tables: 'Tables & Charts'
  };

  function parts(rec, num) {
    var out = [];
    if (window.SUMMARIES && window.SUMMARIES[num]) out.push(['summary', 'Mind map and condensed summary']);
    if (rec.voice) out.push(['voice', rec.dur ? 'Recorded voice, ' + rec.dur : 'Recorded voice']);
    var v2t = rec.tables && window.CHARTS_V2 && window.CHARTS_V2[rec.tables];
    if (v2t) out.push(['tables', v2t.items.length + ' tables and figures']);
    else if (rec.tables && window[rec.tables]) out.push(['tables', window[rec.tables].length + ' tables and figures']);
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
    var soloSection = f.section.chapters.length === 1;
    var back = el('button', 'back', soloSection ? 'All sections' : 'Back');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = soloSection ? '#/' : ('#/s/' + f.section.n); });
    head.appendChild(back);
    head.appendChild(el('h1', null, 'Chapter ' + num));
    app.appendChild(head);

    var t = el('div', 'card');
    t.appendChild(el('h2', null, esc(f.chapter.title)));
    t.appendChild(el('p', null, esc(f.section.title) + ' \u00B7 Chapter ' + num));
    app.appendChild(t);

    var rec = C[num] || {};
    var pick = el('div', 'pick tiles');
    var list = parts(rec, num);
    list.forEach(function (p) {
      pick.appendChild(menuBtn(PART_TITLES[p[0]], p[1], '#/c/' + num + '/' + p[0], rec.star ? mergedPages(rec, p[0]) : null, p[0]));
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

    if (part === 'summary' || part === 'voice') markPart(num, part);
    if (part === 'summary') { summaryCards(num).forEach(function (x) { app.appendChild(x); }); return; }
    if (part === 'voice') app.appendChild(voiceCard(rec, num));
    else if (part === 'defs') app.appendChild(defsCard(rec));
    else if (part === 'recall') app.appendChild(recallCard(rec));
    else if (part === 'tables') app.appendChild(tablesCard(rec));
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
      ? nums.length + ' chapter' + (nums.length === 1 ? '' : 's') + ' with activity. The record below is saved under this code.'
      : 'Nothing recorded yet under this code. Listening to a chapter\u2019s voice, opening its summary or answering its MCQs will show here.'));
    c0.appendChild(el('p', null, 'This code is tied to this device. To use it on another phone or tablet, ask Dr. Abdelnaser Elmasry to release it.'));
    app.appendChild(c0);

    nums.forEach(function (n) {
      var c = p.chapters[n];
      var f = findChapter(n);
      var card = el('div', 'card');
      card.appendChild(el('h2', null, 'Chapter ' + n + (f ? ' · ' + esc(f.chapter.title) : '')));
      var pts = Object.keys(c.parts || {});
      var line = pts.length ? pts.map(function (k) { return (PART_TITLES[k] || k).toLowerCase() + ' × ' + c.parts[k]; }).join(' · ') : 'answered, nothing else opened yet';
      if (pts.length || (c.mcq && c.mcq.total)) card.appendChild(el('p', null, line));
      if (c.mcq && c.mcq.total) card.appendChild(el('p', null, 'MCQs: ' + c.mcq.right + ' right of ' + c.mcq.total + (c.mcq.rounds > 1 ? ' over ' + c.mcq.rounds + ' rounds' : '')));
      card.appendChild(el('p', null, 'Last activity ' + String(c.last || c.first || '').slice(0, 10)));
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


  var PART_ICONS = {
    summary: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="2.6"/><circle cx="4.8" cy="5.6" r="1.8"/><circle cx="4.8" cy="18.4" r="1.8"/><circle cx="19.2" cy="12" r="1.8"/><path d="M6.4 6.6 9.7 10.4M6.4 17.4 9.7 13.6M14.6 12h2.8"/></svg>',
    voice: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 12h1.6"/><path d="M7.4 7.6v8.8"/><path d="M11.6 4.6v14.8"/><path d="M15.8 8.4v7.2"/><path d="M20 10.8h1.2"/></svg>',
    recall: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4.6" y="6.8" width="10.6" height="13" rx="2"/><path d="M8 4.6h9.2a2.2 2.2 0 0 1 2.2 2.2v10.4"/><path d="M10.2 11.4a1.6 1.6 0 1 1 2.2 1.5c-.5.2-.7.6-.7 1.1"/><path d="M11.7 16.6h.01"/></svg>',
    defs: '<svg viewBox="0 0 24 24" fill="none"><text x="12" y="16.4" text-anchor="middle" font-family="Georgia,serif" font-size="12.5" fill="currentColor">Aa</text></svg>',
    mcqs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.4 6.6l1.7 1.7 3-3.2"/><path d="M12.4 7h7.2"/><path d="M4.4 13.1l1.7 1.7 3-3.2"/><path d="M12.4 13.5h7.2"/><path d="M4.4 19.6l1.7 1.7 3-3.2"/><path d="M12.4 20h7.2"/></svg>',
    case: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.9" cy="3.4" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.1" cy="3.4" r="1.1" fill="currentColor" stroke="none"/><path d="M5.9 4.2v5.4a4.1 4.1 0 0 0 8.2 0V4.2"/><path d="M10 13.6v1.5a4.1 4.1 0 0 0 8.2 0v-1.5"/><circle cx="18.1" cy="11.4" r="2.2"/></svg>',
    tables: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.6" y="5" width="16.8" height="14" rx="2"/><path d="M3.6 10h16.8M9.6 10v9M15 10v9"/></svg>'
  };

  // Tilt: the whole chapter grid shifts a few pixels with the phone's orientation.
  // Armed by the first tap anywhere, because iOS only grants motion access on a gesture.
  var tiltArmed = false, tiltOn = false;
  function setupTilt() {
    if (tiltArmed) return;
    tiltArmed = true;
    if (!('DeviceOrientationEvent' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var root = document.documentElement;
    var cur = { x: 0, y: 0 }, target = { x: 0, y: 0 }, running = false;
    function frame() {
      cur.x += (target.x - cur.x) * 0.2;
      cur.y += (target.y - cur.y) * 0.2;
      root.style.setProperty('--tx', Math.round(cur.x) + 'px');
      root.style.setProperty('--ty', Math.round(cur.y) + 'px');
      if (Math.abs(target.x - cur.x) < 0.06 && Math.abs(target.y - cur.y) < 0.06) { running = false; return; }
      requestAnimationFrame(frame);
    }
    function onOrient(e) {
      if (e.beta == null || e.gamma == null) return;
      target.x = Math.max(-4, Math.min(4, (e.gamma / 45) * 4));
      target.y = Math.max(-4, Math.min(4, ((e.beta - 45) / 45) * 4));
      if (!running) { running = true; requestAnimationFrame(frame); }
    }
    function start() {
      if (tiltOn) return;
      tiltOn = true;
      window.addEventListener('deviceorientation', onOrient, true);
    }
    if (typeof DeviceOrientationEvent.requestPermission === 'function') {
      var ask = function () {
        document.removeEventListener('pointerdown', ask, true);
        document.removeEventListener('touchend', ask, true);
        try {
          var r = DeviceOrientationEvent.requestPermission();
          if (r && typeof r.then === 'function') r.then(function (a) { if (a === 'granted') start(); }).catch(function () {});
        } catch (err) {}
      };
      document.addEventListener('pointerdown', ask, true);
      document.addEventListener('touchend', ask, true);
    } else {
      start();
    }
  }

  // ---- Chapter order, used by search and by the revision list ----
  function nightOrder() {
    var out = [];
    S.forEach(function (s) { s.chapters.forEach(function (c) { out.push(c); }); });
    return out;
  }
  // ---- Search across everything the app holds, built locally so it works offline ----
  var SIDX = null;
  function stripTags(h) {
    return String(h || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&middot;/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function buildIndex() {
    if (SIDX) return SIDX;
    SIDX = [];
    var add = function (num, title, part, partTitle, text) {
      text = stripTags(text);
      if (text) SIDX.push({ num: num, title: title, part: part, partTitle: partTitle, text: text });
    };
    nightOrder().forEach(function (c) {
      var rec = C[c.num] || {};
      var sm = window.SUMMARIES && window.SUMMARIES[c.num];
      if (sm) {
        var bits = [];
        if (sm.map) {
          bits.push(sm.map.c || '');
          (sm.map.b || []).forEach(function (b) { bits.push((b.t || '') + '. ' + (b.l || []).join('. ')); });
        }
        (sm.blocks || []).forEach(function (bl) {
          bits.push(bl.h || '');
          (bl.flow || []).forEach(function (x) { bits.push(x); });
          (bl.groups || []).forEach(function (g) { bits.push((g.t || '') + ': ' + (g.chips || []).join(', ')); });
        });
        add(c.num, c.title, 'summary', 'Summary', bits.join('. '));
      }
      var each = function (key, part, partTitle, fn) {
        var arr = key && window[key];
        if (arr && arr.length) add(c.num, c.title, part, partTitle, arr.map(fn).join('. '));
      };
      each(rec.defs, 'defs', 'Definitions', function (d) { return (d.term || '') + ': ' + (d.text || ''); });
      each(rec.recall, 'recall', 'Recall questions', function (d) { return (d.q || '') + ' ' + (d.a || ''); });
      each(rec.mcqs, 'mcqs', 'MCQs', function (d) { return (d.q || '') + ' ' + ((d.o || []).join(' ')) + ' ' + (d.why || ''); });
      each(rec.case, 'case', 'Patient case', function (d) { return (d.q || '') + ' ' + (d.t || '') + ' ' + (d.why || ''); });
      if (rec.tables && window.CHARTS_V2 && window.CHARTS_V2[rec.tables]) {
        add(c.num, c.title, 'tables', 'Tables & Charts', window.CHARTS_V2[rec.tables].items.map(function (i) { return i.html; }).join(' '));
      }
      if (window.REV && window.REV[c.num]) add(c.num, c.title, 'rev', 'Exam night revision', window.REV[c.num].html);
    });
    return SIDX;
  }
  function searchRun(q) {
    q = String(q || '').trim().toLowerCase();
    if (q.length < 2) return [];
    var words = q.split(/\s+/).filter(Boolean);
    var out = [];
    buildIndex().forEach(function (e) {
      var t = e.text.toLowerCase();
      var hit = true;
      for (var i = 0; i < words.length; i++) { if (t.indexOf(words[i]) < 0) { hit = false; break; } }
      if (!hit) return;
      var at = t.indexOf(words[0]);
      var start = Math.max(0, at - 55);
      var snip = e.text.slice(start, start + 150);
      out.push({ e: e, snip: (start > 0 ? '\u2026 ' : '') + snip + (start + 150 < e.text.length ? ' \u2026' : '') });
    });
    return out;
  }
  function scopeGet() { try { return localStorage.getItem('icu-scope') || 'chapters'; } catch (e) { return 'chapters'; } }
  function scopeSet(v) { try { localStorage.setItem('icu-scope', v); } catch (e) {} }
  function renderResults(q, host, scope, page) {
    host.innerHTML = '';
    if (scope === 'page') {
      if (!q || q.length < 2) return;
      var low0 = q.toLowerCase(), hits0 = [];
      if (page && page.type === 'sheet') {
        var rr = (window.REV && window.REV[page.num]) || null;
        if (rr) {
          var txt = rr.html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
          var idx = txt.toLowerCase().indexOf(low0);
          while (idx >= 0 && hits0.length < 20) {
            hits0.push(txt.slice(Math.max(0, idx - 45), idx + 110).trim());
            idx = txt.toLowerCase().indexOf(low0, idx + 1);
          }
        }
        if (!hits0.length) { host.appendChild(el('p', 'sub', 'Nothing on this sheet matches that.')); return; }
        hits0.forEach(function (h) {
          var d = el('div', 'card'); d.appendChild(el('p', 'sub', '\u2026 ' + h + ' \u2026')); host.appendChild(d);
        });
        return;
      }
      buildIndex().forEach(function (e) {
        if (e.part !== 'rev') return;
        if (e.text.toLowerCase().indexOf(low0) < 0) return;
        var at = e.text.toLowerCase().indexOf(low0);
        hits0.push({ num: e.num, title: e.title, snip: '\u2026 ' + e.text.slice(Math.max(0, at - 45), at + 110) + ' \u2026' });
      });
      if (!hits0.length) { host.appendChild(el('p', 'sub', 'No exam-night sheet carries that word.')); return; }
      hits0.slice(0, 40).forEach(function (h) {
        var b = el('button', 'scard');
        b.type = 'button';
        b.appendChild(el('span', 'n', String(h.num)));
        var body = el('div', 'body');
        body.appendChild(el('h3', null, esc(h.title)));
        body.appendChild(el('span', 'sub', h.snip));
        b.appendChild(body);
        b.addEventListener('click', function () { location.hash = '#/rev/' + h.num; });
        host.appendChild(b);
      });
      return;
    }
    if (scope === 'chapters') {
      if (!q || q.length < 2) return;
      var low = q.toLowerCase(), hits = [];
      S.forEach(function (sec) {
        if ((sec.title || '').toLowerCase().indexOf(low) >= 0) hits.push({ num: sec.chapters[0].num, title: sec.title, sub: 'Section', go: '#/s/' + sec.n });
        sec.chapters.forEach(function (c) {
          if ((c.title || '').toLowerCase().indexOf(low) >= 0) hits.push({ num: c.num, title: c.title, sub: sec.title, go: '#/c/' + c.num });
        });
      });
      if (!hits.length) { host.appendChild(el('p', 'sub', 'No chapter or section title carries that word.')); return; }
      hits.forEach(function (h) {
        var b = el('button', 'scard');
        b.type = 'button';
        b.appendChild(el('span', 'n', String(h.num)));
        var body = el('div', 'body');
        body.appendChild(el('h3', null, esc(h.title)));
        body.appendChild(el('span', 'sub', esc(h.sub)));
        b.appendChild(body);
        b.addEventListener('click', function () { location.hash = h.go; });
        host.appendChild(b);
      });
      return;
    }
    var res = searchRun(q);
    if (!q || q.length < 2) return;
    if (!res.length) { host.appendChild(el('p', 'sub', 'Nothing matched that word.')); return; }
    res.slice(0, 60).forEach(function (r) {
      var b = el('button', 'scard');
      b.type = 'button';
      b.appendChild(el('span', 'n', String(r.e.num)));
      var body = el('div', 'body');
      body.appendChild(el('h3', null, esc(r.e.title)));
      body.appendChild(el('span', 'sub', r.e.partTitle));
      body.appendChild(el('span', 'sub', r.snip));
      b.appendChild(body);
      b.addEventListener('click', function () {
        location.hash = (r.e.part === 'rev') ? ('#/rev/' + r.e.num) : ('#/c/' + r.e.num + '/' + r.e.part);
      });
      host.appendChild(b);
    });
  }
  function searchField(placeholder, host, hide, opts) {
    opts = opts || {};
    var defScope = opts.def || 'chapters';
    var pageCtx = opts.page || null;
    if (!document.getElementById('searchcss')) {
      var sc = document.createElement('style');
      sc.id = 'searchcss';
      sc.textContent = '.searchrow{display:flex;gap:8px;align-items:center}.searchrow input{flex:1;min-width:0}.searchrow .scopesel{font-size:13.5px;padding:10px 4px;border-radius:12px;border:2px solid #1F5C4A;background:#FFFFFF;color:#14332A;font-family:inherit;max-width:44%}';
      document.head.appendChild(sc);
    }
    host.className = 'searchhost';
    host.innerHTML = '';
    var c = el('div', 'card');
    var inp = document.createElement('input');
    inp.className = 'codeinput';
    inp.type = 'search';
    inp.placeholder = placeholder;
    inp.autocomplete = 'off';
    inp.spellcheck = false;
    var sw = el('div', 'searchrow');
    sw.appendChild(inp);
    var sel = document.createElement('select');
    sel.className = 'scopesel';
    sel.setAttribute('aria-label', 'Search scope');
    sel.innerHTML = '<option value="page">This page</option><option value="chapters">Chapters</option><option value="all">Everything</option>';
    sel.value = defScope;
    sel.addEventListener('change', function () { scopeSet(sel.value); inp.dispatchEvent(new Event('input')); });
    sw.appendChild(sel);
    c.appendChild(sw);
    inp.addEventListener('input', function () {
      var q = inp.value.trim();
      if (q.length < 2) {
        host.innerHTML = '';
        (hide || []).forEach(function (x) { if (x) x.style.display = ''; });
        return;
      }
      (hide || []).forEach(function (x) { if (x) x.style.display = 'none'; });
      renderResults(q, host, sel.value, pageCtx);
    });
    c.searchInput = inp;
    return c;
  }
  function searchPage() {
    app.innerHTML = '';
    var head = el('div', 'head');
    var back = el('button', 'back', 'Home');
    back.type = 'button';
    back.addEventListener('click', function () { location.hash = '#/'; });
    head.appendChild(back);
    head.appendChild(el('h1', null, 'Search'));
    app.appendChild(head);
    var host = el('div', 'pick');
    var box = searchField('Type a word - it searches summaries, definitions, recall questions, MCQs, cases, tables and the exam-night pages', host, []);
    app.appendChild(box);
    app.appendChild(host);
    setTimeout(function () { try { box.searchInput.focus(); } catch (e) {} }, 60);
  }

  function route() {
    var h = location.hash || '#/';
    if (h === '#/about') return about();
    if (h === '#/aboutme') return aboutme();
    if (h === '#/rev') return revList();
    var rm = h.match(/^#\/rev\/(\d+)$/);
    if (rm) return revPage(Number(rm[1]));
    if (h === '#/search') return searchPage();
    if (h === '#/me') return progressPage();
    if (h === '#/admin') { if (!isAdmin) return home(); return adminPanel(); }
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
  setupTilt();
  verifyOnOpen();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (r) { r.update(); }).catch(function () {});
    });
  }
})();
