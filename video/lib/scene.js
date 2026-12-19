// One general-purpose scene: his image, his line, a camera move, dust and a gold caption.
// No logo, no lockup, no brand name. Scenes are the unit; a film is a list of these.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Output, Mp4OutputFormat, BufferTarget, CanvasSource, QUALITY_VERY_HIGH } from './mediabunny.mjs';

export const FPS = 30;
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const FinishShader = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uGrain: { value: 0.045 }, uCA: { value: 0.0012 }, uGrade: { value: 0 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uGrain; uniform float uCA; uniform float uGrade;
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
      float vig = smoothstep(0.92, 0.30, length(d));
      col *= mix(0.55, 1.0, vig);
      col *= mix(0.42, 1.0, smoothstep(0.0, 0.46, vUv.y));
      // 0 warm, 1 cool, 2 contrast, 3 soft
      if (uGrade > 2.5) { col = (col - 0.5) * 0.90 + 0.5 + 0.02; col *= vec3(1.02, 1.0, 0.99); }
      else if (uGrade > 1.5) { col = (col - 0.5) * 1.16 + 0.5; col = max(col, 0.0); }
      else if (uGrade > 0.5) { col *= vec3(0.93, 0.99, 1.08); }
      else { col *= vec3(1.06, 1.0, 0.93); }
      float g = hash(vUv * vec2(1920.0, 1080.0) + uTime * 60.0) * 0.5;
      col += (g - 0.5) * uGrain;
      gl_FragColor = vec4(col, 1.0);
    }`,
};

const TypeShader = {
  uniforms: {
    tDiffuse: { value: null }, tMask: { value: null }, tBlur: { value: null },
    uA: { value: 0 }, uSweep: { value: -3 }, uBandLo: { value: 0.1 }, uBandHi: { value: 0.2 },
    uRes: { value: new THREE.Vector2(1280, 720) },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform sampler2D tMask; uniform sampler2D tBlur;
    uniform float uA; uniform float uSweep; uniform float uBandLo; uniform float uBandHi; uniform vec2 uRes;
    varying vec2 vUv;
    void main(){
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      float a = texture2D(tMask, vUv).a * uA;
      float bl = texture2D(tBlur, vUv).a;
      float sh = texture2D(tBlur, vUv + vec2(0.0, -8.0 / uRes.y)).a;
      col *= (1.0 - 0.50 * sh * uA);
      col *= (1.0 - 0.75 * clamp(bl - a, 0.0, 1.0));
      if (a > 0.002) {
        float h = 2.0 / uRes.y;
        float up = texture2D(tMask, vUv + vec2(0.0, h)).a;
        float dn = texture2D(tMask, vUv - vec2(0.0, h)).a;
        float topRim = clamp(texture2D(tMask, vUv).a - up, 0.0, 1.0);
        float botRim = clamp(texture2D(tMask, vUv).a - dn, 0.0, 1.0);
        float y01 = clamp((vUv.y - uBandLo) / max(0.0001, uBandHi - uBandLo), 0.0, 1.0);
        vec3 crown = vec3(1.00, 0.92, 0.66);
        vec3 mid   = vec3(1.00, 0.71, 0.22);
        vec3 foot  = vec3(0.46, 0.21, 0.03);
        vec3 m = mix(foot, mid, smoothstep(0.0, 0.55, y01));
        m = mix(m, crown, smoothstep(0.55, 1.0, y01));
        m += topRim * vec3(1.0, 0.96, 0.82) * 0.80;
        m *= (1.0 - 0.45 * botRim);
        float band = exp(-pow((vUv.x - uSweep) / 0.05, 2.0));
        m += band * vec3(1.0, 0.94, 0.78) * 0.45;
        vec3 lin = pow(m, vec3(2.2));
        col = mix(col, lin, clamp(a, 0.0, 1.0));
      }
      gl_FragColor = vec4(col, 1.0);
    }`,
};

