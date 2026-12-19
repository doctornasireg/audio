// أوامر عربية بسيطة بتعدّل قائمة المشاهد.
// مش مساعد ذكي: قواعد واضحة. لو الأمر مش مفهوم، بيرجّع رسالة وبيغيّرش حاجة.
// الكلام اللي كتبه المستخدم بيتقسم وبيتظبط وقته، وعمره ما بيتغيّر أو بيتعاد صياغته.

const DIACRITICS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

export function norm(s) {
  return String(s || '')
    .replace(DIACRITICS, '')
    .replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(FA_DIGITS.indexOf(d)))
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

const WORDS = {
  واحد: 1, واحده: 1, اتنين: 2, اثنين: 2, اثنان: 2, تلاته: 3, ثلاثه: 3, ثلاث: 3,
  اربعه: 4, اربع: 4, خمسه: 5, خمس: 5, سته: 6, ست: 6, سبعه: 7, سبع: 7,
  تمانيه: 8, ثمانيه: 8, تسعه: 9, تسع: 9, عشره: 10, عشر: 10,
  احداشر: 11, حداشر: 11, اتناشر: 12, اثناشر: 12,
};
const ORD = {
  الاول: 1, الاولي: 1, اول: 1, التاني: 2, الثاني: 2, التانيه: 2, التالت: 3, الثالث: 3,
  الرابع: 4, الخامس: 5, السادس: 6, السابع: 7, التامن: 8, الثامن: 8, التاسع: 9, العاشر: 10,
};
const ORD_NAME = ['الأول', 'التاني', 'التالت', 'الرابع', 'الخامس', 'السادس', 'السابع', 'التامن', 'التاسع', 'العاشر'];

const num = (n) => Number(n).toLocaleString('en-US', { maximumFractionDigits: 1 });
const pad = (n) => ' ' + n + ' ';
const has = (n, ...phrases) => phrases.some((p) => pad(n).includes(pad(p)));
const hasAny = (n, re) => re.test(n);

function ordinalName(i) {
  return ORD_NAME[i] || ('رقم ' + num(i + 1));
}

/* ---------- reading numbers out of an order ---------- */
function readNumber(n) {
  const m = n.match(/(\d+(?:[.,]\d+)?)/);
  if (m) return parseFloat(m[1].replace(',', '.'));
  for (const w of n.split(' ')) if (WORDS[w] != null) return WORDS[w];
  return null;
}

function readCount(n) {
  // "لجزئين" / "لتلات أجزاء" / "لـ 4" / "٣ أجزاء"
  if (hasAny(n, /(جزئين|جزءين|قطعتين|نصين|اتنين)/) && !hasAny(n, /(\d)/)) return 2;
  const m = n.match(/(?:ل|الي|لـ)\s*(\d+)\s*(?:اجزاء|جزء|قطع|قطعه)?/) || n.match(/(\d+)\s*(?:اجزاء|جزء|قطع|قطعه)/);
  if (m) return parseInt(m[1], 10);
  for (const w of n.split(' ')) {
    const bare = w.replace(/^ل/, '');
    if (WORDS[bare] != null && WORDS[bare] >= 2) return WORDS[bare];
  }
  return 2;
}

/* ---------- targets ---------- */
function readTarget(n, ctx) {
  const m = n.match(/(?:المشهد|مشهد|رقم)\s*(\d+)/);
  if (m) return { kind: 'index', i: parseInt(m[1], 10) - 1 };
  const words = n.split(' ');
  for (const w of words) {
    const bare = w.replace(/^ل/, '');
    if (ORD[bare] != null) return { kind: 'index', i: ORD[bare] - 1 };
  }
  if (hasAny(n, /(الاخير|الاخيره|اخر مشهد|اخر واحد|الاخر)/)) return { kind: 'last' };
  if (hasAny(n, /(الاطول|اطول مشهد)/)) return { kind: 'longest' };
  if (hasAny(n, /(الاقصر|اقصر مشهد)/)) return { kind: 'shortest' };
  if (hasAny(n, /(كل المشاهد|كلهم|الكل|المشاهد كلها|جميع المشاهد|كل مشهد)/)) return { kind: 'all' };
  if (hasAny(n, /(المحدد|المختار|ده|دي)/)) return { kind: 'sel' };
  return { kind: 'default' };
}

