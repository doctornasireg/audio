// Cinematic intro: gold dust gathers into the frame of image one, then image two,
// with the script's lines settling in gold underneath. Encodes with mediabunny.
import {
  Output,
  Mp4OutputFormat,
  BufferTarget,
  CanvasSource,
  QUALITY_VERY_HIGH,
} from './mediabunny.mjs';

export const W = 1280;
export const H = 720;
export const FPS = 30;
const AR = 'Cairo, "Segoe UI", system-ui, sans-serif';

const FRAME = { x: 200, y: 62, w: 880, h: 458, r: 26 };

const PALETTES = {
  gold: ['#fff6d5', '#f8dc8a', '#d9a521', '#7a5209'],
  silver: ['#ffffff', '#e2e8f0', '#a8b6c8', '#4b5563'],
  emerald: ['#eafff4', '#8ff0c0', '#22c07e', '#0a5b3c'],
  violet: ['#f6ecff', '#d8b4fe', '#a855f7', '#4c1d95'],
  blue: ['#e8f4ff', '#93c5fd', '#3b82f6', '#1e3a8a'],
  rose: ['#ffe9f1', '#fbb6ce', '#ec4899', '#7d1a44'],
};
export const PALETTE_NAMES = Object.keys(PALETTES);

const clamp01 = (x) => Math.max(0, Math.min(1, x));
function smooth(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}
function rnd(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** Sample the ring around the picture frame. */
function ringPoints(seed) {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 30;
  roundRectPath(ctx, FRAME.x, FRAME.y, FRAME.w, FRAME.h, FRAME.r);
  ctx.stroke();
  const d = ctx.getImageData(0, 0, W, H).data;
  const pts = [];
  for (let y = 0; y < H; y += 3) {
    for (let x = 0; x < W; x += 3) {
      if (d[(y * W + x) * 4 + 3] > 120) pts.push([x, y]);
    }
  }
  const r = rnd(seed);
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    const tmp = pts[i]; pts[i] = pts[j]; pts[j] = tmp;
  }
  return pts;
}

export function makeTimeline(opts) {
  const ring = ringPoints(5);
  const r = rnd(31);
  const n = Math.min(5200, Math.max(3200, ring.length));
  const parts = [];
  for (let i = 0; i < n; i++) {
    const p = ring[i % ring.length];
    const wander = i % 9 === 0; // a few stay loose so the field never dies
    const ang = r() * Math.PI * 2;
    const rad = 320 + r() * 620;
    parts.push({
      sx: W / 2 + Math.cos(ang) * rad,
      sy: H / 2 + Math.sin(ang) * rad * 0.75,
      tx: p[0] + (r() - 0.5) * 3,
      ty: p[1] + (r() - 0.5) * 3,
      delay: r() * 0.55,
      size: 1.1 + r() * 2.2,
      drift: 0.4 + r() * 1.7,
      phase: r() * Math.PI * 2,
      hot: r() < 0.14,
      wander,
      wx: p[0] + (r() - 0.5) * 260,
      wy: p[1] + (r() - 0.5) * 200,
    });
  }
  return { ...opts, particles: parts, palette: PALETTES[opts.color] || PALETTES.gold };
}