function captionLayer(text, RW, RH, opts) {
  const o = opts || {};
  const c = document.createElement('canvas'); c.width = RW; c.height = RH;
  const x = c.getContext('2d');
  x.clearRect(0, 0, RW, RH);
  x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.direction = 'rtl';
  const sizeF = o.size === 'lg' ? 0.086 : o.size === 'sm' ? 0.052 : 0.068;
  const size = Math.round(RH * sizeF);
  x.font = `900 ${size}px Cairo, sans-serif`;
  // wrap to at most two lines on word boundaries
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    const t = cur ? cur + ' ' + w : w;
    if (x.measureText(t).width > RW * 0.74 && cur) { lines.push(cur); cur = w; } else cur = t;
  }
  if (cur) lines.push(cur);
  const shown = lines.slice(0, 2);
  const lh = size * 1.22;
  const posF = o.pos === 'mid' ? 0.66 : o.pos === 'high' ? 0.47 : 0.845;
  const baseY = Math.round(RH * posF) - (shown.length - 1) * lh;
  x.fillStyle = '#ffffff';
  shown.forEach((l, i) => x.fillText(l, RW / 2, baseY + i * lh));
  let lo = 1e9, hi = -1e9;
  shown.forEach((l, i) => {
    const y = baseY + i * lh;
    lo = Math.min(lo, y - size * 0.78);
    hi = Math.max(hi, y + size * 0.22);
  });
  const mask = new THREE.CanvasTexture(c);
  mask.colorSpace = THREE.NoColorSpace;
  mask.minFilter = THREE.LinearFilter; mask.magFilter = THREE.LinearFilter;
  const b = document.createElement('canvas'); b.width = RW; b.height = RH;
  const bx = b.getContext('2d');
  try { bx.filter = 'blur(4px)'; } catch (e) {}
  bx.drawImage(c, 0, 0);
  const blur = new THREE.CanvasTexture(b);
  blur.colorSpace = THREE.NoColorSpace;
  blur.minFilter = THREE.LinearFilter; blur.magFilter = THREE.LinearFilter;
  return { mask, blur, bandLo: 1 - hi / RH, bandHi: 1 - lo / RH };
}


// A real blurred backdrop: downscale hard, blur at that size, darken, then let it scale up.
// A magnified sharp copy smears and moires; this cannot.
function blurredBackdrop(tex) {
  const img = tex.image;
  const sw = 56;
  const sh = Math.max(1, Math.round(sw * (img.height || 1) / (img.width || 1)));
  const c = document.createElement('canvas'); c.width = sw; c.height = sh;
  const x = c.getContext('2d');
  try { x.filter = 'blur(7px)'; } catch (e) {}
  x.drawImage(img, 0, 0, sw, sh);
  x.filter = 'none';
  x.globalCompositeOperation = 'source-atop';
  x.fillStyle = 'rgba(0,0,0,0.18)';
  x.fillRect(0, 0, sw, sh);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.minFilter = THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = false;
  return t;
}

function dustField(n, spread, depth) {
  const g = new THREE.BufferGeometry();
  const p = new Float32Array(n * 3), s = new Float32Array(n), z = new Float32Array(n);
  let seed = 12345;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < n; i++) {
    p[i * 3] = (rnd() - 0.5) * spread;
    p[i * 3 + 1] = (rnd() - 0.5) * spread * 0.62;
    p[i * 3 + 2] = (rnd() - 0.5) * depth;
    s[i] = rnd();
    z[i] = 0.6 + rnd() * 2.2;
  }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(s, 1));
  g.setAttribute('aSize', new THREE.BufferAttribute(z, 1));
  return g;
}

const CAMERAS = {
  push: (p) => ({ pos: [0.02 * Math.sin(p * 1.6), 0.10 * p, 10.4 - 2.6 * sm(0, 1, p)], look: [0, 0.02, 0] }),
  orbit: (p) => ({ pos: [Math.sin((p - 0.5) * 0.9) * 2.4, 0.22, 9.2 - 0.5 * p], look: [0, 0, 0] }),
  rise: (p) => ({ pos: [0, -1.1 + 2.2 * sm(0, 1, p), 9.6 - 0.8 * p], look: [0, -0.05 + 0.2 * p, 0] }),
  parallax: (p) => ({ pos: [-1.6 + 3.2 * sm(0, 1, p), 0.16, 9.4], look: [0, 0, 0] }),
  still: (p) => ({ pos: [0, 0.04 * Math.sin(p * 2.0), 9.6], look: [0, 0, 0] }),
};

