// Three cinematic treatments for the brand intro. Each is a different film.
import {
  Output, Mp4OutputFormat, BufferTarget, CanvasSource, QUALITY_VERY_HIGH,
} from './mediabunny.mjs';

export const W = 1280;
export const H = 720;
export const FPS = 30;
const DISPLAY = '"Aref Ruqaa", Cairo, serif';
const HEAVY = 'Lalezar, Cairo, sans-serif';
const BODY = 'Cairo, sans-serif';
const MARK_Y = 292;
const WORD_Y = 536;
const CAP_TOP = 594;

const PALS = {
  gold: { name: 'gold', light: '#fff6d5', mid: '#f8dc8a', deep: '#d9a521', dark: '#7a5209', bg0: '#131009', bg1: '#030303' },
  lapis: { name: 'lapis', light: '#fff8e0', mid: '#f0cf7a', deep: '#c08b1e', dark: '#0a1a3a', bg0: '#0b1a35', bg1: '#02060f' },
  amber: { name: 'amber', light: '#fff1c9', mid: '#ffc35c', deep: '#f07b1d', dark: '#7a2c05', bg0: '#1a0d05', bg1: '#050201' },
};
export const STYLE_NAMES = ['light', 'cartouche', 'impact'];
export const STYLE_LABELS = { light: 'الضوء', cartouche: 'خرطوش', impact: 'صدمة' };

const c01 = (x) => Math.max(0, Math.min(1, x));
const smooth = (a, b, x) => { const t = c01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
function rnd(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

function maskPoints(draw, step, cap, seed) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  draw(ctx);
  const d = ctx.getImageData(0, 0, W, H).data;
  const pts = [];
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 120) pts.push([x, y]);
  const r = rnd(seed || 3);
  for (let i = pts.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = pts[i]; pts[i] = pts[j]; pts[j] = t; }
  return pts.slice(0, cap);
}

function textMask(text, font, weight, size, y, cap, seed) {
  return maskPoints((ctx) => {
    ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    let s = size;
    for (;;) { ctx.font = `${weight} ${s}px ${font}`; if (ctx.measureText(text).width <= W - 160 || s <= 40) break; s -= 6; }
    ctx.fillText(text, W / 2, y);
  }, 3, cap, seed);
}

function dust(n, seed) {
  const r = rnd(seed);
  const out = [];
  for (let i = 0; i < n; i++) {
    const ang = r() * Math.PI * 2, rad = 120 + r() * 760;
    out.push({
      sx: W / 2 + Math.cos(ang) * rad, sy: H / 2 + Math.sin(ang) * rad * 0.72,
      size: 0.8 + r() * 2.2, phase: r() * 6.28, drift: 0.3 + r() * 1.8,
      hot: r() < 0.1, layer: r() < 0.55 ? 0 : r() < 0.8 ? 1 : 2,
      delay: r() * 0.5,
    });
  }
  return out;
}

function field(ctx, parts, t, pal, project, scale) {
  const buckets = [[], [], [], [], []];
  for (const p of parts) {
    const depth = p.layer === 0 ? 0.45 : p.layer === 1 ? 0.75 : 1;
    const pr = project(p, t, depth);
    if (!pr) continue;
    const [x, y, a0, sz] = pr;
    const alpha = c01(a0 * (0.7 + 0.3 * Math.sin(t * 2.3 + p.phase))) * (p.hot ? 1 : 0.8);
    const bi = Math.min(4, Math.floor(alpha * 4.999));
    buckets[bi].push(x, y, (sz || p.size) * depth * scale);
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let b = 4; b >= 0; b--) {
    const arr = buckets[b];
    if (!arr.length) continue;
    ctx.globalAlpha = (b + 0.6) / 5;
    ctx.fillStyle = b >= 3 ? pal.light : pal.mid;
    for (let i = 0; i < arr.length; i += 3) {
      const s = arr[i + 2];
      ctx.fillRect(arr[i] - s / 2, arr[i + 1] - s / 2, s, s);
    }
  }
  ctx.restore();
}

