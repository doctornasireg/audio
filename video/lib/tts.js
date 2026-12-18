// Text-to-speech for the studio: Google Translate's Arabic voice, fetched through a
// CORS proxy because the endpoint itself sends no CORS headers.
// (Microsoft's Edge neural voices are better but reject browser origins.)

const PROXIES = [
  (u) => `https://proxy.corsfix.com/?${u}`,
  (u) => `https://api.allorigins.win/raw?url=${encodeURIComponent(u)}`,
  (u) => `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(u)}`,
];

function ttsUrl(text) {
  const q = encodeURIComponent(text);
  return `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ar&total=1&idx=0&textlen=${text.length}&q=${q}`;
}

function looksLikeMp3(buf) {
  if (!buf || buf.byteLength < 2000) return false;
  const b = new Uint8Array(buf.slice(0, 3));
  // ID3 tag or an MPEG frame sync (0xFF 0xFx)
  if (b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) return true;
  return b[0] === 0xff && (b[1] & 0xe0) === 0xe0;
}

async function fetchChunk(text) {
  let lastErr;
  for (const proxy of PROXIES) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      let res;
      try {
        res = await fetch(proxy(ttsUrl(text)), { cache: 'no-store', signal: ctrl.signal });
      } finally {
        clearTimeout(timer);
      }
      if (!res.ok) throw new Error('http ' + res.status);
      const buf = await res.arrayBuffer();
      if (!looksLikeMp3(buf)) throw new Error('not audio');
      return buf;
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('tts failed');
}

/** Split text into <=190 character pieces at word boundaries (the endpoint caps length). */
export function chunkText(text, max = 190) {
  const words = String(text).split(/\s+/).filter(Boolean);
  const out = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > max && cur) {
      out.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) out.push(cur);
  return out;
}

/** Returns MP3 bytes for the whole text (chunks concatenated). */
export async function synthMp3(text, onProgress) {
  const chunks = chunkText(text);
  const parts = [];
  for (let i = 0; i < chunks.length; i++) {
    parts.push(await fetchChunk(chunks[i]));
    if (onProgress) onProgress((i + 1) / chunks.length);
  }
  const total = parts.reduce((n, p) => n + p.byteLength, 0);
  const out = new Uint8Array(total);
  let o = 0;
  for (const p of parts) {
    out.set(new Uint8Array(p), o);
    o += p.byteLength;
  }
  return out.buffer;
}

/** Decode MP3 bytes to an AudioBuffer at 48 kHz. */
export async function decodeMp3(arrayBuffer) {
  const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ctx = new OfflineCtx(1, 1, 48000);
  return await ctx.decodeAudioData(arrayBuffer.slice(0));
}
