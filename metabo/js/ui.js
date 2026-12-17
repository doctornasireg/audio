// كل التعامل مع الصفحة هنا، عشان app.js يفضل منطق بس.

const $ = id => document.getElementById(id);

export const els = {
  demoBanner: $('demoBanner'),
  statusPill: $('statusPill'),
  gauge: $('gauge'),
  indexValue: $('indexValue'),
  indexBand: $('indexBand'),
  indexHint: $('indexHint'),
  parts: $('parts'),
  sessionType: $('sessionType'),
  mealName: $('mealName'),
  startBtn: $('startBtn'),
  resetBtn: $('resetBtn'),
  factDuration: $('factDuration'),
  factSamples: $('factSamples'),
  factLast: $('factLast'),
  sessionNote: $('sessionNote'),
  baseGas: $('baseGas'),
  baseTemp: $('baseTemp'),
  baseHum: $('baseHum'),
  baseWhen: $('baseWhen'),
  baselineBtn: $('baselineBtn'),
  baselineNote: $('baselineNote'),
  chart: $('chart'),
  chartEmpty: $('chartEmpty'),
  history: $('history'),
  historyEmpty: $('historyEmpty'),
  clearHistory: $('clearHistory'),
  connectBtn: $('connectBtn'),
  demoBtn: $('demoBtn'),
  connState: $('connState'),
  connError: $('connError'),
  appVersion: $('appVersion')
};

export const SESSION_LABELS = {
  before: 'قبل الأكل',
  after: 'بعد الوجبة',
  fasting: 'صيام'
};

export function setStatus(text, kind) {
  els.statusPill.textContent = text;
  els.statusPill.className = 'pill ' + (kind ? 'pill-' + kind : 'pill-idle');
}

export function setDemo(on) {
  els.demoBanner.classList.toggle('hidden', !on);
  els.demoBtn.textContent = on ? 'إيقاف الوضع التجريبي' : 'تشغيل الوضع التجريبي';
}

export function renderIndex(result) {
  if (!result || !result.available) {
    els.indexValue.textContent = '—';
    els.gauge.style.setProperty('--v', 0);
    els.gauge.style.setProperty('--c', '#3a4d5e');
    els.indexBand.textContent = 'لسه مفيش مؤشر';
    els.parts.querySelectorAll('b[data-part]').forEach(b => (b.style.width = '0%'));
    return;
  }
  els.indexValue.textContent = result.score;
  els.gauge.style.setProperty('--v', result.score);
  els.gauge.style.setProperty('--c', result.band.color);
  els.indexBand.textContent = result.band.label;
  els.indexBand.style.color = result.band.color;
  els.parts.querySelectorAll('b[data-part]').forEach(b => {
    const v = result.parts[b.dataset.part] || 0;
    b.style.width = Math.max(2, Math.round(v)) + '%';
  });
}

export function renderSession(info) {
  els.factDuration.textContent = info.durationText;
  els.factSamples.textContent = String(info.sampleCount);
  els.factLast.textContent = info.lastText;
  els.startBtn.textContent = info.recording ? 'إيقاف وحفظ' : 'ابدأ قياس';
  els.startBtn.classList.toggle('btn-danger', info.recording);
  els.startBtn.classList.toggle('btn-primary', !info.recording);
  els.sessionNote.textContent = info.note || '';
}

export function renderBaseline(baseline) {
  if (!baseline) {
    els.baseGas.textContent = '—';
    els.baseTemp.textContent = '—';
    els.baseHum.textContent = '—';
    els.baseWhen.textContent = '—';
    return;
  }
  els.baseGas.textContent = baseline.gas.toFixed(1) + ' kΩ';
  els.baseTemp.textContent = baseline.temp.toFixed(1) + ' °';
  els.baseHum.textContent = baseline.hum.toFixed(0) + ' %';
  els.baseWhen.textContent = whenText(baseline.takenAt);
}

export function renderHistory(sessions, onDelete) {
  els.history.innerHTML = '';
  els.historyEmpty.classList.toggle('hidden', sessions.length > 0);

  for (const s of sessions) {
    const li = document.createElement('li');

    const main = document.createElement('div');
    main.className = 'h-main';

    const title = document.createElement('div');
    title.className = 'h-title';
    title.textContent = SESSION_LABELS[s.type] || s.type + (s.meal ? ' — ' + s.meal : '');
    if (s.meal && SESSION_LABELS[s.type]) title.textContent += ' — ' + s.meal;

    const sub = document.createElement('div');
    sub.className = 'h-sub';
    sub.textContent = `${whenText(s.startedAt)} · ${Math.round((s.durationS || 0) / 60)} د · ${s.sampleCount || 0} قراءة`;

    main.append(title, sub);

    const score = document.createElement('span');
    score.className = 'h-score';
    score.textContent = s.score == null ? '—' : String(s.score);
    if (s.score != null) {
      const color = s.bandColor || '#93a6b8';
      score.style.color = color;
    }

    const del = document.createElement('button');
    del.className = 'h-del';
    del.type = 'button';
    del.setAttribute('aria-label', 'حذف الجلسة');
    del.textContent = '×';
    del.addEventListener('click', () => onDelete(s.id));

    li.append(main, score, del);
    els.history.appendChild(li);
  }
}

export function setConn(text, error) {
  els.connState.textContent = text;
  els.connError.textContent = error || '';
  els.connError.classList.toggle('hidden', !error);
}

export function setChartEmpty(show, text) {
  els.chartEmpty.classList.toggle('hidden', !show);
  if (text) els.chartEmpty.textContent = text;
}

export function whenText(ts) {
  if (!ts) return '—';
  const d = new Date(ts);
  const today = new Date();
  const sameDay = d.toDateString() === today.toDateString();
  const time = d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  if (sameDay) return 'النهاردة ' + time;
  return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }) + ' — ' + time;
}

export function durationText(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}
