// ---------------------------------------------------------------------------
// CONFIG — every tunable number for the prototype lives in this one file.
// Change values here; the logic in metrics.js / app.js reads them.
// ---------------------------------------------------------------------------

export const CONFIG = {
  // --- MediaPipe Face Landmarker ------------------------------------------
  mediapipe: {
    version: '0.10.14',
    cdn: 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision',
    modelUrl:
      'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
    numFaces: 1,
    delegates: ['GPU', 'CPU'], // tried in order; CPU is the fallback on phones
    maxDetectionsPerSecond: 15, // detection throttle; the camera itself may run faster
  },

  // --- Camera --------------------------------------------------------------
  camera: {
    facingMode: 'user',
    width: 640,
    height: 480,
  },

  // --- Eye geometry: MediaPipe FaceMesh landmark indices -------------------
  // Six points per eye: outer corner, upper lid x2, inner corner, lower lid x2.
  eyes: {
    right: [33, 160, 158, 133, 153, 144],
    left: [362, 385, 387, 263, 373, 380],
    iris: [468, 473], // iris centres (present on the 478-point model)
  },

  // --- Blink / eye-closure detection --------------------------------------
  blink: {
    closeRatio: 0.7, // "closed" when EAR < openEyeBaseline * closeRatio
    minDurationMs: 60, // shorter than this is noise, not a blink
    maxDurationMs: 600, // longer than this is a closure, not a blink
    rateWindowMs: 60000, // blink-rate window -> blinks per minute
    longClosureMs: 1500, // continuous closure that fires the drowsiness alert
    perclosWindowMs: 60000, // rolling window for the PERCLOS estimate
  },

  // --- Calibration (open-eye baseline) ------------------------------------
  calibration: {
    durationMs: 6000, // how long the baseline capture runs
    settleMs: 1200, // ignore the start (settling, first blinks)
    defaultOpenEar: 0.3, // used until the user calibrates
    minOpenEar: 0.15,
    maxOpenEar: 0.45,
  },

  // --- Manual overrides exposed in the settings panel ---------------------
  limits: {
    closeThreshold: { min: 0.1, max: 0.35, step: 0.005 },
    alertFatigue: { min: 40, max: 90, step: 1, value: 65 },
    longClosureMs: { min: 800, max: 4000, step: 100, value: 1500 },
  },

  // --- Fatigue index -------------------------------------------------------
  // fatigue = sum(weight_i * component_i), each component 0..1, then smoothed.
  fatigue: {
    weights: { perclos: 0.35, blinkRate: 0.25, longClosures: 0.25, earDrop: 0.15 },
    perclos: { low: 0.05, high: 0.35 }, // PERCLOS mapped 0..1 across this band
    blinkRate: { drowsy: 10, strained: 26, strainedSpan: 15 }, // bpm
    lowBlinkWeight: 0.5, // a low blink rate is weaker evidence than a high one
    lowBlinkAfterMs: 45000, // only score a low rate after this much observation
    longClosures: { windowMs: 180000, full: 3 }, // 3 long closures in 5 min = max
    earDrop: { full: 0.25 }, // 25% below the open baseline = max
    smoothing: { halfLifeMs: 6000 }, // EMA half-life of the displayed index
  },

  // --- Focus index (secondary, derived) -----------------------------------
  focus: {
    weightFatigue: 0.8,
    weightNoFace: 0.4,
    weightGazeJitter: 0.2,
    gazeWindowMs: 4000,
    gazeJitterFull: 0.045, // normalised gaze stdev that counts as fully restless
  },

  // --- Alerts --------------------------------------------------------------
  alerts: {
    sound: true,
    repeatMs: 25000, // minimum gap between audible alerts
    beepHz: 660,
    beepMs: 200,
    drowsyBeeps: 3,
  },

  // --- Environment / signal quality ---------------------------------------
  quality: {
    luminanceSampleMs: 1000,
    lowLightLuminance: 45, // mean luma 0..255 below this = "low light"
    faceLostMs: 1500, // no face for this long = "face not detected"
    warmupMs: 2500, // show "measuring" instead of numbers before this
  },

  storageKey: 'fatigue-proto-settings-v1',
};
