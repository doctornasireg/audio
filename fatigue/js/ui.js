// ---------------------------------------------------------------------------
// ui.js — all DOM reading/writing for the prototype. Nothing here measures
// anything; app.js drives it and passes plain values in.
// ---------------------------------------------------------------------------

import { CONFIG } from './config.js';

const $ = (id) => document.getElementById(id);

const clampNum = (value, limit, fallback) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(limit.max, Math.max(limit.min, n));
};

let handlers = {};

export function init(h) {
  handlers = h || {};

  $('startBtn').addEventListener('click', () => handlers.start && handlers.start());
  $('stopBtn').addEventListener('click', () => handlers.stop && handlers.stop());
  $('calibBtn').addEventListener('click', () => handlers.calibrate && handlers.calibrate());
  $('resetBtn').addEventListener('click', () => handlers.reset && handlers.reset());
  $('soundBtn').addEventListener('click', () => handlers.sound && handlers.sound());

  $('calibCancel').addEventListener('click', () => handlers.calibrationCancel && handlers.calibrationCancel());
  $('calibAccept').addEventListener('click', () => handlers.calibrationAccept && handlers.calibrationAccept());

  $('setThreshold').addEventListener('input', (e) => handlers.threshold && handlers.threshold(Number(e.target.value)));
  $('setAlert').addEventListener('input', (e) => handlers.alertFatigue && handlers.alertFatigue(Number(e.target.value)));
  $('setClosure').addEventListener('input', (e) => handlers.longClosure && handlers.longClosure(Number(e.target.value)));
  $('thresholdAuto').addEventListener('click', () => handlers.thresholdAuto && handlers.thresholdAuto());
  $('defaultsBtn').addEventListener('click', () => handlers.defaults && handlers.defaults());
}

/* --- settings ------------------------------------------------------------- */

export function loadSettings() {
  const base = {
    alertFatigue: CONFIG.limits.alertFatigue.value,
    longClosureMs: CONFIG.limits.longClosureMs.value,
    manualThreshold: null,
    sound: CONFIG.alerts.sound,
  };
  try {
    const raw = localStorage.getItem(CONFIG.storageKey);
    if (!raw) return base;
    const saved = JSON.parse(raw) || {};
    return {
      alertFatigue: clampNum(saved.alertFatigue, CONFIG.limits.alertFatigue, base.alertFatigue),
      longClosureMs: clampNum(saved.longClosureMs, CONFIG.limits.longClosureMs, base.longClosureMs),
      manualThreshold:
        saved.manualThreshold == null
          ? null
          : clampNum(saved.manualThreshold, CONFIG.limits.closeThreshold, null),
      sound: typeof saved.sound === 'boolean' ? saved.sound : base.sound,
    };
  } catch (_) {
    return base;
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(settings));
  } catch (_) {
    /* private mode: settings just do not persist */
  }
}

/** Push settings + the effective threshold into the sliders and labels. */
export function syncControls(settings, threshold) {
  $('setThreshold').value = String(threshold);
  $('setThresholdVal').textContent = threshold.toFixed(3);
  $('setAlert').value = String(settings.alertFatigue);
  $('setAlertVal').textContent = `${settings.alertFatigue}%`;
  $('setClosure').value = String(settings.longClosureMs);
  $('setClosureVal').textContent = `${(settings.longClosureMs / 1000).toFixed(1)} ث`;
  setSoundLabel(settings.sound);
}

export function setSoundLabel(on) {
  const btn = $('soundBtn');
  btn.textContent = on ? 'الصوت: مفعّل' : 'الصوت: مقفول';
  btn.setAttribute('aria-pressed', String(!!on));
}

/* --- running state -------------------------------------------------------- */

