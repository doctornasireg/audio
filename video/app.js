import { splitSegments, translateToEnglish, splitBeats, imagePrompt, pictureFor } from './lib/engine.js';
import { synthMp3, decodeMp3 } from './lib/tts.js';
import { renderMp4, mixAudio } from './lib/render.js';

const $ = (id) => document.getElementById(id);
const ideaEl = $('idea');
const goBtn = $('go');
const makeBtn = $('make');
const resetBtn = $('reset');
const againBtn = $('again');
const boardEl = $('board');
const boardCard = $('board-card');
const stageCard = $('stage-card');
const resultCard = $('result-card');
const logEl = $('log');
const barFill = $('bar-fill');
const player = $('player');
const downloadEl = $('download');

const state = {
  title: '',
  segments: [],
  beats: [],
  scenes: [],
  blob: null,
  url: null,
  busy: false,
};

function logLine(text, kind) {
  const li = document.createElement('li');
  li.textContent = text;
  if (kind) li.className = kind;
  logEl.appendChild(li);
  return li;
}

function setProgress(p) {
  barFill.style.width = Math.round(Math.max(0, Math.min(1, p)) * 100) + '%';
}

function shortTitle(text) {
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  let t = words.slice(0, 7).join(' ');
  if (words.length > 7) t += '…';
  return t;
}

/** Split a segment's narration into n caption chunks, by word count. */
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
  boardEl.innerHTML = '';
  state.beats.forEach((beat, i) => {
    const el = document.createElement('div');
    el.className = 'scene';
    el.innerHTML = `
      <div class="thumb loading" id="thumb-${i}"></div>
      <div class="txt">
        <div class="cap">${escapeHtml(beat.caption)}</div>
        <div class="pr">${escapeHtml(beat.prompt)}</div>
      </div>`;
    boardEl.appendChild(el);
  });
  $('board-count').textContent = state.beats.length + ' مشهد';
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function setThumb(i, img) {
  const el = $('thumb-' + i);
  if (!el) return;
  el.classList.remove('loading');
  el.innerHTML = '';
  const im = document.createElement('img');
  im.src = img.src;
  el.appendChild(im);
}

async function buildStoryboard(idea) {
  state.segments = splitSegments(idea);
  if (!state.segments.length) throw new Error('مفيش فكرة');
  state.title = shortTitle(state.segments[0]);
  state.beats = [];

  let done = 0;
  for (let si = 0; si < state.segments.length; si++) {
    const seg = state.segments[si];
    logLine('بنترجم: ' + seg.slice(0, 34) + '…', 'now');
    console.log('[stage] translate ' + si);
    const en = await translateToEnglish(seg);
    let parts = splitBeats(en);
    if (!parts.length) parts = [en || seg];
    const caps = captionChunks(seg, parts.length);
    parts.forEach((p, k) => {
      state.beats.push({
        caption: caps[k] || seg,
        prompt: en ? imagePrompt(p, state.beats.length, parts.length) : p,
        search: p,
        translated: !!en,
        seg: si,
      });
    });
    done++;
    setProgress(done / (state.segments.length * 2));
  }
  renderBoard();
}

async function buildImages() {
  const total = state.beats.length;
  for (let i = 0; i < total; i++) {
    const beat = state.beats[i];
    logLine(`بنجيب صورة ${i + 1} من ${total}…`, 'now');
    let img = null;
    for (let attempt = 0; attempt < 2 && !img; attempt++) {
      try {
        img = await pictureFor(beat, i + attempt);
        if (img) console.log('[stage] image ' + i);
      } catch (e) {}
    }
    if (!img) {
      // last resort: a plain gradient card so the video can still be made
      img = gradientImage();
    }
    beat.img = img;
    setThumb(i, img);
    setProgress(0.5 + ((i + 1) / total) * 0.5);
  }
}

function gradientImage() {
  const c = document.createElement('canvas');
  c.width = 1280; c.height = 720;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 1280, 720);
  g.addColorStop(0, '#2a1a4a');
  g.addColorStop(1, '#5b1f43');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 720);
  const img = new Image();
  img.src = c.toDataURL('image/png');
  return img;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function narrate() {
  const total = state.segments.length;
  for (let i = 0; i < total; i++) {
    const seg = state.segments[i];
    logLine(`بنسجّل الصوت ${i + 1} من ${total}…`, 'now');
    let audio = null;
    for (let attempt = 0; attempt < 3 && !audio; attempt++) {
      try {
        const mp3 = await synthMp3(seg);
        audio = await decodeMp3(mp3);
        console.log('[stage] tts ' + i + ' dur=' + audio.duration.toFixed(2));
      } catch (e) {
        await sleep(900 * (attempt + 1));
      }
    }
    if (!audio) throw new Error('الصوت مش راضي يشتغل — جرّب تاني بعد شوية');
    state.segments[i] = { text: seg, audio };
    setProgress(0.3 + ((i + 1) / total) * 0.2);
  }
}

