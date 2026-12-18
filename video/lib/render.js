// Canvas timeline + MP4 muxing, on top of mediabunny (MPL-2.0).
import {
  Output,
  Mp4OutputFormat,
  BufferTarget,
  CanvasSource,
  AudioBufferSource,
  QUALITY_HIGH,
} from './mediabunny.mjs';

export const W = 1280;
export const H = 720;
export const FPS = 30;
const XFADE = 0.5;

const AR_FONT = 'Cairo, "Noto Naskh Arabic", "Segoe UI", system-ui, sans-serif';

function cover(img, zoom, driftX, driftY) {
  const s = Math.max(W / img.width, H / img.height) * zoom;
  const dw = img.width * s;
  const dh = img.height * s;
  return {
    dx: (W - dw) / 2 + driftX,
    dy: (H - dh) / 2 + driftY,
    dw,
    dh,
  };
}

function drawScene(ctx, scene, localT, alpha) {
  const img = scene.img;
  if (!img) return;
  // slow push-in, alternating direction, with a slight horizontal drift
  const ease = localT;
  const zoom = 1.12 + 0.10 * ease;
  const dir = scene.reverse ? -1 : 1;
  const base = cover(img, zoom, 0, 0);
  const driftX = dir * (base.dw - W) * 0.18 * (ease - 0.5);
  // lift the frame up so the source's bottom strip (and its watermark) stays out of shot
  const driftY = -(base.dh - H) * 0.62;
  const g = cover(img, zoom, driftX, driftY);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, g.dx, g.dy, g.dw, g.dh);
  ctx.restore();
}

function wrapLines(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : w;
    if (ctx.measureText(next).width > maxWidth && cur) {
      lines.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  // at most two lines: fold the rest into the second
  if (lines.length > 2) return [lines[0], lines.slice(1).join(' ')];
  return lines;
}

function drawCaption(ctx, text) {
  if (!text) return;
  const scrim = ctx.createLinearGradient(0, H - 300, 0, H);
  scrim.addColorStop(0, 'rgba(0,0,0,0)');
  scrim.addColorStop(1, 'rgba(0,0,0,0.86)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, H - 300, W, 300);

  let size = 54;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.direction = 'rtl';
  let lines;
  for (;;) {
    ctx.font = `700 ${size}px ${AR_FONT}`;
    lines = wrapLines(ctx, text, W - 190);
    if (lines.length <= 2 || size <= 36) break;
    size -= 4;
  }
  ctx.font = `700 ${size}px ${AR_FONT}`;
  const lineH = size * 1.32;
  const bottom = H - 74;
  const firstY = bottom - (lines.length - 1) * lineH;
  lines.forEach((line, i) => {
    const y = firstY + i * lineH;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.85)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(line, W / 2, y);
    ctx.restore();
  });
}

function drawTitle(ctx, text, opacity) {
  if (!text || opacity <= 0) return;
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.font = `700 38px ${AR_FONT}`;
  const w = Math.min(W - 160, ctx.measureText(text).width + 76);
  const h = 74;
  const x = (W - w) / 2;
  const y = 54;
  const grad = ctx.createLinearGradient(x, y, x + w, y);
  grad.addColorStop(0, 'rgba(124,58,237,0.92)');
  grad.addColorStop(1, 'rgba(236,72,153,0.92)');
  ctx.fillStyle = grad;
  const r = 22;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, W / 2, y + h / 2 + 2, w - 40);
  ctx.restore();
}

