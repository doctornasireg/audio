import { buildScene, renderGL } from './lib/gl.js';
import { renderScene, renderFilm } from './lib/scene.js';
import { direct } from './lib/director.js';
import { saveFilm, listFilms, getFilm, deleteFilm } from './lib/history.js';
import { splitSegments, translateToEnglish, splitBeats, imagePrompt, pictureFor } from './lib/engine.js';
import { synthMp3, decodeMp3 } from './lib/tts.js';
import { renderMp4, mixAudio } from './lib/render.js';
import { applyOrder } from './lib/orders.js';

const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- mode switch ---------- */
const panels = { cine: $('cine'), scenes: $('scenes') };
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('on', t === tab));
    const m = tab.dataset.mode;
    panels.cine.classList.toggle('hidden', m !== 'cine');
    panels.scenes.classList.toggle('hidden', m !== 'scenes');
    $('result-card').classList.add('hidden');
    $('stage-card').classList.add('hidden');
  });
});

/* ---------- cinematic mode ---------- */
const state = {
  img1: null,
  img2: null,
  color: 'gold',
  style: 'light',
  camera: 'push',
  duration: 6,
  busy: false,
  url: null,
};

function renderSwatches() {
  const box = $('swatches');
  box.innerHTML = '';
  const dots = { gold: '#f7d774' };
  ['gold'].forEach((n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'sw' + (n === state.color ? ' on' : '');
    b.style.background = dots[n] || '#f7d774';
    b.title = n;
    b.addEventListener('click', () => {
      state.color = n;
      renderSwatches();
    });
    box.appendChild(b);
  });
}
renderSwatches();

/* ---------- duration: free field, honest estimate ---------- */
const DUR_MAX = 180;          // hard ceiling: past this the in-memory encode outgrows a phone
const DUR_WARN = 60;          // from here the page warns about time and memory
const MB_PER_SEC = 0.67;      // measured from a real render at the current quality

const AR_D = '٠١٢٣٤٥٦٧٨٩';
const AR_P = '۰۱۲۳۴۵۶۷۸۹';
// western digits on purpose: Arabic-Indic ٥ reads like a zero, and a scene count is not the place to argue about it
const arNum = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 });
const arDec = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 1 });
function arPlural(n, one, two, few, many) {
  const v = Math.round(Number(n) || 0);
  if (v === 0) return many.replace('%n', '0');
  if (v === 1) return one;
  if (v === 2) return two;
  if (v >= 3 && v <= 10) return few.replace('%n', String(v));
  return many.replace('%n', String(v));
}
const arScenes = (n) => arPlural(n, 'مشهد واحد', 'مشهدان', '%n مشاهد', '%n مشهدًا');
const arSeconds = (n) => arPlural(n, 'ثانية واحدة', 'ثانيتان', '%n ثواني', '%n ثانية');
const arMinutes = (n) => arPlural(n, 'دقيقة واحدة', 'دقيقتان', '%n دقايق', '%n دقيقة');
const arFilms = (n) => arPlural(n, 'فيلم واحد', 'فيلمان', '%n أفلام', '%n فيلم');
function normDigits(s) {
  return String(s)
    .replace(/[٠-٩]/g, (d) => String(AR_D.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(AR_P.indexOf(d)));
}
function readDur() {
  const raw = normDigits(($('dur').value || '').trim()).replace(/[^\d.]/g, '');
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : null;
}
function fmtDur(sec) {
  const s = Math.max(0, Math.round(sec));
  if (s < 60) return arSeconds(s);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return arMinutes(m) + (r ? ' و' + arSeconds(r) : '');
}
function msPerFrame() {
  try {
    const v = Number(localStorage.getItem('scene-ms-frame'));
    return v > 0 ? v : null;
  } catch (e) { return null; }
}
function updateEst() {
  const d = readDur();
  const est = $('est');
  const warn = $('warn');
  if (d === null || d <= 0) {
    est.textContent = 'اكتب المدة بالثواني، أي رقم.';
    warn.classList.add('hidden');
    return;
  }
  const frames = Math.ceil(d * 30);
  const mb = Math.round(d * MB_PER_SEC);
  const measured = msPerFrame();
  let timeTxt;
  if (measured) {
    const t = (frames * measured) / 1000;
    timeTxt = 'التصيير على جهازك حوالي ' + fmtDur(t * 0.85) + ' لـ ' + fmtDur(t * 1.25);
  } else {
    timeTxt = 'التصيير ممكن ياخد ' + fmtDur(frames * 0.08) + ' لـ ' + fmtDur(frames * 0.30) + '، حسب سرعة الموبايل';
  }
  est.textContent = fmtDur(d) + ' · ' + arNum(frames) + ' فريم · الحجم المتوقع حوالي ' + arNum(mb) + ' ميجا · ' + timeTxt;
  if (d > DUR_MAX) {
    warn.textContent = 'أقصى مدة ٣ دقايق (١٨٠ ثانية). فوق كده الفيديو بيكبر أكتر من ذاكرة الموبايل والتصيير بيفشل في النص. اقسمه لمشاهد.';
    warn.classList.remove('hidden');
  } else if (d > DUR_WARN) {
    warn.textContent = 'مدة طويلة: سيب الصفحة مفتوحة على الشاشة لحد ما يخلص. لو قفلت التاب أو خرجت من البراوزر التصيير بيقف.';
    warn.classList.remove('hidden');
  } else {
    warn.classList.add('hidden');
  }
}
$('dur').addEventListener('input', updateEst);
updateEst();

function loadFile(file, which) {
  if (!file) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    state['img' + which] = img;
    const el = $('img' + which);
    el.src = url;
    el.hidden = false;
    $('ph' + which).style.display = 'none';
  };
  img.src = url;
}

