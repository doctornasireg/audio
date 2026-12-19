// The director: reads one line of Arabic and decides how its scene looks.
// It directs what he uploaded. It never invents footage that does not exist.

// One table, readable, so every choice can be explained in a line.
export const DIRECTOR_RULES = [
  ['shot', 'close', 'a word for a person, a face or the body', ['وش', 'وجه', 'وجوه', 'عين', 'عيون', 'إيد', 'ايد', 'قلب', 'دمعة', 'ابتسامة', 'راجل', 'ست', 'ولد', 'بنت', 'طفل', 'شخص', 'إنسان', 'انسان', 'نفس']],
  ['shot', 'wide', 'a word for a place, a sky, or a crowd', ['بحر', 'سما', 'سماء', 'أرض', 'ارض', 'مدينة', 'شارع', 'جبل', 'صحراء', 'ناس', 'عالم', 'دنيا', 'كون', 'طريق', 'مطر', 'شمس', 'قمر', 'نجوم', 'بلد', 'بيت']],
  ['cam', 'rise', 'a verb that moves up or down', ['يطلع', 'بتطلع', 'طلع', 'يرتفع', 'ارتفاع', 'ينزل', 'بتنزل', 'نزل', 'يصعد', 'صعود', 'يطير', 'بتطير']],
  ['cam', 'push', 'a verb of motion toward the viewer', ['يمطر', 'بتمطر', 'مطر', 'يجري', 'بتجري', 'يمشي', 'بتمشي', 'يتجمّع', 'بيتجمّع', 'يقرب', 'يوصل', 'يبدأ', 'يبدأ', 'يفتح']],
  ['cam', 'parallax', 'a wide place with no motion: let the frame drift', []],
  ['cam', 'orbit', 'a person or an object held still: circle it slowly', []],
  ['grade', 'cool', 'cold, night, water, sadness', ['برد', 'ليل', 'بحر', 'مطر', 'حزن', 'وحدة', 'ظل', 'حجر', 'حديد', 'برد', 'مطر']],
  ['grade', 'contrast', 'force, danger, speed, fire', ['قوة', 'خطر', 'خوف', 'سرعة', 'نار', 'صدمة', 'انفجار', 'معركة', 'حرب']],
  ['grade', 'soft', 'calm, dream, tenderness', ['حلم', 'هدوء', 'سكون', 'راحة', 'نسيم', 'سلام', 'حنية', 'أمل', 'امل']],
  ['grade', 'warm', 'light, gold, warmth, love (the default)', ['شمس', 'نور', 'ضوء', 'ذهب', 'دهب', 'دافي', 'حب', 'فرح', 'سعادة']],
];

const norm = (s) => String(s || '')
  .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
  .replace(/[أإآ]/g, 'ا')
  .replace(/ى/g, 'ي')
  .replace(/ؤ/g, 'و')
  .replace(/ئ/g, 'ي')
  .replace(/ة/g, 'ه');

const has = (t, words) => words.some((w) => t.indexOf(norm(w)) >= 0);

function hashOf(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0);
}

const CAM_ROTATION = ['push', 'orbit', 'rise', 'parallax'];
const GRADES = ['warm', 'soft', 'contrast', 'cool'];