function drawBackground(ctx) {
  const g = ctx.createRadialGradient(W / 2, H / 2 - 40, 30, W / 2, H / 2, W * 0.78);
  g.addColorStop(0, '#131009');
  g.addColorStop(0.5, '#0a0908');
  g.addColorStop(1, '#030303');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function drawParticles(ctx, tl, t, d) {
  const pal = tl.palette;
  const conv1 = [0.04 * d, 0.26 * d];
  const move = [0.40 * d, 0.60 * d];
  const buckets = [[], [], [], [], []];
  for (const p of tl.particles) {
    let x, y, a;
    const t0 = conv1[0] + p.delay;
    if (t < move[0]) {
      const k = smooth(t0, conv1[1] + p.delay, t);
      const loose = 1 - k;
      x = p.sx + (p.tx - p.sx) * k + Math.sin(t * 2.1 * p.drift + p.phase) * 30 * loose;
      y = p.sy + (p.ty - p.sy) * k + Math.cos(t * 1.6 * p.drift + p.phase) * 22 * loose;
      a = 0.14 + 0.86 * k;
      if (p.wander) a *= 0.55;
    } else {
      const k = smooth(move[0], move[1], t);
      if (p.wander) {
        x = p.wx + Math.sin(t * 1.4 + p.phase) * 60;
        y = p.wy + Math.cos(t * 1.1 + p.phase) * 44;
        a = 0.5;
      } else {
        x = p.tx + Math.sin(t * 3 + p.phase) * 1.1;
        y = p.ty + Math.cos(t * 2.6 + p.phase) * 1.1;
        a = 1 - 0.5 * smooth(move[1], move[1] + 0.5 * d, t);
      }
    }
    // global breathing so the dust is alive throughout
    a *= 0.82 + 0.18 * Math.sin(t * 2.4 + p.phase);
    const alpha = clamp01(a) * (p.hot ? 1 : 0.82);
    const bi = Math.min(4, Math.floor(alpha * 4.999));
    buckets[bi].push(x, y, p.size);
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let b = 4; b >= 0; b--) {
    const arr = buckets[b];
    if (!arr.length) continue;
    ctx.globalAlpha = (b + 0.6) / 5;
    ctx.fillStyle = b >= 3 ? pal[0] : pal[1];
    for (let i = 0; i < arr.length; i += 3) {
      const s = arr[i + 2];
      ctx.fillRect(arr[i] - s / 2, arr[i + 1] - s / 2, s, s);
    }
  }
  ctx.restore();
}

function drawPicture(ctx, img, alpha, zoom, pal) {
  if (!img || alpha <= 0.002) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  roundRectPath(ctx, FRAME.x, FRAME.y, FRAME.w, FRAME.h, FRAME.r);
  ctx.clip();
  const s = Math.max(FRAME.w / img.width, FRAME.h / img.height) * zoom;
  const dw = img.width * s;
  const dh = img.height * s;
  ctx.drawImage(img, FRAME.x + (FRAME.w - dw) / 2, FRAME.y + (FRAME.h - dh) / 2, dw, dh);
  // warm grade over the picture
  const g = ctx.createLinearGradient(FRAME.x, FRAME.y, FRAME.x, FRAME.y + FRAME.h);
  g.addColorStop(0, 'rgba(255,214,130,0.10)');
  g.addColorStop(0.5, 'rgba(0,0,0,0.06)');
  g.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = g;
  ctx.fillRect(FRAME.x, FRAME.y, FRAME.w, FRAME.h);
  ctx.restore();

  // glowing gold edge
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = pal[1];
  ctx.lineWidth = 2.4;
  ctx.shadowColor = pal[2];
  ctx.shadowBlur = 26;
  roundRectPath(ctx, FRAME.x, FRAME.y, FRAME.w, FRAME.h, FRAME.r);
  ctx.stroke();
  ctx.restore();
}

function drawSweep(ctx, t, d, pal) {
  // a light bar crossing the picture as it lands
  const spans = [
    [0.24 * d, 0.36 * d, FRAME.y],
    [0.58 * d, 0.70 * d, FRAME.y],
  ];
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const [a, b, y0] of spans) {
    const k = smooth(a, b, t);
    if (k <= 0 || k >= 1) continue;
    const x = FRAME.x - 220 + k * (FRAME.w + 440);
    const g = ctx.createLinearGradient(x - 260, 0, x + 260, 0);
    g.addColorStop(0, 'rgba(0,0,0,0)');
    g.addColorStop(0.5, pal[0]);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.30 * Math.sin(k * Math.PI);
    ctx.fillStyle = g;
    ctx.save();
    roundRectPath(ctx, FRAME.x, y0, FRAME.w, FRAME.h, FRAME.r);
    ctx.clip();
    ctx.translate(x, FRAME.y + FRAME.h / 2);
    ctx.rotate(-0.28);
    ctx.fillRect(-120, -FRAME.h, 240, FRAME.h * 2);
    ctx.restore();
  }
  ctx.restore();
}