export async function renderScene(scene, { width = 1280, height = 720, onProgress, frameStart = 0, frameEnd = null } = {}) {
  const RW = width, RH = height;
  const duration = scene.duration || 6;
  const canvas = document.createElement('canvas');
  canvas.width = RW; canvas.height = RH;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: false });
  renderer.setSize(RW, RH, false);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.58;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const sc = new THREE.Scene();
  sc.background = new THREE.Color(0x050505);
  const camera = new THREE.PerspectiveCamera(40, RW / RH, 0.1, 200);

  if (document.fonts && document.fonts.load) {
    try { await document.fonts.load('900 120px Cairo'); } catch (e) {}
  }

  // ---- his image, as a plane in depth
  let photoMat = null, photoMesh = null, backMat = null, backMesh = null;
  if (scene.image) {
    const tex = await new Promise((res, rej) => {
      const src = scene.image;
      const isEl = src && (src instanceof HTMLImageElement || src instanceof HTMLCanvasElement ||
        (typeof ImageBitmap !== 'undefined' && src instanceof ImageBitmap));
      if (isEl) {
        // normalize any image-like element to a URL the loader can take
        const c = document.createElement('canvas');
        c.width = src.naturalWidth || src.width || 1;
        c.height = src.naturalHeight || src.height || 1;
        c.getContext('2d').drawImage(src, 0, 0);
        const url = c.toDataURL('image/jpeg', 0.94);
        const t = new THREE.TextureLoader().load(url, () => res(t), undefined, rej);
        t.colorSpace = THREE.SRGBColorSpace;
        return;
      }
      const t = new THREE.TextureLoader().load(src, () => res(t), undefined, rej);
      t.colorSpace = THREE.SRGBColorSpace;
    });
    // backdrop: the same picture, oversized and darkened, so any aspect ratio fills the frame
    backMat = new THREE.MeshBasicMaterial({ map: blurredBackdrop(tex), color: 0xffffff, transparent: true, opacity: 1, depthWrite: false });
    backMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), backMat);
    backMesh.position.set(0, 0, -6.0);
    backMesh.visible = true;
    // the picture itself, whole, sitting in front of it
    photoMat = new THREE.MeshBasicMaterial({ map: tex, color: 0xd2d2d2, transparent: true, opacity: 1, depthWrite: false });
    photoMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), photoMat);
    photoMesh.position.set(0, 0, -4.0);
    sc.add(photoMesh);
  }

  // ---- dust in front of and behind the picture
  const dust = new THREE.Points(dustField(12000, 30, 16), new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 }, uColor: { value: new THREE.Color(0xffcf7a) }, uFade: { value: 1 } },
    transparent: true, depthWrite: false, blending: THREE.NormalBlending,
    vertexShader: `
      attribute float aSeed; attribute float aSize;
      uniform float uTime; uniform float uPixelRatio;
      varying float vA;
      void main(){
        vec3 p = position;
        p.x += sin(uTime * 0.32 + aSeed * 6.283) * 0.42;
        p.y += cos(uTime * 0.26 + aSeed * 6.283) * 0.34;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = aSize * (22.0 / max(1.0, -mv.z)) * uPixelRatio;
        vA = 0.30 + 0.70 * abs(sin(uTime * 0.8 + aSeed * 9.0));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying float vA; uniform vec3 uColor; uniform float uFade;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.06, d);
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a * vA * 0.55 * uFade);
      }`,
  }));
  sc.add(dust);

  const composer = new EffectComposer(renderer);
  composer.setSize(RW, RH);
  composer.addPass(new RenderPass(sc, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(RW, RH), 0.24, 0.55, 0.62);
  composer.addPass(bloom);
  const finish = new ShaderPass(FinishShader);
  composer.addPass(finish);
  const cap = captionLayer(scene.text, RW, RH);
  const typePass = new ShaderPass(TypeShader);
  typePass.uniforms.tMask.value = cap.mask;
  typePass.uniforms.tBlur.value = cap.blur;
  typePass.uniforms.uBandLo.value = cap.bandLo;
  typePass.uniforms.uBandHi.value = cap.bandHi;
  typePass.uniforms.uRes.value.set(RW, RH);
  composer.addPass(typePass);
  composer.addPass(new OutputPass());

  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target: new BufferTarget() });
  const video = new CanvasSource(canvas, { codec: 'avc', quality: QUALITY_VERY_HIGH, keyFrameInterval: 2 });
  output.addVideoTrack(video);
  await output.start();

  // timing in seconds, clamped so a 2s clip and a 90s clip both read right:
  // the picture is on screen from the first frame and settles fast; the caption lands early and holds.
  const fadeIn = Math.min(0.35, Math.max(0.12, duration * 0.12));
  const capStart = Math.min(0.45, duration * 0.08);
  const capLen = Math.min(0.90, Math.max(0.35, duration * 0.10));

  const camFn = CAMERAS[scene.camera] || CAMERAS.push;
  const shot = scene.shot || 'medium';
  const frames = Math.ceil(duration * FPS);
  const f0 = Math.max(0, Math.min(frames, frameStart));
  const f1 = frameEnd == null ? frames : Math.max(f0, Math.min(frames, frameEnd));

  for (let i = f0; i < f1; i++) {
    const t = i / FPS;
    const p = t / duration;
    dust.material.uniforms.uTime.value = t;
    finish.uniforms.uTime.value = t;

    const c = camFn(p);
    camera.position.set(c.pos[0], c.pos[1], c.pos[2]);
    camera.lookAt(c.look[0], c.look[1], c.look[2]);

    if (photoMesh) {
      const tex = photoMat.map;
      const imgAspect = (tex.image && tex.image.width ? tex.image.width / tex.image.height : 1.6);
      const frameH = (z) => 2 * Math.tan((camera.fov * Math.PI / 180) / 2) * Math.abs(camera.position.z - z);
      // backdrop: cover the frame
      const bh = frameH(backMesh.position.z);
      const bw = bh * (RW / RH);
      const coverH = Math.max(bw / imgAspect, bh) * 1.06;
      backMesh.scale.set(coverH * imgAspect, coverH, 1);
      // the picture: whole, framed by the shot
      const fh = frameH(photoMesh.position.z);
      const fit = shot === 'close' ? 1.24 : shot === 'wide' ? 0.80 : 1.0;
      const byH = fh * fit;
      const byW = (fh * (RW / RH)) * fit;
      const hh = Math.min(byH, byW / imgAspect);
      photoMesh.scale.set(hh * imgAspect, hh, 1);
      photoMesh.position.y = 0.02 * Math.sin(t * 0.4);
      photoMat.opacity = 0.45 + 0.55 * sm(0, fadeIn, t);
      backMat.opacity = 0.9 * (0.45 + 0.55 * sm(0, fadeIn, t));
    }

    // caption: lands early, holds, and is the only type on screen
    const a = sm(capStart, capStart + capLen, t);
    typePass.uniforms.uA.value = a;
    const sweepP = sm(capStart + capLen * 0.4, capStart + capLen * 1.6, t);
    typePass.uniforms.uSweep.value = a > 0.5 ? -0.15 + 1.3 * sweepP : -3.0;

    composer.render();
    await video.add((i - f0) / FPS, 1 / FPS);
    if (onProgress && (i - f0) % 5 === 0) onProgress((i - f0) / Math.max(1, f1 - f0));
    // long scenes: hand the frame back to the browser now and then so the bar and the ETA repaint
    if ((i - f0) % 20 === 19) await new Promise((r) => setTimeout(r, 0));
  }
  video.close();
  await output.finalize();
  if (onProgress) onProgress(1);
  renderer.dispose();
  return new Blob([output.target.buffer], { type: 'video/mp4' });
}