function vignette(ctx, strength = 0.82) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 1.02);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, `rgba(0,0,0,${strength})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

function bg(ctx, pal) {
  const g = ctx.createRadialGradient(W / 2, H / 2 - 30, 30, W / 2, H / 2, W * 0.8);
  g.addColorStop(0, pal.bg0); g.addColorStop(0.55, pal.bg1); g.addColorStop(1, '#010101');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}

function rays(ctx, t, pal, strength = 0.1) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const cx = W / 2, cy = H / 2 - 30;
  for (let i = 0; i < 7; i++) {
    const ang = -0.9 + i * 0.3 + Math.sin(t * 0.6 + i) * 0.02;
    const len = 900;
    const g = ctx.createLinearGradient(cx, cy, cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
    g.addColorStop(0, pal.mid);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = strength * (0.5 + 0.5 * Math.sin(t * 1.3 + i * 1.7));
    ctx.strokeStyle = g;
    ctx.lineWidth = 2 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
    ctx.stroke();
  }
  ctx.restore();
}

function wrap(ctx, text, maxW) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const out = []; let cur = '';
  for (const w of words) {
    const nx = cur ? cur + ' ' + w : w;
    if (ctx.measureText(nx).width > maxW && cur) { out.push(cur); cur = w; } else cur = nx;
  }
  if (cur) out.push(cur);
  return out;
}

function caption(ctx, text, alpha, pal, opts = {}) {
  if (!text || alpha <= 0.003) return;
  const top = opts.top != null ? opts.top : H - 150;
  const bottom = opts.bottom != null ? opts.bottom : H - 26;
  const avail = bottom - top;
  let size = opts.size || 56;
  let lines = [], lh = 0;
  ctx.save();
  ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const font = opts.font || BODY;
  for (;;) {
    ctx.font = `${opts.weight || 900} ${size}px ${font}`;
    lines = wrap(ctx, text, opts.width || W - 240);
    lh = size * 1.28;
    if (lines.length * lh <= avail && lines.length <= 3) break;
    if (size <= 24) break;
    size -= 2;
  }
  const firstY = top + Math.max(0, (avail - lines.length * lh) / 2) + lh / 2;
  const grad = ctx.createLinearGradient(0, top, 0, bottom);
  grad.addColorStop(0, pal.light); grad.addColorStop(0.55, pal.mid); grad.addColorStop(1, pal.deep);
  ctx.globalAlpha = alpha;
  ctx.shadowColor = pal.mid; ctx.shadowBlur = opts.glow != null ? opts.glow : 20;
  ctx.fillStyle = grad;
  lines.forEach((l, i) => ctx.fillText(l, W / 2, firstY + i * lh));
  ctx.restore();
}

function softBackdrop(img, alphaScale) {
  const c = document.createElement('canvas');
  c.width = 200; c.height = 113;
  const ctx = c.getContext('2d');
  const s = Math.max(c.width / img.width, c.height / img.height);
  ctx.drawImage(img, (c.width - img.width * s) / 2, (c.height - img.height * s) / 2, img.width * s, img.height * s);
  return c;
}

export function buildScene({ style, img1, img2, line1, line2, brand, seed = 7 }) {
  const pal = style === 'cartouche' ? PALS.lapis : style === 'impact' ? PALS.amber : PALS.gold;
  const initial = (brand || 'ب').trim().charAt(0);
  const scene = { style, img1, img2, line1, line2, brand, initial, pal, seed };

  if (style === 'light') {
    scene.mark = maskPoints((ctx) => {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
      ctx.font = `700 400px ${DISPLAY}`;
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 16;
      ctx.lineJoin = 'round';
      ctx.strokeText(initial, W / 2, MARK_Y);
    }, 2, 6000, seed);
    scene.word = textMask(brand, DISPLAY, 700, 80, WORD_Y, 2600, seed + 1);
  } else if (style === 'cartouche') {
    scene.mark = maskPoints((ctx) => {
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 16;
      ctx.beginPath(); ctx.ellipse(W / 2, MARK_Y - 20, 250, 205, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 9;
      ctx.beginPath(); ctx.ellipse(W / 2, MARK_Y - 20, 220, 176, 0, 0, Math.PI * 2); ctx.stroke();
      // hieroglyph ticks
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        const x = W / 2 + Math.cos(a) * 288, y = MARK_Y - 20 + Math.sin(a) * 240;
        ctx.fillRect(x - 2, y - 16, 5, 32);
      }
    }, 3, 5600, seed);
    scene.word = textMask(brand, DISPLAY, 700, 86, WORD_Y, 2400, seed + 2);
  } else {
    scene.mark = textMask(brand, HEAVY, 400, 150, MARK_Y + 20, 6000, seed);
    scene.word = scene.mark;
  }
  scene.dust = dust(2600, seed + 5);
  scene.back1 = img1 ? softBackdrop(img1) : null;
  scene.back2 = img2 ? softBackdrop(img2) : null;
  return scene;
}

/* ---------- treatment one: the mark is drawn by light ---------- */
function drawLight(ctx, sc, t, d, camera) {
  const pal = sc.pal;
  bg(ctx, pal);
  const imgA1 = smooth(0.50 * d, 0.66 * d, t) * (1 - smooth(0.84 * d, 0.94 * d, t));
  const imgA2 = smooth(0.84 * d, 0.95 * d, t);
  for (const [back, a] of [[sc.back1, imgA1], [sc.back2, imgA2]]) {
    if (!back || a <= 0.004) continue;
    ctx.save();
    ctx.globalAlpha = 0.5 * a;
    ctx.filter = 'blur(2px)';
    const s = (1.04 + 0.05 * camera);
    ctx.drawImage(back, (W - W * s) / 2, (H - H * s) / 2, W * s, H * s);
    ctx.filter = 'none';
    ctx.restore();
  }
  rays(ctx, t, pal, 0.07);

  const mark = sc.mark;
  const total = mark.length;
  field(ctx, sc.dust, t, pal, (p, tt) => {
    const k = smooth(0.10 * d + p.delay * 0.1 * d, 0.40 * d + p.delay * 0.1 * d, tt);
    const wob = (1 - k) * 40;
    return [p.sx + (W / 2 - p.sx) * 0.2 + Math.sin(tt * p.drift + p.phase) * wob,
            p.sy + (H / 2 - p.sy) * 0.2 + Math.cos(tt * p.drift * 0.9 + p.phase) * wob,
            0.1 + 0.5 * k];
  }, 1);

  // the letterform itself, built point by point from the top down
  const parts = [];
  const cxg = W / 2, cyg = MARK_Y;
  const sorted = mark.slice().sort((a, b) => {
    const aa = Math.atan2(a[1] - cyg, a[0] - cxg);
    const bb = Math.atan2(b[1] - cyg, b[0] - cxg);
    return aa - bb;
  });
  const cap = 4200;
  for (let i = 0; i < Math.min(cap, sorted.length); i++) {
    const h1 = ((i * 9301 + 49297) % 233280) / 233280;
    const h2 = ((i * 4523 + 12345) % 199999) / 199999;
    const tx = sorted[i][0] + (h1 - 0.5) * 3.4;
    const ty = sorted[i][1] + (h2 - 0.5) * 3.4;
    const delay = (i / sorted.length) * 0.42 * d;
    const k = smooth(0.12 * d + delay, 0.36 * d + delay, t);
    const p = sc.dust[i % sc.dust.length];
    const ang = p.phase;
    const sx = tx + Math.cos(ang) * 420 * (1 - k);
    const sy = ty + Math.sin(ang) * 320 * (1 - k);
    parts.push([sx + (tx - sx) * k, sy + (ty - sy) * k, k, 0.45 + h1 * 0.55, 0.9 + h2 * 1.4]);
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const bk = [[], [], [], [], []];
  for (const p of parts) {
    const a = Math.max(0, Math.min(1, p[3] * p[2]));
    bk[Math.min(4, Math.floor(a * 4.999))].push(p);
  }
  for (let b = 0; b < 5; b++) {
    if (!bk[b].length) continue;
    ctx.globalAlpha = (b + 0.7) / 5;
    ctx.fillStyle = b >= 3 ? pal.light : pal.mid;
    for (const p of bk[b]) ctx.fillRect(p[0] - p[4] / 2, p[1] - p[4] / 2, p[4], p[4]);
  }
  ctx.restore();

  // the stroke itself drawn in light, revealed around the contour
  const draw = smooth(0.16 * d, 0.44 * d, t);
  if (draw > 0.01) {
    ctx.save();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.font = `700 400px ${DISPLAY}`;
    const cx = W / 2, cy = MARK_Y;
    const start = -Math.PI / 2;
    const sweep = Math.PI * 2 * draw;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 460, start, start + sweep);
    ctx.closePath();
    ctx.clip();
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = pal.light;
    ctx.lineWidth = 2.6;
    ctx.shadowColor = pal.mid;
    ctx.shadowBlur = 34;
    ctx.strokeText(sc.initial, W / 2, MARK_Y);
    ctx.restore();
  }

  // wordmark assembles, then sharpens
  const wA = smooth(0.58 * d, 0.72 * d, t);
  if (wA > 0.01) {
    ctx.save();
    ctx.globalAlpha = wA;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.font = `700 96px ${DISPLAY}`;
    const g = ctx.createLinearGradient(0, WORD_Y - 60, 0, WORD_Y + 40);
    g.addColorStop(0, pal.light); g.addColorStop(0.6, pal.mid); g.addColorStop(1, pal.deep);
    ctx.fillStyle = g;
    ctx.shadowColor = pal.mid; ctx.shadowBlur = 24;
    ctx.fillText(sc.brand, W / 2, WORD_Y);
    ctx.restore();
  }
  caption(ctx, sc.line1, smooth(0.30 * d, 0.42 * d, t) * (1 - smooth(0.74 * d, 0.82 * d, t)), pal, { top: 22, bottom: 168, size: 48, glow: 22 });
  caption(ctx, sc.line2, smooth(0.82 * d, 0.92 * d, t), pal, { top: CAP_TOP, size: 44, glow: 18 });
  vignette(ctx, 0.78);
}

/* ---------- treatment two: the cartouche ---------- */
function drawCartouche(ctx, sc, t, d, camera) {
  const pal = sc.pal;
  bg(ctx, pal);

  const rise = smooth(0.62 * d, 0.82 * d, t);
  if (sc.back1 && rise > 0.004) {
    ctx.save();
    ctx.globalAlpha = 0.62 * rise;
    ctx.filter = 'blur(2px)';
    const s = 1.04 + 0.05 * camera;
    const y = (H - H * s) / 2 + (1 - rise) * 90;
    ctx.drawImage(sc.back1, (W - W * s) / 2, y, W * s, H * s);
    ctx.filter = 'none';
    ctx.restore();
  }

  // dust spirals into the cartouche ring
  const ring = sc.mark;
  field(ctx, sc.dust, t, pal, (p, tt) => {
    const idx = Math.floor((p.phase * 1000)) % ring.length;
    const [tx, ty] = ring[idx];
    const k = smooth(0.10 * d + p.delay * 0.2 * d, 0.44 * d + p.delay * 0.2 * d, tt);
    const ang = p.phase + (1 - k) * 5.5;
    const rad = 520 * (1 - k);
    const sx = W / 2 + Math.cos(ang) * rad;
    const sy = MARK_Y - 20 + Math.sin(ang) * rad * 0.7;
    return [sx + (tx - sx) * k, sy + (ty - sy) * k, 0.12 + 0.75 * k];
  }, 1);

  // the pearl
  const pk = smooth(0.44 * d, 0.62 * d, t);
  if (pk > 0.01) {
    const cx = W / 2, cy = MARK_Y - 20, r = 24 + 8 * pk;
    ctx.save();
    ctx.globalAlpha = pk;
    const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, 1, cx, cy, r * 2.6);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.25, pal.light);
    g.addColorStop(0.6, 'rgba(200,220,255,0.35)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, r * 2.6, 0, 6.283); ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath(); ctx.arc(cx - r * 0.3, cy - r * 0.35, r * 0.22, 0, 6.283); ctx.fill();
    ctx.restore();
  }

  const nameA = smooth(0.52 * d, 0.68 * d, t);
  if (nameA > 0.01) {
    ctx.save();
    ctx.globalAlpha = nameA;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.font = `700 92px ${DISPLAY}`;
    const g = ctx.createLinearGradient(0, H / 2 - 190, 0, H / 2 + 40);
    g.addColorStop(0, pal.light); g.addColorStop(0.55, pal.mid); g.addColorStop(1, pal.deep);
    ctx.fillStyle = g;
    ctx.shadowColor = pal.mid; ctx.shadowBlur = 30;
    ctx.fillText(sc.brand, W / 2, WORD_Y);
    ctx.restore();
  }
  rays(ctx, t, pal, 0.06);
  caption(ctx, sc.line1, smooth(0.20 * d, 0.34 * d, t) * (1 - smooth(0.56 * d, 0.64 * d, t)), pal, { top: CAP_TOP, size: 44, glow: 16 });
  caption(ctx, sc.line2, smooth(0.76 * d, 0.88 * d, t), pal, { top: CAP_TOP, size: 44, glow: 16 });
  vignette(ctx, 0.8);
}

/* ---------- treatment three: impact ---------- */
function drawImpact(ctx, sc, t, d, camera) {
  const pal = sc.pal;
  bg(ctx, pal);
  const burst = [0.06 * d, 0.20 * d];
  const snap = [0.20 * d, 0.42 * d];

  const imgA = smooth(0.46 * d, 0.56 * d, t);
  if (sc.back1 && imgA > 0.004) {
    ctx.save();
    const s = 1.22 - 0.16 * smooth(0.46 * d, 0.78 * d, t);
    ctx.globalAlpha = 0.6 * imgA;
    ctx.filter = 'blur(3px)';
    ctx.drawImage(sc.back1, (W - W * s) / 2, (H - H * s) / 2, W * s, H * s);
    ctx.filter = 'none';
    ctx.restore();
  }

  const mark = sc.mark;
  field(ctx, sc.dust, t, pal, (p, tt) => {
    const [tx, ty] = mark[Math.floor(p.phase * 900) % mark.length];
    if (tt < snap[0]) {
      const k = smooth(burst[0] + p.delay * 0.05 * d, burst[1], tt);
      const ang = p.phase;
      const rad = k * (700 + p.drift * 260);
      return [W / 2 + Math.cos(ang) * rad, H / 2 - 40 + Math.sin(ang) * rad * 0.75, 0.35 + 0.6 * k];
    }
    const k = smooth(snap[0] + p.delay * 0.1 * d, snap[1] + p.delay * 0.1 * d, tt);
    const ang = p.phase;
    const rad = (1 - k) * (700 + p.drift * 260);
    const x = W / 2 + Math.cos(ang) * rad, y = H / 2 - 40 + Math.sin(ang) * rad * 0.75;
    return [x + (tx - x) * k, y + (ty - y) * k, 0.35 + 0.65 * k];
  }, 1);

  const flash = Math.max(0, 1 - Math.abs(t - 0.42 * d) / (0.06 * d));
  if (flash > 0.01) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.5 * flash;
    const g = ctx.createRadialGradient(W / 2, H / 2 - 40, 10, W / 2, H / 2 - 40, 700);
    g.addColorStop(0, pal.light);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  const typeA = smooth(0.40 * d, 0.50 * d, t);
  if (typeA > 0.01) {
    const punch = 1 + 0.10 * (1 - smooth(0.40 * d, 0.55 * d, t));
    ctx.save();
    ctx.globalAlpha = typeA;
    ctx.translate(W / 2, MARK_Y + 10);
    ctx.scale(punch, punch);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.font = `400 150px ${HEAVY}`;
    const g = ctx.createLinearGradient(0, -90, 0, 90);
    g.addColorStop(0, pal.light); g.addColorStop(0.5, pal.mid); g.addColorStop(1, pal.deep);
    ctx.fillStyle = g;
    ctx.shadowColor = pal.deep; ctx.shadowBlur = 40;
    ctx.fillText(sc.brand, 0, 0);
    ctx.restore();
  }
  caption(ctx, sc.line1, smooth(0.24 * d, 0.36 * d, t) * (1 - smooth(0.68 * d, 0.76 * d, t)), pal, { top: CAP_TOP, size: 46, glow: 20 });
  caption(ctx, sc.line2, smooth(0.78 * d, 0.88 * d, t), pal, { top: CAP_TOP, size: 44, glow: 18 });
  vignette(ctx, 0.85);
}

const DRAW = { light: drawLight, cartouche: drawCartouche, impact: drawImpact };

export async function renderStyle(sc, { duration = 8, onProgress } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d', { alpha: false });
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target: new BufferTarget() });
  const video = new CanvasSource(canvas, { codec: 'avc', quality: QUALITY_VERY_HIGH, keyFrameInterval: 2 });
  output.addVideoTrack(video);
  await output.start();
  const frames = Math.ceil(duration * FPS);
  const draw = DRAW[sc.style] || drawLight;
  for (let i = 0; i < frames; i++) {
    const t = i / FPS;
    const camera = smooth(0, 1, t / duration);
    ctx.save();
    const cs = 1 + 0.045 * camera;
    ctx.translate(W / 2, H / 2);
    ctx.scale(cs, cs);
    ctx.translate(-W / 2, -H / 2);
    draw(ctx, sc, t, duration, camera);
    ctx.restore();
    await video.add(t, 1 / FPS);
    if (onProgress && i % 6 === 0) onProgress(i / frames);
  }
  video.close();
  await output.finalize();
  if (onProgress) onProgress(1);
  return new Blob([output.target.buffer], { type: 'video/mp4' });
}

export function stillFor(sc, t, duration = 8) {
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  (DRAW[sc.style] || drawLight)(canvas.getContext('2d'), sc, t, duration, 0.6);
  return canvas.toDataURL('image/jpeg', 0.85);
}
