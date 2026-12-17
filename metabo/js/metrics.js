// منطق الحساب كله هنا، من غير أي DOM أو بلوتوث.
// عشان تعايرة أو تحسين المؤشر، تعدّل config.js وتستخدم الدوال دي زي ما هي.

import { CONFIG } from './config.js';

/* ---------- فك الإطارات الجاية من الجهاز ---------- */

// الجهاز بيبعت JSON من غير سطر جديد. ممكن توصلك قطعتين ملزوقتين،
// أو قطعة ناقصة في أول القراءة. الدالة دي بتفصل الكامل وتسيّب الباقي.
export function splitFrames(buffer) {
  const frames = [];
  let rest = String(buffer || '');

  // 1) لو فيه سطر جديد، كل سطر إطار
  if (rest.includes('\n')) {
    const parts = rest.split('\n');
    rest = parts.pop();
    for (const p of parts) if (p.trim()) frames.push(p.trim());
  }

  // 2) من غير سطر جديد: نستخرج أي كائن JSON مكتمل
  let depth = 0;
  let start = -1;
  let consumedTo = 0;
  for (let i = 0; i < rest.length; i++) {
    const ch = rest[i];
    if (ch === '{') {
      if (depth === 0) start = i;
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0 && start >= 0) {
        frames.push(rest.slice(start, i + 1));
        consumedTo = i + 1;
        start = -1;
      }
      if (depth < 0) { depth = 0; start = -1; }
    }
  }
  rest = consumedTo ? rest.slice(consumedTo) : rest;
  if (rest.length > 512) rest = ''; // حماية من تراكم نص مش JSON
  return { frames, rest };
}

// إطار واحد → قراءة صالحة، أو سبب الرفض
export function parseReading(text) {
  if (typeof text !== 'string' || !text.trim()) return { error: 'empty' };
  let obj;
  try {
    obj = JSON.parse(text);
  } catch (e) {
    return { error: 'not_json' };
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return { error: 'not_object' };

  const reading = {};
  for (const key of ['temp', 'hum', 'gas']) {
    const raw = obj[key];
    const n = typeof raw === 'number' ? raw : parseFloat(raw);
    if (!isFinite(n)) return { error: 'missing_' + key };
    const [lo, hi] = CONFIG.ranges[key];
    if (n < lo || n > hi) return { error: 'out_of_range_' + key };
    reading[key] = n;
  }
  reading.t = Date.now();
  return { reading };
}

/* ---------- إحصاء ---------- */

export function mean(values) {
  if (!values.length) return NaN;
  let s = 0;
  for (const v of values) s += v;
  return s / values.length;
}

export function stdev(values) {
  if (values.length < 2) return 0;
  const m = mean(values);
  let s = 0;
  for (const v of values) s += (v - m) * (v - m);
  return Math.sqrt(s / (values.length - 1));
}

// ميل الخط المستقيم بالنسبة للدقيقة (أقل تربيع على الزمن)
export function slopePerMinute(samples, key) {
  const n = samples.length;
  if (n < 3) return 0;
  const t0 = samples[0].t;
  const xs = samples.map(s => (s.t - t0) / 60000);
  const ys = samples.map(s => s[key]);
  const mx = mean(xs);
  const my = mean(ys);
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - mx) * (ys[i] - my);
    den += (xs[i] - mx) * (xs[i] - mx);
  }
  if (den === 0) return 0;
  return num / den;
}

const clamp = (v, lo = 0, hi = 100) => Math.min(hi, Math.max(lo, v));

/* ---------- خط الأساس ---------- */

export function baselineFrom(samples) {
  const win = samples.slice(-CONFIG.baseline.windowSeconds);
  if (win.length < CONFIG.baseline.minSamples) {
    return { error: 'not_enough_samples', need: CONFIG.baseline.minSamples, have: win.length };
  }
  return {
    baseline: {
      gas: +mean(win.map(s => s.gas)).toFixed(2),
      temp: +mean(win.map(s => s.temp)).toFixed(2),
      hum: +mean(win.map(s => s.hum)).toFixed(1),
      samples: win.length,
      takenAt: Date.now()
    }
  };
}

/* ---------- مؤشر الاستجابة ---------- */

export function computeIndex(samples, baseline) {
  if (!baseline || !isFinite(baseline.gas) || baseline.gas <= 0) {
    return { available: false, reason: 'no_baseline' };
  }
  const win = samples.slice(-CONFIG.index.windowSeconds);
  if (win.length < CONFIG.session.minSamplesForIndex) {
    return {
      available: false,
      reason: 'not_enough_data',
      need: CONFIG.session.minSamplesForIndex,
      have: win.length
    };
  }

  const gasMean = mean(win.map(s => s.gas));
  const gasDropPct = ((baseline.gas - gasMean) / baseline.gas) * 100; // موجب = المقاومة قلت
  const gasSlope = slopePerMinute(win, 'gas');
  const slopePctPerMin = (-gasSlope / baseline.gas) * 100;
  const gasValues = win.map(s => s.gas);
  const cv = gasMean > 0 ? stdev(gasValues) / gasMean : 0;
  const tempDelta = Math.abs(mean(win.map(s => s.temp)) - baseline.temp);
  const humDelta = Math.abs(mean(win.map(s => s.hum)) - baseline.hum);

  const parts = {
    gasDrop: clamp((gasDropPct / CONFIG.index.gasDropFullScalePct) * 100),
    gasSlope: clamp((slopePctPerMin / CONFIG.index.gasSlopeFullScalePctPerMin) * 100),
    variability: clamp((cv / CONFIG.index.variabilityFullScaleCv) * 100),
    climate: clamp(
      ((tempDelta / CONFIG.index.tempFullScaleC) * 100 +
        (humDelta / CONFIG.index.humFullScalePct) * 100) / 2
    )
  };

  const w = CONFIG.index.weights;
  const score = clamp(
    parts.gasDrop * w.gasDrop +
    parts.gasSlope * w.gasSlope +
    parts.variability * w.variability +
    parts.climate * w.climate
  );

  return {
    available: true,
    score: Math.round(score),
    band: bandFor(score),
    parts,
    detail: {
      gasMean: +gasMean.toFixed(2),
      gasDropPct: +gasDropPct.toFixed(1),
      slopePctPerMin: +slopePctPerMin.toFixed(2),
      cv: +cv.toFixed(3),
      tempDelta: +tempDelta.toFixed(2),
      humDelta: +humDelta.toFixed(1),
      windowSamples: win.length
    }
  };
}

export function bandFor(score) {
  for (const b of CONFIG.index.bands) if (score <= b.max) return b;
  return CONFIG.index.bands[CONFIG.index.bands.length - 1];
}

export function describeUnavailable(result) {
  if (!result || result.available) return '';
  if (result.reason === 'no_baseline') {
    return 'محتاج خط أساس الأول: سجّل دقيقتين وانت صايم أو قبل الأكل، وبعدها اضغط «خد خط الأساس».';
  }
  if (result.reason === 'not_enough_data') {
    return `المؤشر محتاج ${result.need} قراءة على الأقل في آخر دقيقتين (عندك ${result.have}).`;
  }
  return '';
}

// تقليل عدد النقط قبل التخزين، مع الحفاظ على أول وآخر قراءة
export function downsample(samples, max = CONFIG.session.storageSamplesMax) {
  if (samples.length <= max) return samples.map(s => ({ ...s }));
  const step = (samples.length - 1) / (max - 1);
  const out = [];
  for (let i = 0; i < max; i++) out.push({ ...samples[Math.round(i * step)] });
  return out;
}
