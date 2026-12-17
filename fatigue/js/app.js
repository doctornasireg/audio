// ---------------------------------------------------------------------------
// app.js — wiring: camera + landmarker + metrics + UI.
// The frame loop is the only place that knows about all four.
// ---------------------------------------------------------------------------

import { CONFIG } from './config.js';
import { Camera } from './camera.js';
import { EyeLandmarker } from './landmarker.js';
import { FatigueMetrics, eyeAspectRatio } from './metrics.js';
import * as ui from './ui.js';

const video = document.getElementById('video');
const overlay = document.getElementById('overlay');
const ctx = overlay.getContext('2d');

const metrics = new FatigueMetrics();
const camera = new Camera(video);
const landmarker = new EyeLandmarker();

const state = {
  running: false,
  settings: ui.loadSettings(),
  lastDetect: 0,
  faceSeenAt: 0,
  lowLight: false,
  lastLumaAt: 0,
  lastBeepAt: 0,
  calibration: null, // {start, samples}
  pendingCalibration: null, // {baseline, threshold}
  audio: null,
  lumaCanvas: null,
  lumaCtx: null,
  frames: 0,
  fpsAt: 0,
  fps: 0,
};

/* --- settings ------------------------------------------------------------- */

function applySettings() {
  metrics.longClosureMs = state.settings.longClosureMs;
  metrics.setManualThreshold(state.settings.manualThreshold);
  ui.syncControls(state.settings, metrics.closeThreshold);
}

function persist() {
  ui.saveSettings(state.settings);
}

/* --- sound ---------------------------------------------------------------- */

function ensureAudio() {
  if (!state.audio) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      state.audio = new AudioCtx();
    } catch (_) {
      return null;
    }
  }
  if (state.audio.state === 'suspended') state.audio.resume().catch(() => {});
  return state.audio;
}