export function direct(text, { hasClip = false, roll = 0, index = 0 } = {}) {
  const raw = String(text || '').trim();
  const t = norm(raw);
  const len = raw.length;
  const h = hashOf(raw + '|' + index + '|' + roll);
  const why = [];

  // ---- shot scale
  let shot = 'medium';
  if (has(t, ['وش', 'وجه', 'وجوه', 'عين', 'عيون', 'ايد', 'قلب', 'دمعه', 'ابتسامه', 'راجل', 'ست', 'ولد', 'بنت', 'طفل', 'شخص', 'انسان', 'نفس'])) {
    shot = 'close'; why.push('فيه كلمة عن شخص أو وش، فقربنا الكادر');
  } else if (has(t, ['بحر', 'سما', 'سماء', 'ارض', 'مدينه', 'شارع', 'جبل', 'صحرا', 'ناس', 'عالم', 'دنيا', 'كون', 'طريق', 'مطر', 'شمس', 'قمر', 'نجوم', 'بلد', 'بيت'])) {
    shot = 'wide'; why.push('فيه كلمة عن مكان أو سما، فوسّعنا الكادر');
  } else {
    shot = 'medium';
    why.push('مفيش كلمة مكان ولا شخص، فالكادر وسط');
  }
  if (roll > 0) {
    const alt = shot === 'medium' ? (h % 2 ? 'close' : 'wide') : 'medium';
    shot = alt; why[0] = 'اقتراح تاني: ' + (alt === 'close' ? 'قربنا' : alt === 'wide' ? 'وسّعنا' : 'رجّعنا للكادر الوسط');
  }

  // ---- camera move
  let cam = 'push';
  if (hasClip) { cam = 'still'; why.push('المشهد من فيديو، فمفيش حركة كاميرا فوق حركته'); }
  else if (has(t, ['يطلع', 'بتطلع', 'طلع', 'يرتفع', 'ارتفاع', 'ينزل', 'بتنزل', 'نزل', 'يصعد', 'صعود', 'يطير', 'بتطير'])) {
    cam = 'rise'; why.push('فيه فعل طلوع أو نزول، فالكاميرا بتطلع معاه');
  } else if (has(t, ['يمطر', 'بتمطر', 'مطر', 'يجري', 'بتجري', 'يمشي', 'بتمشي', 'يتجمع', 'بيتجمّع', 'يقرب', 'يوصل', 'يبدا', 'يفتح'])) {
    cam = 'push'; why.push('فيه فعل حركة، فالكاميرا بتدخل لقدام');
  } else if (shot === 'wide') {
    cam = 'parallax'; why.push('كادر واسع من غير حركة، فالكاميرا بتزحف على الجنب');
  } else if (shot === 'close') {
    cam = 'orbit'; why.push('كادر قريب، فالكاميرا بتلف حواليه شوية');
  } else {
    cam = CAM_ROTATION[(h + roll) % CAM_ROTATION.length];
    why.push('مفيش إشارة حركة، فاخترنا حركة هادية');
  }

  // ---- grade
  let grade = 'warm';
  if (has(t, ['قوه', 'خطر', 'خوف', 'سرعه', 'نار', 'صدمه', 'انفجار', 'معركه', 'حرب'])) { grade = 'contrast'; why.push('الكلام فيه قوة أو خطر، فالتدرج عالي'); }
  else if (has(t, ['برد', 'ليل', 'بحر', 'مطر', 'حزن', 'وحده', 'ظل', 'حجر', 'حديد'])) { grade = 'cool'; why.push('الكلام بارد أو ليلي، فالتدرج بارد'); }
  else if (has(t, ['حلم', 'هدوء', 'سكون', 'راحه', 'نسيم', 'سلام', 'حنيه', 'امل'])) { grade = 'soft'; why.push('الكلام هادي، فالتدرج ناعم'); }
  else { grade = 'warm'; why.push('الكلام دافي أو محايد، فالتدرج دافي (الأساس)'); }
  if (roll > 0) { grade = GRADES[(GRADES.indexOf(grade) + 1 + (h % 2)) % GRADES.length]; }

  // ---- caption size and position, from the line's length and shape
  let capSize = 'md';
  let capPos = 'low';
  if (len <= 26) { capSize = 'lg'; capPos = 'low'; why.push('السطر قصير، فالكابشن كبير وواطي'); }
  else if (len <= 72) { capSize = 'md'; capPos = 'low'; why.push('السطر متوسط، فالكابشن وسط وواطي'); }
  else { capSize = 'sm'; capPos = 'mid'; why.push('السطر طويل، فصغّرنا الكابشن ورفعناه شوية'); }
  if (shot === 'close' && capPos === 'low') capPos = 'mid';

  // ---- pacing from the line, not only characters per second
  let dur = len / 13;
  if (/[!?؟]/.test(raw)) { dur *= 0.9; why.push('فيه علامة تعجب أو سؤال، فقرّبنا المدة'); }
  if (/…|\.\.\./.test(raw)) { dur *= 1.25; why.push('فيه وقفة، فطوّلنا المدة'); }
  if (shot === 'close') dur *= 1.1;
  if (shot === 'wide') dur *= 1.05;
  dur = Math.min(12, Math.max(2.5, Math.round(dur * 2) / 2));
  why.push('المدة من طول السطر وإيقاعه: ' + dur + ' ثانية');

  return { shot, cam, grade, capSize, capPos, dur, why: why.join('، ') };
}