function buildTimeline() {
  const scenes = [];
  let t = 0;
  state.segments.forEach((seg, si) => {
    const segDur = seg.audio.duration + 0.45;
    const beats = state.beats.filter((b) => b.seg === si);
    const n = beats.length || 1;
    const each = segDur / n;
    beats.forEach((b, bi) => {
      const start = t + bi * each;
      scenes.push({
        img: b.img,
        start,
        dur: each,
        reverse: (si + bi) % 2 === 1,
        captions: [{ text: b.caption, start, end: start + each }],
        audio: bi === 0 ? seg.audio : null,
        audioStart: bi === 0 ? start : 0,
      });
    });
    t += segDur;
  });
  state.scenes = scenes;
  return t;
}

async function makeVideo() {
  if (state.busy) return;
  state.busy = true;
  makeBtn.disabled = true;
  stageCard.classList.remove('hidden');
  logEl.innerHTML = '';
  setProgress(0);
  $('stage-title').textContent = 'بنسجّل الصوت';

  try {
    console.log('[stage] narrate start');
    await narrate();
    console.log('[stage] narrate done');
    $('stage-title').textContent = 'بنركّب الفيديو';
    const total = buildTimeline();
    console.log('[stage] timeline ' + total.toFixed(1) + 's, scenes=' + state.scenes.length);
    logLine('بنعمل الفيديو… (' + Math.round(total) + ' ثانية)', 'now');
    const audioBuffer = mixAudio(state.scenes, total);
    console.log('[stage] audio mixed ' + audioBuffer.duration.toFixed(1));
    const blob = await renderMp4({
      timeline: { title: state.title, scenes: state.scenes },
      audioBuffer,
      totalDuration: total,
      onProgress: (p) => setProgress(0.5 + p * 0.5),
    });
    console.log('[stage] mp4 ' + blob.size);
    if (state.url) URL.revokeObjectURL(state.url);
    state.blob = blob;
    state.url = URL.createObjectURL(blob);
    player.src = state.url;
    downloadEl.href = state.url;
    downloadEl.download = (state.title.replace(/[^\u0600-\u06FF\w]+/g, '-') || 'video') + '.mp4';
    $('result-meta').textContent =
      (blob.size / 1048576).toFixed(1) + ' ميجا · ' + Math.round(total) + ' ثانية';
    resultCard.classList.remove('hidden');
    stageCard.classList.add('hidden');
    logEl.innerHTML = '';
    setProgress(1);
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) {
    logLine('حصلت مشكلة: ' + (e && e.message ? e.message : e), 'now');
    $('stage-title').textContent = 'وقفنا';
  } finally {
    state.busy = false;
    makeBtn.disabled = false;
  }
}

async function start() {
  const idea = ideaEl.value.trim();
  if (!idea) {
    ideaEl.focus();
    return;
  }
  if (state.busy) return;
  state.busy = true;
  goBtn.disabled = true;
  boardCard.classList.remove('hidden');
  resultCard.classList.add('hidden');
  stageCard.classList.add('hidden');
  logEl.innerHTML = '';
  boardEl.innerHTML = '';
  state.beats = [];
  state.segments = [];
  setProgress(0);
  try {
    await buildStoryboard(idea);
    await buildImages();
    makeBtn.disabled = false;
    boardCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (e) {
    logLine('حصلت مشكلة: ' + (e && e.message ? e.message : e), 'now');
    stageCard.classList.remove('hidden');
    $('stage-title').textContent = 'وقفنا';
  } finally {
    state.busy = false;
    goBtn.disabled = false;
  }
}

function reset() {
  state.beats = [];
  state.segments = [];
  state.scenes = [];
  boardEl.innerHTML = '';
  logEl.innerHTML = '';
  boardCard.classList.add('hidden');
  stageCard.classList.add('hidden');
  resultCard.classList.add('hidden');
  makeBtn.disabled = true;
  setProgress(0);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

goBtn.addEventListener('click', start);
makeBtn.addEventListener('click', makeVideo);
resetBtn.addEventListener('click', reset);
againBtn.addEventListener('click', () => {
  reset();
  ideaEl.focus();
});
document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    ideaEl.value = chip.dataset.idea;
    ideaEl.focus();
  });
});

// warm up the Arabic font so canvas text renders with it
if (document.fonts && document.fonts.load) {
  document.fonts.load('700 60px Cairo').catch(() => {});
}