$('file1').addEventListener('change', (e) => loadFile(e.target.files[0], 1));
$('file2').addEventListener('change', (e) => loadFile(e.target.files[0], 2));
$('shot1').addEventListener('click', (e) => { if (e.target.tagName !== 'INPUT') { $('file1').click(); e.preventDefault(); } });
$('shot2').addEventListener('click', (e) => { if (e.target.tagName !== 'INPUT') { $('file2').click(); e.preventDefault(); } });

document.querySelectorAll('#cams button').forEach((b) => {
  b.addEventListener('click', () => {
    state.camera = b.dataset.c;
    document.querySelectorAll('#cams button').forEach((x) => x.classList.toggle('on', x === b));
  });
});
if ($('swap')) $('swap').addEventListener('click', () => {
  const a = state.img1;
  state.img1 = state.img2;
  state.img2 = a;
  const s1 = $('img1').src, s2 = $('img2').src;
  const h1 = $('img1').hidden, h2 = $('img2').hidden;
  $('img1').src = s2; $('img2').src = s1;
  $('img1').hidden = h2; $('img2').hidden = h1;
  $('ph1').style.display = h1 ? '' : 'none';
  $('ph2').style.display = h2 ? '' : 'none';
});

function splitScript(text) {
  const raw = String(text || '').trim();
  if (!raw) return [];
  let lines = raw.split(/\n+/).map((s) => s.trim()).filter(Boolean);
  if (lines.length === 1) {
    const parts = lines[0].split(/(?<=[.!؟…])\s+/).map((s) => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      const mid = Math.ceil(parts.length / 2);
      lines = [parts.slice(0, mid).join(' '), parts.slice(mid).join(' ')];
    }
  }
  if (lines.length === 1) lines = [lines[0], ''];
  return lines.slice(0, 2);
}

function setBar(p) {
  $('bar-fill').style.width = Math.round(Math.max(0, Math.min(1, p)) * 100) + '%';
  $('stage-pct').textContent = Math.round(p * 100) + '%';
}

$('go').addEventListener('click', async () => {
  if (state.busy) return;
  const line = ($('script').value || '').trim().split('\n').map((x) => x.trim()).filter(Boolean)[0] || '';
  if (!state.img1) {
    $('hint').textContent = 'محتاج صورة';
    return;
  }
  if (!line) {
    $('hint').textContent = 'اكتب سطر واحد';
    return;
  }
  const dur = readDur();
  if (dur === null || dur <= 0) {
    $('hint').textContent = 'اكتب المدة بالثواني';
    return;
  }
  if (dur > DUR_MAX) {
    $('hint').textContent = 'أقصى مدة ٣ دقايق (' + arNum(DUR_MAX) + ' ثانية). اقسمه لمشاهد.';
    $('warn').classList.remove('hidden');
    return;
  }
  state.duration = dur;
  $('hint').textContent = 'بدون موسيقى ولا تعليق صوتي';
  state.busy = true;
  $('go').disabled = true;
  $('result-card').classList.add('hidden');
  $('stage-card').classList.remove('hidden');
  $('stage-title').textContent = 'بنعمل المقدمة';
  $('stage-eta').textContent = '';
  setBar(0);
  const t0 = performance.now();
  const onProgress = (p) => {
    setBar(p);
    const el = (performance.now() - t0) / 1000;
    if (p > 0.03) $('stage-eta').textContent = 'فاضل حوالي ' + fmtDur((el / p) * (1 - p));
  };
  try {
    const blob = await renderScene({
      image: state.img1 && state.img1.src ? state.img1.src : state.img1,
      text: line,
      duration: state.duration,
      camera: state.camera,
      shot: 'medium',
    }, { onProgress });
    if (state.url) URL.revokeObjectURL(state.url);
    state.url = URL.createObjectURL(blob);
    $('player').src = state.url;
    $('download').href = state.url;
    $('download').download = 'scene.mp4';
    $('meta').textContent = arNum(Math.round((blob.size / 1048576) * 10) / 10) + ' ميجا · ' + fmtDur(state.duration);
    try {
      const ms = (performance.now() - t0) / Math.max(1, Math.ceil(state.duration * 30));
      localStorage.setItem('scene-ms-frame', String(ms));
    } catch (e) {}
    updateEst();
    $('result-card').classList.remove('hidden');
    $('stage-card').classList.add('hidden');
    $('result-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) {
    $('stage-title').textContent = 'وقفنا: ' + (e && e.message ? e.message : e);
  } finally {
    state.busy = false;
    $('go').disabled = false;
  }
});

$('again').addEventListener('click', () => {
  $('result-card').classList.add('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---------- scenes: his script + his images and clips -> one film ---------- */
const SCN_CAMS = [['push', 'دخول'], ['orbit', 'دوران'], ['rise', 'صعود'], ['parallax', 'انزلاق'], ['still', 'ثابتة']];
const sc = { sources: [], scenes: [], url: null, busy: false, sel: null };

const scAr = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 1 });

function videoThumb(v) {
  try {
    const c = document.createElement('canvas');
    c.width = 240; c.height = 135;
    const g = c.getContext('2d');
    g.drawImage(v, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.8);
  } catch (e) { return null; }
}

async function addSources(files) {
  for (const f of files) {
    const url = URL.createObjectURL(f);
    if ((f.type || '').startsWith('video')) {
      const v = document.createElement('video');
      v.src = url; v.muted = true; v.playsInline = true; v.preload = 'auto';
      v.crossOrigin = 'anonymous';
      v.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0.01';
      document.body.appendChild(v);
      await new Promise((res) => { v.onloadeddata = res; v.onerror = res; setTimeout(res, 8000); });
      if (v.readyState >= 1) {
        try {
          v.currentTime = Math.min(0.1, (v.duration || 1) / 10);
          await new Promise((res) => { v.onseeked = res; setTimeout(res, 1500); });
        } catch (e) {}
      }
      sc.sources.push({ kind: 'video', el: v, url, dur: v.duration || 0, thumb: videoThumb(v), file: f, name: f.name || '' });
    } else {
      const im = new Image();
      im.src = url;
      await new Promise((res) => { im.onload = res; im.onerror = res; });
      sc.sources.push({ kind: 'image', el: im, url, dur: 0, thumb: url, file: f, name: f.name || '' });
    }
  }
  renderScShots();
  if (sc.scenes.length) relabelScenes();
}

function renderScShots() {
  const box = $('sc-shots');
  box.innerHTML = '';
  sc.sources.forEach((src, i) => {
    const d = document.createElement('div');
    d.className = 'shot src' + (src.kind === 'video' ? ' vid' : '');
    const img = document.createElement('img');
    if (src.thumb) img.src = src.thumb;
    d.appendChild(img);
    const no = document.createElement('b');
    no.className = 'no';
    no.textContent = scAr(i + 1);
    d.appendChild(no);
    if (src.kind === 'video') {
      const tag = document.createElement('span');
      tag.className = 'vtag';
      tag.textContent = 'فيديو ' + (src.dur ? scAr(Math.round(src.dur)) + 'ث' : '');
      d.appendChild(tag);
    }
    const del = document.createElement('button');
    del.type = 'button'; del.className = 'x'; del.textContent = '✕';
    del.addEventListener('click', (e) => {
      e.stopPropagation();
      sc.sources.splice(i, 1);
      sc.scenes.forEach((s2) => { if (s2.src >= sc.sources.length) s2.src = 0; });
      renderScShots(); if (sc.scenes.length) renderScList();
    });
    d.appendChild(del);
    box.appendChild(d);
  });
  const add = document.createElement('div');
  add.className = 'shot add';
  add.innerHTML = '<span class="ph">+ صورة أو فيديو<em>اضغط واختار</em></span>';
  add.addEventListener('click', () => $('sc-file').click());
  box.appendChild(add);
  const nSrc = sc.sources.length;
  const nVid = sc.sources.filter((x) => x.kind === 'video').length;
  const cnt = (n, one, two, few, many) => (n === 1 ? one : n === 2 ? two : n <= 10 ? scAr(n) + ' ' + few : scAr(n) + ' ' + many);
  $('sc-imgcount').textContent = nSrc
    ? cnt(nSrc, 'مصدر واحد', 'مصدرين', 'مصادر', 'مصدر') + (nVid ? ' · ' + cnt(nVid, 'فيديو واحد', 'فيديوهين', 'فيديوهات', 'فيديو') : '')
    : '';
}

$('sc-file').addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []);
  e.target.value = '';
  $('sc-imghint').textContent = 'بنقرا الملفات…';
  await addSources(files);
  $('sc-imghint').textContent = sc.sources.length
    ? 'اضغط على المصدر في أي مشهد لتغييره. المصادر بتتوزع بالترتيب.'
    : 'زوّد صورك. لو الصور أقل من المشاهد بنعيد استخدامها بالترتيب.';
});