function beep(count = 1) {
  if (!state.settings.sound) return;
  const ac = ensureAudio();
  if (!ac) return;
  const { beepHz, beepMs } = CONFIG.alerts;
  const dur = beepMs / 1000;
  for (let i = 0; i < count; i++) {
    const at = ac.currentTime + i * (dur + 0.1);
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = beepHz;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(0.22, at + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(at);
    osc.stop(at + dur + 0.02);
  }
}

function vibrate(pattern) {
  if (navigator.vibrate) {
    try {
      navigator.vibrate(pattern);
    } catch (_) {
      /* ignore */
    }
  }
}

/* --- start / stop --------------------------------------------------------- */

async function start() {
  if (state.running) return;
  ensureAudio();
  ui.setStatus('info', 'جاري تشغيل الكاميرا…');

  if (!landmarker.ready) {
    try {
      ui.setModel('النموذج: جاري التحميل…');
      await landmarker.init((text) => ui.setModel(text));
      ui.setModel(`النموذج جاهز (${landmarker.delegate})`, 'ok');
    } catch (err) {
      ui.setModel('النموذج: تعذّر التحميل', 'error');
      ui.setStatus('error', err.message || 'تعذّر تحميل نموذج تتبع الوجه.');
      return;
    }
  }

  try {
    const size = await camera.start();
    overlay.width = size.width || 640;
    overlay.height = size.height || 480;
  } catch (err) {
    ui.setStatus('error', err.message || 'تعذّر تشغيل الكاميرا.');
    return;
  }

  state.running = true;
  state.lastDetect = 0;
  state.faceSeenAt = performance.now();
  state.lastLumaAt = 0;
  state.frames = 0;
  state.fpsAt = performance.now();
  state.lowLight = false;
  metrics.reset();
  ui.setRunning(true);
  ui.setStatus('good', 'المراقبة نشطة — انظر ناحية الكاميرا بشكل طبيعي');
  requestAnimationFrame(loop);
}

function stop() {
  state.running = false;
  camera.stop();
  metrics.reset();
  ctx.clearRect(0, 0, overlay.width, overlay.height);
  ui.setRunning(false);
  ui.setStatus('info', 'تم إيقاف الكاميرا');
  ui.setDiag('—');
}

function resetCounters() {
  metrics.reset();
  state.lastBeepAt = 0;
  ui.setStatus('info', 'تم تصفير العدادات — القياس بدأ من جديد');
}

/* --- calibration ---------------------------------------------------------- */

function startCalibration() {
  if (!state.running) {
    ui.setStatus('warn', 'شغّل الكاميرا الأول، بعدها اعمل المعايرة.');
    return;
  }
  state.calibration = { start: performance.now(), samples: [] };
  state.pendingCalibration = null;
  ui.openCalibration();
}

function finishCalibration() {
  const cal = state.calibration;
  state.calibration = null;
  if (!cal || cal.samples.length < 5) {
    ui.closeCalibration();
    ui.setStatus('warn', 'المعايرة ما نجحتش: العين مش ظاهرة بوضوح. قرّب الوش للكاميرا وحسّن الإضاءة وجرّب تاني.');
    return;
  }
  const sorted = [...cal.samples].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  const baseline =
    sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  const clamped = Math.min(
    CONFIG.calibration.maxOpenEar,
    Math.max(CONFIG.calibration.minOpenEar, baseline)
  );
  const threshold = Math.min(
    0.35,
    Math.max(0.05, clamped * CONFIG.blink.closeRatio)
  );
  state.pendingCalibration = { baseline: clamped, threshold };
  ui.showCalibrationResult({ baseline: clamped, threshold });
}

function acceptCalibration() {
  const pending = state.pendingCalibration;
  if (!pending) {
    ui.closeCalibration();
    return;
  }
  metrics.setBaseline(pending.baseline);
  state.settings.manualThreshold = null;
  persist();
  applySettings();
  state.pendingCalibration = null;
  ui.closeCalibration();
  ui.setStatus('good', `تم ضبط العتبة على مقاس عينك (${pending.threshold.toFixed(3)})`);
}

function cancelCalibration() {
  state.calibration = null;
  state.pendingCalibration = null;
  ui.closeCalibration();
  ui.setStatus('info', 'تم إلغاء المعايرة — العتبة زي ما هي');
}

/* --- per-frame ------------------------------------------------------------ */

function loop(t) {
  if (!state.running) return;
  requestAnimationFrame(loop);

  const minGap = 1000 / CONFIG.mediapipe.maxDetectionsPerSecond;
  if (t - state.lastDetect < minGap) return;
  state.lastDetect = t;

  const { faceFound, landmarks } = landmarker.detect(video, t);
  ctx.clearRect(0, 0, overlay.width, overlay.height);

  let ear = null;
  let gaze = null;

  if (faceFound && landmarks) {
    const right = CONFIG.eyes.right.map((i) => landmarks[i]);
    const left = CONFIG.eyes.left.map((i) => landmarks[i]);
    if (right.every(Boolean) && left.every(Boolean)) {
      ear = (eyeAspectRatio(right) + eyeAspectRatio(left)) / 2;
    }
    gaze = irisCenter(landmarks);
    state.faceSeenAt = t;
  }

  const snap = metrics.update({ ear, gaze, faceFound, t });

  if (faceFound && landmarks) drawOverlay(landmarks, snap);

  if (state.calibration) tickCalibration(t, ear, faceFound);

  sampleLuminance(t);

  state.frames++;
  if (t - state.fpsAt >= 1000) {
    state.fps = Math.round((state.frames * 1000) / (t - state.fpsAt));
    state.frames = 0;
    state.fpsAt = t;
  }

  ui.render(snap, {
    fps: state.fps,
    delegate: landmarker.delegate,
    alertFatigue: state.settings.alertFatigue,
  });

  const status = decideStatus(snap, t);
  ui.setStatus(status.kind, status.text);
  if (status.alert && t - state.lastBeepAt > CONFIG.alerts.repeatMs) {
    state.lastBeepAt = t;
    beep(status.drowsy ? CONFIG.alerts.drowsyBeeps : 1);
    vibrate(status.drowsy ? [120, 80, 120, 80, 120] : 120);
  }
}

function decideStatus(snap, t) {
  const alertAt = state.settings.alertFatigue;
  if (!snap.faceFound && t - state.faceSeenAt > CONFIG.quality.faceLostMs) {
    return { kind: 'warn', text: 'لم يتم رصد الوجه بوضوح — قرّب الكاميرا أو حسّن الإضاءة' };
  }
  if (state.lowLight) {
    return { kind: 'warn', text: 'الإضاءة ضعيفة — قرّب لمبة أو افتح النور عشان القياس يبقى أدق' };
  }
  if (snap.observedMs < CONFIG.quality.warmupMs) {
    return { kind: 'info', text: 'جاري القياس… خلي وشك ثابت في الكادر' };
  }
  if (snap.closureMs >= state.settings.longClosureMs) {
    return {
      kind: 'alert',
      text: 'تنبيه: عينك مقفولة مدة طويلة — لو ده نعاس خد راحة قصيرة',
      alert: true,
      drowsy: true,
    };
  }
  if (snap.fatigue >= alertAt) {
    return {
      kind: 'alert',
      text: 'مؤشر إرهاق مرتفع — خد راحة قصيرة وابعد عن الشاشة شوية',
      alert: true,
    };
  }
  if (snap.fatigue >= alertAt * 0.55) {
    return { kind: 'warn', text: 'بداية إجهاد — انتبه لتركيزك وخد فواصل' };
  }
  return { kind: 'good', text: 'حالة التركيز جيدة — العين مرصودة' };
}

function tickCalibration(t, ear, faceFound) {
  const cal = state.calibration;
  const elapsed = t - cal.start;
  const progress = Math.min(1, elapsed / CONFIG.calibration.durationMs);
  if (elapsed > CONFIG.calibration.settleMs && faceFound && Number.isFinite(ear)) {
    cal.samples.push(ear);
  }
  ui.setCalibrationProgress(progress, Number.isFinite(ear) ? ear : null);
  if (progress >= 1) finishCalibration();
}

/* --- drawing -------------------------------------------------------------- */

function drawOverlay(landmarks, snap) {
  const w = overlay.width;
  const h = overlay.height;
  const color = snap.closed ? '#f87171' : '#38bdf8';

  for (const eye of [CONFIG.eyes.right, CONFIG.eyes.left]) {
    ctx.beginPath();
    eye.forEach((idx, k) => {
      const pt = landmarks[idx];
      if (!pt) return;
      const x = pt.x * w;
      const y = pt.y * h;
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  const gaze = irisCenter(landmarks);
  if (gaze) {
    ctx.beginPath();
    ctx.arc(gaze.x * w, gaze.y * h, 4, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }
}

function irisCenter(landmarks) {
  const [a, b] = CONFIG.eyes.iris;
  if (!landmarks[a] || !landmarks[b]) return null;
  return { x: (landmarks[a].x + landmarks[b].x) / 2, y: (landmarks[a].y + landmarks[b].y) / 2 };
}

/* --- light level ---------------------------------------------------------- */

function sampleLuminance(t) {
  if (t - state.lastLumaAt < CONFIG.quality.luminanceSampleMs) return;
  state.lastLumaAt = t;
  if (!video.videoWidth) return;

  if (!state.lumaCanvas) {
    state.lumaCanvas = document.createElement('canvas');
    state.lumaCanvas.width = 64;
    state.lumaCanvas.height = 48;
    state.lumaCtx = state.lumaCanvas.getContext('2d', { willReadFrequently: true });
  }
  try {
    state.lumaCtx.drawImage(video, 0, 0, 64, 48);
    const data = state.lumaCtx.getImageData(0, 0, 64, 48).data;
    let sum = 0;
    for (let i = 0; i < data.length; i += 4) {
      sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    }
    const mean = sum / (data.length / 4);
    state.lowLight = mean < CONFIG.quality.lowLightLuminance;
  } catch (_) {
    state.lowLight = false; // canvas read blocked: do not nag the user
  }
}

/* --- boot ----------------------------------------------------------------- */

ui.init({
  start,
  stop,
  calibrate: startCalibration,
  reset: resetCounters,
  sound: () => {
    state.settings.sound = !state.settings.sound;
    persist();
    ui.setSoundLabel(state.settings.sound);
    if (state.settings.sound) beep(1);
  },
  calibrationAccept: acceptCalibration,
  calibrationCancel: cancelCalibration,
  threshold: (value) => {
    state.settings.manualThreshold = value;
    metrics.setManualThreshold(value);
    persist();
    ui.syncControls(state.settings, metrics.closeThreshold);
  },
  thresholdAuto: () => {
    state.settings.manualThreshold = null;
    metrics.setManualThreshold(null);
    persist();
    ui.syncControls(state.settings, metrics.closeThreshold);
    ui.setStatus('info', 'رجعت لعتبة المعايرة');
  },
  alertFatigue: (value) => {
    state.settings.alertFatigue = value;
    persist();
    ui.syncControls(state.settings, metrics.closeThreshold);
  },
  longClosure: (value) => {
    state.settings.longClosureMs = value;
    metrics.longClosureMs = value;
    persist();
    ui.syncControls(state.settings, metrics.closeThreshold);
  },
  defaults: () => {
    state.settings = {
      alertFatigue: CONFIG.limits.alertFatigue.value,
      longClosureMs: CONFIG.limits.longClosureMs.value,
      manualThreshold: null,
      sound: CONFIG.alerts.sound,
    };
    metrics.setBaseline(CONFIG.calibration.defaultOpenEar);
    persist();
    applySettings();
    ui.setStatus('info', 'تم استرجاع القيم الافتراضية');
  },
});

applySettings();

// Preload the model so the user can see whether it works before opening the
// camera, and so a model problem is reported as a model problem.
landmarker
  .init((text) => ui.setModel(text))
  .then(() => ui.setModel(`النموذج جاهز (${landmarker.delegate})`, 'ok'))
  .catch((err) => {
    ui.setModel('النموذج: تعذّر التحميل', 'error');
    ui.setStatus('error', err.message || 'تعذّر تحميل نموذج تتبع الوجه.');
  });

if (!window.isSecureContext) {
  ui.setStatus(
    'error',
    'الصفحة مفتوحة على رابط غير آمن، والمتصفح مش هيسمح بالكاميرا. افتحها من رابط https.'
  );
}

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    // Coming back from a background tab: do not compare against stale time.
    state.lastDetect = 0;
    state.lastLumaAt = 0;
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