/* ---------- a film: his scenes in order, one continuous MP4 ---------- */
function loadTex(url) {
  return new Promise((res, rej) => {
    const t = new THREE.TextureLoader().load(url, () => res(t), undefined, rej);
    t.colorSpace = THREE.SRGBColorSpace;
  });
}
function seekVideo(v, t) {
  return new Promise((res) => {
    if (Math.abs((v.currentTime || 0) - t) < 0.004 && v.readyState >= 2) return res();
    let done = false;
    const ok = () => { if (!done) { done = true; res(); } };
    v.addEventListener('seeked', ok, { once: true });
    setTimeout(ok, 700);
    try { v.currentTime = Math.max(0, t); } catch (e) { ok(); }
  });
}

export async function renderFilm(film, { width = 1280, height = 720, onProgress, sceneStart = 0, sceneEnd = null } = {}) {
  const RW = width, RH = height;
  const all = (film.scenes || []).filter((s) => s && s.duration > 0);
  const s0 = Math.max(0, Math.min(all.length, sceneStart));
  const s1 = sceneEnd == null ? all.length : Math.max(s0, Math.min(all.length, sceneEnd));
  const scenes = all.slice(s0, s1);
  const totalFrames = Math.max(1, scenes.reduce((a, s) => a + Math.ceil(s.duration * FPS), 0));

  const canvas = document.createElement('canvas');
  canvas.width = RW; canvas.height = RH;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true, alpha: false });
  renderer.setSize(RW, RH, false);
  renderer.setPixelRatio(1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.58;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const sc = new THREE.Scene();
  sc.background = new THREE.Color(0x050505);
  const camera = new THREE.PerspectiveCamera(40, RW / RH, 0.1, 200);
  if (document.fonts && document.fonts.load) { try { await document.fonts.load('900 120px Cairo'); } catch (e) {} }

  const dust = new THREE.Points(dustField(12000, 30, 16), new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 }, uColor: { value: new THREE.Color(0xffcf7a) }, uFade: { value: 1 } },
    transparent: true, depthWrite: false, blending: THREE.NormalBlending,
    vertexShader: `
      attribute float aSeed; attribute float aSize;
      uniform float uTime; uniform float uPixelRatio;
      varying float vA;
      void main(){
        vec3 p = position;
        p.x += sin(uTime * 0.32 + aSeed * 6.283) * 0.42;
        p.y += cos(uTime * 0.26 + aSeed * 6.283) * 0.34;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = aSize * (22.0 / max(1.0, -mv.z)) * uPixelRatio;
        vA = 0.30 + 0.70 * abs(sin(uTime * 0.8 + aSeed * 9.0));
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying float vA; uniform vec3 uColor; uniform float uFade;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.06, d);
        if (a < 0.01) discard;
        gl_FragColor = vec4(uColor, a * vA * 0.55 * uFade);
      }`,
  }));
  sc.add(dust);

  const composer = new EffectComposer(renderer);
  composer.setSize(RW, RH);
  composer.addPass(new RenderPass(sc, camera));
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(RW, RH), 0.24, 0.55, 0.62));
  const finish = new ShaderPass(FinishShader);
  composer.addPass(finish);
  const typePass = new ShaderPass(TypeShader);
  typePass.uniforms.uRes.value.set(RW, RH);
  composer.addPass(typePass);
  composer.addPass(new OutputPass());

  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target: new BufferTarget() });
  const video = new CanvasSource(canvas, { codec: 'avc', quality: QUALITY_VERY_HIGH, keyFrameInterval: 2 });
  output.addVideoTrack(video);
  await output.start();

  let g = 0;
  for (let si = 0; si < scenes.length; si++) {
    const scene = scenes[si];
    const duration = scene.duration;
    const src = scene.source || {};

    let photoMat = null, photoMesh = null, backMat = null, backMesh = null, vtex = null;
    const clean = [];
    if (src.kind === 'video' && src.el) {
      // draw the clip into a canvas each frame: more predictable than a VideoTexture on a hidden element
      const vw = src.el.videoWidth || 1280;
      const vh = src.el.videoHeight || 720;
      const capW = Math.min(1280, vw);
      const capH = Math.round(capW * (vh / vw));
      const vc = document.createElement('canvas');
      vc.width = capW; vc.height = capH;
      const vctx = vc.getContext('2d');
      vtex = new THREE.CanvasTexture(vc);
      vtex.colorSpace = THREE.SRGBColorSpace;
      vtex.minFilter = THREE.LinearFilter;
      vtex.magFilter = THREE.LinearFilter;
      vtex.__vctx = vctx; vtex.__vc = vc;
      photoMat = new THREE.MeshBasicMaterial({ map: vtex, color: 0xd2d2d2, transparent: true, opacity: 1, depthWrite: false });
      clean.push(vtex, photoMat);
      if (src.thumb) {
        try {
          const bt = await loadTex(src.thumb);
          backMat = new THREE.MeshBasicMaterial({ map: blurredBackdrop(bt), color: 0xffffff, transparent: true, opacity: 1, depthWrite: false });
          backMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), backMat);
          backMesh.position.set(0, 0, -6.0);
          sc.add(backMesh);
          clean.push(bt, backMat);
        } catch (e) {}
      }
    } else if (src.url) {
      const tex = await loadTex(src.url);
      photoMat = new THREE.MeshBasicMaterial({ map: tex, color: 0xd2d2d2, transparent: true, opacity: 1, depthWrite: false });
      backMat = new THREE.MeshBasicMaterial({ map: blurredBackdrop(tex), color: 0xffffff, transparent: true, opacity: 1, depthWrite: false });
      backMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), backMat);
      backMesh.position.set(0, 0, -6.0);
      sc.add(backMesh);
      clean.push(tex, photoMat, backMat);
    }
    if (photoMat) {
      photoMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), photoMat);
      photoMesh.position.set(0, 0, -4.0);
      sc.add(photoMesh);
    }

    const cap = captionLayer(scene.text || '', RW, RH, { size: scene.capSize, pos: scene.capPos });
    typePass.uniforms.tMask.value = cap.mask;
    typePass.uniforms.tBlur.value = cap.blur;
    typePass.uniforms.uBandLo.value = cap.bandLo;
    typePass.uniforms.uBandHi.value = cap.bandHi;

    finish.uniforms.uGrade.value = ({ warm: 0, cool: 1, contrast: 2, soft: 3 })[scene.grade] || 0;
    const shotFit = scene.shot === 'close' ? 1.24 : scene.shot === 'wide' ? 0.80 : 1.0;
    const imgAspect = src.kind === 'video'
      ? ((src.el.videoWidth || 16) / (src.el.videoHeight || 9))
      : (src.w && src.h ? src.w / src.h : 1.6);
    const fadeIn = Math.min(0.35, Math.max(0.12, duration * 0.12));
    const capStart = Math.min(0.45, duration * 0.08);
    const capLen = Math.min(0.90, Math.max(0.35, duration * 0.10));
    const camFn = src.kind === 'video' ? CAMERAS.still : (CAMERAS[scene.camera] || CAMERAS.push);
    const frames = Math.ceil(duration * FPS);

    for (let i = 0; i < frames; i++) {
      const t = i / FPS;
      const p = t / duration;
      const gt = g / FPS;
      dust.material.uniforms.uTime.value = gt;
      finish.uniforms.uTime.value = gt;

      if (vtex && vtex.__vctx) {
        await seekVideo(src.el, (scene.trimStart || 0) + t);
        try { vtex.__vctx.drawImage(src.el, 0, 0, vtex.__vc.width, vtex.__vc.height); } catch (e) {}
        vtex.needsUpdate = true;
      }

      const c = camFn(p);
      camera.position.set(c.pos[0], c.pos[1], c.pos[2]);
      camera.lookAt(c.look[0], c.look[1], c.look[2]);

      if (photoMesh) {
        const frameH = (z) => 2 * Math.tan((camera.fov * Math.PI / 180) / 2) * Math.abs(camera.position.z - z);
        const fh = frameH(photoMesh.position.z);
        const byH = fh * shotFit;
        const byW = fh * (RW / RH) * shotFit;
        const hh = Math.min(byH, byW / imgAspect);
        photoMesh.scale.set(hh * imgAspect, hh, 1);
        photoMat.opacity = 0.45 + 0.55 * sm(0, fadeIn, t);
        if (backMesh) {
          const bh = frameH(backMesh.position.z);
          const bw = bh * (RW / RH);
          const coverH = Math.max(bw / imgAspect, bh) * 1.06;
          backMesh.scale.set(coverH * imgAspect, coverH, 1);
          backMat.opacity = 0.9 * (0.45 + 0.55 * sm(0, fadeIn, t));
        }
      }

      const a = sm(capStart, capStart + capLen, t);
      typePass.uniforms.uA.value = a;
      const sweepP = sm(capStart + capLen * 0.4, capStart + capLen * 1.6, t);
      typePass.uniforms.uSweep.value = a > 0.5 ? -0.15 + 1.3 * sweepP : -3.0;

      composer.render();
      await video.add(g / FPS, 1 / FPS);
      g++;
      if (onProgress && g % 4 === 0) onProgress(g / totalFrames);
      if (g % 20 === 19) await new Promise((r) => setTimeout(r, 0));
    }

    if (photoMesh) sc.remove(photoMesh);
    if (backMesh) sc.remove(backMesh);
    if (cap && cap.mask && cap.mask.dispose) cap.mask.dispose();
    if (cap && cap.blur && cap.blur.dispose) cap.blur.dispose();
    clean.forEach((x) => { try { x.dispose(); } catch (e) {} });
  }

  video.close();
  await output.finalize();
  if (onProgress) onProgress(1);
  renderer.dispose();
  return new Blob([output.target.buffer], { type: 'video/mp4' });
}