function drawVignette(ctx) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.92);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.42)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function drawFrame(ctx, timeline, t) {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);

  const scenes = timeline.scenes;
  let idx = 0;
  for (let i = 0; i < scenes.length; i++) {
    if (t >= scenes[i].start && t < scenes[i].start + scenes[i].dur) { idx = i; break; }
    if (i === scenes.length - 1) idx = i;
  }
  const cur = scenes[idx];
  const localT = Math.min(1, Math.max(0, (t - cur.start) / cur.dur));

  if (idx > 0 && t - cur.start < XFADE) {
    const prev = scenes[idx - 1];
    drawScene(ctx, prev, 1, 1);
    drawScene(ctx, cur, 0, (t - cur.start) / XFADE);
  } else {
    drawScene(ctx, cur, localT, 1);
  }

  drawVignette(ctx);

  const cap = (cur.captions || []).find((c) => t >= c.start && t < c.end) || (cur.captions || []).slice(-1)[0];
  drawCaption(ctx, cap ? cap.text : '');

  const titleOpacity = Math.max(0, Math.min(1, (3.4 - t) / 0.6));
  if (idx === 0) drawTitle(ctx, timeline.title, titleOpacity);
}

/** Build the AudioBuffer for the whole timeline at 48 kHz. */
export function mixAudio(scenes, totalDuration, sampleRate = 48000) {
  const ctx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(
    1,
    Math.max(1, Math.ceil(totalDuration * sampleRate)),
    sampleRate
  );
  const buf = ctx.createBuffer(1, Math.max(1, Math.ceil(totalDuration * sampleRate)), sampleRate);
  const out = buf.getChannelData(0);
  for (const s of scenes) {
    if (!s.audio) continue;
    const src = s.audio.getChannelData(0);
    const offset = Math.floor(s.audioStart * sampleRate);
    const n = Math.min(src.length, out.length - offset);
    // small fade in/out per clip so joins do not click
    const fade = Math.min(Math.floor(0.01 * sampleRate), Math.floor(n / 2));
    for (let i = 0; i < n; i++) {
      let g = 1;
      if (i < fade) g = i / fade;
      else if (i > n - fade) g = (n - i) / fade;
      out[offset + i] += src[i] * g * 0.96;
    }
  }
  return buf;
}

async function pickAudioCodec(sampleRate, channels) {
  const candidates = [
    { mb: 'aac', wc: 'mp4a.40.2' },
    { mb: 'opus', wc: 'opus' },
  ];
  for (const c of candidates) {
    try {
      const s = await AudioEncoder.isConfigSupported({
        codec: c.wc,
        sampleRate,
        numberOfChannels: channels,
        bitrate: 128000,
      });
      if (s && s.supported) return c.mb;
    } catch (e) {}
  }
  return null;
}

/** Render the timeline to an MP4 Blob. */
export async function renderMp4({ timeline, audioBuffer, totalDuration, onProgress }) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { alpha: false });

  const audioCodec = audioBuffer
    ? await pickAudioCodec(audioBuffer.sampleRate, audioBuffer.numberOfChannels)
    : null;
  if (audioBuffer && !audioCodec) throw new Error('جهازك مش قادر يعمل صوت في الفيديو');

  const output = new Output({
    format: new Mp4OutputFormat({ fastStart: 'in-memory' }),
    target: new BufferTarget(),
  });
  const videoSource = new CanvasSource(canvas, {
    codec: 'avc',
    quality: QUALITY_HIGH,
    keyFrameInterval: 2,
  });
  output.addVideoTrack(videoSource);
  let audioSource = null;
  if (audioBuffer) {
    audioSource = new AudioBufferSource({ codec: audioCodec, quality: QUALITY_HIGH });
    output.addAudioTrack(audioSource);
  }

  await output.start();
  if (audioSource && audioBuffer) {
    await audioSource.add(audioBuffer);
    audioSource.close();
  }

  const frames = Math.max(1, Math.ceil(totalDuration * FPS));
  for (let i = 0; i < frames; i++) {
    const t = i / FPS;
    drawFrame(ctx, timeline, t);
    await videoSource.add(t, 1 / FPS);
    if (onProgress && i % 8 === 0) onProgress(i / frames);
  }
  videoSource.close();
  await output.finalize();
  if (onProgress) onProgress(1);
  return new Blob([output.target.buffer], { type: 'video/mp4' });
}

/** First frame, for the storyboard preview. */
export function previewFrame(timeline, t = 1.2) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  drawFrame(ctx, timeline, t);
  return canvas.toDataURL('image/jpeg', 0.8);
}
