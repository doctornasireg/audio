(function () {
  var app = document.getElementById('app');
  var S = window.SECTIONS || [];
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
  // A part is starred when it carries material merged in from the old book.
  // rec.merged = { voice: [old book pages], defs: [...], recall: [...], mcqs: [...], case: [...] }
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
    s.title = pages && pages.length ? 'Merged with the old book, page ' + pages.join(', ') : 'Merged with the old book';
    return s;
  }

  // An item that came from the older edition carries its own label, so a dose or a regimen
  // is never read as the current recommendation.
  function oldTag() {
    var t = el('span', 'oldtag', 'Older edition');
    t.title = 'Older edition: kept as an addition, not the 3rd edition recommendation';
    return t;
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
    var pick = el('div', 'pick');
    S.forEach(function (s) {
      pick.appendChild(pickCard(s.n, s.title, s.chapters.length + (s.chapters.length === 1 ? ' chapter' : ' chapters'), '#/s/' + s.n));
    });
    app.appendChild(pick);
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
      var card = pickCard(c.num, c.title, rec.voice ? 'Voice explanation ready' : 'Not built yet', '#/c/' + c.num);
      if (mergedParts(rec).length) card.querySelector('h3').appendChild(starEl(null));
      pick.appendChild(card);
    });
    app.appendChild(pick);
  }

  function playerEl(rec) {
    var a = document.createElement('audio');
    a.controls = true;
    a.preload = 'metadata';
    a.src = rec.voice;
    a.style.width = '100%';
    return a;
  }

  function voiceCard(rec) {
    var c = el('div', 'card');
    c.appendChild(playerEl(rec));
    c.appendChild(el('p', null, rec.dur ? 'Recorded voice explanation, ' + rec.dur + '.' : 'Recorded voice explanation.'));
    var pages = mergedPages(rec, 'voice');
    if (pages) {
      var n = el('p', 'note', 'Part of this recording is older-edition material, kept as an addition and not the 3rd edition recommendation: old book p. ' + pages.join(', ') + '.');
      n.appendChild(oldTag());
      c.appendChild(n);
    }
    return c;
  }

  function caseCard(rec) {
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
      var cq = el('div', 'rq', esc(st.q));
      if (st.old) cq.appendChild(oldTag());
      b.appendChild(cq);
      var note = el('div', 'why', '');
      note.style.display = 'none';
      st.o.forEach(function (opt) {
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
      if (d.old) b.appendChild(oldTag());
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
      var rq = el('div', 'rq', (i + 1) + '. ' + esc(r.q));
      if (r.old) rq.appendChild(oldTag());
      b.appendChild(rq);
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

  function mcqsCard(rec) {
    var c = el('div', 'card');
    c.appendChild(el('h2', null, 'MCQs'));
    var items = rec.mcqs && window[rec.mcqs];
    if (!items || !items.length) { c.appendChild(el('p', null, 'Not built yet.')); return c; }
    items.forEach(function (m, i) {
      var b = el('div', 'mcq');
      var mq = el('div', 'rq', (i + 1) + '. ' + esc(m.q));
      if (m.old) mq.appendChild(oldTag());
      b.appendChild(mq);
      var why = el('div', 'why', esc(m.why || ''));
      why.style.display = 'none';
      m.o.forEach(function (opt, k) {
        var o = el('button', 'opt', esc(opt));
        o.type = 'button';
        o.addEventListener('click', function () {
          if (b.getAttribute('data-done')) return;
          b.setAttribute('data-done', '1');
          var kids = b.querySelectorAll('.opt');
          for (var n = 0; n < kids.length; n++) {
            kids[n].disabled = true;
            if (n === m.a) kids[n].classList.add('ok');
          }
          if (k !== m.a) o.classList.add('no');
          why.style.display = 'block';
        });
        b.appendChild(o);
      });
      b.appendChild(why);
      c.appendChild(b);
    });
    return c;
  }

  function menuBtn(label, sub, href, pages) {
    var b = el('button', 'scard');
    b.type = 'button';
    var body = el('div', 'body');
    var h = el('h3', null, esc(label));
    if (pages) h.appendChild(starEl(pages));
    body.appendChild(h);
    if (sub) body.appendChild(el('span', 'sub', sub + (pages ? ' \u00B7 old book p. ' + pages.join(', ') : '')));
    b.appendChild(body);
    b.appendChild(el('span', 'chev', '\u203A'));
    b.addEventListener('click', function () { location.hash = href; });
    return b;
  }

  var PART_TITLES = {
    voice: 'Voice explanation',
    defs: 'Definitions',
    recall: 'Recall questions',
    mcqs: 'MCQs',
    case: 'Patient-decision case'
  };

  function parts(rec) {
    var out = [];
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

    var rec = C[num] || {};
    var pick = el('div', 'pick');
    var list = parts(rec);
    list.forEach(function (p) {
      pick.appendChild(menuBtn(PART_TITLES[p[0]], p[1], '#/c/' + num + '/' + p[0], mergedPages(rec, p[0])));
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

    if (part === 'voice') app.appendChild(voiceCard(rec));
    else if (part === 'defs') app.appendChild(defsCard(rec));
    else if (part === 'recall') app.appendChild(recallCard(rec));
    else if (part === 'mcqs') app.appendChild(mcqsCard(rec));
    else app.appendChild(caseCard(rec));
  }

  function route() {
    var h = location.hash || '#/';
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
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (r) { r.update(); }).catch(function () {});
    });
  }
})();
