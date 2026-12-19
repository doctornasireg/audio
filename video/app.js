import { buildScene, renderGL } from './lib/gl.js';
import { renderScene } from './lib/scene.js';
import { splitSegments, translateToEnglish, splitBeats, imagePrompt, pictureFor } from './lib/engine.js';
import { synthMp3, decodeMp3 } from './lib/tts.js';
import { renderMp4, mixAudio } from './lib/render.js';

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

document.querySelectorAll('#durs button').forEach((b) => {
  b.addEventListener('click', () => {
    state.duration = Number(b.dataset.d);
    document.querySelectorAll('#durs button').forEach((x) => x.classList.toggle('on', x === b));
  });
});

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
  state.busy = true;
  $('go').disabled = true;
  $('result-card').classList.add('hidden');
  $('stage-card').classList.remove('hidden');
  $('stage-title').textContent = 'بنعمل المقدمة';
  setBar(0);
  try {
    const blob = await renderScene({
      image: state.img1 && state.img1.src ? state.img1.src : state.img1,
      text: line,
      duration: state.duration,
      camera: state.camera,
      shot: 'medium',
    }, { onProgress: setBar });
    if (state.url) URL.revokeObjectURL(state.url);
    state.url = URL.createObjectURL(blob);
    $('player').src = state.url;
    $('download').href = state.url;
    $('download').download = 'scene.mp4';
    $('meta').textContent = (blob.size / 1048576).toFixed(1) + ' ميجا · ' + state.duration + ' ثانية';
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

/* ---------- scenes mode (the narrated explainer) ---------- */
const sc = { beats: [], segments: [], scenes: [], url: null, busy: false };

function logLine(t) {
  const el = $('sc-log');
  if (!el) return;
  const li = document.createElement('li');
  li.textContent = t;
  el.appendChild(li);
}

function captionChunks(text, n) {
  const words = String(text).split(/\s+/).filter(Boolean);
  if (n <= 1 || words.length <= n) return [text];
  const per = Math.ceil(words.length / n);
  const out = [];
  for (let i = 0; i < words.length; i += per) out.push(words.slice(i, i + per).join(' '));
  while (out.length > n) out[out.length - 2] += ' ' + out.pop();
  return out;
}

function renderBoard() {
  const board = $('sc-board');
  board.innerHTML = '';
  sc.beats.forEach((b, i) => {
    const el = document.createElement('div');
    el.className = 'scene';
    el.innerHTML = `<div class="thumb loading" id="thumb-${i}"></div>
      <div class="txt"><div class="cap">${esc(b.caption)}</div><div class="pr">${esc(b.prompt.slice(0, 80))}</div></div>`;
    board.appendChild(el);
  });
  $('sc-count').textContent = sc.beats.length + ' مشهد';
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

$('sc-go').addEventListener('click', async () => {
  if (sc.busy) return;
  const idea = $('sc-idea').value.trim();
  if (!idea) return;
  sc.busy = true;
  $('sc-go').disabled = true;
  $('sc-board-card').classList.remove('hidden');
  $('sc-result').classList.add('hidden');
  $('sc-stage').classList.add('hidden');
  $('sc-log').innerHTML = '';
  $('sc-board').innerHTML = '';
  sc.beats = [];
  sc.segments = splitSegments(idea);
  try {
    for (let si = 0; si < sc.segments.length; si++) {
      const seg = sc.segments[si];
      logLine('بنترجم: ' + seg.slice(0, 30));
      const en = await translateToEnglish(seg);
      let parts = splitBeats(en);
      if (!parts.length) parts = [en || seg];
      const caps = captionChunks(seg, parts.length);
      parts.forEach((p, k) => {
        sc.beats.push({ caption: caps[k] || seg, prompt: imagePrompt(p, k, parts.length), search: p, seg: si });
      });
    }
    renderBoard();
    for (let i = 0; i < sc.beats.length; i++) {
      const b = sc.beats[i];
      logLine(`صورة ${i + 1} من ${sc.beats.length}`);
      let img = null;
      for (let a = 0; a < 2 && !img; a++) {
        try { img = await pictureFor(b, i + a); } catch (e) {}
      }
      b.img = img || fallbackCard(b.caption);
      const th = $('thumb-' + i);
      if (th) {
        th.classList.remove('loading');
        th.innerHTML = '';
        const im = document.createElement('img');
        im.src = b.img.src;
        th.appendChild(im);
      }
    }
    $('sc-make').disabled = false;
  } catch (e) {
    logLine('وقفنا: ' + (e && e.message ? e.message : e));
  } finally {
    sc.busy = false;
    $('sc-go').disabled = false;
  }
});

function fallbackCard(text) {
  const c = document.createElement('canvas');
  c.width = 1280; c.height = 720;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 1280, 720);
  g.addColorStop(0, '#2a1a4a'); g.addColorStop(1, '#5b1f43');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1280, 720);
  const img = new Image();
  img.src = c.toDataURL('image/png');
  return img;
}

$('sc-make').addEventListener('click', async () => {
  if (sc.busy) return;
  sc.busy = true;
  $('sc-make').disabled = true;
  $('sc-stage').classList.remove('hidden');
  $('sc-log').innerHTML = '';
  $('sc-result').classList.add('hidden');
  try {
    for (let i = 0; i < sc.segments.length; i++) {
      const seg = sc.segments[i];
      logLine('بنسجّل الصوت ' + (i + 1) + ' من ' + sc.segments.length);
      let audio = null;
      for (let a = 0; a < 3 && !audio; a++) {
        try { audio = await decodeMp3(await synthMp3(seg)); } catch (e) { await sleep(900); }
      }
      if (!audio) throw new Error('الصوت مش راضي يشتغل');
      sc.segments[i] = { text: seg, audio };
    }
    const scenes = [];
    let t = 0;
    sc.segments.forEach((seg, si) => {
      const segDur = seg.audio.duration + 0.45;
      const beats = sc.beats.filter((b) => b.seg === si);
      const n = beats.length || 1;
      const each = segDur / n;
      beats.forEach((b, bi) => {
        const start = t + bi * each;
        scenes.push({
          img: b.img, start, dur: each, reverse: (si + bi) % 2 === 1,
          captions: [{ text: b.caption, start, end: start + each }],
          audio: bi === 0 ? seg.audio : null, audioStart: bi === 0 ? start : 0,
        });
      });
      t += segDur;
    });
    logLine('بنعمل الفيديو…');
    const audioBuffer = mixAudio(scenes, t);
    const blob = await renderMp4({
      timeline: { title: sc.segments[0].text.slice(0, 40), scenes },
      audioBuffer, totalDuration: t,
      onProgress: (p) => logLine('… ' + Math.round(p * 100) + '%'),
    });
    if (sc.url) URL.revokeObjectURL(sc.url);
    sc.url = URL.createObjectURL(blob);
    $('sc-player').src = sc.url;
    $('sc-download').href = sc.url;
    $('sc-meta').textContent = (blob.size / 1048576).toFixed(1) + ' ميجا · ' + Math.round(t) + ' ثانية';
    $('sc-result').classList.remove('hidden');
    $('sc-stage').classList.add('hidden');
    $('sc-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) {
    logLine('وقفنا: ' + (e && e.message ? e.message : e));
  } finally {
    sc.busy = false;
    $('sc-make').disabled = false;
  }
});

if (document.fonts && document.fonts.load) document.fonts.load('900 150px Cairo').catch(() => {});
window.__app = { buildScene, renderGL, renderScene };