/* ---- script -> scenes ---- */
function splitSentences(s) {
  const parts = [];
  let cur = '';
  for (const ch of s) {
    cur += ch;
    if ('.!?؟…'.indexOf(ch) >= 0) { const t = cur.trim(); if (t) parts.push(t); cur = ''; }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}
function parseScript(raw) {
  const text = (raw || '').replace(/\r/g, '').trim();
  if (!text) return [];
  const lines = text.split(/\n+/).map((x) => x.trim()).filter(Boolean);
  const out = [];
  lines.forEach((ln) => {
    if (ln.length <= 150) { out.push(ln); return; }
    let cur = '';
    splitSentences(ln).forEach((p) => {
      if (!cur) cur = p;
      else if ((cur + ' ' + p).length <= 150) cur += ' ' + p;
      else { out.push(cur); cur = p; }
    });
    if (cur) out.push(cur);
  });
  return out;
}
const durFor = (t) => Math.min(12, Math.max(2.5, Math.round((String(t).length / 13) * 2) / 2));

function buildScenes() {
  const lines = parseScript($('sc-script').value);
  if (!lines.length) { $('sc-hint').textContent = 'اكتب السكريبت الأول'; return; }
  if (!sc.sources.length) { $('sc-hint').textContent = 'زوّد صورة أو فيديو واحد على الأقل'; return; }
  sc.scenes = lines.map((t, i) => {
    const src = sc.sources[i % sc.sources.length];
    const d = direct(t, { hasClip: src.kind === 'video', index: i });
    const clipDur = Math.max(1, Math.round(src.dur * 2) / 2);
    return {
      text: t, src: i % sc.sources.length,
      cam: src.kind === 'video' ? 'still' : d.cam,
      dur: src.kind === 'video' ? clipDur : d.dur,
      trimStart: 0, trimEnd: src.kind === 'video' ? Math.max(1, Math.round(src.dur * 10) / 10) : 0,
      shot: d.shot, grade: d.grade, capSize: d.capSize, capPos: d.capPos,
      why: d.why, roll: 0, over: {},
    };
  });
  renderScList();
  $('sc-list-card').classList.remove('hidden');
  $('sc-hint').textContent = 'كل سطر في السكريبت بيبقى مشهد';
  $('sc-list-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
$('sc-parse').addEventListener('click', buildScenes);

function relabelScenes() {
  sc.scenes.forEach((s2, i) => { if (s2.src >= sc.sources.length) s2.src = i % sc.sources.length; });
  renderScList();
}

function scTotals() {
  return sc.scenes.reduce((a, s2) => a + (Number(s2.dur) || 0), 0);
}

function selectScene(i) {
  sc.sel = Number.isInteger(i) && i >= 0 && i < sc.scenes.length ? i : null;
  document.querySelectorAll('.scrow').forEach((el, k) => {
    el.classList.toggle('sel', sc.sel === k);
    const num = el.querySelector('.n');
    if (num) num.classList.toggle('selnum', sc.sel === k);
  });
  if (sc.sel != null) {
    $('sc-order-say').classList.remove('bad');
    $('sc-order-say').textContent = 'المشهد ' + ordinal(i) + ' محدد. الأمر هيشتغل عليه.';
  }
}
const ordinal = (i) => (['الأول', 'التاني', 'التالت', 'الرابع', 'الخامس', 'السادس', 'السابع', 'التامن', 'التاسع', 'العاشر'][i] || ('رقم ' + scAr(i + 1)));

const scUndo = [];
function runScOrder() {
  const inp = $('sc-order');
  const text = inp.value.trim();
  if (!text) return;
  const before = JSON.stringify({ scenes: sc.scenes, sel: sc.sel });
  const res = applyOrder(text, { scenes: sc.scenes, sources: sc.sources, sel: sc.sel });
  const say = $('sc-order-say');
  say.classList.toggle('bad', !res.ok);
  if (!res.ok) { say.textContent = res.say; return; }
  scUndo.push(JSON.parse(before));
  if (scUndo.length > 20) scUndo.shift();
  sc.scenes = res.scenes;
  sc.sel = Number.isInteger(res.sel) && res.sel < sc.scenes.length ? res.sel : null;
  inp.value = '';
  $('sc-undo').hidden = false;
  renderScList();
  const total = scTotals();
  let extra = '';
  if (total > DUR_MAX) extra = ' الفيلم بقى ' + fmtDur(total) + '، وده فوق حد التصيير على الموبايل (' + scAr(DUR_MAX) + ' ثانية)؛ التصيير هيرفض لحد ما تقصّر.';
  else if (total > QUALITY['1080'].max) extra = ' الفيلم بقى ' + fmtDur(total) + '، فنسخة 1080p مش هتتاح (حدها ' + scAr(QUALITY['1080'].max) + ' ثانية)؛ 720p شغال.';
  say.textContent = res.say + extra;
}
$('sc-order-go').addEventListener('click', runScOrder);
$('sc-order').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); runScOrder(); } });
$('sc-undo').addEventListener('click', () => {
  const snap = scUndo.pop();
  if (!snap) return;
  sc.scenes = snap.scenes;
  sc.sel = Number.isInteger(snap.sel) && snap.sel < sc.scenes.length ? snap.sel : null;
  $('sc-undo').hidden = scUndo.length === 0;
  $('sc-order-say').classList.remove('bad');
  $('sc-order-say').textContent = 'رجعت للقائمة اللي قبل الأمر.';
  renderScList();
});