export function setRunning(running) {
  $('startBtn').hidden = running;
  $('stopBtn').hidden = !running;
  $('calibBtn').disabled = !running;
  if (!running) {
    $('earVal').textContent = '—';
    $('bpmVal').textContent = '—';
    $('closureVal').textContent = '—';
    $('perclosVal').textContent = '—';
    $('fatigueVal').textContent = '—';
    $('focusVal').textContent = '—';
    $('fatigueBar').style.width = '0%';
    $('focusBar').style.width = '0%';
    $('fatigueGauge').className = 'gauge';
    $('focusGauge').className = 'gauge focus';
  }
}

export function setModel(text, kind) {
  const el = $('modelBadge');
  el.textContent = text;
  el.className = 'badge' + (kind ? ` ${kind}` : '');
}

export function setStatus(kind, text) {
  const el = $('status');
  el.className = `status ${kind}`;
  el.textContent = text;
}

export function setDiag(text) {
  $('diag').textContent = text;
}

/* --- live numbers --------------------------------------------------------- */

function tone(value, alertAt) {
  if (value >= alertAt) return 'alert';
  if (value >= alertAt * 0.55) return 'warn';
  return '';
}

export function render(snap, meta = {}) {
  const hasData = snap.observedMs > 0;

  $('earVal').textContent = snap.ear != null ? snap.ear.toFixed(2) : '—';
  $('earHint').textContent = `العتبة: ${snap.threshold.toFixed(3)}`;
  $('bpmVal').textContent = hasData ? String(snap.bpm) : '—';
  $('closureVal').textContent = hasData ? `${(snap.closureMs / 1000).toFixed(1)} ث` : '—';
  $('perclosVal').textContent = hasData ? `${Math.round(snap.perclos * 100)}%` : '—';

  const alertAt = meta.alertFatigue != null ? meta.alertFatigue : CONFIG.limits.alertFatigue.value;
  $('fatigueVal').textContent = hasData ? String(snap.fatigue) : '—';
  $('focusVal').textContent = hasData ? String(snap.focus) : '—';
  $('fatigueBar').style.width = `${Math.min(100, Math.max(0, snap.fatigue))}%`;
  $('focusBar').style.width = `${Math.min(100, Math.max(0, snap.focus))}%`;
  $('fatigueGauge').className = `gauge ${tone(snap.fatigue, alertAt)}`.trim();
  $('focusGauge').className = 'gauge focus';

  if (meta.fps) {
    const parts = [`${meta.fps} إطار/ث`];
    if (meta.delegate) parts.push(`النموذج: ${meta.delegate}`);
    parts.push(snap.faceFound ? 'الوجه: موجود' : 'الوجه: مش ظاهر');
    $('diag').textContent = parts.join(' · ');
  }
}

/* --- calibration overlay -------------------------------------------------- */

export function openCalibration() {
  $('calibTitle').textContent = 'معايرة عتبة العين';
  $('calibText').textContent =
    'انظر ناحية الكاميرا وافتح عينيك بشكل طبيعي. هقيس شكل عينك المفتوحة وأضبط العتبة على مقاسك.';
  $('calibBar').style.width = '0%';
  $('calibLive').textContent = 'EAR: —';
  $('calibAccept').hidden = true;
  $('calibCancel').hidden = false;
  $('calibOverlay').hidden = false;
}

export function setCalibrationProgress(fraction, ear) {
  $('calibBar').style.width = `${Math.round(fraction * 100)}%`;
  $('calibLive').textContent = ear != null ? `EAR: ${ear.toFixed(3)}` : 'EAR: — (قرّب الوش للكاميرا)';
}

export function showCalibrationResult({ baseline, threshold }) {
  $('calibTitle').textContent = 'تم القياس';
  $('calibText').textContent =
    `شكل عينك المفتوحة: EAR ${baseline.toFixed(3)} — عتبة الإغلاق المقترحة: ${threshold.toFixed(3)}. ` +
    'اعتمدها، أو اعد المعايرة لو حسّيت إن الإضاءة كانت غلط.';
  $('calibAccept').hidden = false;
  $('calibCancel').textContent = 'إلغاء';
}

export function closeCalibration() {
  $('calibOverlay').hidden = true;
  $('calibCancel').textContent = 'إلغاء';
}