function pickIndices(t, ctx) {
  const scenes = ctx.scenes || [];
  const n = scenes.length;
  const sel = Number.isInteger(ctx.sel) && ctx.sel >= 0 && ctx.sel < n ? ctx.sel : null;
  const longest = () => {
    let bi = 0;
    scenes.forEach((s, i) => { if ((Number(s.dur) || 0) > (Number(scenes[bi].dur) || 0)) bi = i; });
    return bi;
  };
  const shortest = () => {
    let bi = 0;
    scenes.forEach((s, i) => { if ((Number(s.dur) || 0) < (Number(scenes[bi].dur) || 0)) bi = i; });
    return bi;
  };
  switch (t.kind) {
    case 'index': return t.i >= 0 && t.i < n ? [t.i] : [];
    case 'last': return n ? [n - 1] : [];
    case 'longest': return n ? [longest()] : [];
    case 'shortest': return n ? [shortest()] : [];
    case 'all': return scenes.map((_, i) => i);
    case 'sel': return sel != null ? [sel] : [];
    default: return null;
  }
}

/* ---------- splitting his words, never rewriting them ---------- */
function splitText(text, k) {
  const t = String(text || '').trim();
  if (!t || k < 2) return null;
  const sentences = t.split(/(?<=[.!?؟…،;؛])\s+/).map((x) => x.trim()).filter(Boolean);
  const items = sentences.length >= k ? sentences : t.split(/\s+/).filter(Boolean);
  if (items.length < k) return null;
  const total = items.reduce((a, x) => a + x.length, 0);
  const target = total / k;
  const out = [];
  let cur = [];
  let curLen = 0;
  let made = 0;
  for (let i = 0; i < items.length; i++) {
    const left = items.length - i;
    const leftParts = k - made;
    if (cur.length && (curLen + items[i].length > target * 1.35 || left === leftParts)) {
      out.push(cur.join(' '));
      cur = [];
      curLen = 0;
      made++;
    }
    cur.push(items[i]);
    curLen += items[i].length + 1;
  }
  if (cur.length) out.push(cur.join(' '));
  while (out.length > k) { const last = out.pop(); out[out.length - 1] += ' ' + last; }
  return out.length === k ? out : null;
}

function splitDur(total, parts) {
  const lens = parts.map((p) => Math.max(1, p.length));
  const sum = lens.reduce((a, b) => a + b, 0);
  const ds = lens.map((l) => Math.max(1, Math.round((total * l / sum) * 2) / 2));
  const got = ds.reduce((a, b) => a + b, 0);
  ds[ds.length - 1] = Math.max(1, Math.round((ds[ds.length - 1] + (total - got)) * 2) / 2);
  return ds;
}

function splitScene(scene, k, src) {
  const parts = splitText(scene.text, k);
  if (!parts) return null;
  const clip = src && src.kind === 'video';
  if (clip) {
    const a = Number(scene.trimStart) || 0;
    const b = Number(scene.trimEnd) || (src.dur || 0);
    const span = Math.max(0.5, b - a);
    const step = span / k;
    return parts.map((t, j) => ({
      ...scene, text: t,
      trimStart: Math.round((a + step * j) * 10) / 10,
      trimEnd: Math.round((a + step * (j + 1)) * 10) / 10,
      dur: Math.max(0.5, Math.round(step * 10) / 10),
      over: { ...(scene.over || {}), dur: true },
    }));
  }
  const durs = splitDur(Number(scene.dur) || 3, parts);
  return parts.map((t, j) => ({ ...scene, text: t, dur: durs[j], over: { ...(scene.over || {}), dur: true } }));
}

/* ---------- scaling ---------- */
const MIN_DUR = 1;
const MAX_DUR = 12;

function scaleDurs(scenes, idxs, factor) {
  idxs.forEach((i) => {
    const d = Number(scenes[i].dur) || 3;
    scenes[i].dur = Math.max(MIN_DUR, Math.round(d * factor * 2) / 2);
    scenes[i].over = { ...(scenes[i].over || {}), dur: true };
  });
}

const clone = (x) => JSON.parse(JSON.stringify(x));