function renderScList() {
  const box = $('sc-list');
  box.innerHTML = '';
  sc.scenes.forEach((s2, i) => {
    const src = sc.sources[s2.src] || sc.sources[0];
    const row = document.createElement('div');
    row.className = 'scrow' + (sc.sel === i ? ' sel' : '');

    const n = document.createElement('b');
    n.className = 'n';
    n.textContent = scAr(i + 1);
    if (sc.sel === i) n.classList.add('selnum');
    n.title = 'اضغط لتحديد المشهد · اسحب لتغيير الترتيب';
    n.style.touchAction = 'none';
    n.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      const startY = ev.clientY;
      let moved = false;
      let target = i;
      const onMove = (e2) => {
        const dy = e2.clientY - startY;
        if (Math.abs(dy) > 10) { moved = true; row.classList.add('dragging'); }
        if (!moved) return;
        const others = Array.from(box.children).filter((x) => x !== row);
        let t2 = others.length;
        for (let k = 0; k < others.length; k++) {
          const r = others[k].getBoundingClientRect();
          if (e2.clientY < r.top + r.height / 2) { t2 = k; break; }
        }
        target = t2;
        others.forEach((x, k) => x.classList.toggle('drophere', k === t2));
      };
      const onUp = () => {
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
        row.classList.remove('dragging');
        Array.from(box.children).forEach((x) => x.classList.remove('drophere'));
        if (!moved) { selectScene(i); return; }
        if (moved) {
          const cur = sc.scenes.indexOf(s2);
          if (cur >= 0) {
            sc.scenes.splice(cur, 1);
            sc.scenes.splice(Math.max(0, Math.min(sc.scenes.length, target)), 0, s2);
            renderScList();
          }
        }
      };
      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
    });
    row.appendChild(n);

    const pick = document.createElement('button');
    pick.type = 'button';
    pick.className = 'srcp' + (src && src.kind === 'video' ? ' vid' : '');
    pick.title = 'اضغط لتغيير الصورة أو الفيديو';
    if (src && src.thumb) {
      const im = document.createElement('img');
      im.src = src.thumb;
      pick.appendChild(im);
    }
    if (src && src.kind === 'video') {
      const t = document.createElement('span');
      t.className = 'vtag';
      t.textContent = 'فيديو';
      pick.appendChild(t);
    }
    pick.addEventListener('click', () => {
      s2.src = (s2.src + 1) % sc.sources.length;
      const ns = sc.sources[s2.src];
      if (ns.kind === 'video') {
        s2.cam = 'still';
        s2.trimStart = 0;
        s2.trimEnd = Math.max(1, Math.round(ns.dur * 10) / 10);
        s2.dur = Math.max(1, Math.round((s2.trimEnd - s2.trimStart) * 10) / 10);
      }
      renderScList();
    });
    row.appendChild(pick);

    const ta = document.createElement('textarea');
    ta.className = 'line';
    ta.rows = 2;
    ta.value = s2.text;
    ta.addEventListener('input', () => {
      s2.text = ta.value;
      const srcNow = sc.sources[s2.src] || sc.sources[0];
      const d = direct(s2.text, { hasClip: srcNow && srcNow.kind === 'video', index: i, roll: s2.roll || 0 });
      const over = s2.over || {};
      if (!over.shot) s2.shot = d.shot;
      if (!over.grade) s2.grade = d.grade;
      if (!over.cam && !(srcNow && srcNow.kind === 'video')) s2.cam = d.cam;
      if (!over.dur && !(srcNow && srcNow.kind === 'video')) s2.dur = d.dur;
      s2.capSize = d.capSize; s2.capPos = d.capPos; s2.why = d.why;
      updateScTotals();
    });
    row.appendChild(ta);

    const cam = document.createElement('select');
    cam.className = 'cam';
    SCN_CAMS.forEach(([v, label]) => {
      const o = document.createElement('option');
      o.value = v; o.textContent = label;
      if (v === s2.cam) o.selected = true;
      cam.appendChild(o);
    });
    cam.disabled = src && src.kind === 'video';
    cam.title = src && src.kind === 'video' ? 'المشهد من فيديو، بيتحرك بحركته' : 'حركة الكاميرا';
    cam.addEventListener('change', () => {
      s2.cam = cam.value;
      s2.over = s2.over || {}; s2.over.cam = true;
      try {
        const log = JSON.parse(localStorage.getItem('sc-overrides') || '[]');
        log.push({ at: Date.now(), field: 'cam', from: '', to: cam.value, line: s2.text.slice(0, 60) });
        localStorage.setItem('sc-overrides', JSON.stringify(log.slice(-100)));
      } catch (e) {}
    });
    row.appendChild(cam);

    const dur = document.createElement('input');
    dur.className = 'dur2';
    dur.inputMode = 'decimal';
    dur.value = String(s2.dur);
    dur.addEventListener('input', () => {
      const v = parseFloat(normDigits(dur.value).replace(/[^\d.]/g, ''));
      s2.dur = Number.isFinite(v) && v > 0 ? v : 0;
      s2.over = s2.over || {}; s2.over.dur = true;
      updateScTotals();
    });
    row.appendChild(dur);

    const dir = document.createElement('div');
    dir.className = 'dirline';
    const mkSel = (cls, opts, cur, onPick, overKey) => {
      const sel = document.createElement('select');
      sel.className = cls;
      opts.forEach(([v, label]) => {
        const o = document.createElement('option');
        o.value = v; o.textContent = label;
        if (v === cur) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener('change', () => {
        onPick(sel.value);
        s2.over = s2.over || {};
        s2.over[overKey] = true;
        try {
          const log = JSON.parse(localStorage.getItem('sc-overrides') || '[]');
          log.push({ at: Date.now(), field: overKey, from: cur, to: sel.value, line: s2.text.slice(0, 60) });
          localStorage.setItem('sc-overrides', JSON.stringify(log.slice(-100)));
        } catch (e) {}
        renderScList();
      });
      return sel;
    };
    const shotSel = mkSel('shot', [['wide', 'واسع'], ['medium', 'وسط'], ['close', 'قريب']], s2.shot || 'medium', (v) => { s2.shot = v; }, 'shot');
    const gradeSel = mkSel('grade', [['warm', 'دافي'], ['cool', 'بارد'], ['contrast', 'حاد'], ['soft', 'ناعم']], s2.grade || 'warm', (v) => { s2.grade = v; }, 'grade');
    const why = document.createElement('span');
    why.className = 'why';
    why.textContent = s2.why || '';
    why.title = s2.why || '';
    const re = document.createElement('button');
    re.type = 'button'; re.className = 'reroll'; re.textContent = 'اقترح تاني';
    re.addEventListener('click', () => {
      s2.roll = (s2.roll || 0) + 1;
      const srcNow = sc.sources[s2.src] || sc.sources[0];
      const d = direct(s2.text, { hasClip: srcNow && srcNow.kind === 'video', index: i, roll: s2.roll });
      s2.over = {};
      s2.shot = d.shot; s2.grade = d.grade; s2.capSize = d.capSize; s2.capPos = d.capPos;
      if (!(srcNow && srcNow.kind === 'video')) { s2.cam = d.cam; s2.dur = d.dur; }
      s2.why = d.why;
      renderScList();
    });
    dir.append(shotSel, gradeSel, why, re);
    row.appendChild(dir);

    if (src && src.kind === 'video') {
      dur.disabled = true;
      dur.title = 'طول المشهد من تريم الفيديو';
      const trim = document.createElement('div');
      trim.className = 'trimline';
      const maxT = Math.max(0.5, Math.round((src.dur || 1) * 10) / 10);
      if (s2.trimEnd == null || s2.trimEnd > maxT) s2.trimEnd = maxT;
      if (s2.trimStart == null) s2.trimStart = 0;
      const mkRange = (cls, val, onSet) => {
        const r = document.createElement('input');
        r.type = 'range'; r.className = cls;
        r.min = '0'; r.max = String(maxT); r.step = '0.1'; r.value = String(val);
        r.addEventListener('input', () => { onSet(parseFloat(r.value)); });
        return r;
      };
      const lab = document.createElement('span');
      lab.className = 'trimlab';
      const sync = () => {
        const a = Math.min(s2.trimStart, s2.trimEnd - 0.5);
        const b2 = Math.max(s2.trimEnd, s2.trimStart + 0.5);
        s2.trimStart = Math.max(0, Math.round(a * 10) / 10);
        s2.trimEnd = Math.min(maxT, Math.round(b2 * 10) / 10);
        s2.dur = Math.max(0.5, Math.round((s2.trimEnd - s2.trimStart) * 10) / 10);
        lab.textContent = 'من ' + scAr(s2.trimStart) + ' لـ ' + scAr(s2.trimEnd) + ' · ' + scAr(s2.dur) + ' ثانية';
        updateScTotals();
      };
      const tin = mkRange('tin', s2.trimStart, (v) => { s2.trimStart = v; if (s2.trimStart > s2.trimEnd - 0.5) s2.trimStart = s2.trimEnd - 0.5; tin.value = String(s2.trimStart); sync(); });
      const tout = mkRange('tout', s2.trimEnd, (v) => { s2.trimEnd = v; if (s2.trimEnd < s2.trimStart + 0.5) s2.trimEnd = s2.trimStart + 0.5; tout.value = String(s2.trimEnd); sync(); });
      const head = document.createElement('span'); head.className = 'trimhead'; head.textContent = 'تريم';
      trim.append(head, tin, tout, lab);
      row.appendChild(trim);
      sync();
    }

    const acts = document.createElement('div');
    acts.className = 'acts';
    const mk = (label, fn, cls) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label; if (cls) b.className = cls;
      b.addEventListener('click', fn);
      acts.appendChild(b);
    };
    mk('↑', () => { if (i > 0) { [sc.scenes[i - 1], sc.scenes[i]] = [sc.scenes[i], sc.scenes[i - 1]]; renderScList(); } });
    mk('↓', () => { if (i < sc.scenes.length - 1) { [sc.scenes[i + 1], sc.scenes[i]] = [sc.scenes[i], sc.scenes[i + 1]]; renderScList(); } });
    mk('✕', () => { sc.scenes.splice(i, 1); renderScList(); }, 'del');
    row.appendChild(acts);

    box.appendChild(row);
  });
  if (sc.sel != null && sc.sel >= sc.scenes.length) sc.sel = null;
  updateScTotals();
}

