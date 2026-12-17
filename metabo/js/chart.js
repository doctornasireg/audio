// رسم المنحنى على canvas. كل سلسلة بتتقاس على مقياسها الخاص
// (الغاز في عشرات kΩ، الحرارة والرطوبة في نسب) عشان تبان مع بعض.

const COLORS = {
  gas: '#37b3a4',
  temp: '#e0a33a',
  hum: '#4f8ef7',
  grid: '#1e3040',
  axis: '#6d8497'
};

export function drawChart(canvas, samples, opts = {}) {
  const series = opts.series || { gas: true, temp: true, hum: true };
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const cssW = canvas.clientWidth || 320;
  const cssH = 220;

  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssW, cssH);

  const padL = 10;
  const padR = 34;
  const padT = 12;
  const padB = 20;
  const w = cssW - padL - padR;
  const h = cssH - padT - padB;

  // شبكة
  ctx.strokeStyle = COLORS.grid;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 3; i++) {
    const y = padT + (h * i) / 3;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL + w, y);
    ctx.stroke();
  }

  if (!samples || samples.length < 2) {
    ctx.fillStyle = COLORS.axis;
    ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    return false;
  }

  const t0 = samples[0].t;
  const t1 = samples[samples.length - 1].t;
  const span = Math.max(1, t1 - t0);

  const active = Object.keys(series).filter(k => series[k]);
  const bounds = {};
  for (const key of active) {
    const vals = samples.map(s => s[key]);
    let lo = Math.min(...vals);
    let hi = Math.max(...vals);
    if (hi - lo < 0.5) { const mid = (hi + lo) / 2; lo = mid - 0.25; hi = mid + 0.25; }
    const pad = (hi - lo) * 0.15;
    bounds[key] = [lo - pad, hi + pad];
  }

  const xOf = t => padL + w - ((t - t0) / span) * w; // RTL: الزمن بيمشي من اليمين للشمال
  const yOf = (key, v) => {
    const [lo, hi] = bounds[key];
    return padT + h - ((v - lo) / (hi - lo)) * h;
  };

  for (const key of active) {
    ctx.strokeStyle = COLORS[key];
    ctx.lineWidth = key === 'gas' ? 2.4 : 1.6;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    samples.forEach((s, i) => {
      const x = xOf(s.t);
      const y = yOf(key, s[key]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  }

  // أرقام الغاز على اليمين (أهم سلسلة)
  if (series.gas && bounds.gas) {
    ctx.fillStyle = COLORS.gas;
    ctx.font = '10px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(bounds.gas[1].toFixed(0), padL + w + 4, padT + 9);
    ctx.fillText(bounds.gas[0].toFixed(0), padL + w + 4, padT + h);
  }

  // الزمن
  const mins = Math.round(span / 60000);
  ctx.fillStyle = COLORS.axis;
  ctx.font = '10px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('0', padL + w - 4, cssH - 6);
  ctx.fillText(mins + ' د', padL + 8, cssH - 6);

  return true;
}
