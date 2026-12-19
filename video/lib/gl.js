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
      gl_FragColor = vec4(base.rgb + sum * uStrength * 0.05 * falloff, base.a);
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

function makeTextTexture(text, { size = 150, font = '"Aref Ruqaa", serif', weight = 700, color = '#fff6d5', glow = '#d9a521', tracking = 0 } = {}) {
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

export function buildScene({ brand, line1, line2, images }) {
  const initial = (brand || 'ب').trim().charAt(0);
  const mark = sampleMask((ctx) => {
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.font = `700 430px "Aref Ruqaa", serif`;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 26; ctx.lineJoin = 'round';
    ctx.strokeText(initial, W / 2, H / 2 - 40);
  }, 2, 90000);
  const namePts = sampleMask((ctx) => {
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'rtl';
    ctx.font = `700 130px "Aref Ruqaa", serif`;
    ctx.fillText(brand, W / 2, H - 190);
  }, 3, 26000);
  return { brand, initial, line1, line2, mark, namePts, images };
}

export async function renderGL(sc, { duration = 8, onProgress, width = W, height = H } = {}) {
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

    order[i] = rnd();
    size[i] = 0.6 + rnd() * 2.4;
    seed[i] = rnd();
    layer[i] = rnd();
  }

  let mcx = 0, mcy = 0;
  { let n = 0; for (let i = 0; i < N; i++) { if (sc.mark[i % sc.mark.length]) { mcx += target[i * 3]; mcy += target[i * 3 + 1]; n++; } }
    if (n) { mcx /= n; mcy /= n; }
    const K = 1.3;
    for (let i = 0; i < N; i++) { target[i * 3] = (target[i * 3] - mcx) * K; target[i * 3 + 1] = (target[i * 3 + 1] - mcy) * K; }
    mcx = 0; mcy = 0; }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aTarget', new THREE.BufferAttribute(target, 3));
  geo.setAttribute('aName', new THREE.BufferAttribute(nameTarget, 3));
  geo.setAttribute('aOrder', new THREE.BufferAttribute(order, 1));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geo.setAttribute('aLayer', new THREE.BufferAttribute(layer, 1));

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
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aTarget; attribute vec3 aName; attribute float aOrder;
      attribute float aSize; attribute float aSeed; attribute float aLayer;
      uniform float uTime; uniform float uForm; uniform float uName; uniform float uPulse; uniform float uPixelRatio;
      varying float vAlpha; varying float vDepth; varying float vSeed;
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
        float atten = 1.0 / max(0.6, -mv.z * 0.22);
        float near = smoothstep(18.0, 3.0, -mv.z);
        gl_PointSize = aSize * atten * (0.55 + 0.9 * near) * uPixelRatio;
        vAlpha = mix(0.35, 1.0, k) * (0.45 + 0.55 * aLayer);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying float vAlpha; varying float vDepth; varying float vSeed;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        float core = smoothstep(0.5, 0.0, d);
        float halo = pow(core, 3.0);
        vec3 warm = mix(vec3(1.0, 0.86, 0.55), vec3(1.0, 0.97, 0.85), vSeed);
        // far dust is dimmer and softer, near dust sharper and hotter
        float soft = clamp(1.0 - (vDepth - 4.0) / 16.0, 0.25, 1.0);
        vec3 col = warm * (0.30 + 0.95 * halo) * soft;
        gl_FragColor = vec4(col, core * vAlpha * soft * 0.9);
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
  const nameMat = new THREE.MeshBasicMaterial({ color: 0xffb84d, map: nameTex.tex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const nameMesh = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 8.6 / nameTex.aspect), nameMat);
  nameMesh.position.set(0, -1.45, 0.15);
  scene.add(nameMesh);

  const lineTex = makeTextTexture(sc.line2 || '', { size: 74, font: 'Cairo, sans-serif', weight: 700 });
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xffc476, map: lineTex.tex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const lineMesh = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 7.4 / lineTex.aspect), lineMat);
  lineMesh.position.set(0, -2.18, 0.15);
  scene.add(lineMesh);

  // ---- postprocessing
  const composer = new EffectComposer(renderer);
  composer.setSize(RW, RH);
  composer.addPass(new RenderPass(scene, camera));
  const godPass = new ShaderPass(GodRaysShader);
  composer.addPass(godPass);
  const bloom = new UnrealBloomPass(new THREE.Vector2(RW, RH), 0.38, 0.6, 0.52);
  composer.addPass(bloom);
  const finish = new ShaderPass(FinishShader);
  composer.addPass(finish);
  composer.addPass(new OutputPass());

  // ---- encode
  const output = new Output({ format: new Mp4OutputFormat({ fastStart: 'in-memory' }), target: new BufferTarget() });
  const video = new CanvasSource(canvas, { codec: 'avc', quality: QUALITY_VERY_HIGH, keyFrameInterval: 2 });
  output.addVideoTrack(video);
  await output.start();

  const frames = Math.ceil(duration * FPS);
  const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  for (let i = 0; i < frames; i++) {
    const t = i / FPS;
    const p = t / duration;
    uniforms.uTime.value = t;
    uniforms.uForm.value = sm(0.10, 0.46, p);
    uniforms.uName.value = sm(0.52, 0.70, p);
    uniforms.uPulse.value = sm(0.7, 1.0, p) * 0.6;

    // camera: a slow 3D push with a slight rise and orbit
    const camZ = 14 - 4.4 * sm(0, 1, p);
    const camY = 0.10 + 0.30 * sm(0.15, 0.85, p) * (1 - 0.4 * sm(0.85, 1, p));
    const camX = Math.sin(p * 1.1) * 0.12;
    camera.position.set(camX, camY, camZ);
    camera.lookAt(0, -0.42, 0);

    coreMat.opacity = 0.26 * sm(0.34, 0.50, p) * (0.75 + 0.25 * Math.sin(t * 2.4)) * (1 - sm(0.92, 1, p));
    core.scale.setScalar(0.5 + 0.9 * sm(0.34, 0.55, p));
    nameMat.opacity = 0.68 * sm(0.56, 0.70, p);
    lineMat.opacity = 0.46 * sm(0.74, 0.86, p);
    bloom.strength = 0.30 + 0.14 * sm(0.4, 0.6, p) * (1 - 0.35 * sm(0.8, 1, p));
    godPass.uniforms.uStrength.value = 0.45 * sm(0.3, 0.6, p);
    godPass.uniforms.uTime.value = t;
    finish.uniforms.uTime.value = t;

    composer.render();
    await video.add(t, 1 / FPS);
    if (onProgress && i % 5 === 0) onProgress(i / frames);
  }
  video.close();
  await output.finalize();
  if (onProgress) onProgress(1);
  renderer.dispose();
  return new Blob([output.target.buffer], { type: 'video/mp4' });
}