function updateScTotals() {
  const total = scTotals();
  $('sc-count').textContent = arScenes(sc.scenes.length) + ' · ' + fmtDur(total);
  const frames = Math.ceil(total * 30);
  const mb = Math.round(total * MB_PER_SEC);
  const measured = msPerFrame();
  let tTxt;
  if (measured) {
    const t = (frames * measured) / 1000;
    tTxt = 'التصيير على جهازك حوالي ' + fmtDur(t * 0.85) + ' لـ ' + fmtDur(t * 1.25);
  } else {
    tTxt = 'التصيير ممكن ياخد ' + fmtDur(frames * 0.08) + ' لـ ' + fmtDur(frames * 0.30) + '، حسب سرعة الموبايل';
  }
  $('sc-est').textContent = fmtDur(total) + ' · ' + scAr(frames) + ' فريم · الحجم المتوقع حوالي ' + scAr(mb) + ' ميجا · ' + tTxt;
  if (total > DUR_MAX) {
    $('sc-warn').textContent = 'المجموع فوق ٣ دقايق (' + scAr(DUR_MAX) + ' ثانية). الفيلم هيكبر أكتر من ذاكرة الموبايل. قصّر المشاهد أو اقسمه لفيلمين.';
    $('sc-warn').classList.remove('hidden');
  } else if (total > DUR_WARN) {
    $('sc-warn').textContent = 'فيلم طويل: سيب الصفحة مفتوحة على الشاشة لحد ما يخلص.';
    $('sc-warn').classList.remove('hidden');
  } else {
    $('sc-warn').classList.add('hidden');
  }
}

