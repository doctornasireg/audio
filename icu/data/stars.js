/* The star is computed, never typed by hand.
   A chapter shows a star only when every page in its declared lists is a page from his own
   uploads and the chapter's content is complete. scripts/build-stars.mjs produces the table;
   this file applies it in the app. scripts/star-exceptions.json holds hand-checked exceptions. */
(function () {
  var up = {};
  (window.UPLOADED_PAGES || []).forEach(function (p) { up[p] = true; });
  var EXC = window.STAR_EXCEPTIONS || {};
  Object.keys(window.CONTENT || {}).forEach(function (k) {
    var c = window.CONTENT[k], pages = {}, missing = [];
    ['defs', 'recall', 'mcqs'].forEach(function (s) {
      ((c.merged && c.merged[s]) || []).forEach(function (p) { pages[p] = true; });
    });
    var keys = Object.keys(pages);
    keys.forEach(function (p) { if (!up[p]) missing.push(Number(p)); });
    var has = function (n) { return Array.isArray(window[n]) && window[n].length > 0; };
    var contentOk = !!(c.voice && c.dur && c.case && has(c.defs) && has(c.recall) && has(c.mcqs) && keys.length);
    c.star = (missing.length === 0 && contentOk) || !!EXC[k];
    c.starMissing = missing.sort(function (a, b) { return a - b; });
  });
})();
