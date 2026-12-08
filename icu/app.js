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
    if (lines && lines.length) {
      var det = document.createElement('details');
      det.className = 'transcript';
      var sum = document.createElement('summary');
      sum.textContent = 'Transcript, ' + lines.length + ' lines';
      det.appendChild(sum);
      var ol = document.createElement('ol');
      lines.forEach(function (t) {
        var li = document.createElement('li');
        li.textContent = t;
        ol.appendChild(li);
      });
      det.appendChild(ol);
      c.appendChild(det);
    }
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

    ['Recall questions', 'Definitions', 'MCQs'].forEach(function (title) {
      var c = el('div', 'card');
      c.appendChild(el('h2', null, title));
      c.appendChild(el('p', null, 'Not built yet.'));
      app.appendChild(c);
    });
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
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
