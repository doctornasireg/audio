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