/* ---------- the order set ---------- */
export function applyOrder(raw, ctx) {
  const n = norm(raw);
  const scenes = clone(ctx.scenes || []);
  const sources = ctx.sources || [];
  const srcOf = (i) => sources[scenes[i].src] || sources[0] || null;
  const fail = (say) => ({ ok: false, say, scenes: ctx.scenes || [], sel: ctx.sel ?? null });
  const validSel = Number.isInteger(ctx.sel) && ctx.sel >= 0 && ctx.sel < scenes.length ? ctx.sel : null;
  const defIdx = (kind) => (validSel != null ? [validSel] : pickIndices({ kind }, ctx));

  if (!n) return fail('اكتب الأمر الأول.');
  if (!scenes.length) return fail('مفيش مشاهد لسه. جهّز المشاهد من السكريبت الأول.');

  /* fit the whole film to a length: خليها 60 ثانية */
  const fit = n.match(/(?:خليها|خليه|خلي الفيلم|خلى|خلي المده|خلي المدة|خليها كلها)\D{0,12}(\d+(?:[.,]\d+)?)\s*(ثانيه|ثواني|ثاني|دقيقه|دقايق|دقيقتين)?/);
  if (fit || hasAny(n, /(خليها|خليه)\s*(دقيقه|دقيقتين)/)) {
    let target = fit ? parseFloat(fit[1].replace(',', '.')) : 60;
    if (fit && /(دقيق|دقايق)/.test(fit[2] || '') === false && /دقيق/.test(n)) target *= 60;
    if (hasAny(n, /دقيقتين/)) target = 120;
    if (!(target > 0)) return fail('مش واضح الطول المطلوب. مثال: «خليها 60 ثانية».');
    const total = scenes.reduce((a, s) => a + (Number(s.dur) || 0), 0);
    if (!(total > 0)) return fail('مدد المشاهد صفر، مفيش حاجة أظبطها.');
    const f = target / total;
    let acc = 0;
    scenes.forEach((s, i) => {
      const d = Number(s.dur) || 0;
      const last = i === scenes.length - 1;
      const nd = last ? Math.round((target - acc) * 10) / 10 : Math.round(d * f * 10) / 10;
      s.dur = Math.max(MIN_DUR, nd);
      acc += s.dur;
      s.over = { ...(s.over || {}), dur: true };
    });
    const now = scenes.reduce((a, s) => a + (Number(s.dur) || 0), 0);
    return { ok: true, kind: 'fit', say: 'ظبطت الفيلم على ' + num(now) + ' ثانية (' + num(scenes.length) + ' مشاهد، كل مشهد اتغيّر وقته وبس).', scenes, sel: ctx.sel ?? null };
  }

  /* split: قسّم / قسّمه لجزئين / قسّم التالت لـ3 */
  if (hasAny(n, /(قسم|اقسم|قسمه|قسمها|قسموا|قسمهم)/) || /\bقسم\b/.test(n)) {
    const k = readCount(n);
    if (!(k >= 2 && k <= 10)) return fail('عدد الأجزاء لازم يكون من 2 لـ 10.');
    const t = readTarget(n, ctx);
    let idxs = pickIndices(t, ctx);
    if (idxs == null) idxs = defIdx('longest');
    if (!idxs.length) return fail('مش لاقي المشهد اللي تقصده. قول «قسّم المشهد 2» أو «قسّم الأطول».');
    const i = idxs[0];
    const parts = splitScene(scenes[i], k, srcOf(i));
    if (!parts) return fail('المشهد ده قصير أوي على القسمة: كلماته أقل من ' + num(k) + ' أجزاء.');
    scenes.splice(i, 1, ...parts);
    return { ok: true, kind: 'split', say: 'قسمت المشهد ' + ordinalName(i) + ' لـ ' + num(k) + ' أجزاء، بكلماته زي ما هي.', scenes, sel: i };
  }

  /* faster / slower */
  if (hasAny(n, /(اسرع|سرعه|سرعه اكتر|عجل)/)) {
    const t = readTarget(n, ctx);
    let idxs = pickIndices(t, ctx);
    if (idxs == null) idxs = scenes.map((_, i) => i);
    if (!idxs.length) return fail('مش لاقي المشهد اللي تقصده.');
    scaleDurs(scenes, idxs, 0.8);
    return { ok: true, kind: 'faster', say: 'سرّعت ' + (idxs.length === scenes.length ? 'كل المشاهد' : 'المشهد ' + ordinalName(idxs[0])) + ' بنسبة 20%.', scenes, sel: ctx.sel ?? null };
  }
  if (hasAny(n, /(ابطا|ابطء|ابطأ|بطا|بطء|بطي|هدي|هدّي)/)) {
    const t = readTarget(n, ctx);
    let idxs = pickIndices(t, ctx);
    if (idxs == null) idxs = scenes.map((_, i) => i);
    if (!idxs.length) return fail('مش لاقي المشهد اللي تقصده.');
    scaleDurs(scenes, idxs, 1.25);
    return { ok: true, kind: 'slower', say: 'بطّأت ' + (idxs.length === scenes.length ? 'كل المشاهد' : 'المشهد ' + ordinalName(idxs[0])) + ' بنسبة 25%.', scenes, sel: ctx.sel ?? null };
  }

  /* reorder */
  if (hasAny(n, /(اقلب|اعكس|عكس الترتيب|اقلبهم|بالعكس)/)) {
    scenes.reverse();
    return { ok: true, kind: 'reverse', say: 'قلبت ترتيب المشاهد.', scenes, sel: null };
  }
  if (hasAny(n, /(رتب|رتّب|نظم|نظّم)/)) {
    if (hasAny(n, /(الاقصر|قصير الاول|من الاصغر)/)) {
      scenes.sort((a, b) => (Number(a.dur) || 0) - (Number(b.dur) || 0));
      return { ok: true, kind: 'sort', say: 'رتّبت المشاهد من الأقصر للأطول.', scenes, sel: null };
    }
    if (hasAny(n, /(الاطول|طويل الاول|من الاكبر)/)) {
      scenes.sort((a, b) => (Number(b.dur) || 0) - (Number(a.dur) || 0));
      return { ok: true, kind: 'sort', say: 'رتّبت المشاهد من الأطول للأقصر.', scenes, sel: null };
    }
    return fail('«رتّب» محتاجة اتجاه. قول «رتّب من الأقصر للأطول» أو «رتّب من الأطول للأقصر»، أو «اقلب الترتيب».');
  }

  /* shorten / lengthen */
  const pct = n.match(/(\d+)\s*(?:%|في الميه|بالميه|بالمئه)/);
  if (hasAny(n, /(^|\s)(قصر|قصّر|قصير|قلل|اختصر)(\s|$)/)) {
    const t = readTarget(n, ctx);
    let idxs = pickIndices(t, ctx);
    if (idxs == null) idxs = scenes.map((_, i) => i);
    if (!idxs.length) return fail('مش لاقي المشهد اللي تقصده.');
    const f = pct ? Math.max(0.1, 1 - parseInt(pct[1], 10) / 100) : 0.75;
    scaleDurs(scenes, idxs, f);
    return { ok: true, kind: 'shorter', say: 'قصّرت ' + (idxs.length === scenes.length ? 'كل المشاهد' : 'المشهد ' + ordinalName(idxs[0])) + ' لـ ' + num(Math.round(f * 100)) + '% من ' + (idxs.length === 1 ? 'وقته' : 'وقتهم') + '.', scenes, sel: ctx.sel ?? null };
  }
  if (hasAny(n, /(^|\s)(طول|طوّل|اطول من كده|زود المده|زود الوقت)(\s|$)/)) {
    const t = readTarget(n, ctx);
    let idxs = pickIndices(t, ctx);
    if (idxs == null) idxs = scenes.map((_, i) => i);
    if (!idxs.length) return fail('مش لاقي المشهد اللي تقصده.');
    const f = pct ? 1 + parseInt(pct[1], 10) / 100 : 1.35;
    scaleDurs(scenes, idxs, f);
    return { ok: true, kind: 'longer', say: 'طوّلت ' + (idxs.length === scenes.length ? 'كل المشاهد' : 'المشهد ' + ordinalName(idxs[0])) + ' لـ ' + num(Math.round(f * 100)) + '%.', scenes, sel: ctx.sel ?? null };
  }

  /* delete */
  if (hasAny(n, /(امسح|احذف|شيل|الغي|مسح)/)) {
    const t = readTarget(n, ctx);
    let idxs = pickIndices(t, ctx);
    if (idxs == null) idxs = defIdx('last');
    if (!idxs.length) return fail('مش لاقي المشهد اللي تقصده.');
    if (idxs.length >= scenes.length) return fail('مش همسح كل المشاهد. حدد مشهد واحد أو قول «امسح الأخير».');
    const removed = idxs.slice().sort((a, b) => b - a);
    const name = removed.length === 1 ? 'المشهد ' + ordinalName(removed[0]) : num(removed.length) + ' مشاهد';
    removed.forEach((i) => scenes.splice(i, 1));
    return { ok: true, kind: 'delete', say: 'مسحت ' + name + '.', scenes, sel: null };
  }

  return fail('مش فاهم الأمر ده، ومغيرتش حاجة. جرّب: «قسّم الأطول لجزئين» · «قصّر كل المشاهد» · «أسرع» · «امسح الأخير» · «اقلب الترتيب» · «خليها 60 ثانية».');
}

export const ORDER_EXAMPLES = [
  'قسّم الأطول لجزئين',
  'قسّم المشهد 2 لـ3',
  'قصّر كل المشاهد',
  'طوّل المشهد الأول',
  'أسرع',
  'أبطأ',
  'امسح الأخير',
  'اقلب الترتيب',
  'خليها 60 ثانية',
];
