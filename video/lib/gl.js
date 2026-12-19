// WebGL renderer for the brand intro: real 3D particle field, perspective camera,
// bloom, god rays, grain and chromatic aberration. Encodes with mediabunny.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Output, Mp4OutputFormat, BufferTarget, CanvasSource, QUALITY_VERY_HIGH } from './mediabunny.mjs';

export const W = 1280;
export const H = 720;
export const FPS = 30;

const UNIT = 128; // canvas px per world unit
const toWorld = (x, y) => [(x - W / 2) / UNIT, (H / 2 - y) / UNIT];

function sampleMask(draw, step, cap) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  draw(ctx);
  const d = ctx.getImageData(0, 0, W, H).data;
  const pts = [];
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 110) pts.push([x, y]);
  let s = 12345;
  const r = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = pts.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = pts[i]; pts[i] = pts[j]; pts[j] = t; }
  return pts.slice(0, cap);
}

const GodRaysShader = {
  uniforms: { tDiffuse: { value: null }, uCenter: { value: new THREE.Vector2(0.5, 0.5) }, uStrength: { value: 0.9 }, uTime: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform vec2 uCenter; uniform float uStrength; uniform float uTime;
    varying vec2 vUv;
    void main(){
      vec2 dir = vUv - uCenter;
      float dist = length(dir);
      vec3 sum = vec3(0.0);
      const int N = 40;
      float stepLen = 0.9 / float(N);
      for (int i = 0; i < N; i++) {
        float f = float(i) / float(N);
        vec2 uv = vUv - dir * stepLen * f;
        vec4 c = texture2D(tDiffuse, uv);
        float w = pow(1.0 - f, 2.2);
        sum += c.rgb * w;
      }
      vec4 base = texture2D(tDiffuse, vUv);
      float falloff = smoothstep(1.1, 0.15, dist);
      gl_FragColor = vec4(base.rgb + sum * uStrength * 0.22 * falloff, base.a);
    }`,
};

const FinishShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uGrain: { value: 0.055 }, uCA: { value: 0.0016 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uGrain; uniform float uCA;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    void main(){
      vec2 d = vUv - 0.5;
      float r2 = dot(d, d);
      vec2 off = d * uCA * (0.4 + r2 * 2.2);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv + off).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv - off).b;
      float vig = smoothstep(0.95, 0.25, length(d));
      col *= mix(0.55, 1.0, vig);
      float g = hash(vUv * vec2(1920.0, 1080.0) + uTime * 60.0) - 0.5;
      col += g * uGrain;
      gl_FragColor = vec4(col, 1.0);
    }`,
};

const TypeShader = {
  uniforms: {
    tDiffuse: { value: null }, tMask: { value: null }, tBlur: { value: null },
    uNameA: { value: 0 }, uSubA: { value: 0 }, uSweep: { value: -3 },
    uRes: { value: new THREE.Vector2(1280, 720) },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform sampler2D tMask; uniform sampler2D tBlur;
    uniform float uNameA; uniform float uSubA; uniform float uSweep; uniform vec2 uRes;
    varying vec2 vUv;
    vec3 metal(float a, float nameMix, float y01, float band){
      float h = 2.2 / uRes.y;
      float up = texture2D(tMask, vUv + vec2(0.0, h)).a;
      float dn = texture2D(tMask, vUv - vec2(0.0, h)).a;
      float topRim = clamp(a - up, 0.0, 1.0);
      float botRim = clamp(a - dn, 0.0, 1.0);
      vec3 crown = vec3(1.00, 0.92, 0.68);
      vec3 mid   = vec3(1.00, 0.70, 0.20);
      vec3 foot  = vec3(0.50, 0.24, 0.03);
      vec3 m = mix(foot, mid, smoothstep(0.0, 0.55, y01));
      m = mix(m, crown, smoothstep(0.55, 1.0, y01));
      m += topRim * vec3(1.0, 0.96, 0.82) * (0.85 * nameMix + 0.35);
      m *= (1.0 - 0.42 * botRim);
      m += band * vec3(1.0, 0.94, 0.78) * (0.55 * nameMix + 0.18);
      m = mix(m, vec3(1.00, 0.74, 0.30), (1.0 - nameMix) * 0.55);
      return m * 1.10;
    }
    void main(){
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      vec4 m = texture2D(tMask, vUv);
      float aName = m.a * m.r;          // name drawn white
      float aSub  = m.a * (1.0 - m.r);  // sub line drawn red
      float a = aName * uNameA + aSub * uSubA;
      float bl = texture2D(tBlur, vUv).a;
      float sh = texture2D(tBlur, vUv + vec2(0.0, -7.0 / uRes.y)).a;
      col *= (1.0 - 0.55 * sh * max(uNameA, uSubA));
      float ring = clamp(bl - (aName * uNameA + aSub * uSubA), 0.0, 1.0);
      col *= (1.0 - 0.80 * ring);
      if (a > 0.002) {
        float band = exp(-pow((vUv.x - uSweep) / 0.045, 2.0));
        float yName = smoothstep(0.300, 0.430, vUv.y);
        float ySub  = smoothstep(0.200, 0.270, vUv.y);
        float wName = aName / max(a, 0.0001);
        float y01 = mix(ySub, yName, wName);
        vec3 c = metal(a, wName, y01, band);
        vec3 lin = pow(c, vec3(2.2));
        col = mix(col, lin, clamp(a, 0.0, 1.0));
      }
      gl_FragColor = vec4(col, 1.0);
    }`,
};

function makeTextTexture(text, { size = 150, font = '"Aref Ruqaa", serif', weight = 700, color = '#f2b74e', glow = '#c8891a', tracking = 0 } = {}) {
  const c = document.createElement('canvas');
  c.width = W; c.height = 320;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
  let s = size;
  for (;;) { ctx.font = `${weight} ${s}px ${font}`; if (ctx.measureText(text).width <= W - 140 || s <= 40) break; s -= 4; }
  ctx.shadowColor = glow; ctx.shadowBlur = 40;
  ctx.fillStyle = color;
  ctx.fillText(text, W / 2, c.height / 2);
  ctx.shadowBlur = 18;
  ctx.fillText(text, W / 2, c.height / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, aspect: c.width / c.height };
}

function makeRadialTexture(size = 256, power = 2.6) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = (x + 0.5) / size * 2 - 1, dy = (y + 0.5) / size * 2 - 1;
    const r = Math.min(1, Math.sqrt(dx * dx + dy * dy));
    const v = Math.pow(1 - r, power);
    const i = (y * size + x) * 4;
    img.data[i] = 255; img.data[i + 1] = 246; img.data[i + 2] = 225;
    img.data[i + 3] = Math.round(Math.min(1, v) * 255);
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function makeStreakTexture(w = 1024, h = 128) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const nx = (x + 0.5) / w * 2 - 1, ny = (y + 0.5) / h * 2 - 1;
    const along = Math.pow(Math.max(0, 1 - Math.abs(nx)), 3.2);
    const across = Math.pow(Math.max(0, 1 - Math.abs(ny)), 1.6);
    const v = along * across;
    const i = (y * w + x) * 4;
    img.data[i] = 255; img.data[i + 1] = 236; img.data[i + 2] = 198;
    img.data[i + 3] = Math.round(v * 255);
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function buildScene({ brand, line1, line2, images }) {
  const initial = (brand || 'ب').trim().charAt(0);
  // small glyph parts (dots, hamza) are filled, not stroked: a stroke turns a dot into a hollow ring
  const smallParts = (() => {
    const S = 8, cw = Math.round(W / S), ch = Math.round(H / S);
    const c = document.createElement('canvas'); c.width = cw; c.height = ch;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.scale(1 / S, 1 / S);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.font = `700 820px "Aref Ruqaa", serif`;
    ctx.fillStyle = '#fff';
    ctx.fillText(initial, W / 2, H / 2 + 40);
    const d = ctx.getImageData(0, 0, cw, ch).data;
    const seen = new Uint8Array(cw * ch), parts = [];
    const on = (i) => d[i * 4 + 3] > 90;
    for (let i = 0; i < cw * ch; i++) {
      if (seen[i] || !on(i)) continue;
      const st = [i]; seen[i] = 1; let n = 0, x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
      while (st.length) {
        const q0 = st.pop(); n++;
        const x = q0 % cw, y = (q0 / cw) | 0;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
        for (const q of [q0 - 1, q0 + 1, q0 - cw, q0 + cw]) {
          if (q >= 0 && q < cw * ch && !seen[q] && on(q)) { seen[q] = 1; st.push(q); }
        }
      }
      parts.push({ x0: x0 * S, y0: y0 * S, x1: (x1 + 1) * S, y1: (y1 + 1) * S });
    }
    const glyphH = parts.length ? Math.max(...parts.map((p) => p.y1 - p.y0)) : 0;
    return parts.filter((p) => Math.max(p.x1 - p.x0, p.y1 - p.y0) < glyphH * 0.30);
  })();
  const drawMark = (ctx) => {
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.font = `700 820px "Aref Ruqaa", serif`;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 30; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.strokeText(initial, W / 2, H / 2 + 40);
    ctx.fillStyle = '#fff';
    for (const p of smallParts) {
      ctx.save(); ctx.beginPath(); ctx.rect(p.x0, p.y0, p.x1 - p.x0, p.y1 - p.y0); ctx.clip();
      ctx.fillText(initial, W / 2, H / 2 + 40); ctx.restore();
    }
  };
  const mark = sampleMask(drawMark, 2, 120000);
  // thickness across the stroke: a blurred copy of the glyph peaks along its medial axis
  const markT = (() => {
    const S = 4, cw = Math.round(W / S), ch = Math.round(H / S);
    const c = document.createElement('canvas'); c.width = cw; c.height = ch;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.scale(1 / S, 1 / S);
    try { ctx.filter = 'blur(12px)'; } catch (e) { /* no filter: thickness falls back to flat */ }
    drawMark(ctx);
    const d = ctx.getImageData(0, 0, cw, ch).data;
    let mx = 1;
    for (let i = 3; i < d.length; i += 4) if (d[i] > mx) mx = d[i];
    return mark.map(([x, y]) => {
      const px = Math.min(cw - 1, Math.max(0, Math.round(x / S)));
      const py = Math.min(ch - 1, Math.max(0, Math.round(y / S)));
      return Math.min(1, d[(py * cw + px) * 4 + 3] / mx);
    });
  })();
  const namePts = sampleMask((ctx) => {
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.font = `700 130px "Aref Ruqaa", serif`;
    ctx.fillText(brand, W / 2, H - 190);
  }, 3, 26000);
  return { brand, initial, line1, line2, mark, markT, namePts, images };
}

export async function renderGL(sc, { duration = 8, onProgress, width = W, height = H, frameStart = 0, frameEnd = null } = {}) {
  const RW = width, RH = height;
  const canvas = document.createElement('canvas');
  canvas.width = RW; canvas.height = RH;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: false });
  renderer.setSize(RW, RH, false);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.85;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040404);
  const camera = new THREE.PerspectiveCamera(42, RW / RH, 0.1, 120);
  camera.position.set(0, 0, 15);

  // ---- particles: one field, three layers of depth
  const N = Math.min(70000, Math.max(24000, sc.mark.length * 3));
  const pos = new Float32Array(N * 3);
  const target = new Float32Array(N * 3);
  const order = new Float32Array(N);
  const size = new Float32Array(N);
  const seed = new Float32Array(N);
  const layer = new Float32Array(N);
  const thick = new Float32Array(N);
  const nameTarget = new Float32Array(N * 3);

  const rnd = (() => { let s = 987654321; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();

  for (let i = 0; i < N; i++) {
    // start: a wide 3D cloud
    const th = rnd() * Math.PI * 2;
    const ph = Math.acos(2 * rnd() - 1);
    const rad = 6 + rnd() * 12;
    pos[i * 3] = Math.sin(ph) * Math.cos(th) * rad;
    pos[i * 3 + 1] = Math.cos(ph) * rad * 0.7;
    pos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * rad * 0.8;

    const m = sc.mark[i % sc.mark.length];
    const [wx, wy] = toWorld(m[0], m[1]);
    target[i * 3] = wx + (rnd() - 0.5) * 0.035;
    target[i * 3 + 1] = wy + (rnd() - 0.5) * 0.035;
    target[i * 3 + 2] = (rnd() - 0.5) * 0.5;

    const np = sc.namePts[i % Math.max(1, sc.namePts.length)];
    if (np) {
      const [nx, ny] = toWorld(np[0], np[1]);
      nameTarget[i * 3] = nx + (rnd() - 0.5) * 0.03;
      nameTarget[i * 3 + 1] = ny + (rnd() - 0.5) * 0.03;
      nameTarget[i * 3 + 2] = (rnd() - 0.5) * 0.3;
    } else {
      nameTarget[i * 3] = target[i * 3];
      nameTarget[i * 3 + 1] = target[i * 3 + 1];
      nameTarget[i * 3 + 2] = target[i * 3 + 2];
    }

    order[i] = 0;
    size[i] = 0.6 + rnd() * 2.4;
    seed[i] = rnd();
    layer[i] = rnd();
    thick[i] = sc.markT ? (sc.markT[i % sc.markT.length] || 0) : 0.5;
  }

  // centre the mark on the origin and scale it until it is the subject of the shot
  let mcx = 0, mcy = 0, minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
  for (let i = 0; i < N; i++) {
    const x = target[i * 3], y = target[i * 3 + 1];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  mcx = (minX + maxX) / 2; mcy = (minY + maxY) / 2;
  // fit the glyph inside the frame by its larger dimension so wide letters do not clip
  const FIT_H = 3.5, FIT_W = 8.0;
  const K = Math.min(FIT_H / Math.max(0.001, maxY - minY), FIT_W / Math.max(0.001, maxX - minX));
  for (let i = 0; i < N; i++) {
    target[i * 3] = (target[i * 3] - mcx) * K;
    target[i * 3 + 1] = (target[i * 3 + 1] - mcy) * K + 0.30;
  }
  // calligraphic order: the stroke draws right-to-left, the dot lands last
  {
    let x0 = 1e9, x1 = -1e9;
    for (let i = 0; i < N; i++) { const x = target[i * 3]; if (x < x0) x0 = x; if (x > x1) x1 = x; }
    const span = Math.max(0.001, x1 - x0);
    for (let i = 0; i < N; i++) {
      const nx = (target[i * 3] - x0) / span;            // 0 = right edge
      const dotBias = target[i * 3 + 1] < -0.55 ? 0.55 : 0; // the dot under the bowl comes later
      order[i] = Math.min(1, (1 - nx) * 0.82 + dotBias + rnd() * 0.06);
    }
  }

  // the glyph's own footprint in world units: the solid mark lands exactly on it
  let gx0 = 1e9, gx1 = -1e9, gy0 = 1e9, gy1 = -1e9;
  for (let i = 0; i < N; i++) {
    const x = target[i * 3], y = target[i * 3 + 1];
    if (x < gx0) gx0 = x; if (x > gx1) gx1 = x;
    if (y < gy0) gy0 = y; if (y > gy1) gy1 = y;
  }
  const markBox = { w: gx1 - gx0, h: gy1 - gy0, cx: (gx0 + gx1) / 2, cy: (gy0 + gy1) / 2 };

  // the letter itself, as gold metal: a vertical gradient with a bright rim, drawn once at high res
  const markTex = (() => {
    const FS = 900, PAD = 0.10;
    const meas = document.createElement('canvas').getContext('2d');
    meas.direction = 'rtl'; meas.textAlign = 'center'; meas.textBaseline = 'middle';
    meas.font = `700 ${FS}px "Aref Ruqaa", serif`;
    const m = meas.measureText(sc.initial);
    const gw = Math.max(1, m.actualBoundingBoxLeft + m.actualBoundingBoxRight);
    const gh = Math.max(1, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
    const cw = Math.round(gw * (1 + PAD * 2)), ch = Math.round(gh * (1 + PAD * 2));
    const c = document.createElement('canvas'); c.width = cw; c.height = ch;
    const x = c.getContext('2d');
    x.direction = 'rtl'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `700 ${FS}px "Aref Ruqaa", serif`;
    x.translate(cw / 2, ch / 2);
    const g = x.createLinearGradient(0, -gh / 2, 0, gh / 2);
    g.addColorStop(0.00, '#f6c574');
    g.addColorStop(0.30, '#ffc352');
    g.addColorStop(0.55, '#eda02c');
    g.addColorStop(0.78, '#bd700b');
    g.addColorStop(1.00, '#5f2f02');
    x.fillStyle = g;
    x.fillText(sc.initial, 0, 0);
    x.lineWidth = Math.max(2, FS * 0.010);
    x.strokeStyle = 'rgba(255, 228, 168, 0.55)';
    x.strokeText(sc.initial, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  })();
  const markMat = new THREE.ShaderMaterial({
    uniforms: { uMap: { value: markTex }, uAlpha: { value: 0 }, uSweep: { value: -3 } },
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.NormalBlending,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform sampler2D uMap; uniform float uAlpha; uniform float uSweep;
      varying vec2 vUv;
      void main(){
        vec4 t = texture2D(uMap, vUv);
        if (t.a < 0.004) discard;
        vec3 col = t.rgb;
        // tight specular: a narrow band of light crossing the metal once as it lands
        float band = exp(-pow((vUv.x - uSweep) / 0.055, 2.0));
        col += vec3(1.0, 0.94, 0.78) * band * 0.30;
        col *= 0.54;
        gl_FragColor = vec4(min(col, vec3(1.0)), t.a * uAlpha * 0.97);
      }`,
  });
  const markMesh = new THREE.Mesh(new THREE.PlaneGeometry(markBox.w * 1.20, markBox.h * 1.20), markMat);
  markMesh.position.set(markBox.cx, markBox.cy + 0.95, 1.6);
  markMesh.renderOrder = 20;
  markMesh.visible = false;
  scene.add(markMesh);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aTarget', new THREE.BufferAttribute(target, 3));
  geo.setAttribute('aName', new THREE.BufferAttribute(nameTarget, 3));
  geo.setAttribute('aOrder', new THREE.BufferAttribute(order, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geo.setAttribute('aLayer', new THREE.BufferAttribute(layer, 1));
  geo.setAttribute('aThick', new THREE.BufferAttribute(thick, 1));

  const uniforms = {
    uTime: { value: 0 },
    uForm: { value: 0 },
    uName: { value: 0 },
    uPulse: { value: 0 },
    uPixelRatio: { value: 1 },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.NormalBlending,
    vertexShader: `
      attribute vec3 aTarget; attribute vec3 aName; attribute float aOrder;
      attribute float aSize; attribute float aSeed; attribute float aLayer; attribute float aThick;
      uniform float uTime; uniform float uForm; uniform float uName; uniform float uPulse; uniform float uPixelRatio;
      varying float vAlpha; varying float vDepth; varying float vSeed;
      varying vec3 vT; varying float vLead; varying float vAge; varying float vThick;
      void main(){
        float stagger = 0.55 + aOrder * 0.45;
        float k = clamp((uForm - (aOrder * 0.35)) / stagger, 0.0, 1.0);
        k = k * k * (3.0 - 2.0 * k);
        // acceleration into the formation, small overshoot, then settle
        float over = sin(k * 3.14159) * 0.06 * (1.0 - k);
        vec3 p = position;
        vec3 t = mix(aTarget, aName, uName);
        vec3 swirl = vec3(sin(uTime * 0.7 + aSeed * 6.28), cos(uTime * 0.9 + aSeed * 4.71), sin(uTime * 0.5 + aSeed * 3.14));
        p = mix(p + swirl * (1.4 * (1.0 - k)), t, k);
        p += normalize(t + 0.001) * over;
        // breathing once formed
        p += swirl * 0.035 * k * (1.0 + uPulse);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vDepth = -mv.z;
        vSeed = aSeed;
        vT = t;
        // the pen: particles at the leading edge of the stroke burn white
        vLead = exp(-pow((k - 0.86) / 0.16, 2.0)) * step(0.02, k);
        // heat by age: how long ago this particle joined the stroke
        float arrive = aOrder * 0.35 + stagger;   // uForm value at which k reaches 1
        vAge = clamp((uForm - arrive) * 2.2, 0.0, 1.0);
        vThick = aThick;
        float atten = 1.0 / max(0.6, -mv.z * 0.22);
        float near = smoothstep(18.0, 3.0, -mv.z);
        gl_PointSize = aSize * atten * (0.55 + 0.9 * near) * (1.0 + 0.9 * vLead) * uPixelRatio;
        // unformed dust stays sparse and dim so the stroke owns the eye
        vAlpha = mix(0.10, 1.0, k) * (0.40 + 0.60 * aLayer);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying float vAlpha; varying float vDepth; varying float vSeed;
      varying vec3 vT; varying float vLead; varying float vAge; varying float vThick;
      uniform float uTime;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float core = smoothstep(0.5, 0.30, d);
        float halo = pow(core, 4.0);
        // molten metal: white hot at the pen, cooling through gold to deep amber
        vec3 hot   = vec3(1.00, 0.82, 0.45);
        vec3 gold  = vec3(1.00, 0.56, 0.08);
        vec3 amber = vec3(0.46, 0.17, 0.02);
        float a = clamp(vAge + (vSeed - 0.5) * 0.18, 0.0, 1.0);
        vec3 warm = mix(gold, amber, smoothstep(0.25, 1.0, a));
        warm = mix(warm, hot, exp(-a * 4.2) * 0.18);
        warm = mix(warm, hot, vLead * 0.30);
        float soft = clamp(1.0 - (vDepth - 4.0) / 16.0, 0.25, 1.0);
        // light falls off across the stroke: hot core on the medial axis, dimmer at the edge
        float th = clamp(vThick, 0.0, 1.0);
        float body = mix(0.35, 0.66, th);
        warm = mix(warm * 0.75, warm, th);
        warm = mix(warm, hot, pow(th, 2.0) * 0.02);
        float heat = (0.58 + 0.18 * exp(-a * 3.0) + 0.22 * vLead) * (0.66 + 0.50 * th);
        vec3 col = warm * (0.50 + 0.50 * halo) * soft * heat * body;
        gl_FragColor = vec4(clamp(col, 0.0, 1.0), core * vAlpha * soft * (0.55 + 0.30 * th));
      }`,
  });

  const points = new THREE.Points(geo, mat);
  scene.add(points);

  // ---- the glow core the light comes from
  const coreMat = new THREE.MeshBasicMaterial({ color: 0xffcf7a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 24), coreMat);
  core.visible = false; scene.add(core);

  // ---- brand name + line as glowing planes
  const nameTex = makeTextTexture(sc.brand, { size: 150, weight: 700 });
  const nameMat = new THREE.MeshBasicMaterial({ color: 0xffffff, map: nameTex.tex, transparent: true, opacity: 0, depthWrite: false, depthTest: false });
  const nameMesh = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 11.4 / nameTex.aspect), nameMat);
  nameMesh.position.set(0, -2.05, 0.6);
  scene.add(nameMesh);

  const lineTex = makeTextTexture(sc.line2 || '', { size: 74, font: 'Cairo, sans-serif', weight: 700 });
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff, map: lineTex.tex, transparent: true, opacity: 0, depthWrite: false, depthTest: false });
  const lineMesh = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 8.8 / lineTex.aspect), lineMat);
  lineMesh.position.set(0, -3.05, 0.6);
  scene.add(lineMesh);

  // ---- photo beats: the two uploaded images as planes behind the dust
  const photoMats = [], photoMeshes = [], capMats = [], capMeshes = [];
  const PW = 26.0, PH = 14.6;
  const capSpecs = [sc.line1, sc.line2];
  for (let i = 0; i < 2; i++) {
    const src = (sc.images || [])[i];
    const mat = new THREE.MeshBasicMaterial({ color: 0x8e8e8e, transparent: true, opacity: 0, depthWrite: false, depthTest: true });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), mat);
    mesh.position.set(0, 0, -1.2 - i * 0.1);
    if (src) {
      try {
        const tex = await new THREE.TextureLoader().loadAsync(src);
        tex.colorSpace = THREE.SRGBColorSpace;
        const ar = (tex.image.width || 16) / (tex.image.height || 9), pr = PW / PH;
        if (ar > pr) { tex.repeat.set(pr / ar, 1); tex.offset.set((1 - pr / ar) / 2, 0); }
        else { tex.repeat.set(1, ar / pr); tex.offset.set(0, (1 - ar / pr) / 2); }
        mat.map = tex; mat.needsUpdate = true;
      } catch (e) { /* missing photo: the beat simply does not show */ }
    }
    mesh.visible = false;
    scene.add(mesh);
    photoMats.push(mat); photoMeshes.push(mesh);

    if (i === 0) {
      const sc = document.createElement('canvas'); sc.width = 8; sc.height = 256;
      const sx = sc.getContext('2d');
      const g = sx.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.45, 'rgba(0,0,0,0.55)'); g.addColorStop(1, 'rgba(0,0,0,0.90)');
      sx.fillStyle = g; sx.fillRect(0, 0, 8, 256);
      const st = new THREE.CanvasTexture(sc); st.colorSpace = THREE.SRGBColorSpace;
      const smat = new THREE.MeshBasicMaterial({ map: st, transparent: true, opacity: 0, depthWrite: false, depthTest: false });
      const smesh = new THREE.Mesh(new THREE.PlaneGeometry(24, 4.6), smat);
      smesh.position.set(0, -3.05, 0.5);
      scene.add(smesh);
      capMats.push(smat); capMeshes.push(smesh);
    }
    const ct = makeTextTexture(capSpecs[i] || '', { size: 84, font: 'Cairo, sans-serif', weight: 700, color: '#ffe6b0', glow: '#c8891a' });
    const cm = new THREE.MeshBasicMaterial({ color: 0xffffff, map: ct.tex, transparent: true, opacity: 0, depthWrite: false, depthTest: false });
    const cmesh = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 9.2 / ct.aspect), cm);
    cmesh.position.set(0, -2.75, 0.75);
    scene.add(cmesh);
    capMats.push(cm); capMeshes.push(cmesh);
  }

  // ---- flare + anamorphic streak: visible events, not invisible passes
  const flareTex = makeRadialTexture(256, 3.4);
  const flareMat = new THREE.MeshBasicMaterial({ map: flareTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false });
  const flare = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flareMat);
  flare.position.set(0, 0, 1.2);
  scene.add(flare);

  const streakTex = makeStreakTexture();
  const streakMat = new THREE.MeshBasicMaterial({ map: streakTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false });
  const streak = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), streakMat);
  streak.position.set(0, 0, 1.1);
  scene.add(streak);

  const streak2Mat = streakMat.clone();
  const streak2 = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), streak2Mat);
  streak2.rotation.z = Math.PI / 2;
  streak2.position.set(0, 0, 1.05);
  scene.add(streak2);

  // ---- postprocessing
  const composer = new EffectComposer(renderer);
  composer.setSize(RW, RH);
  composer.addPass(new RenderPass(scene, camera));
  const godPass = new ShaderPass(GodRaysShader);
  godPass.uniforms.uCenter.value.set(0.5, 0.62);
  composer.addPass(godPass);
  const bloom = new UnrealBloomPass(new THREE.Vector2(RW, RH), 0.62, 0.62, 0.38);
  composer.addPass(bloom);
  const finish = new ShaderPass(FinishShader);
  composer.addPass(finish);

  // ---- the type is composited after the bloom, so no halo can form on it
  const typeLayer = (() => {
    const c = document.createElement('canvas'); c.width = RW; c.height = RH;
    const x = c.getContext('2d');
    x.clearRect(0, 0, RW, RH);
    x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.direction = 'rtl';
    // wordmark: heavy geometric sans, one line, tight tracking, close under the mark
    const nameSize = Math.round(RH * 0.138);
    x.font = `900 ${nameSize}px Cairo, sans-serif`;
    try { x.letterSpacing = '-1.5px'; } catch (e) {}
    let s2 = nameSize;
    while (x.measureText(sc.brand).width > RW * 0.78 && s2 > 40) { s2 -= 3; x.font = `900 ${s2}px Cairo, sans-serif`; }
    x.fillStyle = '#ffffff';
    x.fillText(sc.brand, RW / 2, Math.round(RH * 0.690));
    // secondary line: smaller, flatter, letter-spaced
    try { x.letterSpacing = '4px'; } catch (e) {}
    x.font = `700 ${Math.round(RH * 0.056)}px Cairo, sans-serif`;
    x.fillStyle = '#00ff00';
    x.fillText(sc.line2 || '', RW / 2, Math.round(RH * 0.800));
    const mask = new THREE.CanvasTexture(c);
    mask.colorSpace = THREE.NoColorSpace;
    mask.minFilter = THREE.LinearFilter;
    mask.magFilter = THREE.LinearFilter;
    const b = document.createElement('canvas'); b.width = RW; b.height = RH;
    const bx = b.getContext('2d');
    try { bx.filter = 'blur(5px)'; } catch (e) {}
    bx.drawImage(c, 0, 0);
    const blur = new THREE.CanvasTexture(b);
    blur.colorSpace = THREE.NoColorSpace;
    blur.minFilter = THREE.LinearFilter;
    blur.magFilter = THREE.LinearFilter;
    return { mask, blur };
  })();
  const typePass = new ShaderPass(TypeShader);
  typePass.uniforms.tMask.value = typeLayer.mask;
  typePass.uniforms.tBlur.value = typeLayer.blur;
  typePass.uniforms.uRes.value.set(RW, RH);
  composer.addPass(typePass);
  composer.addPass(new OutputPass());

  // ---- encode
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target: new BufferTarget() });
  const video = new CanvasSource(canvas, { codec: 'avc', quality: QUALITY_VERY_HIGH, keyFrameInterval: 2 });
  output.addVideoTrack(video);
  await output.start();

  const frames = Math.ceil(duration * FPS);
  const f0 = Math.max(0, Math.min(frames, frameStart));
  const f1 = frameEnd == null ? frames : Math.max(f0, Math.min(frames, frameEnd));
  const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  for (let i = f0; i < f1; i++) {
    const t = i / FPS;
    const p = t / duration;
    uniforms.uTime.value = t;
    uniforms.uForm.value = sm(0.62, 0.86, p);
    uniforms.uName.value = 0.0; // type is set as gold type, not as dust
    uniforms.uPulse.value = sm(0.7, 1.0, p) * 0.6;

    // camera: a slow 3D push with a slight rise and orbit
    const camZ = 12.4 - 3.2 * sm(0, 1, p);
    const camY = 0.22 + 0.32 * sm(0.15, 0.85, p) * (1 - 0.35 * sm(0.85, 1, p));
    const camX = Math.sin(p * 1.1) * 0.08;
    camera.position.set(camX, camY, camZ);
    camera.lookAt(0, -0.38, 0);

    // ignition: the moment the stroke completes
    const ig = Math.exp(-Math.pow((p - 0.87) / 0.055, 2));
    const settle = sm(0.84, 0.93, p) * (1 - sm(0.99, 1, p));
    const gauss = (c, w) => Math.exp(-Math.pow((p - c) / w, 2));

    // the solid mark lands on the settling particles: a short cross-fade, then it holds
    const land = sm(0.855, 0.905, p);
    const pop = 1 + 0.05 * (1 - sm(0.90, 0.965, p));
    markMesh.visible = land > 0.001;
    markMat.uniforms.uAlpha.value = land;
    markMesh.scale.setScalar(0.74 * pop);
    markMat.uniforms.uSweep.value = p > 0.895 ? -0.15 + 1.35 * sm(0.895, 0.985, p) : -3.0;

    // two photo beats: dust drifts over them, they cross-dissolve, then clear for the mark
    const a1 = sm(0.12, 0.24, p) * (1 - sm(0.44, 0.54, p));
    const a2 = sm(0.54, 0.64, p) * (1 - sm(0.80, 0.88, p));
    if (photoMats[0]) { photoMeshes[0].visible = a1 > 0.002; photoMats[0].opacity = a1; }
    if (photoMats[1]) { photoMeshes[1].visible = a2 > 0.002; photoMats[1].opacity = a2; }
    const c1 = 0.96 * sm(0.16, 0.26, p) * (1 - sm(0.42, 0.50, p));
    const c2 = 0.96 * sm(0.58, 0.68, p) * (1 - sm(0.78, 0.86, p));
    if (capMats[0]) capMats[0].opacity = c1;      // scrim
    if (capMats[1]) capMats[1].opacity = c1;
    if (capMats[2]) capMats[2].opacity = c2;
    if (capMats[3]) capMats[3].opacity = c2;
    // the photos breathe: a slow 3D drift so the beats are not stills
    if (photoMeshes[0]) photoMeshes[0].position.set(Math.sin(t * 0.35) * 0.35, Math.cos(t * 0.3) * 0.18, -3.2);
    if (photoMeshes[1]) photoMeshes[1].position.set(Math.sin(t * 0.32 + 1.4) * 0.35, Math.cos(t * 0.28 + 0.7) * 0.18, -3.3);

    // travelling flare across the lens
    const travel = sm(0.84, 0.96, p);
    flare.position.set(-7.5 + travel * 15.0, 0.9 - travel * 0.5, 1.2);
    flare.scale.setScalar(0.9 + 1.8 * ig);
    flareMat.opacity = 0.30 * gauss(0.88, 0.045) + 0.06 * settle;

    // anamorphic streaks on the mark, horizontal dominant
    streak.scale.set(15.0 + 6.0 * ig, 0.42 + 0.35 * ig, 1);
    streakMat.opacity = 0.40 * gauss(0.87, 0.04) + 0.10 * settle * (0.7 + 0.3 * Math.sin(t * 3.1));
    streak2.scale.set(4.2 + 2.4 * ig, 0.30 + 0.2 * ig, 1);
    streak2Mat.opacity = 0.26 * gauss(0.87, 0.04) + 0.06 * settle;

    nameMat.opacity = 0;
    lineMat.opacity = 0;
    typePass.uniforms.uNameA.value = sm(0.895, 0.945, p);
    typePass.uniforms.uSubA.value = sm(0.935, 0.985, p);
    typePass.uniforms.uSweep.value = p > 0.915 ? -0.12 + 1.30 * sm(0.915, 0.995, p) : -3.0;
    bloom.strength = (0.50 + 0.30 * ig + 0.12 * settle) * (1 - 0.55 * Math.min(1, a1 + a2)) * (1 - 0.42 * land);
    godPass.uniforms.uStrength.value = 0.18 + 0.62 * ig + 0.22 * settle;
    godPass.uniforms.uTime.value = t;
    finish.uniforms.uTime.value = t;

    composer.render();
    await video.add((i - f0) / FPS, 1 / FPS);
    if (onProgress && (i - f0) % 5 === 0) onProgress((i - f0) / Math.max(1, f1 - f0));
  }
  video.close();
  await output.finalize();
  if (onProgress) onProgress(1);
  renderer.dispose();
  return new Blob([output.target.buffer], { type: 'video/mp4' });
}