/* ---- ratio + film render ---- */
const scSettings = { ratio: '16:9' };
document.querySelectorAll('#sc-ratio button').forEach((b) => {
  b.addEventListener('click', () => {
    scSettings.ratio = b.dataset.r;
    document.querySelectorAll('#sc-ratio button').forEach((x) => x.classList.toggle('on', x === b));
  });
});
const QUALITY = {
  '720': { mbPerSec: 0.67, max: 180 },
  '1080': { mbPerSec: 1.5, max: 100 },
};
function scSize(quality) {
  const q = quality || '720';
  if (scSettings.ratio === '9:16') return q === '1080' ? { w: 1080, h: 1920 } : { w: 720, h: 1280 };
  return q === '1080' ? { w: 1920, h: 1080 } : { w: 1280, h: 720 };
}
const scEstMb = (total, q) => Math.round(total * (QUALITY[q] || QUALITY['720']).mbPerSec);

$('sc-make').addEventListener('click', async () => {
  if (sc.busy) return;
  if (!sc.scenes.length) return;
  const total = scTotals();
  if (total > DUR_MAX) {
    $('sc-warn').classList.remove('hidden');
    $('sc-warn').textContent = 'المجموع فوق ٣ دقايق (' + DUR_MAX + ' ثانية). قصّر المشاهد أو اقسمه لفيلمين.';
    return;
  }
  if (total <= 0) return;
  sc.busy = true;
  $('sc-make').disabled = true;
  $('sc-result').classList.add('hidden');
  $('sc-stage').classList.remove('hidden');
  $('sc-stage-title').textContent = 'بنعمل المشاهد';
  const t0 = performance.now();
  const onProgress = (p) => {
    $('sc-bar').style.width = Math.round(p * 100) + '%';
    $('sc-pct').textContent = Math.round(p * 100) + '%';
    const el = (performance.now() - t0) / 1000;
    if (p > 0.03) $('sc-eta').textContent = 'فاضل حوالي ' + fmtDur((el / p) * (1 - p));
  };
  onProgress(0);
  try {
    const film = {
      scenes: sc.scenes.map((s2) => {
        const src = sc.sources[s2.src] || sc.sources[0];
        return {
          text: s2.text,
          camera: s2.cam,
          shot: s2.shot || 'medium',
          grade: s2.grade || 'warm',
          capSize: s2.capSize || 'md',
          capPos: s2.capPos || 'low',
          duration: Number(s2.dur) || 3,
          trimStart: Number(s2.trimStart) || 0,
          trimEnd: Number(s2.trimEnd) || 0,
          source: {
            kind: src.kind, url: src.url, el: src.el, thumb: src.thumb,
            w: src.el.naturalWidth || src.el.videoWidth || 0,
            h: src.el.naturalHeight || src.el.videoHeight || 0,
          },
        };
      }),
    };
    const { w, h } = scSize('720');
    const blob = await renderFilm(film, { width: w, height: h, onProgress });
    lastFilm = { film, total, quality: '720' };
    if (sc.url) URL.revokeObjectURL(sc.url);
    sc.url = URL.createObjectURL(blob);
    $('sc-player').src = sc.url;
    $('sc-download').href = sc.url;
    $('sc-download').download = 'film-' + scSettings.ratio.replace(':', 'x') + '.mp4';
    $('sc-meta').textContent = arDec(Math.round((blob.size / 1048576) * 10) / 10) + ' ميجا · ' + fmtDur(total) + ' · ' + scSettings.ratio + ' · 720p';
    updateAltButton();
    $('sc-result').classList.remove('hidden');
    $('sc-stage').classList.add('hidden');
    $('sc-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    saveToHistory(blob, total);
    try {
      const ms = (performance.now() - t0) / Math.max(1, Math.round(total * 30));
      localStorage.setItem('scene-ms-frame', String(ms));
    } catch (e) {}
    updateScTotals();
  } catch (e) {
    $('sc-stage-title').textContent = 'وقفنا: ' + (e && e.message ? e.message : e);
  } finally {
    sc.busy = false;
    $('sc-make').disabled = false;
  }
});

/* ---- the other resolution, rendered on demand ---- */
let lastFilm = null;
let altBusy = false;

function updateAltButton() {
  const btn = $('sc-alt');
  if (!btn) return;
  if (!lastFilm) { btn.disabled = true; btn.textContent = 'نزّل نسخة تانية'; return; }
  const other = lastFilm.quality === '1080' ? '720' : '1080';
  const total = lastFilm.total;
  const est = scEstMb(total, other);
  const max = QUALITY[other].max;
  if (total > max) {
    btn.disabled = true;
    btn.textContent = 'نزّل ' + other + 'p';
    $('sc-alt-note').textContent = 'نسخة ' + other + 'p مش ممكنة للفيلم ده: ' + other + 'p بياخد ذاكرة أكتر، وأقصى مدة ليه ' + fmtDur(max) + '. قصّر الفيلم أو نزّل 720p.';
    return;
  }
  btn.disabled = false;
  btn.textContent = 'نزّل ' + other + 'p · حوالي ' + arNum(est) + ' ميجا';
  $('sc-alt-note').textContent = other === '1080'
    ? 'نسخة 1080p بتتصيّر تاني من الأول، فبتاخد وقت أطول. 720p أسرع وأخف.'
    : 'نسخة 720p أخف وأسرع في التصيير.';
}

$('sc-alt').addEventListener('click', async () => {
  if (!lastFilm || altBusy) return;
  const other = lastFilm.quality === '1080' ? '720' : '1080';
  if (lastFilm.total > QUALITY[other].max) { updateAltButton(); return; }
  altBusy = true;
  $('sc-alt').disabled = true;
  $('sc-result').classList.add('hidden');
  $('sc-stage').classList.remove('hidden');
  $('sc-stage-title').textContent = 'بنعمل نسخة ' + other + 'p';
  const t0 = performance.now();
  const onProgress = (p) => {
    $('sc-bar').style.width = Math.round(p * 100) + '%';
    $('sc-pct').textContent = Math.round(p * 100) + '%';
    const el = (performance.now() - t0) / 1000;
    if (p > 0.03) $('sc-eta').textContent = 'فاضل حوالي ' + fmtDur((el / p) * (1 - p));
  };
  try {
    const { w, h } = scSize(other);
    const blob = await renderFilm(lastFilm.film, { width: w, height: h, onProgress });
    if (sc.url) URL.revokeObjectURL(sc.url);
    sc.url = URL.createObjectURL(blob);
    $('sc-player').src = sc.url;
    $('sc-download').href = sc.url;
    $('sc-download').download = 'film-' + scSettings.ratio.replace(':', 'x') + '-' + other + 'p.mp4';
    $('sc-meta').textContent = arDec(Math.round((blob.size / 1048576) * 10) / 10) + ' ميجا · ' + fmtDur(lastFilm.total) + ' · ' + scSettings.ratio + ' · ' + other + 'p';
    lastFilm.quality = other;
    updateAltButton();
    $('sc-result').classList.remove('hidden');
    $('sc-stage').classList.add('hidden');
    $('sc-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) {
    $('sc-stage-title').textContent = 'وقفنا: ' + (e && e.message ? e.message : e);
  } finally {
    altBusy = false;
    $('sc-alt').disabled = false;
  }
});

/* ---- history: every film, with the script and settings that made it ---- */
async function saveToHistory(blob, total) {
  try {
    const withFiles = sc.sources.filter((s2) => s2.file);
    const bytes = withFiles.reduce((a, s2) => a + (s2.file.size || 0), 0);
    const keepSources = bytes < 40 * 1024 * 1024;
    await saveFilm({
      script: $('sc-script').value,
      ratio: scSettings.ratio,
      total,
      scenes: sc.scenes.map((s2) => ({
        text: s2.text, src: s2.src, cam: s2.cam, dur: s2.dur, shot: s2.shot, grade: s2.grade,
        capSize: s2.capSize, capPos: s2.capPos, why: s2.why, roll: s2.roll || 0, over: s2.over || {},
        trimStart: s2.trimStart || 0, trimEnd: s2.trimEnd || 0,
      })),
      sources: keepSources ? sc.sources.map((s2) => ({ kind: s2.kind, name: s2.name || '', type: s2.file.type || '', blob: s2.file, thumb: s2.thumb })) : [],
      keepSources,
      poster: (sc.sources[0] && sc.sources[0].thumb) || null,
      blob,
    });
    renderHistory();
updateAltButton();
  } catch (e) {
    $('sc-hist-empty').textContent = 'الفيلم اتعمل، بس مش قادرين نحفظه في السجل: ' + (e && e.message ? e.message : e);
  }
}

function fmtWhen(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + ' · ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}

async function renderHistory() {
  const box = $('sc-hist');
  if (!box) return;
  let rows = [];
  try { rows = await listFilms(); } catch (e) { rows = []; }
  box.innerHTML = '';
  $('sc-hist-empty').style.display = rows.length ? 'none' : 'block';
  $('sc-hist-count').textContent = rows.length ? arFilms(rows.length) : '';
  rows.forEach((rec) => {
    const card = document.createElement('div');
    card.className = 'histcard';
    if (rec.poster) {
      const im = document.createElement('img');
      im.src = rec.poster;
      card.appendChild(im);
    }
    const body = document.createElement('div');
    body.className = 'histbody';
    const title = document.createElement('b');
    const firstLine = (rec.scenes && rec.scenes[0] && rec.scenes[0].text) || 'فيلم';
    title.textContent = firstLine.slice(0, 40);
    const meta = document.createElement('span');
    meta.textContent = fmtWhen(rec.at) + ' · ' + fmtDur(rec.total || 0) + ' · ' + (rec.ratio || '16:9') + (rec.keepSources ? '' : ' · الصور مش محفوظة');
    body.append(title, meta);
    const acts = document.createElement('div');
    acts.className = 'histacts';
    const mk = (label, fn) => { const b2 = document.createElement('button'); b2.type = 'button'; b2.textContent = label; b2.addEventListener('click', fn); acts.appendChild(b2); };
    mk('شغّل', async () => {
      const full = await getFilm(rec.id);
      if (!full || !full.blob) return;
      if (sc.url) URL.revokeObjectURL(sc.url);
      sc.url = URL.createObjectURL(full.blob);
      $('sc-player').src = sc.url;
      $('sc-download').href = sc.url;
      $('sc-download').download = 'film-' + String(rec.ratio || '16x9').replace(':', 'x') + '.mp4';
      $('sc-meta').textContent = arDec(Math.round((full.blob.size / 1048576) * 10) / 10) + ' ميجا · ' + fmtDur(rec.total || 0) + ' · ' + (rec.ratio || '16:9');
      $('sc-result').classList.remove('hidden');
      $('sc-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    mk('افتح في المحرر', async () => {
      const full = await getFilm(rec.id);
      if (full) await openInEditor(full);
    });
    mk('امسح', async () => { await deleteFilm(rec.id); renderHistory(); });
    body.appendChild(acts);
    card.appendChild(body);
    box.appendChild(card);
  });
}

async function openInEditor(rec) {
  $('sc-script').value = rec.script || '';
  scSettings.ratio = rec.ratio || '16:9';
  document.querySelectorAll('#sc-ratio button').forEach((x) => x.classList.toggle('on', x.dataset.r === scSettings.ratio));
  // restore sources
  sc.sources.forEach((s2) => { try { URL.revokeObjectURL(s2.url); } catch (e) {} });
  sc.sources = [];
  for (const s2 of (rec.sources || [])) {
    if (!s2.blob) continue;
    const url = URL.createObjectURL(s2.blob);
    if (s2.kind === 'video') {
      const v = document.createElement('video');
      v.src = url; v.muted = true; v.playsInline = true; v.preload = 'auto';
      v.style.cssText = 'position:fixed;left:-9999px;top:0;width:2px;height:2px;opacity:0.01';
      document.body.appendChild(v);
      await new Promise((res) => { v.onloadeddata = res; v.onerror = res; setTimeout(res, 6000); });
      sc.sources.push({ kind: 'video', el: v, url, dur: v.duration || s2.dur || 0, thumb: s2.thumb || null, file: s2.blob, name: s2.name || '' });
    } else {
      const im = new Image();
      im.src = url;
      await new Promise((res) => { im.onload = res; im.onerror = res; });
      sc.sources.push({ kind: 'image', el: im, url, dur: 0, thumb: url, file: s2.blob, name: s2.name || '' });
    }
  }
  sc.scenes = (rec.scenes || []).map((s2) => ({ ...s2, over: s2.over || {} }));
  renderScShots();
  renderScList();
  $('sc-list-card').classList.remove('hidden');
  if (!rec.keepSources) $('sc-imghint').textContent = 'الصور والفيديوهات مش محفوظة مع الفيلم ده، ارفعهم تاني لو عايز تعيده.';
  $('sc-list-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

$('sc-addscene').addEventListener('click', () => {
  const src = sc.sources.length ? sc.sources[sc.scenes.length % sc.sources.length] : null;
  sc.scenes.push({ text: '', src: sc.scenes.length % Math.max(1, sc.sources.length), cam: 'push', dur: src && src.kind === 'video' ? Math.max(1, Math.round(src.dur * 2) / 2) : 3 });
  renderScList();
});

if (document.fonts && document.fonts.load) document.fonts.load('900 150px Cairo').catch(() => {});
window.__app = { buildScene, renderGL, renderScene, renderFilm };
renderHistory();
// the upload tile must be there on first paint, before he has touched anything
renderScShots();

/* ---------- install: a real app on his home screen ---------- */
(() => {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js', { scope: './' }).then((reg) => {
      // ask for a new build on every open; the worker takes over without a reinstall
      reg.update().catch(() => {});
    }).catch(() => {});
  });
})();

(() => {
  const bar = $('installbar');
  const btn = $('installbtn');
  const hint = $('installhint');
  if (!bar || !btn) return;
  let promptEvent = null;
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const hide = () => { bar.hidden = true; };
  if (standalone()) { hide(); return; }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    promptEvent = e;
    btn.hidden = false;
    hint.textContent = '';
    bar.hidden = false;
  });
  window.addEventListener('appinstalled', () => { promptEvent = null; hide(); });

  btn.addEventListener('click', async () => {
    if (!promptEvent) return;
    promptEvent.prompt();
    const choice = await promptEvent.userChoice.catch(() => null);
    promptEvent = null;
    if (choice && choice.outcome === 'accepted') hide();
    else { btn.hidden = true; hint.textContent = 'لو المتصفح مبيديش زرار التثبيت: من قائمة المتصفح ⋮ اختار «إضافة إلى الشاشة الرئيسية».'; }
  });

  // no prompt offered (some browsers): say how to add it by hand, once, in Arabic
  setTimeout(() => {
    if (standalone() || promptEvent) return;
    btn.hidden = true;
    hint.textContent = 'تحب تفتحه من الشاشة الرئيسية؟ من قائمة المتصفح ⋮ اختار «إضافة إلى الشاشة الرئيسية».';
    bar.hidden = false;
  }, 2500);
})();