function wrap(ctx, text, maxW) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? cur + ' ' + w : w;
    if (ctx.measureText(next).width > maxW && cur) { lines.push(cur); cur = w; }
    else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}

function drawLine(ctx, text, alpha, t, pal) {
  if (!text || alpha <= 0.002) return;
  const top = FRAME.y + FRAME.h + 20;
  const bottom = H - 26;
  const avail = bottom - top;
  let size = 60;
  let lines = [];
  let lh = 0;
  ctx.save();
  ctx.direction = 'rtl';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (;;) {
    ctx.font = `900 ${size}px ${AR}`;
    lines = wrap(ctx, text, FRAME.w - 40);
    lh = size * 1.3;
    const total = lines.length * lh;
    if (total <= avail && lines.length <= 3) break;
    if (size <= 26) break;
    size -= 2;
  }
  const total = lines.length * lh;
  const firstY = top + Math.max(0, (avail - total) / 2) + lh / 2;
  const pulse = 0.8 + 0.2 * Math.sin(t * 2.2);
  const grad = ctx.createLinearGradient(0, top, 0, bottom);
  grad.addColorStop(0, pal[0]);
  grad.addColorStop(0.5, pal[1]);
  grad.addColorStop(1, pal[2]);
  ctx.globalAlpha = alpha;
  ctx.shadowColor = pal[2];
  ctx.shadowBlur = 22 * pulse;
  ctx.fillStyle = grad;
  lines.forEach((l, i) => ctx.fillText(l, W / 2, firstY + i * lh));
  ctx.shadowBlur = 0;
  ctx.globalAlpha = alpha * 0.5;
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = pal[0];
  lines.forEach((l, i) => ctx.strokeText(l, W / 2, firstY + i * lh));
  ctx.restore();
}

function drawVignette(ctx) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.34, W / 2, H / 2, H * 1.0);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.8)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function drawFrame(ctx, tl, t, d) {
  drawBackground(ctx);
  drawParticles(ctx, tl, t, d);
  const a1 = smooth(0.20 * d, 0.31 * d, t) * (1 - smooth(0.40 * d, 0.47 * d, t));
  const a2 = smooth(0.55 * d, 0.66 * d, t);
  drawPicture(ctx, tl.img1, a1, 1.08 - 0.08 * smooth(0.20 * d, 0.5 * d, t), tl.palette);
  drawPicture(ctx, tl.img2, a2, 1.08 - 0.08 * smooth(0.55 * d, 0.9 * d, t), tl.palette);
  drawSweep(ctx, t, d, tl.palette);
  const l1 = smooth(0.26 * d, 0.35 * d, t) * (1 - smooth(0.40 * d, 0.46 * d, t));
  const l2 = smooth(0.60 * d, 0.69 * d, t);
  drawLine(ctx, tl.line1, l1, t, tl.palette);
  drawLine(ctx, tl.line2, l2, t, tl.palette);
  drawVignette(ctx);
}

export async function renderIntro(tl, { duration = 8, onProgress } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d', { alpha: false });

  const output = new Output({
    format: new Mp4OutputFormat({ fastStart: 'in-memory' }),
    target: new BufferTarget(),
  });
  const video = new CanvasSource(canvas, {
    codec: 'avc',
    quality: QUALITY_VERY_HIGH,
    keyFrameInterval: 2,
  });
  output.addVideoTrack(video);
  await output.start();

  const frames = Math.ceil(duration * FPS);
  for (let i = 0; i < frames; i++) {
    const t = i / FPS;
    drawFrame(ctx, tl, t, duration);
    await video.add(t, 1 / FPS);
    if (onProgress && i % 6 === 0) onProgress(i / frames);
  }
  video.close();
  await output.finalize();
  if (onProgress) onProgress(1);
  return new Blob([output.target.buffer], { type: 'video/mp4' });
}

export function previewStill(tl, t, duration = 8) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  drawFrame(canvas.getContext('2d'), tl, t, duration);
  return canvas.toDataURL('image/jpeg', 0.85);
}
