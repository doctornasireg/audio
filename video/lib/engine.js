// Idea -> storyboard -> images, using only free keyless endpoints.

const MYMEMORY = 'https://api.mymemory.translated.net/get';

/** Split an Arabic idea into narration segments (sentences). */
export function splitSegments(ar) {
  const text = String(ar || '').trim().replace(/\s+/g, ' ');
  if (!text) return [];
  let parts = text
    .split(/(?<=[.!?؟…])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 1 && parts[0].length > 220) {
    // one long run-on: break on strong connectors
    const byConn = parts[0]
      .split(/\s+(?:وبعدين|وبعد كده|بعدين|ثم|لكن|علشان عشان|وبكده|ولحد ما|لغاية ما)\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (byConn.length > 1) parts = byConn;
  }
  // merge very short segments so the narration does not stutter
  const out = [];
  for (const p of parts) {
    if (out.length && (out[out.length - 1] + ' ' + p).split(/\s+/).length <= 6) {
      out[out.length - 1] += ' ' + p;
    } else out.push(p);
  }
  return out.slice(0, 8);
}

/** Translate one Arabic segment to English through MyMemory (free, CORS-open). */
export async function translateToEnglish(ar) {
  const q = ar.length > 480 ? ar.slice(0, 480) : ar;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const url = `${MYMEMORY}?q=${encodeURIComponent(q)}&langpair=ar%7Cen&de=studio%40example.com`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error('http ' + res.status);
      const data = await res.json();
      const t = data && data.responseData && data.responseData.translatedText;
      if (t && typeof t === 'string' && !/^MYMEMORY WARNING/i.test(t)) {
        return t.replace(/\s+/g, ' ').trim();
      }
      throw new Error('no translation');
    } catch (e) {
      if (attempt === 1) return '';
      await new Promise((r) => setTimeout(r, 900));
    }
  }
  return '';
}

/** Break one English translation into 1-4 visual beats (short visual clauses). */
export function splitBeats(en) {
  const text = String(en || '').trim();
  if (!text) return [];
  let parts = text
    .split(/(?:\s*[,;:]\s*|\s+(?:and then|then|and|while|as)\s+)/i)
    .map((s) => s.replace(/[.]+$/, '').trim())
    .filter((s) => s.split(/\s+/).filter(Boolean).length >= 3);
  if (!parts.length) parts = [text];
  if (parts.length === 1) {
    const w = text.split(/\s+/);
    if (w.length >= 12) {
      const half = Math.ceil(w.length / 2);
      parts = [w.slice(0, half).join(' '), w.slice(half).join(' ')];
    }
  }
  if (parts.length > 4) {
    // fold extras back into the last beat so nothing is dropped
    parts = parts.slice(0, 3).concat([parts.slice(3).join(', ')]);
  }
  return parts;
}

const SHOTS = [
  'wide establishing shot',
  'medium shot',
  'close-up detail',
  'high aerial view',
  'low angle shot',
  'over-the-shoulder view',
];

const STYLE =
  'cinematic film still, 35mm, dramatic natural light, rich saturated colors, shallow depth of field, ultra detailed, photorealistic, no text, no watermark, no letters';

/** Build an English image prompt for one beat. */
export function imagePrompt(beat, index, total) {
  const shot = SHOTS[index % SHOTS.length];
  return `${shot} of ${beat}, ${STYLE}`;
}

/**
 * Find a real photo for a beat on Wikimedia Commons (free, CORS-open, no key).
 * Returns { url, credit } or null.
 */
