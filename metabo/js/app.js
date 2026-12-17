// ربط كل حاجة ببعض: البلوتوث، المحاكاة، الجلسة، الرسم، السجل.

import { CONFIG } from './config.js';
import { BreathDevice } from './ble.js';
import { DemoSource } from './demo.js';
import { store } from './store.js';
import { drawChart } from './chart.js';
import {
  computeIndex, describeUnavailable, baselineFrom, downsample, bandFor
} from './metrics.js';
import {
  els, setStatus, setDemo, renderIndex, renderSession, renderBaseline,
  renderHistory, setConn, setChartEmpty, whenText, durationText, SESSION_LABELS
} from './ui.js';

const MAX_POINTS = 900; // آخر 15 دقيقة تقريباً للرسم

const saved = store.load();

const state = {
  points: [],            // آخر القراءات للعرض والرسم
  sessionSamples: [],    // قراءات الجلسة اللي بتتسجل
  recording: false,
  sessionStart: 0,
  baseline: saved.baseline,
  series: saved.settings.series || { gas: true, temp: true, hum: true },
  demoOn: false,
  connected: false,
  lastReading: null,
  lastReadingAt: 0,
  lastIndex: null
};

const device = new BreathDevice();
const demo = new DemoSource();

/* ---------- استقبال القراءات ---------- */

function onReading(r) {
  state.lastReading = r;
  state.lastReadingAt = r.t;

  state.points.push(r);
  if (state.points.length > MAX_POINTS) state.points.shift();

  if (state.recording) state.sessionSamples.push(r);

  updateFacts();
  scheduleRender();
}

device.addEventListener('reading', e => onReading(e.detail));
demo.addEventListener('reading', e => onReading(e.detail));

device.addEventListener('rejected', e => {
  setConn(currentConnText(), `قراءة وصلت مش مفهومة (${e.detail.reason}) — تجاهلتها.`);
});

device.addEventListener('status', e => {
  const { state: st, message, name } = e.detail;
  state.connected = st === 'connected';

  if (st === 'connected') {
    setStatus('متصل', 'live');
    setConn(`متصل بـ ${name || 'الجهاز'} — القراءات جاية كل ثانية.`, '');
    els.connectBtn.textContent = 'اقفل الاتصال';
  } else if (st === 'connecting') {
    setStatus('بيتصل…', '');
    setConn('بندور على الجهاز… اختار MetaboBreath_Device من القايمة.', '');
  } else if (st === 'reconnecting') {
    setStatus('بيعيد الاتصال', 'warn');
    setConn(`انقطع الاتصال — بحاول تاني (فاضل ${e.detail.attemptsLeft || 0}).`, '');
  } else if (st === 'unsupported' || st === 'denied' || st === 'error') {
    setStatus('غير متصل', 'warn');
    setConn(currentConnText(), message || '');
    els.connectBtn.textContent = 'اتصل بالجهاز';
  } else {
    setStatus(state.demoOn ? 'محاكاة' : 'غير متصل', state.demoOn ? 'demo' : '');
    setConn(message || 'مش متصل بأي جهاز.', '');
    els.connectBtn.textContent = 'اتصل بالجهاز';
  }
  updateSessionNote();
});

function currentConnText() {
  if (state.demoOn) return 'وضع المحاكاة شغال — القراءات مولّدة من التطبيق، مش من الجهاز.';
  if (state.connected) return 'متصل بالجهاز.';
  return 'مش متصل بأي جهاز.';
}

/* ---------- الجلسة ---------- */

function startSession() {
  if (state.demoOn) demo.reset(); // كل جلسة محاكاة بتبدأ منحنى جديد
  state.sessionSamples = [];
  state.sessionStart = Date.now();
  state.recording = true;
  els.startBtn.textContent = 'إيقاف وحفظ';
  updateSessionNote();
  updateFacts();
}

function stopSession({ save = true } = {}) {
  if (!state.recording) return;
  const durationS = (Date.now() - state.sessionStart) / 1000;
  const samples = state.sessionSamples;
  state.recording = false;

  if (save && samples.length > 0) {
    const idx = computeIndex(samples, state.baseline);
    const session = {
      id: 's' + Date.now(),
      type: els.sessionType.value,
      meal: (els.mealName.value || '').trim(),
      startedAt: state.sessionStart,
      endedAt: Date.now(),
      durationS,
      sampleCount: samples.length,
      score: idx.available ? idx.score : null,
      bandColor: idx.available ? idx.band.color : null,
      baseline: state.baseline ? { ...state.baseline } : null,
      samples: downsample(samples)
    };
    const ok = store.addSession(session);
    if (!ok) setConn(currentConnText(), 'مش قادر أحفظ في ذاكرة المتصفح — السجل ممكن يضيع لما تقفل الصفحة.');
    refreshHistory();
  }
  state.sessionSamples = [];
  els.startBtn.textContent = 'ابدأ قياس';
  updateFacts();
  updateSessionNote();
}

function resetSession() {
  const had = state.sessionSamples.length;
  if (state.recording && had >= CONFIG.session.minSamplesForIndex) {
    stopSession({ save: true });
    els.sessionNote.textContent = 'الجلسة اللي فاتت اتحفظت في السجل. جلسة جديدة بتبدأ دلوقتي.';
  } else {
    state.recording = false;
    state.sessionSamples = [];
  }
  state.points = [];
  state.lastIndex = null;
  startSession();
  scheduleRender();
}

