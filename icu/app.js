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

  function home() {
    app.innerHTML = '';
    app.appendChild(header(total + ' chapters in ' + S.length + ' sections'));
    var intro = el('div', 'card');
    intro.appendChild(el('h2', null, 'Critical care, chapter by chapter'));
    intro.appendChild(el('p', null, 'Every chapter opens to its voice explanation, recall questions, definitions, and MCQs.'));
    app.appendChild(intro);

    var list = el('div', 'list');
    S.forEach(function (s) {
      var b = el('button', 'row');
      b.type = 'button';
      b.appendChild(el('div', 'num', String(s.n)));
      var body = el('div', 'body');
      body.appendChild(el('strong', null, esc(s.title)));
      body.appendChild(el('span', null, s.chapters.length + (s.chapters.length === 1 ? ' chapter' : ' chapters')));
      b.appendChild(body);
      b.appendChild(el('div', 'go', '\u203A'));
      b.addEventListener('click', function () { location.hash = '#/s/' + s.n; });
      list.appendChild(b);
    });
    app.appendChild(list);
    app.appendChild(el('p', 'foot', 'ICU for Study'));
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

    var list = el('div', 'list');
    s.chapters.forEach(function (c) {
      var b = el('button', 'row');
      b.type = 'button';
      b.appendChild(el('div', 'num', String(c.num)));
      var body = el('div', 'body');
      body.appendChild(el('strong', null, esc(c.title)));
      var rec = C[c.num] || {};
      var state = rec.voice ? 'Voice explanation ready' : 'Not built yet';
      body.appendChild(el('span', null, 'Chapter ' + c.num + ' \u00B7 ' + state));
      b.appendChild(body);
      b.appendChild(el('div', 'go', '\u203A'));
      b.addEventListener('click', function () { location.hash = '#/c/' + c.num; });
      list.appendChild(b);
    });
    app.appendChild(list);
  }

  function voiceCard(num, rec) {
    var c = el('div', 'card');
    c.appendChild(el('h2', null, 'Voice explanation'));
    if (!rec.voice) {
      c.appendChild(el('p', null, 'The voice explanation is not recorded yet.'));
      return c;
    }
    var a = document.createElement('audio');
    a.controls = true;
    a.preload = 'metadata';
    a.src = rec.voice;
    a.style.width = '100%';
    c.appendChild(a);

    var lines = rec.lines && window[rec.lines];
    var timing = rec.timing && window[rec.timing];
    if (!lines || !lines.length) return c;

    if (!timing) {
      var det = document.createElement('details');
      det.className = 'transcript';
      var sum = document.createElement('summary');
      sum.textContent = 'Transcript, ' + lines.length + ' lines';
      det.appendChild(sum);
      var ol0 = document.createElement('ol');
      lines.forEach(function (t) { var li = document.createElement('li'); li.textContent = t; ol0.appendChild(li); });
      det.appendChild(ol0);
      c.appendChild(det);
      return c;
    }

    var wrap = el('div', 'transcript');
    wrap.appendChild(el('div', 'thead', 'Transcript, ' + lines.length + ' lines. Tap a line to jump to it.'));
    var ol = document.createElement('ol');
    var items = [];
    lines.forEach(function (t, i) {
      var li = document.createElement('li');
      li.textContent = t;
      li.className = 'tline';
      li.addEventListener('click', function () {
        if (timing.lines[i]) { a.currentTime = timing.lines[i].s; a.play(); }
      });
      items.push(li);
      ol.appendChild(li);
    });
    wrap.appendChild(ol);
    c.appendChild(wrap);

    var cur = -1;
    a.addEventListener('timeupdate', function () {
      var t = a.currentTime, k = -1;
      for (var i = 0; i < timing.lines.length; i++) {
        if (t >= timing.lines[i].s && t < timing.lines[i].e) { k = i; break; }
      }
      if (k === cur) return;
      if (cur > -1 && items[cur]) items[cur].classList.remove('cur');
      cur = k;
      if (cur > -1 && items[cur]) {
        items[cur].classList.add('cur');
        var r = items[cur].getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight) {
          items[cur].scrollIntoView({ block: 'center', behavior: 'smooth' });
        }
      }
    });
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
      b.appendChild(el('div', 'rq', esc(st.q)));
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

  function mcqsCard(rec) {
    var c = el('div', 'card');
    c.appendChild(el('h2', null, 'MCQs'));
    var items = rec.mcqs && window[rec.mcqs];
    if (!items || !items.length) { c.appendChild(el('p', null, 'Not built yet.')); return c; }
    items.forEach(function (m, i) {
      var b = el('div', 'mcq');
      b.appendChild(el('div', 'rq', (i + 1) + '. ' + esc(m.q)));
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
    app.appendChild(voiceCard(num, rec));
    app.appendChild(defsCard(rec));
    app.appendChild(recallCard(rec));
    app.appendChild(mcqsCard(rec));
    app.appendChild(caseCard(rec));
    app.appendChild(el('p', 'foot', 'ICU for Study'));
  }

  function route() {
    var h = location.hash || '#/';
    var m = h.match(/^#\/s\/(\d+)$/);
    if (m) return section(Number(m[1]));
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