const STOP = new Set(('a an the of in on at to from into with and or but as is are was were be been being it its this that these those how what why when where which who whom whose for by about over under above below then than very just some any all more most other another such no nor not only own same so too can will just should now up down out off again further once here there both each few many much my your his her their our your them him she he they we you i do does did doing have has had having would could may might must shall will about after before during while through against between among within without upon across along around behind beyond near since toward towards upon via per').split(' '));
export function keywords(en, max = 5) {
  const words = String(en || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .filter((w) => !STOP.has(w) && w.length > 2);
  return Array.from(new Set(words)).slice(0, max);
}

const CONCEPTS = [
  [/\b(sea|ocean|coast|shore)\b/i, 'sea water surface'],
  [/\b(cloud\w*)\b/i, 'cumulus clouds sky'],
  [/\b(rain\w*|storm\w*)\b/i, 'rain drops falling'],
  [/\b(plant\w*|tree\w*|leaf|leaves|grow\w*|grass)\b/i, 'green plant leaves'],
  [/\b(sun\w*|sunlight|sunrise|sunset)\b/i, 'sun in the sky'],
  [/\b(desert\w*|sand\w*)\b/i, 'desert sand dunes'],
  [/\b(mountain\w*|hill\w*)\b/i, 'mountain landscape'],
  [/\b(river\w*|lake|stream)\b/i, 'river landscape'],
  [/\b(sky|heaven)\b/i, 'blue sky'],
  [/\b(night|darkness)\b/i, 'night sky'],
  [/\b(city|cities|town|street)\b/i, 'city street'],
  [/\b(school\w*|classroom|pupil)\b/i, 'classroom school'],
  [/\b(child\w*|kid\w*|boy|girl|student\w*)\b/i, 'children playing'],
  [/\b(book\w*|read\w*|page)\b/i, 'open book'],
  [/\b(water|wet)\b/i, 'water surface'],
  [/\b(fire|flame\w*|burn\w*)\b/i, 'fire flames'],
  [/\b(bread|food|meal|fruit|vegetable\w*)\b/i, 'fresh food market'],
  [/\b(camel\w*)\b/i, 'camel desert'],
  [/\b(bird\w*)\b/i, 'bird flying'],
  [/\b(fish|underwater)\b/i, 'fish underwater'],
  [/\b(flower\w*|rose\w*)\b/i, 'flowers garden'],
  [/\b(snow|ice|frozen)\b/i, 'snow winter landscape'],
  [/\b(wind\w*|breeze)\b/i, 'wind grass field'],
  [/\b(soil|earth|ground|land)\b/i, 'soil earth ground'],
  [/\b(farm\w*|field\w*|agricultur\w*)\b/i, 'farm field crops'],
  [/\b(moon)\b/i, 'moon night'],
  [/\b(star\w*|space|planet\w*)\b/i, 'stars night sky'],
  [/\b(boat|ship|sail\w*)\b/i, 'boat on the sea'],
  [/\b(road|highway|travel\w*)\b/i, 'road landscape'],
  [/\b(hand\w*|finger\w*)\b/i, 'human hand'],
  [/\b(light|lamp|bulb)\b/i, 'lamp light'],
  [/\b(factor\w*|industry|industr\w*|machine\w*)\b/i, 'factory industry'],
  [/\b(car|cars|truck)\b/i, 'car on the road'],
  [/\b(train|railway)\b/i, 'train railway'],
  [/\b(airplane|plane|flight|airport)\b/i, 'airplane sky'],
  [/\b(eye|eyes|sight|see\w*)\b/i, 'human eye close up'],
  [/\b(heart|blood|artery)\b/i, 'human heart model'],
  [/\b(cell|cells|nucleus|microscop\w*)\b/i, 'cells microscope'],
  [/\b(brain|nerve\w*)\b/i, 'human brain model'],
  [/\b(bone\w*|skelet\w*)\b/i, 'human skeleton bones'],
  [/\b(map\w*|geograph\w*)\b/i, 'old map geography'],
  [/\b(egypt\w*|nile)\b/i, 'Nile river Egypt'],
  [/\b(pyramid\w*|pharaoh\w*|temple\w*)\b/i, 'pyramids of Giza'],
  [/\b(book\w*|library)\b/i, 'library books'],
  [/\b(evaporat\w*|vapou?r|steam|mist|fog)\b/i, 'mist over water'],
];

const AR_CONCEPTS = [
  [/(مية|مياه|ماء)/, 'water surface'],
  [/(بحر|بحور)/, 'sea water surface'],
  [/(سحاب|سحابة|غيوم)/, 'cumulus clouds sky'],
  [/(مطر|شتا)/, 'rain drops falling'],
  [/(نبات|شجر|زرع|ورق شجر)/, 'green plant leaves'],
  [/(شمس)/, 'sun in the sky'],
  [/(صحرا|رمل)/, 'desert sand dunes'],
  [/(جبل|جبال)/, 'mountain landscape'],
  [/(نهر|ترعة)/, 'river landscape'],
  [/(سما)/, 'blue sky'],
  [/(ليل)/, 'night sky'],
  [/(مدينة|شارع)/, 'city street'],
  [/(مدرسة|فصل)/, 'classroom school'],
  [/(طفل|أطفال|ولد|بنت|تلميذ)/, 'children playing'],
  [/(كتاب|قراية)/, 'open book'],
  [/(نار|لهب)/, 'fire flames'],
  [/(أكل|طعام|عيش|فاكهة)/, 'fresh food market'],
  [/(جمل|جمال)/, 'camel desert'],
  [/(طير|عصفور|طيور)/, 'bird flying'],
  [/(سمك|أسماك)/, 'fish underwater'],
  [/(ورد|زهور|زهرة)/, 'flowers garden'],
  [/(تلج|جليد)/, 'snow winter landscape'],
  [/(هوا|ريح)/, 'wind grass field'],
  [/(تراب|أرض|طين)/, 'soil earth ground'],
  [/(مزرعة|حقل|زراعة)/, 'farm field crops'],
  [/(قمر)/, 'moon night'],
  [/(نجوم|فضا|كوكب)/, 'stars night sky'],
  [/(مركب|سفينة)/, 'boat on the sea'],
  [/(طريق)/, 'road landscape'],
  [/(إيد|يد|صوابع)/, 'human hand'],
  [/(نور|لمبة|ضوء)/, 'lamp light'],
  [/(مصنع)/, 'factory industry'],
  [/(عربية|سيارة)/, 'car on the road'],
  [/(قطر)/, 'train railway'],
  [/(طيارة|مطار)/, 'airplane sky'],
  [/(عين|عيون)/, 'human eye close up'],
  [/(قلب|دم)/, 'human heart model'],
  [/(خلية|خلايا|نواة|ميكروسكوب)/, 'cells microscope'],
  [/(مخ|عصب|أعصاب)/, 'human brain model'],
  [/(عضم|عظام|هيكل)/, 'human skeleton bones'],
  [/(خريطة|جغرافيا)/, 'old map geography'],
  [/(مصر|النيل)/, 'Nile river Egypt'],
  [/(هرم|أهرام|فرعون|معبد)/, 'pyramids of Giza'],
];

const BAD_TITLE = /(map|diagram|logo|chart|flag|seal|coat of arms|graph|icon|symbol|poster|screenshot|plaque|stamp|banknote|drawing|engraving|illustration|sketch|cartoon|clipart|svg|sign|banner|cover|album|book cover|stamp)/i;

/** Choose search phrases that describe the beat concretely. */
export function conceptQueries(beat) {
  const en = String(beat || '');
  const phrases = [];
  for (const [re, phrase] of CONCEPTS) {
    if (re.test(en) && !phrases.includes(phrase)) phrases.push(phrase);
    if (phrases.length >= 2) break;
  }
  if (phrases.length) return phrases;
  for (const [re, phrase] of AR_CONCEPTS) {
    if (re.test(en) && !phrases.includes(phrase)) phrases.push(phrase);
    if (phrases.length >= 2) break;
  }
  if (phrases.length) return phrases;
  const kw = keywords(en, 3);
  return kw.length ? [kw.join(' ')] : [];
}

export async function searchPhoto(query, opts = {}) {
  const phrase = String(query || '').trim().slice(0, 100);
  if (!phrase) return null;
  const tokens = phrase.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
  const api =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*' +
    '&generator=search&gsrnamespace=6&gsrlimit=30&gsrsearch=' +
    encodeURIComponent(phrase + ' filetype:bitmap') +
    '&prop=imageinfo&iiprop=url|size|mime|extmetadata&iiurlwidth=1280';
  const res = await fetch(api, { cache: 'no-store' });
  if (!res.ok) return null;
  const data = await res.json();
  const pages = (data.query && data.query.pages) || {};
  const scored = [];
  for (const p of Object.values(pages)) {
    const ii = p.imageinfo && p.imageinfo[0];
    if (!ii || !ii.mime || !/image\/(jpeg|png|webp)/.test(ii.mime)) continue;
    if ((ii.width || 0) < 800) continue;
    const landscape = (ii.width || 0) >= (ii.height || 1) * 1.2;
    if (!landscape) continue;
    const title = String(p.title || '').replace(/^File:/, '');
    if (BAD_TITLE.test(title)) continue;
    const lower = title.toLowerCase();
    const overlap = tokens.filter((t) => lower.includes(t)).length;
    if (!overlap) continue;
    // the picture must carry the phrase's main noun, not just any word in it
    const primary = tokens[0].replace(/s$/, '');
    if (!lower.includes(primary)) continue;
    scored.push({ ii, overlap, index: p.index || 999, area: (ii.width || 0) * (ii.height || 0) });
  }
  if (!scored.length) return null;
  scored.sort((a, b) => b.overlap - a.overlap || a.index - b.index || b.area - a.area);
  const pick = scored[opts.preferIndex ? opts.preferIndex % Math.min(3, scored.length) : 0].ii;
  const meta = pick.extmetadata || {};
  const artist = meta.Artist && meta.Artist.value
    ? meta.Artist.value.replace(/<[^>]+>/g, '').trim().slice(0, 60)
    : '';
  return { url: pick.thumburl || pick.url, credit: artist };
}

/** Load a beat's picture: a Commons photo if one matches, else a neutral gradient card. */
export async function pictureFor(beat, index) {
  try {
    const queries = conceptQueries(beat.search || beat.prompt || '');
    for (const q of queries) {
      const hit = await searchPhoto(q, { preferIndex: index % 2 });
      if (hit) {
        const img = await loadImage(hit.url);
        img.credit = hit.credit;
        img.query = q;
        return img;
      }
    }
  } catch (e) {}
  return null;
}

export async function pictureForLegacy(beat, index) {
  try {
    const hit = await searchPhoto(beat.search || beat.prompt, index % 3);
    if (hit) {
      const img = await loadImage(hit.url);
      img.credit = hit.credit;
      return img;
    }
  } catch (e) {}
  return null;
}

export function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image failed'));
    img.src = url;
  });
}
