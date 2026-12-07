// Attention check. Everything runs on this device. Frames are read from the camera
// into the face model and thrown away. Nothing is recorded, saved or sent anywhere.
// Only counters are kept (how many checks looked good out of how many).
window.Attention = (function () {
  const INTERVAL = 600;      // ms between checks
  const WINDOW = 5;          // last 5 checks (~3 s)
  const BAD_TO_PAUSE = 4;    // 4 of 5 bad -> pause
  const GOOD_TO_RESUME = 3;  // 3 good in a row -> resume
  const MAX_YAW = 32, MAX_PITCH = 34, MAX_GAZE_SIDE = 0.6, MAX_GAZE_DOWN = 0.65, MAX_BLINK = 0.7;

  let landmarker = null, stream = null, video = null, timer = null;
  let history = [], goodRun = 0, attentive = true, lastReason = '';
  let listener = () => {};
  const stats = { good: 0, total: 0, pauses: 0 };
  let counting = false;
  let busy = false;

  function deg(r) { return r * 180 / Math.PI; }

  function judge(res) {
    if (!res.faceLandmarks || res.faceLandmarks.length === 0) return { ok: false, reason: 'absent' };
    let yaw = 0, pitch = 0;
    const m = res.facialTransformationMatrixes && res.facialTransformationMatrixes[0];
    if (m && m.data) {
      const d = m.data; // column-major 4x4
      const R = (r, c) => d[c * 4 + r];
      yaw = deg(Math.atan2(R(0, 2), R(2, 2)));
      pitch = deg(Math.atan2(-R(1, 2), Math.hypot(R(0, 2), R(2, 2))));
    }
    if (Math.abs(yaw) > MAX_YAW || Math.abs(pitch) > MAX_PITCH) return { ok: false, reason: 'away', yaw, pitch };
    const bs = {};
    const cats = res.faceBlendshapes && res.faceBlendshapes[0] && res.faceBlendshapes[0].categories;
    if (cats) for (const c of cats) bs[c.categoryName] = c.score;
    const g = (k) => bs[k] || 0;
    const side = Math.max((g('eyeLookOutLeft') + g('eyeLookInRight')) / 2, (g('eyeLookInLeft') + g('eyeLookOutRight')) / 2);
    const down = (g('eyeLookDownLeft') + g('eyeLookDownRight')) / 2;
    const blink = (g('eyeBlinkLeft') + g('eyeBlinkRight')) / 2;
    if (side > MAX_GAZE_SIDE || down > MAX_GAZE_DOWN) return { ok: false, reason: 'away', yaw, pitch };
    if (blink > MAX_BLINK) return { ok: false, reason: 'closed', yaw, pitch };
    return { ok: true, yaw, pitch };
  }

  function tick() {
    if (busy || !landmarker || !video || video.readyState < 2) return;
    busy = true;
    let verdict;
    try {
      const res = landmarker.detectForVideo(video, performance.now());
      verdict = judge(res);
    } catch (e) { busy = false; return; }
    busy = false;
    window.__lastVerdict = verdict;
    if (counting) { stats.total++; if (verdict.ok) stats.good++; }
    history.push(verdict); if (history.length > WINDOW) history.shift();
    goodRun = verdict.ok ? goodRun + 1 : 0;
    const bad = history.filter(v => !v.ok);
    if (attentive && history.length >= WINDOW && bad.length >= BAD_TO_PAUSE) {
      attentive = false;
      lastReason = bad[bad.length - 1].reason;
      if (counting) stats.pauses++;
      listener({ attentive: false, reason: lastReason });
    } else if (!attentive && goodRun >= GOOD_TO_RESUME) {
      attentive = true; history = [];
      listener({ attentive: true });
    } else if (attentive) {
      listener({ attentive: true, soft: !verdict.ok });
    }
  }

  async function start(videoEl) {
    video = videoEl;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 360 } }, audio: false });
    } catch (e) {
      const n = e && e.name;
      return { ok: false, reason: (n === 'NotAllowedError' || n === 'SecurityError') ? 'denied' : 'nodevice' };
    }
    video.srcObject = stream; video.muted = true; video.setAttribute('playsinline', '');
    try { await video.play(); } catch (e) {}
    try {
      const mp = await import('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs');
      const fileset = await mp.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm');
      const make = (delegate) => mp.FaceLandmarker.createFromOptions(fileset, {
        baseOptions: { modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task', delegate },
        runningMode: 'VIDEO', numFaces: 1, outputFaceBlendshapes: true, outputFacialTransformationMatrixes: true,
      });
      try { landmarker = await make('GPU'); } catch (e) { landmarker = await make('CPU'); }
    } catch (e) {
      stop();
      return { ok: false, reason: 'model', detail: String(e && e.message || e) };
    }
    history = []; goodRun = 0; attentive = true;
    timer = setInterval(tick, INTERVAL);
    return { ok: true };
  }

  function stop() {
    if (timer) clearInterval(timer); timer = null;
    if (stream) stream.getTracks().forEach(t => t.stop()); stream = null;
    if (video) { video.srcObject = null; }
    if (landmarker) { try { landmarker.close(); } catch (e) {} landmarker = null; }
  }

  return {
    start, stop,
    onChange(fn) { listener = fn; },
    setCounting(on) { counting = on; if (on) { history = []; goodRun = 0; attentive = true; } },
    isAttentive() { return attentive; },
    stats,
    resetStats() { stats.good = 0; stats.total = 0; stats.pauses = 0; },
  };
})();