function updateFacts() {
  const recording = state.recording;
  const dur = recording ? Date.now() - state.sessionStart : 0;
  const count = recording ? state.sessionSamples.length : state.points.length;

  renderSession({
    durationText: recording ? durationText(dur) : '—',
    sampleCount: count,
    lastText: state.lastReadingAt ? whenText(state.lastReadingAt) : '—',
    recording,
    note: recording ? '' : 'القراءات بتتعرض بس مش بتتسجل. اضغط «ابدأ قياس» لو عايز تحفظ الجلسة.'
  });
}

function updateSessionNote() {
  if (state.recording) {
    const extra = state.demoOn ? ' (بيانات محاكاة)' : '';
    els.sessionNote.textContent = `بتسجل دلوقتي: ${SESSION_LABELS[els.sessionType.value]}${extra}. سيبها 5 دقايق على الأقل عشان المؤشر يبان.`;
  }
}

/* ---------- خط الأساس ---------- */

function takeBaseline() {
  const source = state.recording ? state.sessionSamples : state.points;
  const result = baselineFrom(source);
  if (result.error) {
    els.baselineNote.textContent =
      `محتاج ${result.need} قراءة على الأقل (عندك ${result.have}). سجّل دقيقتين الأول.`;
    return;
  }
  state.baseline = result.baseline;
  store.setBaseline(state.baseline);
  renderBaseline(state.baseline);
  els.baselineNote.textContent = state.demoOn
    ? 'خط الأساس ده محسوب من بيانات المحاكاة، مش من جسمك.'
    : 'خط الأساس اتحفظ على الجهاز.';
  scheduleRender();
}

/* ---------- الرسم والمؤشر ---------- */

let renderTimer = null;
function scheduleRender() {
  if (renderTimer) return;
  renderTimer = setTimeout(() => {
    renderTimer = null;
    render();
  }, 400);
}

function render() {
  const data = state.recording ? state.sessionSamples : state.points;
  const drew = drawChart(els.chart, data, { series: state.series });
  setChartEmpty(!drew, state.points.length ? 'محتاج قراءتين على الأقل عشان يرسم.' : 'مفيش بيانات لسه. ابدأ قياس أو شغّل الوضع التجريبي.');

  const idx = computeIndex(data, state.baseline);
  state.lastIndex = idx;
  renderIndex(idx);
  els.indexHint.textContent = idx.available
    ? `آخر ${idx.detail.windowSamples} قراءة · الغاز ${idx.detail.gasMean} kΩ (${idx.detail.gasDropPct > 0 ? 'نزل' : 'طلع'} ${Math.abs(idx.detail.gasDropPct)}% عن خط الأساس)`
    : describeUnavailable(idx);
  updateFacts();
}

/* ---------- السجل ---------- */

function refreshHistory() {
  const data = store.load();
  renderHistory(data.sessions, id => {
    store.deleteSession(id);
    refreshHistory();
  });
}

/* ---------- الأزرار ---------- */

els.startBtn.addEventListener('click', () => {
  if (state.recording) stopSession({ save: true });
  else startSession();
});

els.resetBtn.addEventListener('click', resetSession);

els.baselineBtn.addEventListener('click', takeBaseline);

els.clearHistory.addEventListener('click', () => {
  store.clearSessions();
  refreshHistory();
});

els.connectBtn.addEventListener('click', async () => {
  if (state.connected) {
    device.disconnect();
    return;
  }
  stopDemo();
  await device.connect();
});

els.demoBtn.addEventListener('click', () => {
  if (state.demoOn) stopDemo();
  else startDemo();
});

function startDemo() {
  if (state.connected) device.disconnect();
  state.demoOn = true;
  demo.start();
  setDemo(true);
  setStatus('محاكاة', 'demo');
  setConn('وضع المحاكاة شغال — القراءات مولّدة من التطبيق، مش من الجهاز.', '');
  updateSessionNote();
}

function stopDemo() {
  if (!state.demoOn) return;
  demo.stop();
  state.demoOn = false;
  setDemo(false);
  setStatus(state.connected ? 'متصل' : 'غير متصل', state.connected ? 'live' : '');
  setConn(currentConnText(), '');
  updateSessionNote();
}

document.querySelectorAll('.lg').forEach(btn => {
  const key = btn.dataset.series;
  btn.classList.toggle('on', !!state.series[key]);
  btn.addEventListener('click', () => {
    state.series[key] = !state.series[key];
    btn.classList.toggle('on', state.series[key]);
    store.saveSettings({ series: state.series });
    render();
  });
});

els.sessionType.addEventListener('change', updateSessionNote);

/* ---------- دورات التحديث ---------- */

setInterval(() => {
  if (state.recording) updateFacts();
}, 1000);

setInterval(() => {
  render();
  if (state.connected && state.lastReadingAt &&
      Date.now() - state.lastReadingAt > CONFIG.ble.staleAfterMs) {
    setConn('الجهاز متصل بس مفيش قراءات من 15 ثانية. قرّب منه أو شوف البطارية.', '');
  }
}, 2000);

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) render();
});

/* ---------- أول تشغيل ---------- */

els.appVersion.textContent = CONFIG.version;
renderBaseline(state.baseline);
refreshHistory();
updateFacts();
updateSessionNote();
render();

if (!device.supported) {
  setConn('المتصفح ده مش بيدعم Web Bluetooth. على الآيفون استخدم الوضع التجريبي.',
    'لو على أندرويد: افتح الصفحة في Chrome. على آيفون: Web Bluetooth مش مدعوم في Safari.');
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
