(function () {
'use strict';
const L3 = window.LESSON3;
const $app = document.getElementById('app');
const $cam = document.getElementById('cam');
const AR = (n) => Number(n).toLocaleString('ar-EG');
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const KID = 'الطالب الشاطر';


/* ---------- أيقونات (SVG، لا تعتمد على خط الإيموجي) ---------- */
const svg = (w, body) => `<svg width="${w}" height="${w}" viewBox="0 0 64 64" aria-hidden="true" style="vertical-align:middle">${body}</svg>`;
const IC = {
  teacher: (w) => svg(w || 64, '<circle cx="32" cy="32" r="30" fill="#e3f3ee"/><path d="M12 62c2-14 12-18 20-18s18 4 20 18z" fill="#1f6f5c"/><rect x="28" y="40" width="8" height="8" fill="#e8b98c"/><ellipse cx="32" cy="29" rx="12" ry="14" fill="#f0c9a0"/><path d="M19 27c0-12 7-16 13-16s13 4 13 16c-3-5-8-7-13-7s-10 2-13 7z" fill="#2b2b2b"/><circle cx="26.5" cy="30" r="4.5" fill="none" stroke="#2b2b2b" stroke-width="2"/><circle cx="37.5" cy="30" r="4.5" fill="none" stroke="#2b2b2b" stroke-width="2"/><path d="M31 30h2" stroke="#2b2b2b" stroke-width="2"/><circle cx="26.5" cy="30" r="1.5" fill="#2b2b2b"/><circle cx="37.5" cy="30" r="1.5" fill="#2b2b2b"/><path d="M26 37q6 5 12 0" fill="none" stroke="#8a4b2d" stroke-width="2.2" stroke-linecap="round"/>'),
  mic: (w) => svg(w || 64, '<rect x="24" y="8" width="16" height="28" rx="8" fill="#fff"/><path d="M16 30c0 10 7 16 16 16s16-6 16-16M32 46v10M24 56h16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'),
  spk: (w) => svg(w || 28, '<path d="M8 24h10l14-12v40L18 40H8z" fill="#1f6f5c"/><path d="M40 22q8 10 0 20M46 16q14 16 0 32" fill="none" stroke="#1f6f5c" stroke-width="4" stroke-linecap="round"/>'),
  lock: (w) => svg(w || 24, '<rect x="14" y="28" width="36" height="28" rx="5" fill="#1f6f5c"/><path d="M22 28v-8a10 10 0 0120 0v8" fill="none" stroke="#1f6f5c" stroke-width="5"/>'),
  star: (w) => svg(w || 90, '<path d="M32 4l8 18 20 2-15 13 5 20-18-11-18 11 5-20L4 24l20-2z" fill="#f4a02c" stroke="#c97a0c" stroke-width="2"/>'),
  book: (w) => svg(w || 56, '<path d="M6 12q13-4 26 4 13-8 26-4v38q-13-4-26 4-13-8-26-4z" fill="#fff" stroke="#1f6f5c" stroke-width="4"/><path d="M32 16v38" stroke="#1f6f5c" stroke-width="4"/>'),
  lockbig: (w) => svg(w || 56, '<rect x="14" y="28" width="36" height="28" rx="5" fill="#b9b39f"/><path d="M22 28v-8a10 10 0 0120 0v8" fill="none" stroke="#b9b39f" stroke-width="5"/>'),
  map: (w) => svg(w || 56, '<path d="M6 14l16-6 20 6 16-6v42l-16 6-20-6-16 6z" fill="#cfe3a5" stroke="#1f6f5c" stroke-width="3"/><path d="M22 8v42M42 14v42" stroke="#1f6f5c" stroke-width="3"/>'),
  flask: (w) => svg(w || 56, '<path d="M26 6h12M28 6v18L10 54q-2 5 3 5h38q5 0 3-5L36 24V6" fill="#d9f0ff" stroke="#1f6f5c" stroke-width="4" stroke-linejoin="round"/><path d="M18 42h28l6 12H12z" fill="#7fc4a8"/>'),
  family: (w) => svg(w || 30, '<circle cx="20" cy="18" r="8" fill="#1f6f5c"/><circle cx="44" cy="18" r="8" fill="#1f6f5c"/><circle cx="32" cy="34" r="6" fill="#1f6f5c"/><path d="M6 56q0-22 14-22t14 22zM30 56q0-22 14-22t14 22zM22 56q0-14 10-14t10 14z" fill="#1f6f5c"/>'),
  eye: (w) => svg(w || 84, '<path d="M4 32q28-26 56 0-28 26-56 0z" fill="#fff"/><circle cx="32" cy="32" r="10" fill="#1f6f5c"/><circle cx="32" cy="32" r="4" fill="#fff"/>'),
  search: (w) => svg(w || 84, '<circle cx="27" cy="27" r="16" fill="none" stroke="#fff" stroke-width="6"/><path d="M39 39l18 18" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'),
  moon: (w) => svg(w || 84, '<path d="M42 8a24 24 0 1014 40 20 20 0 01-14-40z" fill="#fff"/>'),
  hand: (w) => svg(w || 84, '<path d="M20 30V12a4 4 0 018 0v14m0-4V8a4 4 0 018 0v18m0-14a4 4 0 018 0v20m0-10a4 4 0 018 0v20c0 14-8 24-20 24-10 0-14-6-20-16l-6-10a4 4 0 017-4l7 8z" fill="#fff"/>'),
  tap: (w) => svg(w || 84, '<path d="M24 8v28l-8-6a4 4 0 00-6 5l14 18h22l6-20-14-4V8a4 4 0 00-8 0" fill="#fff"/>'),
  list: (w) => svg(w || 26, '<rect x="6" y="12" width="52" height="8" rx="4" fill="#1f6f5c"/><rect x="6" y="28" width="52" height="8" rx="4" fill="#1f6f5c"/><rect x="6" y="44" width="52" height="8" rx="4" fill="#1f6f5c"/>'),
};

/* ---------- المواد والدروس ---------- */
const UNITS = [
  { id: 'u1', name: 'الوحدة الأولى: اتجاهاتنا ترسم خطواتنا' },
  { id: 'u2', name: 'الوحدة الثانية: مدينتنا وحياتنا اليومية' },
  { id: 'u3', name: 'الوحدة الثالثة: مصر وطننا' },
];
const SUBJECTS = [
  { id: 'social', name: 'الدراسات الاجتماعية', icon: IC.map(72), units: UNITS, lessons: [
    { id: 'social-u1l1', n: 1, unit: 'u1', title: 'الأماكن والاتجاهات من حولنا', ready: true },
    { id: 'social-u1l2', n: 2, unit: 'u1', title: 'الخريطة في حياتنا', ready: true },
    { id: 'social-u1l3', n: 3, unit: 'u1', title: 'تطوّر الخريطة', ready: true },
    { id: 'social-u1l4', n: 4, unit: 'u1', title: 'مصادر جمع المعلومات', ready: true },
    { id: 'social-u2l1', n: 1, unit: 'u2', title: 'كيف تبدو مدينتنا؟', ready: true },
    { id: 'social-u2l2', n: 2, unit: 'u2', title: 'تطوير مدينتنا', ready: true },
    { id: 'social-u2l3', n: 3, unit: 'u2', title: 'الأماكن الخدمية في مدينتنا', ready: true },
    { id: 'social-u2l4', n: 4, unit: 'u2', title: 'مدينتنا في المستقبل', ready: true },
    { id: 'social-u2l5', n: 5, unit: 'u2', title: 'أين تقع محافظتي؟', ready: true },
    { id: 'social-u3l1', n: 1, unit: 'u3', title: 'عِلْم وطننا مصر', ready: true },
    { id: 'social-u3l2', n: 2, unit: 'u3', title: 'مصر على خريطة العالم', ready: true },
    { id: 'social-u3l3', n: 3, unit: 'u3', title: 'تضاريس أرضنا الجميلة', ready: true },
    { id: 'social-4', n: 4, unit: 'u3', title: 'ثروات مصر الطبيعية والبشرية', ready: true },
    { id: 'social-u3l5', n: 5, unit: 'u3', title: 'المعالم التاريخية في مصر', ready: true },
  ] },
  { id: 'arabic', name: 'اللغة العربية', icon: IC.book(72), units: [{ id: 'u3', name: 'الوحدة الثالثة: القراءة' }], lessons: [
    { id: 'arabic-u3l3', n: 3, unit: 'u3', title: 'أفعال صغيرة وتأثيرات كبيرة', ready: true },
  ] },
  { id: 'science', name: 'العلوم', icon: IC.flask(72), lessons: [{ id: 'science-1', n: 1, title: 'كيف يتولد الصوت', ready: true }, { id: 'science-2', n: 2, title: null }] },
];

/* ---------- التقدّم: محفوظ على الجهاز تحت كود الطالب ---------- */
const KEY = 'teacher.progress.v1';
const CODE_KEY = 'teacher.studentcode';
const DEV_KEY = 'teacher.devid';
const DEVS_KEY = 'teacher.devlog';
function studentCode() { try { return String(localStorage.getItem(CODE_KEY) || '').trim().toUpperCase(); } catch (e) { return ''; } }
function storeKey() { const c = studentCode(); return c ? KEY + '.' + c : KEY; }
function loadStore() { try { return JSON.parse(localStorage.getItem(storeKey())) || { lessons: {} }; } catch (e) { return { lessons: {} }; } }
let memStore = null;
function store() { if (!memStore) memStore = loadStore(); return memStore; }
function saveStore() { try { localStorage.setItem(storeKey(), JSON.stringify(memStore)); } catch (e) {} }
function setStudentCode(c) {
  const v = String(c || '').trim().toUpperCase();
  const before = studentCode();
  if (v === before) return;
  // أول مرة يدخل كود: لو على الجهاز تقدّم قديم من غير كود، بينتقل تحت الكود الجديد
  try {
    const fresh = !localStorage.getItem(KEY + '.' + v);
    const legacy = localStorage.getItem(KEY);
    if (fresh && legacy) localStorage.setItem(KEY + '.' + v, legacy);
  } catch (e) {}

  try { if (v) localStorage.setItem(CODE_KEY, v); else localStorage.removeItem(CODE_KEY); } catch (e) {}
  memStore = null;
}
function codeSkipped() { try { return localStorage.getItem('teacher.nocode') === '1'; } catch (e) { return false; } }
function setCodeSkipped(v) { try { if (v) localStorage.setItem('teacher.nocode','1'); else localStorage.removeItem('teacher.nocode'); } catch (e) {} }
function deviceId() {
  let d = '';
  try { d = localStorage.getItem(DEV_KEY) || ''; } catch (e) {}
  if (!d) {
    d = 'D' + Math.random().toString(36).slice(2, 7).toUpperCase() + Date.now().toString(36).slice(-4).toUpperCase();
    try { localStorage.setItem(DEV_KEY, d); } catch (e) {}
  }
  return d;
}
function deviceLog() { try { return JSON.parse(localStorage.getItem(DEVS_KEY)) || []; } catch (e) { return []; } }
function logDevice() {
  const id = deviceId(); const log = deviceLog();
  const ua = String(navigator.userAgent || '').slice(0, 80);
  const hit = log.find(x => x.id === id);
  if (hit) { hit.at = Date.now(); hit.n = (hit.n || 1) + 1; hit.code = studentCode(); }
  else log.push({ id: id, at: Date.now(), n: 1, code: studentCode(), ua: ua });
  while (log.length > 8) log.shift();
  try { localStorage.setItem(DEVS_KEY, JSON.stringify(log)); } catch (e) {}
}

/* ---------- شاشة الكود: أول ما التطبيق يتفتح ---------- */
function codeGate() {
  h(`<div class="top"><h1>أهلاً بيك</h1></div>
  <div class="card">
    <h3>اكتب كود الطالب</h3>
    <p class="note">الكود بيجي من المعلم. كل طالب ليه كود خاص بيه، والتقدم كله بيتسجل على الكود ده. الأهل لما يفتحوا بنفس الكود بيشوفوا نفس السجل.</p>
    <p><input id="scode" class="pinbox" style="width:320px;letter-spacing:4px;font-size:26px;text-align:center" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="الكود"></p>
    <p><button class="btn" id="sgo">دخول</button></p>
    <p><button class="btn" id="sskip" style="background:#fff;color:#0b4a6f;border:1px solid #c9d6de">الدخول من غير كود</button></p>
    <p class="note">من غير كود مفيش سجل للطالب، والدروس بتفتح زي الأول بالظبط. تقدر تحط الكود بعدين من صفحة الأهل.</p>
    <p class="note" id="smsg" style="display:none"></p>
  </div>`);
  const inp = document.getElementById('scode');
  const msg = document.getElementById('smsg');
  const go = () => {
    const v = String(inp.value || '').trim().toUpperCase().replace(/\s+/g, '');
    if (!/^[A-Z0-9-]{4,20}$/.test(v)) {
      msg.style.display = 'block';
      msg.textContent = 'الكود لازم يكون من ٤ لـ ٢٠ حرف أو رقم. خده من المعلم زي ما هو.';
      return;
    }
    setStudentCode(v);
    setCodeSkipped(false);
    logDevice();
    setSyncCode(v);
    syncPush();
    home();
  };
  document.getElementById('sgo').onclick = go;
  document.getElementById('sskip').onclick = () => { setCodeSkipped(true); home(); };
  inp.onkeydown = (e) => { if (e.key === 'Enter') go(); };
  try { inp.focus(); } catch (e) {}
}

/* ---------- نص عربي ---------- */
function norm(s) {
  return String(s).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^\u0600-\u06FFa-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

/* ---------- صوت المعلم ----------
   الصوت بيمشي على مرحلتين: الأول ملف صوت جاهز (مضمون على أندرويد كروم)،
   ولو مفيش ملف للنص بنستخدم صوت المتصفح بعد ما نصلّحه. */
const VER = '105';
const VOICE_MAP = (window.VOICE || {});
// التطبيق قاعد في مكانه. باكات الصوت الكبيرة بس بتتحمّل من هوست تاني،
// ولو الهوست مش موجود بنرجع لصوت الجهاز عادي.
const REMOTE_VOICE = 'https://doctornasireg.github.io/audio/';
const REMOTE_FROM = 4;          // أي باك رقمه >= 4 من الهوست التاني
const REMOTE_BPS = 3000;        // 24 kbps ثابت: 3000 بايت في الثانية
function vkey(t) {
  let hsh = 5381;
  const str = String(t == null ? '' : t).trim();
  for (let i = 0; i < str.length; i++) hsh = ((hsh * 33) ^ str.charCodeAt(i)) >>> 0;
  return 'v' + hsh.toString(36);
}
const Sound = {
  el: null, unlocked: false, ctx: null,
  ctxNow() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    } catch (e) { return null; }
  },
  init() {
    if (this.el) return this.el;
    const a = document.createElement('audio');
    a.preload = 'auto'; a.setAttribute('playsinline', ''); a.style.display = 'none';
    document.body.appendChild(a); this.el = a; return a;
  },
  unlock() {
    this.init();
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = this.ctx || new AC();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      g.gain.value = 0.0001; o.connect(g); g.connect(this.ctx.destination);
      o.start(); o.stop(this.ctx.currentTime + 0.03);
    } catch (e) {}
    if (this.unlocked) return;
    this.unlocked = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0.01; u.lang = 'ar-EG'; speechSynthesis.speak(u); } catch (e) {}
    refreshVoices();

  },
  packBlob(idx) {
    this.packs = this.packs || {};
    if (!this.packs[idx]) {
      this.packs[idx] = fetch('voice/pack' + idx + '.mp3').then(r => (r.ok ? r.blob() : null)).catch(() => null);
    }
    return this.packs[idx];
  },
  // بنجيب من السيرفر الجزء المظبوط بس (كيلوبايتات) ونعمل منه ملف ونشغّله بالمشغّل العادي.
  // مفيش seek ومفيش فك ترميز ومفيش تحميل للملف كله.
  async clip(entry) {
    const idx = Number(entry[0]) || 0, b0 = Number(entry[1]) || 0, b1 = Number(entry[2]) || 0;
    if (!(b1 > b0)) return { ok: false, reason: 'range' };
    // اسم ثابت من غير رقم نسخة: الملف واحد، والكاش بيتغير مع كل نسخة
    const url = 'voice/pack' + idx + '.mp3';
    let blob = null;
    try {
      const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const tm = ctl ? setTimeout(() => { try { ctl.abort(); } catch (e) {} }, 6000) : null;
      const opt = { headers: { Range: 'bytes=' + b0 + '-' + (b1 - 1) } };
      if (ctl) opt.signal = ctl.signal;
      const res = await fetch(url, opt);
      if (tm) clearTimeout(tm);
      if (!res || (!res.ok && res.status !== 206)) return { ok: false, reason: 'fetch' };
      if (res.status === 206) blob = await res.blob();
      else { const all = await res.blob(); blob = all.slice(b0, b1, 'audio/mpeg'); }
    } catch (e) { return { ok: false, reason: 'fetch' }; }
    this.init().removeAttribute('data-remote');
    if (!blob || blob.size < 400) return { ok: false, reason: 'empty' };
    let obj = null;
    try { obj = URL.createObjectURL(blob); } catch (e) { return { ok: false, reason: 'blob' }; }
    const a = this.init();
    return await new Promise(res => {
      let done = false;
      const fin = (r) => {
        if (done) return; done = true;
        clearTimeout(guard); a.onended = null; a.onerror = null;
        try { URL.revokeObjectURL(obj); } catch (e) {}
        res(r);
      };
      const guard = setTimeout(() => fin({ ok: false, reason: 'timeout' }), 15000);
      a.onended = () => fin({ ok: true });
      a.onerror = () => fin({ ok: false, reason: 'audio-error' });
      try {
        a.src = obj; a.volume = 1;
        const pr = a.play();
        if (pr && pr.catch) pr.catch(() => fin({ ok: false, reason: 'blocked' }));
      } catch (e) { fin({ ok: false, reason: 'throw' }); }
    });
  },
  // الجملة اللي على الهوست التاني ليها ملفها لوحدها: بنشغّله ونستنى «خلص» بتاعه.
  // مفيش تقطيع ومفيش حساب وقت، فمفيش كلمة بتتاكل من آخر الجملة.
  async clipFile(url) {
    const a = this.init();
    return await new Promise(res => {
      let done = false;
      const fin = (r) => {
        if (done) return; done = true;
        clearTimeout(guard);
        a.onended = null; a.onerror = null; a.onloadedmetadata = null;
        try { a.pause(); } catch (e) {}
        res(r);
      };
      // المهلة بتتحسب من طول الملف نفسه: جملة ٢٠ ثانية مش هتتقص عند ٢٠ ثانية
      // وبنسيب ٦ ثواني زيادة للتحميل، ولو الملف ما نزلش في ١٢ ثانية بنرجع لصوت الجهاز.
      let guard = setTimeout(() => fin({ ok: false, reason: 'remote-timeout' }), 12000);
      a.onloadedmetadata = () => {
        clearTimeout(guard);
        const d = isFinite(a.duration) && a.duration > 0 ? a.duration : 20;
        guard = setTimeout(() => fin({ ok: false, reason: 'remote-timeout' }), Math.round(d * 1000) + 6000);
      };
      a.onended = () => fin({ ok: true });
      a.onerror = () => fin({ ok: false, reason: 'remote-error' });
      try {
        if (a.getAttribute('data-remote') !== url) { a.setAttribute('data-remote', url); a.src = url; }
        else { try { a.currentTime = 0; } catch (e) {} }
        const pr = a.play();
        if (pr && pr.catch) pr.catch(() => fin({ ok: false, reason: 'blocked' }));
      } catch (e) { fin({ ok: false, reason: 'throw' }); }
    });
  },
  stopFile() {
    if (this.src) { try { this.src.stop(); } catch (e) {} this.src = null; }
    if (this.el) { try { this.el.pause(); } catch (e) {} }
  }
};
['pointerdown', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, () => Sound.unlock(), { passive: true }));

let VOICES = [];
let VOICE_TRIED = false;
function refreshVoices() { try { VOICES = (window.speechSynthesis && speechSynthesis.getVoices()) || []; } catch (e) { VOICES = []; } }
// صوت واحد لكل لغة، بيتختار مرة واحدة ويفضل هو هو لكل جملة،
// عشان السؤال والشرح ما يطلعوش بصوتين مختلفين على نفس الشاشة.
let VOICE_PICK = {}, VOICE_DECIDED = {};
function pickVoice(pref) {
  refreshVoices();
  const key = pref === 'en' ? 'en' : 'ar';
  if (VOICE_DECIDED[key]) return VOICE_PICK[key];
  let v = null;
  if (key === 'en') v = VOICES.find(x => /^en[-_]US/i.test(x.lang)) || VOICES.find(x => /^en[-_]GB/i.test(x.lang)) || VOICES.find(x => /^en/i.test(x.lang)) || null;
  else v = VOICES.find(x => /^ar[-_]EG/i.test(x.lang)) || VOICES.find(x => /^ar/i.test(x.lang)) || null;
  VOICE_PICK[key] = v; VOICE_DECIDED[key] = true;
  return v;
}
function voicesReady() {
  return new Promise(res => {
    refreshVoices();
    if (VOICES.length) return res();
    let done = false;
    const fin = () => { if (done) return; done = true; refreshVoices(); res(); };
    try { speechSynthesis.addEventListener('voiceschanged', fin, { once: true }); } catch (e) {}
    setTimeout(fin, 1500);
  });
}
// صوت المتصفح: بنستنى الأصوات، وبنعمل cancel وبعدها وقفة صغيرة (مشكلة معروفة في أندرويد)،
// وبنحاول تاني لو مبدأش، ومنمنعش القراءة لما مفيش صوت عربي متعرّف.
async function speakTTS(text, o) {
  if (!window.speechSynthesis) return { ok: false, reason: 'none' };
  if (!VOICE_TRIED) { VOICE_TRIED = true; await voicesReady(); }
  const enOnly = /[A-Za-z]/.test(String(text)) && !/[\u0600-\u06FF]/.test(String(text));
  const v = pickVoice(enOnly ? 'en' : 'ar');
  // مهم: لو الكلام بدأ يتسمع، ممنوع نعيده تاني. أندرويد بيدّي error ('interrupted')
  // والكلام لسه شغّال، وإعادة المحاولة كانت بتخلي الجملة تتقري مرتين.
  const attempt = () => new Promise(res => {
    let started = false, done = false, cap = null;
    const fin = (r) => { if (done) return; done = true; clearTimeout(guard); clearTimeout(cap); res(r); };
    const guard = setTimeout(() => { if (!started) fin({ ok: false, started: false, reason: 'blocked' }); }, 2000);
    const u = new SpeechSynthesisUtterance(String(text));
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = enOnly ? 'en-US' : 'ar-EG'; }
    try { (window.__voiceLog = window.__voiceLog || []).push({ t: String(text).slice(0, 40), voice: v ? v.name : '(default)', lang: v ? v.lang : u.lang, clip: false }); } catch (e) {}
    u.rate = o.rate || 0.95; u.pitch = 1; u.volume = 1;
    u.onstart = () => {
      started = true; clearTimeout(guard);
      // لو onend مش جه (بيحصل على أندرويد)، بنقفل بعد مهلة سخية بدل ما نعلّق
      cap = setTimeout(() => fin({ ok: true, started: true, reason: 'no-end' }), Math.max(6000, String(text).length * 160));
    };
    u.onend = () => fin({ ok: true, started: true });
    u.onerror = (e) => fin({ ok: started, started, reason: (e && e.error) || 'error' });
    try { speechSynthesis.speak(u); } catch (e) { fin({ ok: false, started: false, reason: 'throw' }); }
  });
  try {
    if (!o.keep) speechSynthesis.cancel();
    if (speechSynthesis.paused) speechSynthesis.resume();
    await sleep(o.keep ? 0 : 220);
    let r = await attempt();
    if (!r.ok && !r.started) {
      try { speechSynthesis.cancel(); } catch (e) {}
      await sleep(300);
      if (speechSynthesis.paused) speechSynthesis.resume();
      r = await attempt();
    }
    return r;
  } catch (e) { return { ok: false, started: false, reason: 'throw' }; }
}
// النص اللي بيتنطق: بنحوّله للعامية لو عندنا نسخة عامية منه (النص المكتوب على الشاشة بيفضل زي ما هو)
function spokenOf(t) {
  // مكان الفراغ (............) مش بيتنطق: بنحوّله لوقفة قصيرة، والباقي بيتقرا زي ما هو مكتوب
  const s = String(t == null ? '' : t).trim().replace(/\.{3,}/g, '،').replace(/…/g, '،').replace(/\s+/g, ' ').trim();
  const m = (window.SPOKEN || {})[vkey(s)];
  return m || s;
}
// الاختيارات بتتقرا بصوت المعلّم بس لو ليها تسجيل مسجّل بنفس الصوت.
// مفيش تسجيل = مفيش قراءة، عشان ما نسمعش صوت تاني غير صوت الشرح.
function hasClip(t) { try { return !!VOICE_MAP[vkey(spokenOf(t))]; } catch (e) { return false; } }
async function speakList(list, alive) {
  for (const t of list) {
    if (alive && !alive()) return;
    if (!hasClip(t)) continue;
    await speak(t);
    await sleep(200);
  }
}
function speakOptions(list, alive) {
  const texts = (list || []).filter(t => t && String(t).trim());
  if (!texts.length || !texts.every(hasClip)) return;
  speakList(texts, alive);
}
// بنستنى الكلام الحالي يخلص (سؤال أو غيره) قبل ما نبدأ اللي بعده
async function whenSpeechIdle(alive, ms) {
  const t0 = Date.now();
  while (Date.now() - t0 < (ms || 40000)) {
    if (alive && !alive()) return false;
    let busy = false;
    try { busy = !!(window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)); } catch (e) {}
    if (Sound.el && Sound.el.src && !Sound.el.paused && !Sound.el.ended) busy = true;
    if (!busy) return true;
    await sleep(250);
  }
  return false;
}
// صوت واحد بس في نفس الوقت: أي صوت جديد بيوقف اللي شغّال، والفيديو كمان
// كل طلب نطق واخد رقم دور؛ لو طلب جديد جه، القديم بيسكت خالص ومابيروحش لصوت المتصفح
let SPEAKGEN = 0;
// أي خروج من الشاشة أو رجوع للتطبيق لورا: الفيديو يقف ويسيب الصوت فورًا
function killVideo() {
  const v = document.getElementById('lv');
  if (!v) return;
  try { v.pause(); } catch (e) {}
  try { v.removeAttribute('src'); v.load(); } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (document.hidden) killVideo(); });
window.addEventListener('pagehide', () => killVideo());
window.addEventListener('blur', () => { const v = document.getElementById('lv'); if (v && !v.paused) { try { v.pause(); } catch (e) {} } });

function stopAllAudio() {
  SPEAKGEN++;
  try { speechSynthesis.cancel(); } catch (e) {}
  Sound.stopFile();
  const v = document.getElementById('lv');
  if (v && !v.paused) { try { v.pause(); } catch (e) {} return true; }
  return false;
}
async function speak(text, opts) {
  const o = opts || {};
  const raw = String(text == null ? '' : text).trim();
  if (!raw) return { ok: false, reason: 'empty' };
  const str = spokenOf(raw);
  try { window.__lastSpoken = str; (window.__spoken = window.__spoken || []).push(str); } catch (e) {}
  const v = document.getElementById('lv');
  const wasPlaying = !!(v && v.isConnected && !v.paused && !v.ended);
  stopAllAudio();
  const gen = SPEAKGEN;
  const stale = () => gen !== SPEAKGEN;
  let res = null;
  const vk = vkey(str);
  const f = VOICE_MAP[vk];
  if (f) {
    const remoteUrl = (Number(f[0]) >= REMOTE_FROM && REMOTE_VOICE) ? (REMOTE_VOICE + 'v/' + vk + '.mp3') : null;
    let r = remoteUrl ? await Sound.clipFile(remoteUrl) : await Sound.clip(f);
    if (stale()) return { ok: false, reason: 'superseded' };
    if (!r.ok) {
      await sleep(350);
      if (stale()) return { ok: false, reason: 'superseded' };
      r = remoteUrl ? await Sound.clipFile(remoteUrl) : await Sound.clip(f);
      if (stale()) return { ok: false, reason: 'superseded' };
    }
    if (r.ok) { res = { ok: true, via: 'clip' }; try { (window.__voiceLog = window.__voiceLog || []).push({ t: String(text).slice(0, 40), voice: 'clip', lang: 'ar-EG', clip: true, pack: f[0], remote: Number(f[0]) >= REMOTE_FROM }); } catch (e) {} }
  }
  if (!res) {
    if (stale()) return { ok: false, reason: 'superseded' };
    res = await speakTTS(str, o);
  }
  if (stale()) return { ok: false, reason: 'superseded' };
  if (wasPlaying && v && v.isConnected && !(S && S.pausedByAtt) && !(S && S.manualPaused)) {
    try { v.play(); } catch (e) {}
  }
  return res;
}
function stopSpeak() { SPEAKGEN++; try { speechSynthesis.cancel(); } catch (e) {} Sound.stopFile(); }

/* ---------- الميكروفون ---------- */
// فتح الميكروفون بضغطة حقيقية، ومقياس صوت حيّ، ورسالة عربية واضحة لو الاتصال اترفض.
const MicEngine = {
  stream: null, ctx: null, an: null, raf: 0, el: null,
  async open() {
    if (this.stream && this.stream.active) return { ok: true };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return { ok: false, err: 'unsupported' };
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      return { ok: true };
    } catch (e) {
      const n = (e && e.name) || 'error';
      return { ok: false, err: n };
    }
  },
  attach(el) {
    this.el = el;
    if (!this.stream) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.an = this.ctx.createAnalyser(); this.an.fftSize = 1024;
      this.ctx.createMediaStreamSource(this.stream).connect(this.an);
      const buf = new Uint8Array(this.an.fftSize);
      const loop = () => {
        if (!this.an) return;
        this.an.getByteTimeDomainData(buf);
        let s = 0; for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; s += v * v; }
        this.paint(Math.min(1, Math.sqrt(s / buf.length) * 7));
        this.raf = requestAnimationFrame(loop);
      };
      loop();
    } catch (e) {}
  },
  paint(lvl) {
    const el = this.el; if (!el || !el.isConnected) return;
    const bar = el.querySelector('i'); if (!bar) return;
    bar.style.width = (3 + lvl * 97).toFixed(1) + '%';
    el.classList.toggle('loud', lvl > 0.05);
  },
  release() {
    if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0;
    this.el = null;
    if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; }
    if (this.ctx) { try { this.ctx.close(); } catch (e) {} this.ctx = null; this.an = null; }
  },
};

function micSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }

// تعرّف كلام واحد قصير، مع نص بيظهر وهو بيتكلم
function recognize(opts) {
  const o = opts || {};
  const R = window.SpeechRecognition || window.webkitSpeechRecognition;
  let cur = null, userStopped = false;
  const ctl = { stop: () => { userStopped = true; try { if (cur) cur.stop(); } catch (e) {} } };
  if (!R) return { promise: Promise.resolve({ err: 'unsupported', text: '' }), ctl };
  const once = (lang) => new Promise(res => {
    let r;
    try { r = new R(); } catch (e) { return res({ err: 'unsupported', text: '' }); }
    cur = r;
    r.lang = lang; r.interimResults = true; r.continuous = HOLD; r.maxAlternatives = 3;
    let fin = false, sess = '', base = '', restarts = 0;
    const HOLD = !!o.hold;
    const all = () => (base + ' ' + sess).replace(/\s+/g, ' ').trim();
    const done = (o2) => {
      if (fin) return; fin = true; clearTimeout(to);
      try { r.onend = null; r.onerror = null; r.stop(); } catch (e) {}
      res(o2);
    };
    const to = (o.ms > 0) ? setTimeout(() => {
      try { r.stop(); } catch (e) {}
      setTimeout(() => done({ text: all(), alts: [all()] }), 1200);
    }, o.ms) : null;
    r.onresult = (e) => {
      let cur = '';
      const rs = e.results || [];
      for (let i = 0; i < rs.length; i++) { const x = rs[i]; if (x && x[0] && x[0].transcript) cur += ' ' + x[0].transcript; }
      sess = cur.replace(/\s+/g, ' ').trim();
      if (o.onInterim) { try { o.onInterim(all()); } catch (e) {} }
    };
    r.onerror = (e) => {
      const code = e && e.error;
      if (HOLD && !userStopped && (code === 'no-speech' || code === 'aborted') && restarts < 80) {
        restarts++; base = all(); sess = '';
        setTimeout(() => { try { r.start(); } catch (x) { done({ err: code, text: all(), alts: [all()] }); } }, 250);
        return;
      }
      done({ err: code, text: all(), alts: [all()] });
    };
    r.onend = () => {
      if (HOLD && !userStopped && restarts < 80) {
        restarts++; base = all(); sess = '';
        setTimeout(() => { try { r.start(); } catch (x) { done({ text: all(), alts: [all()] }); } }, 220);
        return;
      }
      done({ text: all(), alts: [all()] });
    };
    try { r.start(); } catch (e) { done({ err: 'start', text: '' }); }
  });
  // لغة التعرّف بتيجي من الدرس: العلوم إنجليزي، والدراسات عربي.
  // ولو الجهاز مش عارف اللهجة الأولى، بنجرب اللي بعدها قبل ما نقول مش متاح.
  const L = o.lang || 'ar-EG';
  const CHAIN = L.indexOf('en') === 0 ? ['en-US', 'en-GB', 'en'] : ['ar-EG', 'ar'];
  let promise = once(CHAIN[0]);
  CHAIN.slice(1).forEach((l) => { promise = promise.then(r => (r.err === 'language-not-supported' ? once(l) : r)); });
  return { promise, ctl };
}

const MIC_ERR = {
  NotAllowedError: 'الميكروفون مقفول للتطبيق ده. افتح إعدادات كروم، الموقع، الميكروفون، واختار "السماح"، وبعدين جرب تاني.',
  SecurityError: 'الميكروفون محتاج إن التطبيق يفتح من لينك آمن (https).',
  NotFoundError: 'مفيش ميكروفون في الجهاز ده.',
  DevicesNotFoundError: 'مفيش ميكروفون في الجهاز ده.',
  NotReadableError: 'الميكروفون مشغول بتطبيق تاني. اقفل أي تطبيق تاني بيستخدم الميكروفون وجرب تاني.',
  AbortError: 'حصلت مشكلة في الميكروفون. جرب تاني.',
  unsupported: 'المتصفح ده مش بيدعم تحويل الكلام لنص. افتح اللينك في كروم.',
  network: 'تحويل الكلام محتاج إنترنت، والإنترنت مش واصل دلوقتي.',
  lang: 'المتصفح ده مش بيعرف يتعرف على العربي. ممكن تجاوب بالضغط أو نسجل صوتك.',
};

/* ---------- خريطة مصر المبسّطة (دبوس واحد) ---------- */
const X = (lon) => (lon - 24.5) * 40, Y = (lat) => (32 - lat) * 45;
const P = (pts) => pts.map(([a, b]) => X(a).toFixed(1) + ',' + Y(b).toFixed(1)).join(' ');
const coast = [[25.15, 31.6], [26.5, 31.5], [28, 31.1], [29.9, 31.2], [31, 31.5], [32.3, 31.25], [33.5, 31.1], [34.25, 31.3]];
const egypt = [...coast, [34.9, 29.5], [34.7, 28.5], [34.25, 27.75], [33.6, 28.4], [32.9, 29.4], [32.55, 29.95], [32.65, 29.6], [33.3, 28.0], [33.8, 27.25], [34.0, 26.7], [34.5, 25.8], [34.9, 25.0], [35.5, 23.9], [36.9, 22.0], [25.0, 22.0], [25.0, 31.6]];
const med = [...coast, [35, 31.3], [36.5, 31.3], [36.5, 32.0], [24.5, 32.0], [24.5, 31.6]];
const red = [[32.55, 29.95], [32.65, 29.6], [33.3, 28.0], [33.8, 27.25], [34.0, 26.7], [34.5, 25.8], [34.9, 25.0], [35.5, 23.9], [36.9, 22.0], [38.6, 21.5], [38.5, 23.5], [36.8, 26.0], [35.2, 28.0], [34.9, 29.5], [34.7, 28.5], [34.25, 27.75], [33.6, 28.4], [32.9, 29.4]];
const POS = { stc: [33.95, 28.55], manzala: [32.1, 31.2], shadwan: [33.5, 27.5], rsm: [33.9, 26.2], mokattam: [31.3, 30.0], fayoum: [30.6, 29.4], nasser: [32.3, 22.9], nile: [31.3, 27.2], medsea: [29.0, 31.7], redsea: [36.3, 24.5], sinai: [33.9, 29.6], libya: [24.0, 27.0], gilf: [26.0, 23.3], palestine: [35.15, 31.5], aqaba: [34.95, 29.35], sudan: [30.6, 21.9] };
function mapSvg(pin, num, noLbl) {
  const W = 12.2 * 40 + 20, H = 10.5 * 45 + 10;
  let s = `<svg class="pin-map" viewBox="0 0 ${W} ${H}" role="img" aria-label="خريطة مبسطة لمصر" dir="ltr">`;
  s += `<rect width="${W}" height="${H}" fill="#f4ecd8"/><polygon points="${P(med)}" fill="#9fd0ee"/><polygon points="${P(red)}" fill="#9fd0ee"/>`;
  s += `<polygon points="${P(egypt)}" fill="#cfe3a5" stroke="#8c7a5a" stroke-width="2"/>`;
  s += `<polygon points="${P([[34.9, 29.5], [34.7, 28.5], [34.25, 27.75], [33.6, 28.4], [33.4, 29.3], [33.9, 30.4], [34.25, 31.0]])}" fill="#e8d37a"/>`;
  s += `<polygon points="${P([[34.5, 28.8], [34.3, 28.0], [33.7, 28.3], [33.9, 29.0]])}" fill="#b9814a"/>`;
  s += `<polygon points="${P([[32.8, 28.2], [33.3, 28.0], [33.8, 27.25], [34.4, 26.0], [34.9, 25.0], [35.5, 23.9], [35.3, 23.2], [34.2, 24.5], [33.4, 26.0], [32.7, 27.2]])}" fill="#e8d37a"/>`;
  s += `<polygon points="${P([[33.4, 27.6], [33.8, 27.25], [34.3, 26.2], [34.7, 25.2], [35.2, 24.0], [34.7, 24.4], [34.0, 25.6], [33.5, 26.8]])}" fill="#b9814a"/>`;
  s += `<polygon points="${P([[25.6, 24.2], [26.8, 24.2], [26.9, 22.6], [25.8, 22.5]])}" fill="#e8d37a"/><polygon points="${P([[25.6, 23.7], [26.4, 23.7], [26.4, 22.9], [25.8, 22.9]])}" fill="#b9814a"/>`;
  s += `<polygon points="${P([[27.8, 30.0], [29.2, 29.9], [29.0, 29.2], [27.6, 29.3]])}" fill="#8fc27a"/>`;
  s += `<polyline points="${P([[32.9, 23.95], [32.65, 25.7], [31.2, 27.2], [31.1, 29.1], [31.25, 30.05], [30.7, 30.8], [30.4, 31.45]])}" fill="none" stroke="#2f86c8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<polyline points="${P([[31.25, 30.05], [31.5, 30.8], [31.8, 31.45]])}" fill="none" stroke="#2f86c8" stroke-width="4" stroke-linecap="round"/>`;
  s += `<polyline points="${P([[32.9, 23.95], [32.5, 23.0], [31.9, 22.0]])}" fill="none" stroke="#2f86c8" stroke-width="9" stroke-linecap="round"/>`;
  s += `<ellipse cx="${X(32.1)}" cy="${Y(31.2)}" rx="13" ry="6" fill="#2f86c8"/><ellipse cx="${X(33.1)}" cy="${Y(31.1)}" rx="12" ry="4" fill="#2f86c8"/>`;
  s += `<ellipse cx="${X(30.6)}" cy="${Y(29.4)}" rx="7" ry="4" fill="#8aa56a" stroke="#2f86c8" stroke-width="2"/><circle cx="${X(33.5)}" cy="${Y(27.5)}" r="4.5" fill="#cfe3a5" stroke="#8c7a5a" stroke-width="1.5"/>`;
  if (pin && POS[pin]) {
    const cx = X(POS[pin][0]), cy = Y(POS[pin][1]);
    const lblOrNot = () => '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="none" stroke="#3a4a52" stroke-width="4"/>';
    s += lblOrNot();
    // رقم الدبوس بس اللي بيتكتب؛ أي قيمة تانية (true/false/كائن) مش بتتكتب خالص
    const lbl = (typeof num === 'number' || typeof num === 'string') && String(num).trim() !== '' ? String(num) : null;
    // مفيش أرقام على الخريطة: علامة واحدة محايدة على المكان اللي السؤال بيسأل عنه، مفيش لون بيقول صح ولا غلط
    s += lbl
      ? `<text x="${cx}" y="${cy + 7}" font-size="20" font-weight="700" fill="#fff" text-anchor="middle">${esc(lbl)}</text>`
      : `<circle cx="${cx}" cy="${cy}" r="13" fill="none" stroke="#3a4a52" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="3" fill="#3a4a52"/>`;
  }
  if (!noLbl) s += `<text x="150" y="14" font-size="12" fill="#2f6aa0" font-weight="700">البحر المتوسط</text><text x="${X(36.4)}" y="${Y(24.3)}" font-size="13" fill="#1f5a8f" font-weight="700" text-anchor="middle">البحر الأحمر</text>`;
  s += `</svg>`;
  return s;
}

/* ---------- أسئلة الدرس 3 ---------- */
let Q = Object.fromEntries(L3.quiz.map(q => [q.id, q]));
let QLIST = L3.quiz.slice();   // أسئلة اختبار الفهم بالترتيب

// نقاط التوقّف الصوتية: السؤال بيتقرا مرة واحدة، والطالبة تجاوب بصوتها أو بالضغط.
const has = (t, re) => re.test(t);
let MIC = {
  m1: { sec: 'f3', say: 'أرض مرتفعة، قمتها أقل من ألف متر، وجوانبها هادية ومدورة. اسمها إيه؟',
    options: ['جبل', 'تل', 'هضبة'], right: 1,
    judge: (t) => { const tl = has(t, /(^| )(ال)?تل(ال)?( |$)/), other = has(t, /(جبل|هضب|منخفض|جزير)/); return tl && !other ? 'right' : other && !tl ? 'wrong' : 'unclear'; },
    ok: 'برافو! دي التل. القمة أقل من ألف متر، عشان كده جوانبه هادية.', no: 'الإجابة التل. لأن قمته أقل من ألف متر. الجبل هو اللي قمته فوق ألف متر.' },
  m2: { sec: 's1', say: 'أرض المياه بتلف حواليها من كل الجهات. اسمها إيه؟',
    options: ['جزيرة', 'شبه جزيرة', 'منخفض'], right: 0,
    judge: (t) => { const isl = has(t, /جزير/), pen = has(t, /شبه/), other = has(t, /(منخفض|جبل|هضب|سهل)/); if (isl && !pen) return 'right'; if (pen || other) return 'wrong'; return 'unclear'; },
    ok: 'برافو! جزيرة. المياه حواليها من كل الجهات.', no: 'الإجابة جزيرة. شبه الجزيرة المياه عليها من تلات جهات بس، وجهة واحدة متصلة باليابس.' },
  m3: { sec: 'd1', say: 'المنخفض: أرض أعلى ولا أوطى من اللي حواليها؟',
    options: ['أعلى من اللي حواليها', 'أوطى من اللي حواليها'], right: 1,
    judge: (t) => { const low = has(t, /(اوطي|اوطا|اوطه|واطي|اقل|تحت|نازل|اخفض|منخفض)/), high = has(t, /(اعلي|اعلا|عالي|مرتفع|فوق)/); return low && !high ? 'right' : high && !low ? 'wrong' : 'unclear'; },
    ok: 'برافو! المنخفض أرض أوطى من اللي حواليها، زي الطبق.', no: 'المنخفض أوطى من اللي حواليه، زي الطبق. قاعه ممكن ينزل تحت مستوى سطح البحر.' },
  m4: { sec: 'f6', say: 'ليه سانت كاترين جبل وليس تل؟', open: true,
    options: ['لأن قمتها أعلى من ألف متر وجوانبها شديدة الانحدار', 'لأن حواليها مية', 'لأن سطحها مستوي'], right: 0,
    judge: (t) => { if (!t) return 'unclear'; return has(t, /(الف|1000|اعلي|اعلا|عالي|شديد|انحدار|قمه|قمت)/) ? 'right' : 'open'; },
    ok: 'ممتاز! الجبل قمته أعلى من ألف متر وجوانبه شديدة الانحدار.', no: 'الإجابة الكاملة: لأن قمته أعلى من ألف متر وجوانبه شديدة الانحدار. التل قمته أقل من ألف متر.' },
};

/* ---------- أجزاء الدرس: أي جزء فين في الفيديو ---------- */
let SECTIONS = [
  { id: 'i1', name: 'المقدمة', a: 0, b: 22.62, },
  { id: 'f1', name: 'الأراضي المرتفعة', a: 22.62, b: 37.88, },
  { id: 'f2', name: 'الجبل', a: 37.88, b: 54.5, },
  { id: 'f3', name: 'التل', a: 54.5, b: 72.44, },
  { id: 'f4', name: 'الهضبة', a: 72.44, b: 90.46, },
  { id: 'f5', name: 'إزاي تفرق بينهم', a: 90.46, b: 108.68, },
  { id: 'f6', name: 'سانت كاترين والمقطم', a: 108.68, b: 127.22, },
  { id: 's1', name: 'الجزيرة', a: 127.22, b: 143.92, },
  { id: 's2', name: 'شبه الجزيرة', a: 143.92, b: 174.16, },
  { id: 'd1', name: 'المنخفض', a: 174.16, b: 203.52, },
  { id: 'p1', name: 'السهل الفيضي', a: 203.52, b: 248.38, },
  { id: 'c1', name: 'السهل الساحلي', a: 248.38, b: 281.82, },
  { id: 'w1', name: 'البحر والبحيرة والنهر', a: 281.82, b: 320.06, },
  { id: 'r1', name: 'المراجعة', a: 320.06, b: 356.78, },
];
let SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
// صورة الجزء اللي بيتكلم عن كل سؤال، عشان المراجعة تبقى بالصور مش بالكلام بس
let QSEC = { q1: 'f6', q2: 'f6', q3: 'f4', q4: 'f1', q5: 'f1', q6: 's2', q7: 's1', q8: 'w1', q9: 'w1', q10: 'c1', q11: 'p1', q12: 'p1', q13: 'f1', q14: 's1', q15: 'f6', q16: 'p1', q17: 'f1', q18: 'f1', q19: 'f1' };

// تسلسل الجلسة: شرح ثم نقطة توقّف
const T = L3.timing.clips; const clipEnd = (id) => T.find(c => c.id === id).end_s;
let SEGMENTS = [
  { t: 'explain', a: 0, b: clipEnd('f3'), name: 'الجبل والتل', sec: 'f2' },
  { t: 'mic', id: 'm1' },
  { t: 'explain', a: clipEnd('f3'), b: clipEnd('f6'), name: 'الهضبة والفرق بينهم', sec: 'f4' },
  { t: 'quiz', id: 'q1' },
  { t: 'explain', a: clipEnd('f6'), b: clipEnd('s3'), name: 'الجزيرة وشبه الجزيرة', sec: 's1' },
  { t: 'mic', id: 'm2' },
  { t: 'explain', a: clipEnd('s3'), b: clipEnd('d2'), name: 'المنخفض', sec: 'd1' },
  { t: 'mic', id: 'm3' },
  { t: 'explain', a: clipEnd('d2'), b: clipEnd('p3'), name: 'السهل الفيضي', sec: 'p1' },
  { t: 'quiz', id: 'q11' },
  { t: 'explain', a: clipEnd('p3'), b: clipEnd('c2'), name: 'السهل الساحلي', sec: 'c1' },
  { t: 'quiz', id: 'q10' },
  { t: 'explain', a: clipEnd('c2'), b: clipEnd('w2'), name: 'البحر والبحيرة والنهر', sec: 'w1' },
  { t: 'quiz', id: 'q8' },
  { t: 'explain', a: clipEnd('w2'), b: L3.timing.total, name: 'مراجعة', sec: 'r1' },
  { t: 'mic', id: 'm4' },
  { t: 'quiz', id: 'q2', final: true }, { t: 'quiz', id: 'q3', final: true }, { t: 'quiz', id: 'q13', final: true },
  { t: 'quiz', id: 'q12', final: true }, { t: 'quiz', id: 'q17', final: true },
];

/* ---------- مشغّل الفيديو: بيتعامل مع أكتر من ملف ---------- */
let PARTS = (window.PARTS && window.PARTS.length) ? window.PARTS : [{ src: 'media/lesson3.mp4', start: 0, end: L3.timing.total }];
function partFor(t) { for (let i = 0; i < PARTS.length; i++) if (t < PARTS[i].end - 0.001) return i; return PARTS.length - 1; }

/* تحميل الجزء اللي بعده بدري، عشان لما الجزء يخلص يشتغل على طول من غير وقفة تحميل */
let PFV = null;
function prefetchPart(src) {
  if (!src) return;
  try {
    if (!PFV || !PFV.isConnected) {
      PFV = document.createElement('video');
      PFV.preload = 'auto'; PFV.muted = true; PFV.playsInline = true;
      PFV.setAttribute('aria-hidden', 'true');
      PFV.style.cssText = 'position:fixed;left:-10px;top:-10px;width:2px;height:2px;opacity:0;pointer-events:none';
      document.body.appendChild(PFV);
    }
    if (PFV.getAttribute('src') !== src) { PFV.setAttribute('src', src); PFV.load(); }
  } catch (e) {}
}

/* أي جزء فيديو بيخص قسم معيّن: لو الدرس عنده أجزاء خاصة بيه نستعمل ترتيبها،
   ولو مش عنده بنختار الجزء اللي فيه وقت القسم من PARTS ونبدأ من وقت القسم بالظبط. */
function videoPartFor(lessonId, secId) {
  const own = videoPartsOf(lessonId);
  const vp = videoSrcs(lessonId);
  const sec = (typeof SEC === 'object' && SEC) ? (SEC[secId] || {}) : {};
  if (!vp.length) return { vp: vp, k: 0, at: null };
  if (own.length) {
    const idx = SECTIONS.findIndex(x => x.id === secId);
    return { vp: vp, k: Math.max(0, Math.min(vp.length - 1, idx)), at: null };
  }
  return { vp: vp, k: partFor(sec.a || 0), at: (sec.a || 0) };
}

let PLAYTICK = null;
let PLAY = null;
function video() { return document.getElementById('lv'); }

function playRange(a, b, opts) {
  const o = opts || {};
  const v = video();
  const ctl = { stopped: false, paused: false };
  if (PLAY && PLAY.stop) PLAY.stop();
  PLAY = ctl;
  let pi = partFor(a);
  let startAt = a;
  const load = () => {
    const p = PARTS[pi];
    if (v.getAttribute('src') !== p.src) { v.setAttribute('src', p.src); v.load(); }
    prefetchPart(PARTS[pi + 1] && PARTS[pi + 1].src);
    const seek = Math.max(0, startAt - p.start);
    const go = () => {
      try { v.currentTime = seek; } catch (e) {}
      if (!ctl.paused) v.play().catch(() => { if (o.onBlocked) o.onBlocked(); });
    };
    if (v.readyState >= 1) go(); else v.addEventListener('loadedmetadata', go, { once: true });
  };
  load();
  clearInterval(PLAYTICK);
  PLAYTICK = setInterval(() => {
    if (ctl.stopped) return;
    const p = PARTS[pi];
    const t = p.start + (v.currentTime || 0);
    const finishRange = () => {
      ctl.stopped = true; clearInterval(PLAYTICK);
      try { v.pause(); } catch (e) {}
      if (o.onDone) o.onDone();
    };
    if (t >= b - 0.06) return finishRange();
    if (v.ended || t >= p.end - 0.06) {
      if (pi + 1 < PARTS.length) { pi++; startAt = PARTS[pi].start; load(); return; }
      return finishRange();
    }
    if (o.onProgress) o.onProgress(t);
    if (window.__icuSessionPaint) { try { window.__icuSessionPaint(); } catch (e) {} }
  }, 120);
  ctl.stop = () => { ctl.stopped = true; clearInterval(PLAYTICK); try { v.pause(); } catch (e) {} };
  ctl.pause = () => { ctl.paused = true; try { v.pause(); } catch (e) {} };
  ctl.resume = () => { ctl.paused = false; try { v.play(); } catch (e) {} };
  ctl.seekTo = (t) => { startAt = t; pi = partFor(t); load(); };
  ctl.now = () => { const p = PARTS[pi]; return p.start + (v.currentTime || 0); };
  return ctl;
}

/* ---------- استكمال من نفس الشاشة ----------
   بنحفظ آخر شاشة (ومكانها) عشان لو خرج من التطبيق ورجع يلاقي مكانه. */
const NAV_KEY = 'teacher.nav.v1';
let NAVSAVE = null;
function remember(name, args) {
  try { localStorage.setItem(NAV_KEY, JSON.stringify({ name: name, args: args || [], at: Date.now() })); } catch (e) {}
}
function forgetNav() { try { localStorage.removeItem(NAV_KEY); } catch (e) {} }
function restoreNav() {
  let n = null;
  try { n = JSON.parse(localStorage.getItem(NAV_KEY) || 'null'); } catch (e) {}
  if (!n || !n.name || !n.at || (Date.now() - n.at) > 12 * 3600 * 1000) return false;
  const a = n.args || [];
  try {
    switch (n.name) {
      case 'home': home(); return true;
      case 'subject': subject(a[0] || 'social-3'); return true;
      case 'intro': intro(a[0] || 'social-3'); return true;
      case 'sectionsPage': sectionsPage(a[0] || 'social-3'); return true;
      case 'defsHome': defsHome(); return true;
      case 'defCard': defsHome(); return true;
      case 'testsHome': testsHome(); return true;
      case 'bookHome': bookHome(); return true;
      case 'bookGroup': bookHome(); return true;
      case 'reviewPage': reviewPage(); return true;
      case 'friday': fridayPage(); return true;
      case 'player': {
        const t = Number(a[0]) || 0;
        if (t > 3) { beginSession(a[1] || CUR.id, true, t); return true; }
        return false;
      }
    }
  } catch (e) {}
  return false;
}

/* ---------- العرض ---------- */
let S = null; // الجلسة الحالية
let SCIWATCH = null;
/* ---------- زر الرجوع العام: كل شاشة ليها رجوع ---------- */
const BNAV = [{ n: 'home', a: [] }];
let BPOP = false;
function bpush(n, a) {
  if (BPOP) { BPOP = false; return; }
  const top = BNAV[BNAV.length - 1];
  if (top && top.n === n) { top.a = a || []; return; }
  BNAV.push({ n: n, a: a || [] });
  if (BNAV.length > 40) BNAV.shift();
}
function bgo(name, args) {
  const a = args || [];
  try {
    switch (name) {
      case 'home': return home();
      case 'subject': return subject(a[0] || 'social-3');
      case 'intro': return intro(a[0] || 'social-3');
      case 'sectionsPage': return sectionsPage(a[0] || 'social-3');
      case 'defsHome': return defsHome();
      case 'testsHome': return testsHome();
      case 'bookHome': return bookHome();
      case 'bookGroup': return bookGroup(a[0], a[1]);
      case 'sciIntro': return sciIntro(a[0]);
      case 'reviewPage': return reviewPage();
      case 'parentsGate': return parentsGate();
      case 'parentView': return parentView();
      case 'mapHome': return mapHome(a[0]);
      case 'friday': return fridayPage();
    }
  } catch (e) {}
  return home();
}
function goBack() {
  if (BNAV.length < 2) return;
  BNAV.pop();
  const t = BNAV[BNAV.length - 1];
  BPOP = true;
  bgo(t.n, t.a);
}
function wireBackBar() {
  if (BNAV.length < 2) return;
  if ($app.querySelector('#back, #gback, #dq, #pstep')) return;
  const bar = document.createElement('div');
  bar.className = 'backbar';
  const b = document.createElement('button');
  b.className = 'btn alt small'; b.id = 'gback'; b.textContent = 'رجوع ↩';
  b.onclick = function () { goBack(); };
  bar.appendChild(b);
  $app.insertBefore(bar, $app.firstChild);
}
function wrapScreen(name, fn) {
  return function () { bpush(name, Array.prototype.slice.call(arguments)); return fn.apply(null, arguments); };
}

function h(html) {
  if (SCIWATCH) { try { SCIWATCH(); } catch (e) {} SCIWATCH = null; }
  stopAllAudio();          // أي تنقّل بين الشاشات بيوقف أي صوت أو فيديو شغّال
  killVideo();             // والفيديو بيتقفل خالص، صوته ما يفضلش شغّال
  // نقفل أي ميكروفون فاضل من شاشة قديمة، عشان ما يزنقش التعرّف على الكلام
  try { if (Meter && Meter.stop) Meter.stop(); } catch (e) {}
  try { if (MicEngine && MicEngine.release) MicEngine.release(); } catch (e) {}
  $app.innerHTML = html; window.scrollTo(0, 0); document.body.classList.remove('playing');
  try { wireBackBar(); } catch (e) {}
  const v = document.getElementById('ver');
  if (v) v.textContent = 'نسخة ' + AR(VER);
}
function lessonStatus(id) { const l = store().lessons[id]; return l ? l.status : 'new'; }

/* ---------- المراقبة بالكاميرا: مفتاح بيحفظ على الجهاز ---------- */
function monitorOn() { return store().monitor !== 'off'; }
function setMonitor(on) { const s = store(); s.monitor = on ? 'on' : 'off'; saveStore(); }
const MON_IC = {
  on: '<svg class="monic" viewBox="0 0 32 32" width="17" height="17" aria-hidden="true"><path d="M2 16q14-13 28 0-14 13-28 0z" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="16" cy="16" r="5" fill="currentColor"/></svg>',
  off: '<svg class="monic" viewBox="0 0 32 32" width="17" height="17" aria-hidden="true"><path d="M2 16q14-13 28 0-14 13-28 0z" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="16" cy="16" r="5" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M6 26 26 6" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
};
function wireMonitorBtn(btn, after) {
  if (!btn) return;
  let armed = 0;
  const paint = () => { btn.innerHTML = (monitorOn() ? MON_IC.on + ' المراقبة شغالة' : MON_IC.off + ' المراقبة مقفولة'); };
  paint();
  btn.onclick = (ev) => {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    if (Date.now() - armed < 6000) { armed = 0; setMonitor(!monitorOn()); (after || (() => {}))(); return; }
    armed = Date.now();
    btn.textContent = 'اضغط تاني للتأكيد ✔';
    setTimeout(() => { if (btn.isConnected) paint(); }, 6000);
  };
}

// الدرس ما يبقاش «جاهز» غير لما كل أجزائه موجودة: شرح + نقاط توقّف +
// اختبار فهم + تعريفات + أسئلة كتاب. ده بيمنع أي درس جديد يطلع ناقص.
function lessonParts(id) {
  if (id === 'social-u1l1') { const u = window.U1L1 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u1l2') { const u = window.U1L2 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u1l3') { const u = window.U1L3 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u1l4') { const u = window.U1L4 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u2l1') { const u = window.U2L1 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u2l2') { const u = window.U2L2 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u2l3') { const u = window.U2L3 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u2l4') { const u = window.U2L4 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u2l5') { const u = window.U2L5 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u3l1') { const u = window.U3L1 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u3l5') { const u = window.U3L5 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-u3l3') { const u = window.U3L3 || {}; return [u.sections, u.segments, u.quiz, u.defs, u.book && u.book.groups]; }
  if (id === 'social-4') { const l4 = window.L4 || {}; return [l4.sections, l4.segments, l4.quiz, l4.defs, l4.book && l4.book.groups]; }
  if (id === 'arabic-u3l3') { const a = window.AR1 || {}; const ex = window.AR1BOOK || {}; return [a.sections, a.segments, a.quiz, a.defs, (a.book && a.book.groups) || ex.groups || ['-']]; }
  if (id === 'science-1') { const s = window.SCIENCE || {}; return [s.sections, s.segments, s.quiz, s.defs, s.book && s.book.groups]; }
  return [TERRAIN.sections, TERRAIN.segments, TERRAIN.quiz, TERRAIN.defs, TERRAIN.book && TERRAIN.book.groups];
}
function lessonReady(l) { return !!l.ready && lessonParts(l.id).every(x => x && x.length); }

function about() {
  remember('about');
  h(`<div class="top"><h1>عن التطبيق</h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  <div class="card aboutbox">
    <h3>التطبيق ده إيه؟</h3>
    <p>دروس المنهج مشروحة بالفيديو وبالصوت، وكل درس فيه شرح وتدريبات وامتحان صغير، وبعد كل جزء بيتسجل تقدم الطالب عشان تقدر تشوفه من صفحة الأهل.</p>
    <h3>مين اللي عمله؟</h3>
    <p>التصميم والمحتوى من عمل <b>د. عبد الناصر المصري</b>.</p>
    <h3>للتواصل</h3>
    <p>لأي سؤال عن المحتوى، اتواصل مع د. عبد الناصر المصري.</p>
  </div>`);
  document.getElementById('back').onclick = home;
}

function fridayPage() {
  bpush('friday');
  const R = window.FRIDAY_REVIEWS || [];
  h(`<div class="top"><h3>مراجعة الجمعة</h3><button class="btn alt small" id="back">رجوع ↩</button></div>
  <p>مراجعة الأسبوع في الدراسات الاجتماعية، بالصوت والصورة.</p>
  <div class="grid">${R.map(r => `<button class="tile" data-fr="${esc(r.id)}"><h3>${esc(r.title)}</h3><p>${esc(r.note || '')}</p></button>`).join('')}</div>`);
  document.getElementById('back').onclick = () => goBack();
  document.querySelectorAll('[data-fr]').forEach(b => b.onclick = () => {
    const r = R.filter(x => x.id === b.dataset.fr)[0];
    if (r) partsPlay(r.title, [r.src], 'friday-' + r.id, fridayPage);
  });
}

function home() {
  remember('home');
  endSession(true);
  h(`<div class="top"><h1>أهلاً بالطالب الشاطر </h1>
    <span class="toprow"><button class="btn alt small" id="mon"></button><button class="btn alt small" id="about">عن التطبيق</button><button class="btn alt small" id="par">${IC.family(26)} للأهل</button></span></div>
  <div class="author"><span>تصميم</span><b>د. عبد الناصر المصري</b></div>
  <p>اختار المادة اللي عايز تتعلمها النهارده:</p>
  <button class="tile" id="fr" style="margin-bottom:12px"><h3>مراجعة الجمعة</h3><p>مراجعة الأسبوع بالصوت والصورة</p></button>
  <div class="grid">${SUBJECTS.map(s => {
    const rd = s.lessons.filter(l => lessonReady(l)).length;
    return `<button class="tile ${rd ? '' : 'off'}" data-s="${s.id}"><div class="big">${s.icon}</div><h2>${s.name}</h2><span class="tag">${rd ? AR(rd) + ' درس جاهز' : 'قريباً'}</span></button>`;
  }).join('')}</div>`);
  const fr = document.getElementById('fr');
  if (fr) fr.onclick = fridayPage;
  document.getElementById('par').onclick = parentsGate;
  const ab = document.getElementById('about');
  if (ab) ab.onclick = about;
  wireMonitorBtn(document.getElementById('mon'), home);
  document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => subject(b.dataset.s));
}

function armable(btn, label, onConfirm) {
  let armed = 0;
  btn.onclick = (ev) => {
    if (ev && ev.stopPropagation) ev.stopPropagation();
    if (Date.now() - armed < 6000) { armed = 0; onConfirm(); return; }
    armed = Date.now();
    btn.textContent = 'اضغط تاني للتأكيد ✔';
    setTimeout(() => { if (btn.isConnected) btn.textContent = label; }, 6000);
  };
}

let resetArmed = {};
function wireLessonResets(rerender) {
  document.querySelectorAll('[data-r]').forEach(b => {
    b.onclick = (ev) => {
      ev.stopPropagation();
      const id = b.dataset.r;
      const now = Date.now();
      if (resetArmed[id] && now - resetArmed[id] < 6000) {
        resetArmed[id] = 0;
        resetLesson(id);
        rerender();
        const m = document.querySelector('[data-rmsg="' + id + '"]');
        if (m) { m.style.display = 'block'; m.textContent = 'تم: الدرس رجع لـ«لم تبدأ» وتعريفاته من الأول. الإجابات القديمة محفوظة.'; }
        return;
      }
      resetArmed[id] = now;
      b.textContent = 'اضغط تاني للتأكيد ✔';
      setTimeout(() => { if (b.isConnected) b.textContent = 'إرجاع الدرس ده لـ«لم تبدأ»'; }, 6000);
    };
  });
}

function subject(id) {
  remember('subject', [id]);
  const s = SUBJECTS.find(x => x.id === id);
  const card = (l) => {
    const st = lessonStatus(l.id);
    const rdy = lessonReady(l);
    const tag = !rdy ? '<span class="tag">قريباً</span>' : st === 'done' ? '<span class="tag done">✔ خلّصته</span>' : st === 'part' ? '<span class="tag part">بدأته</span>' : '<span class="tag">جديد</span>';
    const reset = rdy && st !== 'new'
      ? `<div class="resetmini"><p class="note">إرجاع الدرس ده لحالة «لم تبدأ» من الأول، وتعريفاته كمان. إجاباتك ونتايجك بتفضل محفوظة.</p><button class="btn alt small" data-r="${l.id}">إرجاع الدرس ده لـ«لم تبدأ»</button></div>`
      : '';
    return `<div class="lessonbox"><button class="tile mini ${rdy ? '' : 'off'}" data-l="${l.id}" ${rdy ? '' : 'disabled'}><h3>الدرس ${AR(l.n)}</h3><p>${l.title || '—'}</p>${tag}</button>${reset}</div>`;
  };
  const groups = s.units
    ? s.units.map(u => ({ u, ls: s.lessons.filter(l => l.unit === u.id).sort((a, b) => a.n - b.n) })).filter(g => g.ls.length)
    : [{ u: null, ls: s.lessons.slice().sort((a, b) => (lessonReady(b) ? 1 : 0) - (lessonReady(a) ? 1 : 0)) }];
  h(`<div class="top"><h1>${s.icon} ${s.name}</h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  ${groups.map(g => `${g.u ? `<div class="unithead"><h2>${g.u.name}</h2><span class="tag">جاهز ${AR(g.ls.filter(l => lessonReady(l)).length)} من ${AR(g.ls.length)}</span></div>` : ''}<div class="grid">${g.ls.map(card).join('')}</div>`).join('')}`);
  document.getElementById('back').onclick = home;
  document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => intro(b.dataset.l));
  wireLessonResets(() => subject(id));
}

function intro(lessonId) {
  useLesson(lessonId);
  remember('intro', [lessonId]);
  const vids = videoSrcs(CUR.id);
  const hasVideo = vids.length > 0;
  // درس عنده فيديو في بياناته بس مش بيعرضه في المشغّل: نسيبه يوصله من نفس صفحة الدرس
  const _vf = VIDEO_DATA[CUR.id], _vl = _vf ? _vf() : null;
  const _lvsrc = LESSONVIDEO_OVERRIDE[CUR.id] || (_vl && _vl.video) || null;
  const lessonVideo = (!hasVideo && _lvsrc) ? _lvsrc : null;
  const start = () => hasVideo
    ? partsPlay(CUR.title, vids, CUR.id, () => intro(CUR.id))
    : beginSession(lessonId, true, null);
  h(`<div class="top"><h1><button id="vidtitle" style="background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;cursor:pointer;text-align:inherit">${esc(CUR.title)}${hasVideo ? ' ◀' : ''}</button></h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  <div class="card">
    <div class="teacher"><div class="face">${IC.teacher(84)}</div><div class="bubble">أهلاً بالطالب الشاطر! هشرحلك الدرس، وبين كل شوية هسألك، وساعات هجاوبك بصوتك انت.</div></div>
    <p>حط التابلت قدامك، ولو بصيت بعيد الشرح هيقف لحد ما ترجع.</p>
    <p class="privacy">${IC.lock(22)} الكاميرا بتشتغل جوّه التابلت بس. مفيش صورة ولا فيديو بيتسجّل أو بيتبعت لحد.</p>
    <div class="row"><button class="btn" id="go">يلا نبدأ ◀</button></div>
  </div>
  <div class="grid">
    ${lessonVideo ? `<button class="tile" data-o="lessonvideo"><h3>فيديو الشرح</h3><p>الشرح كامل بالصوت والصورة</p></button>` : ''}
    <button class="tile" data-o="defs"><h3>التعريفات بصوتك</h3><p>${AR(DEFS.length)} تعريف تحفظهم بالتسميع</p></button>
    <button class="tile" data-o="sections"><h3>ابدأ من جزء معيّن</h3><p>تختار الجزء اللي عايز تراجعه</p></button>
    <button class="tile" data-o="quick"><h3>اختبار سريع</h3><p>${AR(8)} أسئلة عشوائية من الدرس</p></button>
    <button class="tile" data-o="exam"><h3>اختبار الفهم كله</h3><p>${AR(QLIST.length)} سؤال من الدرس</p></button>
    <button class="tile" data-o="book"><h3>${bookLabel().h}</h3><p>${AR(BOOK.groups.length)} ${bookLabel().p}</p></button>
    <button class="tile" data-o="review"><h3>المراجعة</h3><p>أسئلة تراجع بيها، وكل جزء بصورة</p></button>
    ${(CUR.hasMap && BOOK.maps && BOOK.maps.length) ? `<button class="tile" data-o="map"><h3>الخريطة الصماء</h3><p>اكتب مدلول الأرقام على الخريطة</p></button>` : ''}
  </div>`);
  document.getElementById('back').onclick = () => subject(CUR.subject);
  document.getElementById('go').onclick = start;
  document.getElementById('vidtitle').onclick = start;
  document.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
    const o = b.dataset.o;
    if (o === 'video') { if (vids.length) partsPlay(CUR.title, vids, lessonId, () => intro(lessonId)); else beginSession(lessonId, true, null); }
    else if (o === 'lessonvideo') { const one = lessonVideo ? [lessonVideo] : []; if (one.length) partsPlay(CUR.title, one, lessonId, () => intro(lessonId)); }
    else if (o === 'session') beginSession(lessonId, true, null);
    else if (o === 'sections') sectionsPage(lessonId);
    else if (o === 'quick') examAll(8);
    else if (o === 'exam') examAll();
    else if (o === 'book') bookHome();
    else if (o === 'defs') defsHome();
    else if (o === 'review') reviewPage();
    else if (o === 'map') mapHome();
  });
}

/* ---------- فهرس الأجزاء ---------- */
// مصادر الفيديو بتاعة الدرس: الدرس الرابع بيجي من L4.videoParts، والباقي من PARTS
function videoSrcs(lessonId) {
  const own = videoPartsOf(lessonId);
  if (own.length) return own;
  return (PARTS || []).map(p => (typeof p === 'string' ? p : (p && p.src))).filter(Boolean);
}

// فيديو الشرح لدرس بعينه: الدرس ده بيفتح النسخة المصورة القديمة اللي كان عليها قبل إعادة البناء
const LESSONVIDEO_OVERRIDE = { 'social-u3l3': 'media/lesson3.mp4' };
// فيديو الدرس: أي درس فيه videoParts بيشتغل بيهم، والباقي زي ما كان
const VIDEO_DATA = {
  'social-4': () => window.L4,
  'social-u1l1': () => window.U1L1, 'social-u1l2': () => window.U1L2, 'social-u1l3': () => window.U1L3, 'social-u1l4': () => window.U1L4,
  'social-u2l1': () => window.U2L1, 'social-u2l2': () => window.U2L2, 'social-u2l3': () => window.U2L3, 'social-u2l4': () => window.U2L4, 'social-u2l5': () => window.U2L5,
  'social-u3l1': () => window.U3L1, 'social-u3l2': () => window.U3L2, 'social-u3l5': () => window.U3L5,
  'social-u3l3': () => window.U3L3,
  'arabic-u3l3': () => window.AR1, 'science-1': () => window.SCIENCE
};
function videoPartsOf(lessonId) {
  const f = VIDEO_DATA[lessonId];
  const L = f ? f() : null;
  return (L && L.videoParts && L.videoParts.length) ? L.videoParts.slice() : [];
}

function sectionsPage(lessonId) {
  useLesson(lessonId);
  remember('sectionsPage', [lessonId]);
  endSession(true);
  h(`<div class="top"><h1>أجزاء الدرس</h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  <p>${videoSrcs(lessonId).length ? 'اضغط على أي جزء، والفيديو بتاعه هيشتغل من مكانه.' : 'اضغط على أي جزء، وهنشغله من مكانه بالظبط.'}</p>
  <div class="secs">${SECTIONS.map(s => `<button class="sectile" data-sec="${s.id}">
      ${s.img ? `<img src="${esc(s.img)}" alt="">` : '<span class="sectph"></span>'}<span>${esc(s.name)}</span></button>`).join('')}</div>`);
  document.getElementById('back').onclick = () => intro(lessonId);
  document.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => {
    const pick = videoPartFor(lessonId, b.dataset.sec);
    const tbl = (window.SECTIMES || {})[lessonId];
    if (pick.vp.length && tbl) return playSectionAt(lessonId, b.dataset.sec, pick.vp, tbl);
    if (pick.vp.length) return partsPlay(CUR.title, pick.vp, lessonId, () => sectionsPage(lessonId), pick.k, pick.at);
    beginSession(lessonId, true, (SEC[b.dataset.sec] || {}).a);
  });
}

// فهرس جوه الجلسة: بيتفتح فوق الفيديو من غير ما نسيبه
function sectionsOverlay() {
  const ov = document.getElementById('ov'); if (!ov) return;
  S.mode = 'index';
  Attention.setCounting(false);
  if (PLAY) PLAY.pause();
  ov.className = 'ovpage'; ov.style.display = 'block';
  ov.innerHTML = `<div class="idxhead"><h2>أجزاء الدرس</h2><button class="btn alt small" id="xidx">رجوع للشرح ▶</button><button class="btn alt small" id="xquit">خروج من الدرس</button></div>
    <div class="secs">${SECTIONS.map(s => `<button class="sectile" data-sec="${s.id}">${s.img ? `<img src="${esc(s.img)}" alt="">` : '<span class="sectph"></span>'}<span>${esc(s.name)}</span></button>`).join('')}</div>`;
  document.getElementById('xquit').onclick = async () => { if (await appConfirm('تخرج من الدرس؟', 'أيوه، اخرج', 'لأ، كمّل')) { stopAllAudio(); home(); } };
  document.getElementById('xidx').onclick = () => {
    ov.style.display = 'none'; ov.className = 'overlay';
    S.mode = 'explain'; Attention.setCounting(S.rec.camera === 'on');
    if (PLAY && PLAY.resume) PLAY.resume();
  };
  ov.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => {
    const sec = SEC[b.dataset.sec];
    ov.style.display = 'none'; ov.className = 'overlay';
    S.mode = 'explain';
    Attention.setCounting(S.rec.camera === 'on');
    playRange(sec.a, sec.b, { onDone: () => afterSection(sec) });
  });
}

function afterSection(sec) {
  S.mode = 'idle';
  showOverlay(IC.map(60), 'خلصنا: ' + esc(sec.name), 'أكمل من هنا', () => {
    hideOverlay();
    S.i = Math.max(0, segIndexAt(sec.a) - 1);
    next();
  }, 'فهرس الأجزاء', () => { hideOverlay(); sectionsOverlay(); });
}

function segIndexAt(t) {
  for (let i = 0; i < SEGMENTS.length; i++) { const s = SEGMENTS[i]; if (s.t === 'explain' && t >= s.a && t < s.b) return i; }
  return 0;
}

/* ---------- بداية الجلسة ---------- */
async function askPermissions(wantCam) {
  const out = { cam: false, mic: false };
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return out;
  const tryGet = async (c) => { try { const s = await navigator.mediaDevices.getUserMedia(c); s.getTracks().forEach(t => t.stop()); return true; } catch (e) { return false; } };
  out.mic = await tryGet({ audio: true });
  if (wantCam) out.cam = await tryGet({ video: true, audio: false });
  return out;
}

async function beginSession(lessonId, wantCam, startAt) {
  useLesson(lessonId);
  const MON = monitorOn();
  if (!MON) wantCam = false;
  const msg = document.getElementById('msg');
  if (msg) { msg.style.display = 'block'; msg.textContent = 'ثانية واحدة…'; }
  const perms = await askPermissions(wantCam);
  S = { lessonId, i: -1, mode: 'idle', monitor: MON, rec: { date: Date.now(), camera: 'off', mic: perms.mic && micSupported() ? 'on' : 'off', checkpoints: [] }, perms, manualPaused: false, lastConfirm: 0, pausedByAtt: false };
  Attention.resetStats();
  if (wantCam && perms.cam) {
    const r = await Attention.start($cam);
    if (r.ok) { S.rec.camera = 'on'; $cam.classList.add('show'); }
    else { S.rec.camera = r.reason === 'denied' ? 'refused' : 'failed'; }
  } else S.rec.camera = wantCam ? 'refused' : 'skipped';
  Attention.onChange(onAttention);
  const notes = [];
  if (MON && S.rec.camera !== 'on') notes.push('الكاميرا مش شغّالة، فهسألك من وقت للتاني "لسه معايا؟" وتضغط على الزرار.');
  if (S.rec.mic !== 'on') notes.push('الميكروفون مش شغّال، فهتجاوب بالضغط على الإجابة.');
  S.startNotes = notes;
  buildSessionUI();
  if (startAt != null) { S.i = Math.max(0, segIndexAt(startAt) - 1); }
  next();
  clearInterval(NAVSAVE);
  NAVSAVE = setInterval(() => {
    if (S && S.mode === 'explain' && PLAY && PLAY.now) remember('player', [Math.round(PLAY.now()), S.lessonId]);
  }, 5000);
}

function buildSessionUI() {
  h(`<div class="player" id="player">
    <video id="lv" playsinline preload="auto"></video>
    <div class="dots" id="dots">${SEGMENTS.map(() => '<i></i>').join('')}</div>
    <div class="icupl" id="icupl">
      <div class="sprow">
        <button class="cbtn" id="idx">الأجزاء</button>
        <span class="pname" id="segname"></span>
        <button class="cbtn" id="rep">أعد الجزء</button>
      </div>
      <div class="seek" id="seek"><div class="fill" id="fill"></div></div>
      <div class="times"><span class="cur" id="cur">0:00</span><span class="tot" id="tot">0:00</span></div>
      <div class="ctrls">
        <button class="cbtn fs" id="quit" aria-label="خروج">✕</button>
        <button class="cbtn" id="b15" aria-label="رجوع ١٥ ثانية">↺ 15</button>
        <button class="cbtn play" id="pp" aria-label="توقّف">❚❚</button>
        <button class="cbtn" id="f15" aria-label="تقدّم ١٥ ثانية">15 ↻</button>
        <button class="cbtn spd" id="spd" aria-label="سرعة التشغيل">1x</button>
      </div>
    </div>
    <div class="rotatehint" id="rot">لفّي التابلت عشان الفيديو يبقى أكبر ↻</div>
    <div class="overlay" id="ov" style="display:none"></div>
  </div>
  <div class="panelwrap" id="panelwrap" style="display:none"><div class="panel" id="panel"></div></div>
  <div id="notes"></div>`);
  document.body.classList.add('playing');
  document.getElementById('quit').onclick = () => { stopAllAudio(); sectionsOverlay(); };
  document.getElementById('pp').onclick = togglePause;
  document.getElementById('rep').onclick = () => { const seg = SEGMENTS[S.i]; if (seg && seg.t === 'explain') playExplain(seg, true); };
  document.getElementById('idx').onclick = sectionsOverlay;
  // كارت المشغّل: سرعة، تقدّم/تأخير ١٥ ثانية، وشريط تمرير جوّه الجزء الحالي
  const lvS = document.getElementById('lv');
  const setSpdS = (x) => { try { lvS.playbackRate = x; lvS.defaultPlaybackRate = x; } catch (e) {} try { localStorage.setItem('teacher.speed', String(x)); } catch (e) {} const b = document.getElementById('spd'); if (b) b.textContent = String(x) + 'x'; };
  setSpdS(icuSpeed());
  document.getElementById('spd').onclick = () => { const i = ICU_SPEDS.indexOf(icuSpeed()); setSpdS(ICU_SPEDS[(i + 1) % ICU_SPEDS.length]); };
  const segSpan = () => { const sg = SEGMENTS[S.i]; return (sg && typeof sg.a === 'number' && typeof sg.b === 'number' && sg.b > sg.a) ? sg : null; };
  const jumpS = (dt) => { const sg = segSpan(); if (!sg || !PLAY || !PLAY.seekTo || !PLAY.now) return; const t = Math.max(sg.a, Math.min(sg.b - 0.2, PLAY.now() + dt)); PLAY.seekTo(t); if (window.__icuSessionPaint) window.__icuSessionPaint(); };
  document.getElementById('b15').onclick = () => jumpS(-15);
  document.getElementById('f15').onclick = () => jumpS(15);
  const skS = document.getElementById('seek');
  if (skS) {
    let dragS = false;
    const atS = (e) => { const sg = segSpan(); if (!sg || !PLAY || !PLAY.seekTo) return; const r = skS.getBoundingClientRect(); const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; const p = Math.max(0, Math.min(1, x / r.width)); PLAY.seekTo(sg.a + p * (sg.b - sg.a)); if (window.__icuSessionPaint) window.__icuSessionPaint(); };
    skS.addEventListener('pointerdown', (e) => { dragS = true; try { skS.setPointerCapture(e.pointerId); } catch (err) {} atS(e); });
    skS.addEventListener('pointermove', (e) => { if (dragS) atS(e); });
    skS.addEventListener('pointerup', () => { dragS = false; });
    skS.addEventListener('pointercancel', () => { dragS = false; });
  }
  window.__icuSessionPaint = () => {
    const sg = segSpan(); if (!sg || !PLAY || !PLAY.now) return;
    const span = Math.max(0.1, sg.b - sg.a), el = Math.max(0, Math.min(span, PLAY.now() - sg.a));
    const f = document.getElementById('fill'); if (f) f.style.width = (el / span * 100) + '%';
    const c = document.getElementById('cur'); if (c) c.textContent = icuFmt(el);
    const tt = document.getElementById('tot'); if (tt) tt.textContent = icuFmt(span);
    const pb = document.getElementById('pp'); if (pb) pb.textContent = S.manualPaused ? '\u25B6' : '\u275A\u275A';
  };
  window.__icuSessionPaint();
  const n = document.getElementById('notes');
  if (S.startNotes && S.startNotes.length) { n.className = 'notes'; n.innerHTML = S.startNotes.map(t => `<p class="note">${t}</p>`).join(''); setTimeout(() => { if (n) n.style.opacity = '0'; }, 6000); }
  const rot = document.getElementById('rot');
  if (rot) setTimeout(() => { if (rot) rot.remove(); }, 5000);
}
// نافذة تأكيد جوّه التطبيق بدل confirm() بتاعة المتصفح
function appConfirm(msg, yes, no) {
  return new Promise(res => {
    const w = document.createElement('div'); w.className = 'appdlg';
    w.innerHTML = '<div class="appdlg-box" role="dialog" aria-modal="true"><p>' + esc(msg) + '</p><div class="appdlg-row"><button class="btn" id="adY">' + esc(yes || 'أيوه') + '</button><button class="btn alt" id="adN">' + esc(no || 'لأ، كمّل') + '</button></div></div>';
    document.body.appendChild(w);
    const done = v => { w.remove(); res(v); };
    w.querySelector('#adY').onclick = () => done(true);
    w.querySelector('#adN').onclick = () => done(false);
  });
}

function dots() { const els = document.querySelectorAll('#dots i'); els.forEach((e, k) => { e.className = k < S.i ? 'd' : k === S.i ? 'c' : ''; }); }

function next() {
  stopAllAudio();   // مفيش صوت من الخطوة اللي فاتت يكمل على الخطوة الجديدة
  S.i++;
  if (S.i >= SEGMENTS.length) return finish();
  dots();
  const seg = SEGMENTS[S.i];
  if (seg.t === 'explain') playExplain(seg);
  else if (seg.t === 'vpart') playPartVideo(seg);
  else if (seg.t === 'card') playCard(seg);
  else checkpoint(seg);
}

/* ---------- الدرس الرابع: الشرح كله من الفيديو المعتمد ---------- */
// بنحوّل كارت الشرح لجزء من الفيديو، ونشيل الكروت المكررة لنفس الجزء
function l4VideoSegments(segs, cards) {
  const seen = new Set(); const out = [];
  for (const s of segs) {
    if (s.t !== 'card') { out.push(s); continue; }
    const c = (cards || {})[s.id] || {};
    const sec = c.sec || s.sec;
    if (!sec || seen.has(sec)) continue;
    seen.add(sec);
    out.push({ t: 'vpart', sec: sec, id: s.id });
  }
  return out;
}

function playPartVideo(seg) {
  const parts = videoPartsOf('social-4');
  const v = document.getElementById('lv');
  if (!parts.length || !v) return next();
  const k = Math.max(0, SECTIONS.findIndex(x => x.id === seg.sec));
  const src = parts[Math.min(k, parts.length - 1)];
  S.mode = 'explain'; S.manualPaused = false; S.pausedByAtt = false; stopSpeak();
  showStage(true); hideOverlay();
  const nm = document.getElementById('segname'); if (nm) nm.textContent = (SEC[seg.sec] || {}).name || '';
  v.src = src;
  // شيم عشان مراقبة الانتباه تقدر توقّف الفيديو وترجّعه زي باقي الشرح
  PLAY = {
    pause: () => { try { v.pause(); } catch (e) {} },
    resume: () => { v.play().catch(() => {}); },
    stop: () => { try { v.pause(); } catch (e) {} },
    now: () => v.currentTime || 0,
    seek: (t) => { try { v.currentTime = t; } catch (e) {} },
    duration: () => v.duration || 0,
  };
  Attention.setCounting(S.rec.camera === 'on');
  const done = () => {
    v.removeEventListener('ended', done);
    Attention.setCounting(false); PLAY = null;
    if (S.monitor === false) return next();
    if (S.rec.camera !== 'on') return manualCheck(seg);
    next();
  };
  v.addEventListener('ended', done);
  v.play().catch(() => {});
}

/* ---------- كارت شرح مكتوب (للدرس اللي من غير فيديو) ---------- */
function playCard(seg) {
  S.mode = 'card'; stopSpeak(); PLAY = null;
  showStage(false); hideOverlay();
  const c = (CARDS || {})[seg.id] || { title: seg.name || '', lines: [] };
  panel(`<div class="cp cardstep">
    ${c.img ? `<img class="sectimg" src="${esc(c.img)}" alt="">` : ''}
    <h2>${esc(c.title || '')}</h2>
    <ul class="bullets">${(c.lines || []).map(l => `<li>${esc(l)}</li>`).join('')}</ul>
    <div class="row"><button class="btn" id="cnx">كمّل ◀</button><button class="btn alt small" id="cspk">${IC.spk(24)} اسمعها تاني</button></div>
  </div>`);
  const say = () => speak((c.title || '') + '. ' + (c.lines || []).join(' '));
  say();
  const sp = document.getElementById('cspk'); if (sp) sp.onclick = say;
  const b = document.getElementById('cnx');
  if (b) b.onclick = () => { stopSpeak(); next(); };
}

/* ---------- الشرح + مراقبة الانتباه ---------- */
function showStage(on) {
  const p = document.getElementById('player'), w = document.getElementById('panelwrap');
  if (p) p.style.display = on ? 'block' : 'none';
  if (w) w.style.display = on ? 'none' : 'block';
  document.body.classList.toggle('playing', !!on);
}

async function playExplain(seg, replay) {
  S.mode = 'explain'; S.manualPaused = false; S.pausedByAtt = false; stopSpeak();
  showStage(true); hideOverlay();
  const nm = document.getElementById('segname'); if (nm) nm.textContent = seg.name;
  Attention.setCounting(S.rec.camera === 'on');
  S.play = playRange(seg.a, seg.b, {
    onBlocked: () => showOverlay(IC.tap(), 'اضغط هنا عشان نكمّل', 'يلا', () => { hideOverlay(); if (PLAY) PLAY.resume(); }),
    onDone: () => {
      Attention.setCounting(false);
      if (S.monitor === false) return next();
      if (S.rec.camera !== 'on') return manualCheck(seg);
      next();
    },
  });
}

function manualCheck(seg) {
  const now = Date.now();
  if (S.lastConfirm === 0) S.lastConfirm = now;
  if (now - S.lastConfirm < 90000) return next();
  S.lastConfirm = now;
  S.mode = 'confirm';
  showOverlay(IC.hand(), 'لسه معايا؟', 'أيوه، معاك!', () => { hideOverlay(); S.rec.manualConfirms = (S.rec.manualConfirms || 0) + 1; next(); });
}

function togglePause() { if (!PLAY) return;
  if (S.mode !== 'explain' || !S.play) return;
  S.manualPaused = !S.manualPaused;
  if (S.manualPaused) { S.play.pause(); Attention.setCounting(false); }
  else { S.play.resume(); Attention.setCounting(S.rec.camera === 'on'); }
  const b = document.getElementById('pp'); if (b) b.textContent = S.manualPaused ? '▶' : '‖';
}

function showOverlay(emo, text, btn, fn, btn2, fn2) {
  const o = document.getElementById('ov'); if (!o) return;
  o.className = 'overlay'; o.style.display = 'flex';
  o.innerHTML = `<div class="emo">${emo}</div><div>${text}</div>
    <div class="row" style="justify-content:center">${btn ? `<button class="btn warn" id="ovb">${btn}</button>` : ''}${btn2 ? `<button class="btn alt" id="ovb2">${btn2}</button>` : ''}</div>`;
  if (btn) document.getElementById('ovb').onclick = fn;
  if (btn2) document.getElementById('ovb2').onclick = fn2;
}
function hideOverlay() { const o = document.getElementById('ov'); if (o) { o.style.display = 'none'; o.className = 'overlay'; } }

const REASON = {
  absent: [IC.search(), 'إنت فين؟ ارجع قدام الشاشة وأنا هكمّل.'],
  away: [IC.eye(), 'بص عليّا وأنا هكمّل.'],
  closed: [IC.moon(), 'فوق شوية وأنا هكمّل.'],
};
let awayTimer = null;
function sayAway(reason) {
  if (!monitorOn()) return;
  const line = reason === 'absent'
    ? 'إنت فين؟ تعالى قدام الشاشة عشان نكمّل الدرس.'
    : reason === 'closed'
      ? 'افتح عينيك وبص على الشاشة عشان نكمّل.'
      : 'بص عليّا على الشاشة عشان نكمّل الدرس.';
  speak(line);
  clearInterval(awayTimer);
  awayTimer = setInterval(() => {
    if (!S || S.mode !== 'explain' || !S.pausedByAtt) { clearInterval(awayTimer); awayTimer = null; return; }
    speak(line);
  }, 13000);
}
function stopAway() { clearInterval(awayTimer); awayTimer = null; stopSpeak(); }

function onAttention(e) {
  if (!S) return;
  if (!monitorOn()) return;
  $cam.classList.toggle('warn', !e.attentive || !!e.soft);
  if (S.mode !== 'explain' || S.manualPaused || !S.play) return;
  if (!e.attentive && !S.pausedByAtt) {
    S.pausedByAtt = true; S.play.pause();
    const r = REASON[e.reason] || REASON.away; showOverlay(r[0], r[1]);
    sayAway(e.reason);
  } else if (e.attentive && S.pausedByAtt) {
    S.pausedByAtt = false; hideOverlay(); stopAway(); S.play.resume();
  }
}

/* ---------- نقاط التوقّف ---------- */
function panel(html) {
  stopAllAudio();
  showStage(false);
  const p = document.getElementById('panel');
  if (p) { p.innerHTML = html; window.scrollTo(0, 0); }
  return p;
}
function record(entry) { S.rec.checkpoints.push(entry); }
function teacherSays(text) { return `<div class="teacher"><div class="face">${IC.teacher(84)}</div><div class="bubble">${text}</div></div>`; }

// زر «رجوع» في صفحات نقاط التوقّف والأسئلة: يرجّعها للخطوة اللي قبلها في الدرس
function stepBackHTML() { return '<button class="btn alt small" id="pstep" aria-label="رجوع للخطوة اللي قبلها">▶ رجوع</button>'; }
function prevStep() {
  if (!S || S.i <= 0) return;
  stopSpeak(); Meter.stop();
  S.i -= 2;            // next() بيزوّد واحد، فالنتيجة إننا نرسم الجزء اللي قبله
  next();
}
function wireStepBack() { const b = document.getElementById('pstep'); if (b) b.onclick = prevStep; }

function checkpoint(seg) {
  S.mode = 'checkpoint'; hideOverlay(); stopAway();
  if (S.play) S.play.stop();
  if (seg.t === 'mic') micCheckpoint(seg);
  else quizCheckpoint(seg);
}

// التغذية الراجعة بتتنطق بصوت مسجّل بس. مفيش تسجيل = بتتكتب على الشاشة وخلاص،
// عشان ما نسمعش صوت الجهاز بالفصحى في أي تمرين.
function speakFb(t) {
  const txt = String(t == null ? '' : t).trim();
  if (!txt) return { ok: false, reason: 'empty' };
  if (hasClip(txt)) return speak(txt);
  stopSpeak();
  return { ok: false, reason: 'noclip' };
}
function feedback(p, text) {
  p.insertAdjacentHTML('beforeend', `<div class="fb">${teacherSays(esc(text))}<div class="row" style="margin-top:12px"><button class="btn" id="nx">كمّل ◀</button></div></div>`);
  document.getElementById('nx').onclick = () => { stopSpeak(); next(); };
  document.getElementById('nx').scrollIntoView({ block: 'end', behavior: 'smooth' });
  speakFb(text);
}

/* ---------- الميكروفون ----------
   التعرف على الكلام بيبدأ فورًا جوه الضغطة نفسها (من غير ما نفتح الميكروفون لوحدنا،
   لأن فتح ستريم تاني في نفس اللحظة بيخلي التعرف يفشل بـ audio-capture على أندرويد).
   ولو التعرف مش متاح أو فشل، بنسجل صوتها على الجهاز ونسمعه لها ونخليها تأكد اللي قالته. */
function micCheckpoint(seg) {
  const def = MIC[seg.id];
  S.mode = 'checkpoint';
  const micSay = () => (isEnPrimary() && def.sayEn) ? def.sayEn : def.say;
  window.__recLang = isEnPrimary() ? 'en-US' : 'ar-EG';
  const p = panel(`
    <div class="cp">
      <div class="cprow">${stepBackHTML()}</div>
      <div class="qrow"><button class="icobtn" id="replay" aria-label="أعد السؤال">${IC.spk(34)}</button>
        ${qlineHTML({ en: def.sayEn, text: def.say })}</div>
      ${isEnPrimary() ? '<p class="note enans">جاوب بالإنجليزي</p>' : ''}
      <div id="area"></div>
    </div>`);
  wireStepBack();
  document.getElementById('replay').onclick = () => speak(micSay());
  speak(micSay());
  const area = document.getElementById('area');
  let tries = 0;

  const finishWith = (ok, via, answer) => {
    record({ id: seg.id, type: 'mic', via, prompt: def.say, answer: answer || '', correct: ok, solved: ok, right: def.options[def.right], sec: def.sec });
    feedback(p, (ok ? def.ok : def.no));
  };

  const tapOptions = (why) => {
    area.innerHTML = `${why ? `<p class="note">${why}</p>` : ''}
      <div class="opts">${def.options.map((o, k) => `<button class="opt" data-k="${k}">${optHTML(o, (def.optionsEn || [])[k])}</button>`).join('')}</div>
      ${S.rec.mic === 'on' ? `<div class="row" style="margin-top:12px"><button class="btn alt small" id="trymic">${IC.mic(24)} أجاوب بصوتي</button></div>` : ''}`;
    const btns = [...area.querySelectorAll('.opt')];
    btns.forEach(b => b.onclick = () => {
      const k = Number(b.dataset.k); const ok = k === def.right;
      btns.forEach(x => x.disabled = true);
      b.classList.add(ok ? 'right' : 'wrong'); if (!ok) btns[def.right].classList.add('right');
      finishWith(ok, 'tap', ok ? '' : def.options[k]);
    });
    const tm = document.getElementById('trymic');
    if (tm) tm.onclick = () => idle();
  };

  const errBox = (errName) => {
    const msg = MIC_ERR[errName] || 'حصلت مشكلة في الميكروفون. جرب تاني.';
    area.innerHTML = `<p class="err">${esc(msg)}</p>
      <div class="row" style="justify-content:center">
        <button class="btn" id="again">${IC.mic(24)} جرب تاني</button>
        <button class="btn alt" id="recme">${IC.spk(24)} سجّلي صوتك وأنا أسمعه</button>
        <button class="btn alt" id="bytap">أجاوب بالضغط</button>
      </div>`;
    document.getElementById('again').onclick = () => startListening();
    document.getElementById('recme').onclick = () => recordFallback('');
    document.getElementById('bytap').onclick = () => tapOptions('');
  };

  const idle = () => {
    area.innerHTML = `<div class="microw"><button class="mic" id="mic" aria-label="ميكروفون">${IC.mic(72)}</button></div>`;
    document.getElementById('mic').onclick = () => startListening();
  };

  // مفيش تسليم غير بزر: بعد ما تدوس «خلصت» بنعرض اللي اتسمع، وهي تدوس «ابعت الإجابة»
  const handle = (r) => {
    tries++;
    const raw = String(r.text || '').replace(/\s+/g, ' ').trim();
    if (r.err) S.rec.speechErr = r.err;
    if (r.err === 'not-allowed' || r.err === 'service-not-allowed') { S.rec.mic = 'off'; return errBox('NotAllowedError'); }
    if (r.err === 'network') return errBox('network');
    if (r.err === 'language-not-supported') return errBox('lang');
    if (r.err === 'audio-capture') return errBox('NotReadableError');
    if (r.err === 'unsupported') { S.rec.mic = 'off'; return errBox('unsupported'); }
    if (!raw) {
      S.rec.speechErr = r.err || 'no-speech';
      area.innerHTML = `<p class="micstate">مسمعتش حاجة… جرب تاني</p>
        <div class="row" style="justify-content:center">
          <button class="btn" id="again2">${IC.mic(24)} جرب تاني</button>
          <button class="btn alt" id="bytap2">أجاوب بالضغط</button>
        </div>`;
      document.getElementById('again2').onclick = () => startListening();
      document.getElementById('bytap2').onclick = () => tapOptions('');
      return;
    }
    area.innerHTML = `<p class="note">دي إجابتك بصوتك:</p>
      <p class="micstate">«${esc(raw)}»</p>
      <div class="row" style="justify-content:center">
        <button class="btn" id="sendans">${IC.mic(24)} ابعت الإجابة</button>
        <button class="btn alt" id="again3">جرب تاني</button>
        <button class="btn alt" id="bytap3">أجاوب بالضغط</button>
      </div>`;
    document.getElementById('sendans').onclick = () => judge(raw);
    document.getElementById('again3').onclick = () => startListening();
    document.getElementById('bytap3').onclick = () => tapOptions('');
  };

  const judge = (raw) => {
    const t = norm(raw);
    const res = t ? def.judge(t) : 'unclear';
    if (res === 'unclear') { S.rec.speechErr = 'unclear'; return recordFallback('مش عارف أفهم الكلمة. خلّينا نسمع صوتك انت.'); }
    if (res === 'open' && def.open) {
      record({ id: seg.id, type: 'mic', via: 'voice', prompt: def.say, answer: raw, correct: null, solved: true, right: def.options[def.right], open: true, sec: def.sec });
      return feedback(p, ('شكراً إنك جاوبت بصوتك! ' + def.ok));
    }
    const ok = res === 'right';
    record({ id: seg.id, type: 'mic', via: 'voice', prompt: def.say, answer: raw, correct: ok, solved: ok, right: def.options[def.right], sec: def.sec });
    feedback(p, (ok ? def.ok : def.no));
  };

  // التعرف يبدأ جوه الضغطة نفسها
  const startListening = () => {
    stopSpeak();
    if (!micSupported()) { S.rec.mic = 'off'; S.rec.speechErr = 'unsupported'; return errBox('unsupported'); }
    area.innerHTML = `<div class="microw"><button class="mic on" id="mic2" aria-label="بسمعك">${IC.mic(72)}</button></div>
      <div class="lvl anim" id="lvl"><i></i></div>
      <p class="live" id="live">بسمعك… اتكلم</p>
      <div class="row" style="justify-content:center"><button class="btn small" id="stopme">خلصت ✔</button></div>`;
    const rec = recognize({ lang: isEnPrimary() ? 'en-US' : 'ar-EG', hold: true, ms: 60000, onInterim: (t) => { const l = document.getElementById('live'); if (l) l.textContent = t ? ('بسمعك: ' + t) : 'بسمعك… اتكلم'; } });
    const st = document.getElementById('stopme'); if (st) st.onclick = () => rec.ctl.stop();
    rec.promise.then(handle);
  };

  // بديل يعمل دايمًا: نسجّل صوتها على الجهاز، نسمّعه لها، وهي تأكد اللي قالته
  const recordFallback = async (why) => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      return tapOptions(why || 'التسجيل مش متاح هنا، فجاوب بالضغط.');
    }
    area.innerHTML = `${why ? `<p class="note">${why}</p>` : ''}
      <p class="micstate">بسجّل صوتك… اتكلمي</p>
      <div class="lvl" id="lvl"><i></i></div>
      <div class="row" style="justify-content:center"><button class="btn small" id="stoprec">خلصت ✔</button></div>`;
    const open = await MicEngine.open();
    if (!open.ok) return errBox(open.err);
    MicEngine.attach(document.getElementById('lvl'));
    let mr, chunks = [];
    try { mr = new MediaRecorder(MicEngine.stream); } catch (e) { MicEngine.release(); return tapOptions('التسجيل مش متاح هنا، فجاوب بالضغط.'); }
    mr.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
    const stopped = new Promise(res => { mr.onstop = () => res(); });
    mr.start();
    const timer = setTimeout(() => { try { mr.stop(); } catch (e) {} }, 12000);
    const sb = document.getElementById('stoprec');
    if (sb) sb.onclick = () => { clearTimeout(timer); try { mr.stop(); } catch (e) {} };
    await stopped; clearTimeout(timer); MicEngine.release();
    if (!chunks.length) return tapOptions('مفيش صوت اتسجل. جاوب بالضغط.');
    const url = URL.createObjectURL(new Blob(chunks, { type: chunks[0].type || 'audio/webm' }));
    area.innerHTML = `${why ? `<p class="note">${why}</p>` : ''}
      <audio id="pb" controls autoplay src="${url}" style="width:100%"></audio>
      <p class="micstate">دي إجابتك بصوتك. اختار اللي قلته:</p>
      <div class="opts">${def.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
    const btns = [...area.querySelectorAll('.opt')];
    btns.forEach(b => b.onclick = () => {
      const k = Number(b.dataset.k); const ok = k === def.right;
      btns.forEach(x => x.disabled = true);
      b.classList.add(ok ? 'right' : 'wrong'); if (!ok) btns[def.right].classList.add('right');
      finishWith(ok, 'recorded', ok ? '' : def.options[k]);
    });
  };

  if (S.rec.mic === 'on' && micSupported()) idle();
  else tapOptions(S.rec.mic === 'on' ? '' : 'الميكروفون مش شغّال، فجاوب بالضغط.');
}

/* ---------- أسئلة الفهم ---------- */
function quizCheckpoint(seg) {
  const q = Q[seg.id];
  const p = panel(`<div class="cp"><div class="cprow">${stepBackHTML()}${seg.final ? '<span class="tag">اختبار الفهم</span>' : ''}</div>
    <div class="qrow"><button class="icobtn" id="replay" aria-label="أعد السؤال">${IC.spk(34)}</button>
      ${qlineHTML(q)}</div>
    ${q.pin ? mapSvg(q.pin) : ''}<div id="qa"></div><div id="fb"></div></div>`);
  wireStepBack();
  document.getElementById('replay').onclick = () => speak(qSay(q));
  speak(qSay(q));
  runQuestion(q, document.getElementById('qa'), document.getElementById('fb'), (res) => {
    record({ id: q.id, type: 'quiz', prompt: q.text, answer: res.wrong.join(' / '), correct: res.correct, solved: res.solved, right: res.rightText, sec: QSEC[q.id] });
    document.getElementById('fb').insertAdjacentHTML('beforeend', `<div class="row" style="margin-top:12px"><button class="btn" id="nx">كمّل ◀</button></div>`);
    document.getElementById('nx').onclick = () => { stopSpeak(); next(); };
    document.getElementById('nx').scrollIntoView({ block: 'end', behavior: 'smooth' });
  });
}

// سطر السؤال: لو فيه نسخة إنجليزية (زي درس العلوم) بتظهر فوق العربي بخط أصغر
// درس العلوم لغته الأساسية إنجليزي (زي الكتاب)، والعربي مساعدة صغيرة تحته
function isEnPrimary() { return !!(CUR && CUR.primary === 'en'); }
function isLatin(t) { const s = String(t || ''); const la = (s.match(/[A-Za-z]/g) || []).length; const ar = (s.match(/[\u0600-\u06FF]/g) || []).length; return la > ar; }
function qSay(q) { return (isEnPrimary() && q && q.en) ? q.en : ((q && (q.say || q.text)) || ''); }
function bookSay(item) { return (isEnPrimary() && item && item.en) ? item.en : ((item && (item.say || item.q)) || ''); }
function defSay(d) { return (isEnPrimary() && d && d.defEn) ? d.defEn : ((d && d.term ? d.term + '. ' : '') + (d && d.def ? d.def : '')); }
function defHtml(d) {
  if (isEnPrimary() && d && d.defEn) return `<div class="defbox"><p class="defen">${esc(d.defEn)}</p><p class="arhelp">${esc(d.def)}</p></div>`;
  return `<p>${esc((d && d.def) || '')}</p>`;
}
function qlineHTML(q) {
  if (!q) return '';
  if (isEnPrimary() && q.en) return `<div class="qwrap"><div class="qline main">${esc(q.en)}</div>${q.text ? `<div class="qline arhelp">${esc(q.text)}</div>` : ''}</div>`;
  return `<div class="qwrap">` + (q.en ? `<div class="qline en">${esc(q.en)}</div>` : '') + `<div class="qline">${esc(q.text)}</div></div>`;
}
// الاختيار: العربي وتحته الإنجليزي، أو العكس في درس العلوم
function optHTML(o, en) {
  if (isEnPrimary() && en) return `<span class="omain">${esc(en)}</span><span class="arhelp">${esc(o)}</span>`;
  return esc(o) + (en ? `<span class="en">${esc(en)}</span>` : '');
}

// مفتاح الإجابة الصح: بعض الدروس مكتوبة بـ answer (رقم أو أرقام) وبعضها بـ right
function choiceKey(q) { if (!q) return -1; if (typeof q.answer === 'number') return q.answer; if (typeof q.right === 'number') return q.right; return -1; }
// سبب الإجابة: why لو موجود، وإلا التلميح، عشان ما يظهرش «undefined» على الشاشة
function qReason(q) { const t = String((q && (q.why || q.hint)) || ''); return t === 'undefined' ? '' : t; }
// نسخة السؤال بترتيب اختيارات مخلوط، عشان الإجابة الصح ما تبقاش دايمًا الأول
function prepQ(q) {
  if (!q || q.kind !== 'choice' || !q.options || q.options.length < 2) return q;
  const key = choiceKey(q); if (key < 0 || key >= q.options.length) return q;
  const idx = q.options.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
  const out = Object.assign({}, q);
  out.options = idx.map(i => q.options[i]);
  if (q.optionsEn) out.optionsEn = idx.map(i => q.optionsEn[i]);
  out.answer = idx.indexOf(key);
  delete out.right;
  return out;
}

function runQuestion(q, qa, fb, done) {
  let attempts = 0; const wrong = [];
  let answered = false;
  const t0 = Date.now();
  // ممنوع إجابة تظهر من غير ضغطة حقيقية، وممنوع ضغطة من الشاشة اللي فاتت تعدّي
  const fresh = () => !answered && (Date.now() - t0) > 250;
  const hint = () => { if (answered) return; fb.innerHTML = q.hint ? `<p class="note">تلميح: ${esc(q.hint)}</p>` : ''; fb.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
  const reveal = (ok, answerText, rightText) => {
    if (answered) return; answered = true;
    const why = qReason(q);
    fb.innerHTML = `<div>${teacherSays((ok ? 'برافو! ' : 'مفيش مشكلة، خلّينا نفهمها سوا. ') + esc(why))}</div>`;
    speakFb(((ok ? 'برافو! ' : 'مفيش مشكلة. ') + why));
    fb.scrollIntoView({ block: 'center', behavior: 'smooth' });
    done({ correct: ok && attempts === 0, solved: ok, answer: answerText, rightText, wrong });
  };
  if (q.kind === 'choice') {
    // السؤال بس اللي بيتقرا. الاختيارات بتتقرا بالعين، مش بالصوت.
    qa.innerHTML = `<div class="opts">${q.options.map((o, k) => `<button class="opt" data-k="${k}">${optHTML(o, (q.optionsEn || [])[k])}</button>`).join('')}</div>`;
    const btns = [...qa.querySelectorAll('.opt')];
    const key = choiceKey(q);
    btns.forEach(b => b.onclick = () => {
      if (!fresh()) return;
      const k = Number(b.dataset.k);
      if (k === key) { btns.forEach(x => x.disabled = true); b.classList.add('right'); reveal(true, q.options[k], q.options[key]); }
      else { attempts++; wrong.push(q.options[k]); b.classList.add('wrong'); b.disabled = true; if (attempts >= 2) { btns.forEach(x => x.disabled = true); if (btns[key]) btns[key].classList.add('right'); reveal(false, wrong.join(' / '), q.options[key] || ''); } else hint(); }
    });
  } else if (q.kind === 'multi') {
    const sel = new Set();
    qa.innerHTML = `<div class="opts">${q.options.map((o, k) => `<button class="opt" data-k="${k}">${optHTML(o, (q.optionsEn || [])[k])}</button>`).join('')}</div><div class="row" style="margin-top:14px"><button class="btn" id="chk">تأكدي ✔</button></div>`;
    const btns = [...qa.querySelectorAll('.opt')];
    btns.forEach(b => b.onclick = () => { if (!fresh()) return; const k = Number(b.dataset.k); sel.has(k) ? sel.delete(k) : sel.add(k); b.classList.toggle('sel', sel.has(k)); });
    document.getElementById('chk').onclick = () => {
      if (!fresh()) return;
      const ans = new Set(q.answer); const ok = sel.size === ans.size && [...sel].every(k => ans.has(k));
      const picked = [...sel].map(k => q.options[k]).join(' + ');
      const rightText = q.answer.map(k => q.options[k]).join(' + ');
      if (ok) { btns.forEach(x => x.disabled = true); btns.forEach((x, k) => ans.has(k) && x.classList.add('right')); document.getElementById('chk').disabled = true; reveal(true, picked, rightText); }
      else { attempts++; wrong.push(picked || '(ولا حاجة)'); if (attempts >= 2) { btns.forEach(x => x.disabled = true); btns.forEach((x, k) => { x.classList.remove('sel'); if (ans.has(k)) x.classList.add('right'); }); document.getElementById('chk').disabled = true; reveal(false, wrong.join(' / '), rightText); } else hint(); }
    };
  } else if (q.kind === 'order') {
    const idx = q.items.map((_, k) => k).sort((a, b) => ((a * 7 + 3) % 5) - ((b * 7 + 3) % 5) || a - b); // ترتيب مخلوط ثابت
    let seq = [];
    const draw = () => {
      qa.innerHTML = `<p>اضغط على الخطوات بالترتيب:</p><div class="opts">${seq.map((k, n) => `<div class="opt right" style="border-style:dashed">${AR(n + 1)}. ${optHTML(q.items[k], (q.itemsEn || [])[k])}</div>`).join('')}</div>
        <div class="opts" style="margin-top:14px">${idx.filter(k => !seq.includes(k)).map(k => `<button class="opt" data-k="${k}">${optHTML(q.items[k], (q.itemsEn || [])[k])}</button>`).join('')}</div>
        <div class="row" style="margin-top:12px"><button class="btn alt small" id="clr">ابدأ من جديد</button></div>`;
      qa.querySelectorAll('button.opt').forEach(b => b.onclick = () => { if (!fresh()) return; seq.push(Number(b.dataset.k)); if (seq.length === q.items.length) check(); else draw(); });
      document.getElementById('clr').onclick = () => { seq = []; draw(); };
    };
    const check = () => {
      const ok = seq.every((k, n) => k === n); const rightText = q.items.map((t, n) => `${AR(n + 1)}. ${t}`).join(' ← ');
      if (ok) { draw(); qa.querySelectorAll('button').forEach(b => b.disabled = true); reveal(true, 'ترتيب صحيح', rightText); }
      else { attempts++; wrong.push(seq.map(k => AR(k + 1)).join('')); if (attempts >= 2) { seq = q.items.map((_, k) => k); draw(); qa.querySelectorAll('button').forEach(b => b.disabled = true); reveal(false, wrong.join(' / '), rightText); } else { seq = []; draw(); hint(); } }
    };
    draw();
  }
}

/* ---------- النهاية ---------- */
function finish() {
  clearInterval(PLAYTICK); Attention.setCounting(false); stopSpeak();
  const st = Attention.stats;
  S.rec.attention = { good: st.good, total: st.total, pauses: st.pauses };
  S.rec.finished = true;
  if (!S.rec.endDate) S.rec.endDate = Date.now();
  const l = store().lessons[S.lessonId] || (store().lessons[S.lessonId] = { status: 'part', sessions: [] });
  l.status = 'done'; l.sessions.push(S.rec); l.sessions = l.sessions.slice(-8); saveStore();
  syncPush();
  const cps = S.rec.checkpoints; const bad = cps.filter(c => c.correct === false);
  const topic = bad.length
    ? `<div class="card"><h3>نراجعها سوا بالصور</h3>${bad.map(c => `<div class="revrow">${c.sec && SEC[c.sec] ? `<img src="${SEC[c.sec].img}" alt="">` : ''}<div><p>${esc(c.prompt)}</p><p class="ok">${esc(c.right)}</p></div></div>`).join('')}</div>`
    : '<p class="ok">جاوبت على كل الأسئلة كويس. ممتاز!</p>';
  const gallery = L3.teaching.map(t => `<div class="card"><h3>${esc(t.heading)}</h3><img class="imgc" src="${t.img}" alt="${esc(t.alt)}"><ul>${t.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
  endSession(false);
  h(`<div class="card" style="text-align:center"><div>${IC.star(110)}</div><h1>برافو! خلّصت الدرس</h1></div>
  ${topic}
  <div class="row" style="justify-content:center;margin:14px 0"><button class="btn" id="tests">اختبارات وأسئلة الكتاب</button><button class="btn alt" id="rev2">أجزاء الدرس بالصور</button><button class="btn alt" id="defs2">حفظ التعريفات</button><button class="btn alt" id="backlesson">رجوع للدرس ↩</button><button class="btn alt" id="home">الصفحة الرئيسية</button></div>
  <div id="gal" style="display:none;margin-top:16px" class="grid">${gallery}</div>`);
  document.getElementById('home').onclick = home;
  const bl = document.getElementById('backlesson');
  if (bl) bl.onclick = () => intro(CUR.id);
  document.getElementById('defs2').onclick = () => defsHome();
  document.getElementById('tests').onclick = () => testsHome();
  document.getElementById('rev2').onclick = () => reviewPage();
  speakFb('برافو! خلّصت الدرس.');
}

function endSession(abandon) {
  document.body.classList.remove('vidmode');
  clearInterval(PLAYTICK); stopAway(); stopSpeak();
  if (PLAY && PLAY.stop) PLAY.stop();
  Attention.setCounting(false); Attention.stop(); $cam.classList.remove('show', 'warn');
  MicEngine.release();
  if (S && abandon && S.rec && !S.rec.finished && S.i > 0) {
    const l = store().lessons[S.lessonId] || (store().lessons[S.lessonId] = { status: 'part', sessions: [] });
    if (l.status !== 'done') l.status = 'part';
    const st = Attention.stats; S.rec.attention = { good: st.good, total: st.total, pauses: st.pauses };
    l.sessions.push(S.rec); l.sessions = l.sessions.slice(-8); saveStore();
  syncPush();
  }
  S = null;
  document.body.classList.remove('playing');
}

/* ---------- حفظ التعريفات ---------- */
let DEFS = (L3.defs || []).slice();

// مقياس صوت الميكروفون (على الجهاز، بدون تسجيل)
const Meter = {
  stream: null, ctx: null, an: null, raf: 0, el: null,
  async start(el) {
    this.el = el;
    if (this.ctx) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.an = this.ctx.createAnalyser(); this.an.fftSize = 1024;
      this.ctx.createMediaStreamSource(this.stream).connect(this.an);
      const buf = new Uint8Array(this.an.fftSize);
      const loop = () => {
        this.an.getByteTimeDomainData(buf);
        let s = 0; for (let i = 0; i < buf.length; i++) { const v = (buf[i] - 128) / 128; s += v * v; }
        this.paint(Math.min(1, Math.sqrt(s / buf.length) * 7));
        this.raf = requestAnimationFrame(loop);
      };
      loop();
    } catch (e) { this.ctx = null; }
  },
  paint(lvl) {
    const el = this.el; if (!el || !el.isConnected) return;
    const bar = el.querySelector('i'); if (!bar) return;
    bar.style.width = (3 + lvl * 97).toFixed(1) + '%';
    el.classList.toggle('loud', lvl > 0.05);
  },
  stop() {
    if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0;
    if (this.stream) { this.stream.getTracks().forEach(t => t.stop()); this.stream = null; }
    if (this.ctx) { try { this.ctx.close(); } catch (e) {} this.ctx = null; this.an = null; }
  }
};

// تعرّف كلام طويل: بيكتب اللي بتقوله وهو بيتكلم، وما بيقفلش غير لما تسكت
// بيدوّر على العربي بأكتر من صيغة (ar-EG بعدين ar)، ولو أندرويد قفل التعرّف لوحده بيرجع يسمع تاني
function listenLong(ms, ctl, onText, onState, opts) {
  const SIL = (opts && typeof opts.silenceMs === 'number') ? opts.silenceMs : 3200;
  return new Promise(res => {
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) return res({ err: 'unsupported', text: '', lang: '' });
    const RL = window.__recLang || '';
    const LANGS = RL ? [RL].concat(RL === 'en-US' ? ['en-GB', 'ar-EG', 'ar'] : ['ar']) : ['ar-EG', 'ar'];
    let li = 0, r = null, fin = false, stopping = false;
    let finalText = '', sess = '', heard = false, restarts = 0;
    let sil = null, capTo = null;
    const full = () => (finalText + ' ' + sess).replace(/\s+/g, ' ').trim();
    const state = (st) => { if (onState) { try { onState(st); } catch (e) {} } };
    const report = () => { if (onText) { try { onText(full()); } catch (e) {} } };
    const finish = (err) => {
      if (fin) return; fin = true;
      clearTimeout(sil); clearTimeout(capTo);
      try { if (r) { r.onresult = null; r.onerror = null; r.onend = null; r.abort(); } } catch (e) {}
      res({ err: err || '', text: full(), lang: (r && r.lang) || '' });
    };
    const stopIt = () => { stopping = true; try { if (r) r.stop(); } catch (e) {} setTimeout(() => finish(''), 900); };
    const armSilence = () => {
      clearTimeout(sil);
      if (!SIL) return;   // مفيش إيقاف تلقائي بالسكوت: التسجيل بيقف بزرار «خلصت» بس
      sil = setTimeout(() => { if (!fin) { state('silence'); stopIt(); } }, SIL);
    };
    const start = () => {
      if (fin) return;
      if (heard && sess) { finalText = full(); sess = ''; }
      try { r = new R(); } catch (e) { return finish('unsupported'); }
      stopping = false;
      r.lang = LANGS[li];
      r.maxAlternatives = 1;
      r.interimResults = true;
      r.continuous = true;
      r.onstart = () => state('listening');
      r.onresult = (e) => {
        // بنقرا كل نتايج الجلسة من الأول: أندرويد ساعات بيستبدل النص الوسيط،
        // فلو حسبنا على resultIndex بس ممكن نضيّع كلام قالته
        let cur = '';
        const rs = e.results || [];
        for (let i = 0; i < rs.length; i++) {
          const x = rs[i];
          if (x && x[0] && x[0].transcript) cur += ' ' + x[0].transcript;
        }
        sess = cur.replace(/\s+/g, ' ').trim();
        if (full()) { heard = true; armSilence(); }
        report();
      };
      r.onerror = (e) => {
        const code = (e && e.error) || 'error';
        if (code === 'language-not-supported' && li + 1 < LANGS.length) { li++; setTimeout(start, 150); return; }
        if (code === 'no-speech' || code === 'aborted') {
          if (heard) { setTimeout(() => finish(''), 700); return; }
          if (restarts < 5) { restarts++; state('again'); setTimeout(start, 350); return; }
          return finish('no-speech');
        }
        finish(code);
      };
      r.onend = () => {
        if (fin) return;
        if (stopping) { setTimeout(() => finish(''), 600); return; }
        // أندرويد بيسيب التعرّف لوحده بعد أول جملة: نرجّعه يسمع بدل ما نقفل
        if (restarts < 80) { restarts++; setTimeout(() => { if (!fin) start(); }, 220); }
        else finish('');
      };
      try { r.start(); } catch (e) { return finish('start'); }
      clearTimeout(capTo);
      if (ms > 0) capTo = setTimeout(() => { if (!fin) { state('timeout'); stopIt(); } }, ms);
    };
    if (ctl) ctl.stop = stopIt;
    state('start');
    start();
  });
}

const DEF_LESSON = 'social-3';
function defStore() { const s = store(); if (!s.defs) s.defs = {}; return s.defs; }
// بيرجّع تعريفات الدرس من الأول (مفيش ✔ راجعتها)، ويسيب نسخة قديمة محفوظة
// بيرجّع تعريف واحد بس من الأول (بيمسح علامة ✔ بتاعته)
function clearDef(term) {
  const s = store();
  if (!s.defs || !s.defs[term]) return false;
  s.defsOld = (s.defsOld || []).concat([{ term: term, rec: s.defs[term] }]);
  delete s.defs[term];
  saveStore();
  return true;
}
function clearDefs() {
  const s = store();
  if (s.defs && Object.keys(s.defs).length) { s.defsOld = (s.defsOld || []).concat([s.defs]); }
  s.defs = {};
  saveStore();
}
function saveDef(term, rec) { defStore()[term] = rec; saveStore(); }
function clearDefsFor(list) { const ds = defStore(); (list || []).forEach(d => { delete ds[d.term]; }); saveStore(); }
let DEFMIC = micSupported() ? 'on' : 'off';

function defScreen(html, onExit) {
  stopSpeak();
  h(`<div class="top"><h3>${esc(CUR.short)} · حفظ التعريفات</h3><button class="btn alt small" id="dq">رجوع ↩</button></div>${html}`);
  const b = document.getElementById('dq');
  if (b) b.onclick = () => { Meter.stop(); (onExit || defsHome)(); };
  const hb = document.getElementById('dhome');
  if (hb) hb.onclick = () => { Meter.stop(); home(); };
}

function defsHome() {
  remember('defsHome');
  endSession(true); Meter.stop(); stopSpeak();
  const ds = defStore();
  const done = DEFS.filter(d => ds[d.term]).length;
  defScreen(`
  <div class="card">${teacherSays('هقولك على الكلمة، وإنت تقول التعريف بصوتك. ده مش امتحان: مفيش درجات ومفيش غلط، إحنا بنحفظ مع بعض.')}
    <p class="note">راجعت ${AR(done)} من ${AR(DEFS.length)} تعريف.</p>
    <div class="row" style="margin-top:12px"><button class="btn" id="start">يلا نبدأ ◀</button></div>
    ${done ? `<p class="note" style="margin-top:14px">إرجاع تعريفات الدرس ده من الأول: العلامات ✔ وعدد اللي راجعته بيرجع صفر، وتبدأ التعريفات من أولها.</p>
      <p><button class="btn alt small" id="cleardefs">إرجاع تعريفات الدرس ده من الأول</button></p>` : ''}
  </div>
  <div class="grid">${DEFS.map((d, k) => {
    const r = ds[d.term];
    return `<div class="chipbox"><button class="tile defchip" data-k="${k}"><h3>${esc(d.term)}</h3><span class="tag ${r ? 'done' : ''}">${r ? '✔ راجعتها' : 'لسه'}</span></button>
      ${r ? `<button class="btn alt small chipreset" data-cd="${esc(d.term)}">إرجاع التعريف ده من الأول</button>` : ''}</div>`;
  }).join('')}</div>`, () => intro(CUR.id));
  const first = DEFS.findIndex(d => !ds[d.term]);
  document.getElementById('start').onclick = () => defCard(first < 0 ? 0 : first);
  const cd = document.getElementById('cleardefs');
  if (cd) {
    let armed = 0;
    cd.onclick = () => {
      if (Date.now() - armed < 6000) { clearDefs(); defsHome(); return; }
      armed = Date.now();
      cd.textContent = 'اضغط تاني للتأكيد ✔';
      setTimeout(() => { const b2 = document.getElementById('cleardefs'); if (b2) b2.textContent = 'إرجاع تعريفات الدرس ده من الأول'; }, 6000);
    };
  }
  document.querySelectorAll('[data-k]').forEach(b => b.onclick = () => defCard(Number(b.dataset.k)));
  document.querySelectorAll('[data-cd]').forEach(b => {
    armable(b, 'إرجاع التعريف ده من الأول', () => { clearDef(b.dataset.cd); defsHome(); });
  });
}

// مقارنة كلمة بكلمة بين اللي قالته والصح
/* ---------- مطابقة التعريف بالمعنى، مش بالحرف ----------
   الهدف: نحكم إذا كانت المعاني الأساسية للتعريف وصلت ولا لأ.
   مفيش شطب لكلمات ولا «غلط» على كلمة. بنقولها: الحتة دي وصلت، والحتة دي لسه. */
const AR_STOP = new Set(('من في علي على عن الي اللي هو هي مع او و ثم ان انه انها كل بعض بين عند قد لان لكن ما لا مش دي ده هذا هذه ذلك التي الذي مثل زي ال انت انت انا احنا هم بي به لها له فيه فيها بيه بها بيها عليهم منها ليها ولها وله وهو وهي وكذلك كذلك جدا ايضا كمان عشان وعشان كده كدا بتاع بتاعت حاجه حاجة اي أي اللي').split(' ').filter(Boolean));
const AR_NUM = { 'الف': '1000', 'الفين': '2000', 'مئه': '100', 'ميه': '100', 'مائه': '100', 'مليون': '1000000', 'متر': 'متر', 'كيلو': 'كيلو' };
const AR_SYN = [
  ['ارتفاع', 'مرتفع', 'عاليه', 'عالي', 'عليا', 'مرتفعه', 'علا', 'يرتفع', 'ارتفاعها'],
  ['قمه', 'قمتها', 'قنها', 'راس', 'قمة'],
  ['جوانب', 'جوانبها', 'جوانبه', 'جنب', 'حواف', 'حافه'],
  ['هادي', 'هاديه', 'لين', 'لينه', 'ناعم', 'ناعمه', 'بسيط', 'بسيطه', 'منحدر', 'منحدره'],
  ['مدور', 'مدوره', 'مستدير', 'مستديره', 'دائري', 'دايري'],
  ['واسع', 'واسعه', 'كبيره', 'كبير', 'ممتد', 'ممتحده'],
  ['مستوي', 'مستويه', 'مسطح', 'مسطحه', 'فلات'],
  ['يحيط', 'تحيط', 'بيحيط', 'حول', 'حواليها', 'بتلف', 'حيط'],
  ['يابس', 'بر', 'ارض', 'اليابسه'],
  ['مياه', 'ميه', 'ماء', 'مياهها', 'الميه'],
  ['جهات', 'جهه', 'اتجاه', 'نواحي', 'جهاتها'],
  ['ثلاث', 'تلاته', 'تلات', '3'],
  ['جميع', 'كلها', 'كل'],
  ['منخفض', 'واطي', 'واطيه', 'منخفضه', 'هابط', 'هابطه'],
  ['قليل', 'قليله', 'ضعيف', 'ضعيفه'],
  ['رواسب', 'طين', 'ترسيبات', 'رواسبها'],
  ['ساحل', 'سواحل', 'شاطئ', 'شواطئ', 'ساحل البحر'],
  ['مالح', 'مالحه', 'ملح'],
  ['عذب', 'عذبه', 'حلو', 'حلوه'],
  ['مجرى', 'قناه', 'مسار'],
  ['اقل', 'يقل', 'تحت', 'دون', 'اقل من'],
  ['اكتر', 'اكثر', 'فوق', 'يزيد', 'تزيد', 'اعلي', 'اكبر'],
  ['شديد', 'شديده', 'حاد', 'حاده', 'جامد', 'قوي'],
  ['هوا', 'هواء', 'الهوا', 'الجو'],
  ['ودن', 'اذن', 'ودني', 'اذني', 'الاذن'],
  ['حنجره', 'زور', 'رقبه', 'الحبال الصوتيه'],
  ['صوت', 'صوتك', 'اصوات', 'بيطلع صوت'],
];
const AR_OPP = [['اقل', 'اكتر'], ['ارتفاع', 'منخفض'], ['هادي', 'شديد'], ['عذب', 'مالح'], ['يابس', 'مياه']];

function arNorm(t) {
  return String(t == null ? '' : t)
    .replace(/[\u064B-\u0652\u0640\u0670\u0640]/g, '')
    .replace(/[إأآٱ]/g, 'ا')
    .replace(/ى/g, 'ي').replace(/ئ/g, 'ي').replace(/ؤ/g, 'و').replace(/ة/g, 'ه')
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[^\u0621-\u064Aa-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
// بنشيل السوابق اللي بتتعلق بالكلمة (و، ف، ب، ك، ل، ال) بأي ترتيب، عشان
// «والشرق» تتطابق مع «الشرق» ومع «شرق»، و«بالشمال» مع «شمال».
function arStrip(w) {
  let x = w;
  for (let n = 0; n < 3; n++) {
    let y = x;
    if (x.length > 4 && /^(و|ف)ال/.test(x)) y = x.slice(1);
    else if (x.length > 4 && /^(ب|ك|ل)ال/.test(x)) y = x.slice(1);
    else if (x.length > 4 && x.startsWith('لل')) y = x.slice(2);
    else if (x.length > 3 && x.startsWith('ال')) y = x.slice(2);
    else if (x.length >= 5 && /^(و|ف)/.test(x)) y = x.slice(1);
    if (y === x) break;
    x = y;
  }
  return x;
}
function arStem(w) {
  let x = arStrip(w);
  if (x.length > 4 && (x.endsWith('ها') || x.endsWith('هم'))) x = x.slice(0, -2);
  if (x.length > 4 && x.endsWith('ات')) x = x.slice(0, -1);
  if (x.length > 3 && x.endsWith('ه')) x = x.slice(0, -1);
  if (x.length > 3 && x.endsWith('ي') && !x.endsWith('اي')) x = x.slice(0, -1);
  return x;
}
function lev(a, b) {
  const n = a.length, m = b.length;
  if (!n) return m; if (!m) return n;
  let prev = new Array(m + 1); for (let j = 0; j <= m; j++) prev[j] = j;
  for (let i = 1; i <= n; i++) {
    const cur = [i];
    for (let j = 1; j <= m; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[m];
}
function synGroup(w) {
  for (let i = 0; i < AR_SYN.length; i++) if (AR_SYN[i].indexOf(w) >= 0) return i;
  return -1;
}
function synOf(w) { const g = synGroup(w); return g >= 0 ? g : synGroup(arStem(w)); }
function sameWord(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  const ga = synOf(a), gb = synOf(b);
  if (ga >= 0 && ga === gb) return true;
  const sa = arStem(a), sb = arStem(b);
  if (sa === sb) return true;
  if (Math.min(sa.length, sb.length) >= 3 && (sa.indexOf(sb) === 0 || sb.indexOf(sa) === 0)) return true;
  // التشابه المسموح لازم يبدأ بنفس أول حرفين، عشان «واطية» ما تتقارنش بـ«عالية»
  if (sa.slice(0, 2) !== sb.slice(0, 2)) return false;
  const d = lev(sa, sb);
  return (Math.min(sa.length, sb.length) <= 6) ? d <= 1 : d <= 2;
}
function isOpp(a, b) {
  for (const [x, y] of AR_OPP) {
    const ax = sameWord(a, x), ay = sameWord(a, y), bx = sameWord(b, x), by = sameWord(b, y);
    if ((ax && by) || (ay && bx)) return true;
  }
  return false;
}
function wordsOf(t) {
  return arNorm(t).split(' ').filter(Boolean).map((w) => { const b2 = arStrip(w); return AR_NUM[w] || AR_NUM[b2] || w; });
}
// بنطلع «الأفكار الأساسية» من التعريف: كلمة معناه، من غير حشو، ومن غير تكرار
function defIdeas(refTxt) {
  // الأمثلة اللي بعد «مثل» مش أفكار أساسية في التعريف
  let txt = String(refTxt || '');
  // لو التعريف مكتوب «الكلمة: الشرح»، الكلمة نفسها مش فكرة مطلوبة
  const ci = txt.indexOf(':');
  if (ci > 0 && ci <= 30 && txt.slice(0, ci).trim().split(/\s+/).length <= 3) txt = txt.slice(ci + 1);
  const mi = txt.search(/مثل|زي\s/);
  if (mi > 0) txt = txt.slice(0, mi);
  const raw = txt.split(/[\s،.:؛!؟]+/).filter(Boolean);
  const out = [], seen = new Set();
  for (const w0 of raw) {
    const w = AR_NUM[arNorm(w0)] || arNorm(w0);
    if (!w || AR_STOP.has(w) || w.length < 2) continue;
    const g = synOf(w);
    const key = g >= 0 ? 'g' + g : w;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ key: key, label: w0, variants: g >= 0 ? AR_SYN[g].concat([w]) : [w] });
  }
  // «أقل من ألف» و«أكثر من ألف» فكرة واحدة مش اتنين
  const iLess = out.findIndex((x) => x.key === 'g20' || x.key === 'اقل');
  const iMore = out.findIndex((x) => x.key === 'g21' || x.key === 'اكتر');
  const iNum = out.findIndex((x) => /^\d+$/.test(x.key));
  if (iNum >= 0 && (iLess >= 0 || iMore >= 0)) {
    const cmp = iLess >= 0 ? out[iLess] : out[iMore];
    const num = out[iNum];
    const merged = { key: 'cmp', label: cmp.label + ' من ' + num.label, variants: cmp.variants, variants2: num.variants };
    [iNum, iLess, iMore].filter((i) => i >= 0).sort((a, b) => b - a).forEach((i) => out.splice(i, 1));
    out.splice(Math.min(iNum, iLess >= 0 ? iLess : iMore), 0, merged);
  }
  return out;
}
function hitIdea(idea, saidWords) {
  const has1 = saidWords.some((sw) => idea.variants.some((v) => sameWord(sw, v)));
  const has2 = idea.variants2 ? saidWords.some((sw) => idea.variants2.some((v) => sameWord(sw, v))) : true;
  const hit = has1 && has2;
  const opp = !hit && saidWords.some((sw) => idea.variants.some((v) => isOpp(sw, v)));
  return { hit: hit, opp: opp };
}
function wordDiff(saidTxt, refTxt) {
  const saidWords = wordsOf(saidTxt);
  const ideas = defIdeas(refTxt).map((idea) => {
    const r = hitIdea(idea, saidWords);
    return { label: idea.label, key: idea.key, covered: r.hit, opposed: r.opp };
  });
  const total = ideas.length || 1;
  const covered = ideas.filter((i) => i.covered).length;
  const score = covered / total;
  return { score: score, ideas: ideas, covered: covered, total: total, said: saidWords.join(' '),
    pass: score >= 0.7 || (covered >= 3 && score >= 0.6), partial: covered >= 1 };
}

/* ---------- مطابقة التعريف بالإنجليزي (درس العلوم لغته إنجليزي) ---------- */
const EN_STOP = new Set(('a an the is are was were be been being am of in on at to from by for with and or but so that this these those it its you your we our they their he she his her him them as than then there here what which who whom when why how does do did done can could will would should may might must not no nor if into about over under above below also just very really such etc eg called call calls means mean meaning thing things something part parts another same different because since while during between within without around across after before up down out off again').split(' ').filter(Boolean));
const EN_NUM = { one: '1', two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9', ten: '10', hundred: '100', thousand: '1000', million: '1000000' };
const EN_SYN = [
  ['vibration', 'vibrate', 'vibrates', 'vibrating', 'vibrated', 'shake', 'shakes', 'shaking', 'shook', 'shaken', 'tremble', 'quiver', 'wobble', 'back', 'forth'],
  ['sound', 'sounds', 'noise', 'noises'],
  ['produce', 'produces', 'produced', 'producing', 'make', 'makes', 'made', 'generate', 'generates', 'generated', 'create', 'creates', 'created'],
  ['throat', 'larynx', 'neck', 'voice', 'vocal', 'chords', 'cords'],
  ['movement', 'motion', 'move', 'moves', 'moving', 'moved', 'travel', 'travels', 'travelling', 'traveling'],
  ['fingertips', 'fingers', 'finger', 'tip', 'tips', 'touch', 'touches', 'touching'],
  ['flick', 'tap', 'taps', 'hit', 'hits', 'strike', 'strikes', 'knock'],
  ['slight', 'small', 'little', 'tiny', 'weak', 'faint'],
  ['transmission', 'transmit', 'passes', 'pass', 'carries', 'carry', 'reach', 'reaches', 'reaching', 'through'],
  ['ear', 'ears', 'eardrum'],
  ['speaking', 'speak', 'speaks', 'talk', 'talks', 'talking', 'say', 'says', 'saying'],
  ['medium', 'material', 'matter', 'substance', 'air', 'gas', 'solid', 'liquid'],
  ['fast', 'quick', 'quickly', 'rapid', 'rapidly', 'speed'],
  ['stop', 'stops', 'stopped', 'cease', 'ceases', 'end', 'ends', 'quiet', 'silent'],
];
const EN_OPP = [['small', 'big'], ['slight', 'strong'], ['fast', 'slow'], ['more', 'less'], ['high', 'low'], ['loud', 'quiet'], ['stop', 'start'], ['solid', 'air']];
function enNorm(t) {
  return String(t == null ? '' : t).toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}
function enStem(w) {
  let x = w;
  if (x.length > 4 && x.endsWith('ies')) x = x.slice(0, -3) + 'y';
  else if (x.length > 4 && x.endsWith('es') && !x.endsWith('ses')) x = x.slice(0, -2);
  else if (x.length > 3 && x.endsWith('s') && !x.endsWith('ss')) x = x.slice(0, -1);
  if (x.length > 5 && x.endsWith('ing')) x = x.slice(0, -3);
  if (x.length > 4 && x.endsWith('ed')) x = x.slice(0, -2);
  if (x.length > 5 && x.endsWith('ly')) x = x.slice(0, -2);
  return x;
}
function enSynGroup(w) { for (let i = 0; i < EN_SYN.length; i++) if (EN_SYN[i].indexOf(w) >= 0) return i; return -1; }
function enSynOf(w) { const g = enSynGroup(w); return g >= 0 ? g : enSynGroup(enStem(w)); }
function enSameWord(a, b) {
  if (!a || !b) return false;
  if (a === b) return true;
  const ga = enSynOf(a), gb = enSynOf(b);
  if (ga >= 0 && ga === gb) return true;
  const sa = enStem(a), sb = enStem(b);
  if (sa === sb) return true;
  if (Math.min(sa.length, sb.length) >= 4 && (sa.indexOf(sb) === 0 || sb.indexOf(sa) === 0)) return true;
  if (sa.charAt(0) !== sb.charAt(0)) return false;
  const d = lev(sa, sb);
  return (Math.min(sa.length, sb.length) <= 6) ? d <= 1 : d <= 2;
}
function enIsOpp(a, b) {
  for (const [x, y] of EN_OPP) {
    const ax = enSameWord(a, x), ay = enSameWord(a, y), bx = enSameWord(b, x), by = enSameWord(b, y);
    if ((ax && by) || (ay && bx)) return true;
  }
  return false;
}
function enWordsOf(t) { return enNorm(t).split(' ').filter(Boolean).map((w) => EN_NUM[w] || w); }
function enIdeas(refTxt) {
  let txt = String(refTxt || '');
  const ci = txt.indexOf(':');
  if (ci > 0 && ci <= 40 && txt.slice(0, ci).trim().split(/\s+/).length <= 4) txt = txt.slice(ci + 1);
  const mi = txt.search(/such as|for example|e\.g\.|eg\b|like /i);
  if (mi > 0) txt = txt.slice(0, mi);
  const raw = txt.split(/[\s,.;:!?()]+/).filter(Boolean);
  const out = [], seen = new Set();
  for (const w0 of raw) {
    const w = EN_NUM[enNorm(w0)] || enNorm(w0);
    if (!w || EN_STOP.has(w) || w.length < 2) continue;
    const g = enSynOf(w);
    const key = g >= 0 ? 'g' + g : w;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ key: key, label: w0, variants: g >= 0 ? EN_SYN[g].concat([w]) : [w] });
  }
  return out;
}
function enWordDiff(saidTxt, refTxt) {
  const saidWords = enWordsOf(saidTxt);
  const ideas = enIdeas(refTxt).map((idea) => {
    const hit = saidWords.some((sw) => idea.variants.some((v) => enSameWord(sw, v)));
    const opp = !hit && saidWords.some((sw) => idea.variants.some((v) => enIsOpp(sw, v)));
    return { label: idea.label, key: idea.key, covered: hit, opposed: opp };
  });
  const total = ideas.length || 1;
  const covered = ideas.filter((i) => i.covered).length;
  const score = covered / total;
  return { score: score, ideas: ideas, covered: covered, total: total, said: saidWords.join(' '), lang: 'en',
    pass: score >= 0.7 || (covered >= 3 && score >= 0.6), partial: covered >= 1 };
}

function diffCard(saidTxt, refTxt, refEn) {
  const d = (refEn && isLatin(saidTxt)) ? enWordDiff(saidTxt, refEn) : wordDiff(saidTxt, refTxt);
  const miss = d.ideas.filter((i) => !i.covered && !i.opposed).map((i) => i.label);
  const opp = d.ideas.filter((i) => i.opposed).map((i) => i.label);
  const chips = d.ideas.map((i) => `<span class="idea ${i.covered ? 'ok' : i.opposed ? 'bad' : 'miss'}">${i.covered ? '✔ ' : i.opposed ? '✕ ' : '• '}${esc(i.label)}</span>`).join(' ');
  const hasOpp = d.ideas.some((i) => i.opposed);
  const verdict = d.pass ? 'تمام ✔ المعنى وصل' : hasOpp ? 'قربت… بس في حتة مقلوبة' : d.partial ? 'قربت… ناقصك شوية' : 'خلّينا نبنيها مع بعض';
  const spoken = d.pass ? 'برافو! المعنى وصل.' : hasOpp ? 'قربت. بس في حتة مقلوبة، راجعها في التعريف.' : (miss.length ? 'قربت. بص على الكلمات اللي لسه ناقصة تحت.' : 'خلينا نعيدها مع بعض.');
  return `<div class="diff ${d.pass ? 'good' : 'mid'}">
    <p class="verdict">${verdict}</p>
    <div class="ideas">${chips}</div>
    <p class="line"><b>إنت قلت:</b> ${saidTxt ? esc(saidTxt) : '—'}</p>
    ${miss.length ? `<p class="miss">ناقصك: ${miss.map(esc).join('، ')}</p>` : ''}
    ${opp.length ? `<p class="opp">في حتة مقلوبة: ${opp.map(esc).join('، ')}. راجعها في التعريف.</p>` : ''}
    <p class="note">المهم الكلمات الأساسية اللي في التعريف، مش نفس الجملة.</p>
    <span class="say" data-say="${esc(spoken)}" hidden></span>
  </div>`;
}

let DEF_LANG = 'ar-EG';
function defCard(k) {
  if (k >= DEFS.length) return defsDone();
  if (k < 0) k = 0;
  remember('defCard', [k]);
  const d = DEFS[k];
  defScreen(`
    <span class="tag">تعريف ${AR(k + 1)} من ${AR(DEFS.length)}</span>
    <div class="bar"><i style="width:${Math.round(k * 100 / DEFS.length)}%"></i></div>
    <h1 class="term">${esc(d.term)}</h1>
    <div class="card">
      ${teacherSays('قول ورايا: يعني إيه ' + esc(d.term) + '؟')}
      ${isEnPrimary() ? '<div class="row" style="margin:6px 0"><button class="btn alt small" id="dlang"></button></div>' : ''}
      <div class="micwrap">
        <button class="mic" id="dm" aria-label="ميكروفون">${IC.mic(72)}</button>
        <div class="lvl" id="lvl"><i></i></div>
        <p class="prompt" id="dp">اضغط على الميكروفون، وقول التعريف بصوتك</p>
      </div>
      <div id="dres"></div>
      <div class="row" style="justify-content:center;margin-top:12px">
        <button class="btn small" id="done2" style="display:none">خلصت ✔</button>
        <button class="btn alt small" id="said" style="display:none">قلتها ✔</button>
        <button class="btn alt small" id="reveal">وريني التعريف</button>
      </div>
    </div>`);
  const q = (s) => document.querySelector(s);
  const say = () => speak(('يعني إيه ' + d.term + '؟ قول ورايا.'));
  say();
  const hearBtn = q('#hear'); if (hearBtn) hearBtn.onclick = say;
  if (isEnPrimary()) {
    DEF_LANG = 'en-US';
    const dl = q('#dlang');
    const paintLang = () => { if (dl) dl.innerHTML = IC.spk(20) + (DEF_LANG === 'en-US' ? ' الصوت الإنجليزي' : ' الصوت العربي'); };
    paintLang();
    if (dl) dl.onclick = () => { DEF_LANG = DEF_LANG === 'en-US' ? 'ar-EG' : 'en-US'; paintLang(); };
  } else DEF_LANG = 'ar-EG';
  q('#reveal').onclick = () => { Meter.stop(); saveDef(d.term, { via: 'revealed', at: Date.now() }); defCompare(k, 'revealed', ''); };
  q('#said').onclick = () => { Meter.stop(); saveDef(d.term, { via: 'said', at: Date.now() }); defCompare(k, 'said', ''); };
  let tries = 0;
  const WHY = {
    'not-allowed': 'الميكروفون مقفول للتطبيق. افتح إعدادات كروم ← المواقع والصلاحيات ← الميكروفون ← سماح، وبعدين اضغط المايك تاني.',
    'service-not-allowed': 'الميكروفون مقفول للتطبيق. افتح إعدادات كروم واسمح بالميكروفون، وبعدين جرب تاني.',
    'language-not-supported': 'تحويل الكلام بالعربي مش متاح على الجهاز ده.',
    'audio-capture': 'الميكروفون مشغول بتطبيق تاني، أو مش موجود.',
    'network': 'تحويل الكلام محتاج إنترنت وهو مش واصل.',
    'no-speech': 'المايك فتح، بس مسمعتش صوت خالص.',
    'aborted': 'التعرّف اتقطع في النص.',
    'unsupported': 'المتصفح ده مش بيحوّل الكلام لنص. افتح اللينك في كروم.',
    'start': 'التعرّف ما بدأش.',
  };
  const showDiff = (raw, typed) => {
    saveDef(d.term, { via: 'voice', said: raw, at: Date.now(), tries: tries, typed: !!typed });
    const live = q('#live'); if (live) live.remove();
    const box = q('#dres');
    if (!box) return defCompare(k, 'voice', raw);
    box.innerHTML = diffCard(raw, d.def, d.defEn) + `<div class="row"><button class="btn" id="cont">كمّل ◀</button><button class="btn alt small" id="retry">أعيد</button></div>`;
    try { const sp = box.querySelector('.say'); if (sp) speakFb(sp.getAttribute('data-say')); } catch (e) {}
    q('#cont').onclick = () => { Meter.stop(); defCompare(k, 'voice', raw); };
    q('#retry').onclick = () => { q('#dres').innerHTML = ''; q('#dm').click(); };
    try { box.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
  };
  const micFail = (r, raw) => {
    const box = q('#dres'); if (!box) return;
    const why = WHY[(r && r.err) || ''] || '';
    if (raw && norm(raw).length >= 2) return showDiff(raw);
    box.innerHTML = `<div class="card listen">
      <h3>اللي وصلني من صوتك</h3>
      <p class="said">${raw ? esc(raw) : 'ولا كلمة'}</p>
      ${why ? `<p class="note">${esc(why)}</p>` : '<p class="note">المايك فتح، بس مفيش كلام اتكتب.</p>'}
      <p class="note">مش مشكلة: اكتب اللي كنت هتقوله، وأنا أقارنه بالتعريف.</p>
      <textarea id="typein" rows="3" placeholder="اكتب اللي كنت هتقوله…"></textarea>
      <div class="row"><button class="btn" id="typecmp">قارني كلامي</button>
        <button class="btn alt small" id="retry2">جرب المايك تاني</button></div>
    </div>`;
    const ti = q('#typein');
    q('#typecmp').onclick = () => {
      const v = String((ti && ti.value) || '').replace(/\s+/g, ' ').trim();
      if (norm(v).length < 2) { if (ti) ti.focus(); return; }
      showDiff(v, true);
    };
    q('#retry2').onclick = () => { box.innerHTML = ''; q('#dm').click(); };
    try { box.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
    if (tries >= 2) q('#said').style.display = 'inline-block';
  };
  if (DEFMIC === 'off') {
    q('#said').style.display = 'inline-block';
    q('#dp').textContent = 'الميكروفون مش متاح هنا، فاضغط "قلتها" وتكمّل.';
  }
  q('#dm').onclick = async () => {
    const m = q('#dm'), dp = q('#dp');
    if (!m || m.disabled) return;
    stopSpeak(); m.classList.add('on'); m.disabled = true;
    dp.textContent = 'بسمعك… قول ورايا';
    q('#done2').style.display = 'inline-block';
    const dres = q('#dres');
    if (dres) dres.innerHTML = '<div class="card listen"><h3>اللي بسمعه منك</h3><p class="live" id="live">بسمعك… اتكلم</p><p class="note" id="lhint">هكتب اللي بتقوله هنا وهو بيتكلم.</p></div>';
    const lvl = q('#lvl'); if (lvl) lvl.classList.add('anim');
    setTimeout(() => { const l = q('#live'); if (l) { try { l.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} } }, 200);
    const ctl = {};
    window.__recLang = DEF_LANG;
    const pr = listenLong(0, ctl, (txt) => {
      const l = q('#live'); if (l) l.textContent = txt || 'بسمعك… اتكلم';
      const hn = q('#lhint');
      if (hn) hn.textContent = txt ? 'لسه بسمعك… لما تخلص اضغط "خلصت".' : 'هكتب اللي بتقوله هنا وهو بيتكلم.';
    }, (st) => { const hn = q('#lhint'); if (hn && st === 'again') hn.textContent = 'بسمعك تاني…'; }, { silenceMs: 0 });
    q('#done2').onclick = () => { try { ctl.stop(); } catch (e) {} };
    const r = await pr;
    window.__recLang = '';
    if (lvl) lvl.classList.remove('anim');
    m.classList.remove('on'); m.disabled = false;
    const dn = q('#done2'); if (dn) dn.style.display = 'none';
    tries++;
    const raw = String(r.text || '').replace(/\s+/g, ' ').trim();
    if (r.err === 'unsupported') DEFMIC = 'off';
    if (raw && norm(raw).length >= 2) return showDiff(raw);
    return micFail(r, raw);
  };
}

function defCompare(k, mode, said) {
  const d = DEFS[k];
  const mine = mode === 'voice'
    ? `<div class="card mine"><h3>إنت قلت</h3><p class="said">${esc(said)}</p></div>`
    : mode === 'said'
      ? `<div class="card mine"><h3>إنت قلت</h3><p class="said">قلتها بصوتك ✔</p></div>`
      : `<div class="card mine"><h3>إنت قلت</h3><p class="said">لسه ما قلتهاش</p></div>`;
  defScreen(`
    <span class="tag">تعريف ${AR(k + 1)} من ${AR(DEFS.length)}</span>
    <div class="bar"><i style="width:${Math.round((k + 1) * 100 / DEFS.length)}%"></i></div>
    <h1 class="term">${esc(d.term)}</h1>
    <div class="defs2">${mine}
      <div class="card theirs"><h3>التعريف في الدرس</h3>${defHtml(d)}
        <div class="row"><button class="btn alt small" id="hear2">${IC.spk(24)} اسمع التعريف</button></div>
      </div>
    </div>
    <p class="note">قارن كلامك بالكلمات الأساسية في تعريف الكتاب.</p>
    <div class="row"><button class="btn" id="nxt">تعريف تاني ◀</button><button class="btn alt" id="again">أعدها بصوتك</button>
      <button class="btn alt small" id="cldef">إرجاع التعريف ده من الأول</button></div>`);
  document.getElementById('hear2').onclick = () => speak(defSay(d));
  document.getElementById('again').onclick = () => defCard(k);
  const cld = document.getElementById('cldef');
  if (cld) armable(cld, 'إرجاع التعريف ده من الأول', () => { clearDef(d.term); defsHome(); });
  document.getElementById('nxt').onclick = () => defCard(k + 1);
}

function defsDone() {
  Meter.stop(); stopSpeak();
  const ds = defStore();
  const st = (r) => !r ? 'لسه ما جربه' : r.via === 'voice' ? 'قاله بكلامه' : r.via === 'said' ? 'قاله بصوته، من غير ما نسمعه' : 'شاف التعريف من غير ما يحاول';
  defScreen(`<div class="card" style="text-align:center">${IC.star(90)}<h1>برافو!</h1>
    <p>راجعت ${AR(DEFS.filter(d => ds[d.term]).length)} من ${AR(DEFS.length)} تعريف.</p></div>
  <div class="card"><h3>التعريفات</h3><table><tr><th>التعريف</th><th>اللي قلته</th><th>الحالة</th></tr>
    ${DEFS.map(d => { const r = ds[d.term]; return `<tr><td>${esc(d.term)}</td><td>${esc(r && r.via === 'voice' ? r.said : '—')}</td><td class="${r && r.via === 'voice' ? 'ok' : ''}">${st(r)}</td></tr>`; }).join('')}
  </table></div>
  <div class="row"><button class="btn" id="h2">الصفحة الرئيسية</button><button class="btn alt" id="r2">راجع من الأول</button></div>`);
  document.getElementById('h2').onclick = home;
  document.getElementById('r2').onclick = defsHome;
}

/* ---------- الاختبارات وأسئلة الكتاب ---------- */
let BOOK = window.BOOK || { groups: [], maps: [] };

/* ---------- الدروس: محرّك واحد لكل الدروس ----------
   بنحدد الدرس قبل ما أي شاشة تفتح، وبعدها كل الشاشات (الشرح، نقاط التوقّف،
   اختبار الفهم، التعريفات، أسئلة الكتاب، المراجعة) بتشتغل على بيانات الدرس ده. */
const TERRAIN = {
  id: 'social-3', subject: 'social', title: 'الدرس ٣: تضاريس أرضنا الجميلة', short: 'الدرس ٣', hasMap: true,
  quiz: L3.quiz.slice(), defs: (L3.defs || []).slice(), book: window.BOOK || { groups: [], maps: [] },
  sections: SECTIONS, mic: MIC, qsec: QSEC, segments: SEGMENTS, parts: PARTS
};
let CUR = { id: TERRAIN.id, subject: TERRAIN.subject, title: TERRAIN.title, short: TERRAIN.short, hasMap: true };

let CARDS = null;
function useLesson(id) {
  const sci = window.SCIENCE || {};
  const l4 = window.L4 || {};
  const ar1 = window.AR1 || {};
  if (id === 'arabic-u3l3' && ar1.quiz && ar1.quiz.length) {
    Q = Object.fromEntries(ar1.quiz.map(q => [q.id, q]));
    QLIST = ar1.quiz.slice();
    DEFS = (ar1.defs || []).map(d => d.term ? d : { term: d.w || '', def: d.m || '' });
    BOOK = (ar1.book && ar1.book.groups && ar1.book.groups.length) ? ar1.book : (window.AR1BOOK || { groups: [], maps: [] });
    SECTIONS = ar1.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = ar1.qsec || {};
    SEGMENTS = ar1.segments.slice();
    MIC = ar1.mic || {};
    PARTS = [];
    CARDS = ar1.cards || {};
    CUR = { id: 'arabic-u3l3', subject: 'arabic', title: ar1.title, short: ar1.short, hasMap: false };
    return;
  }
  const u1 = window.U1L1 || {};
  if (id === 'social-u1l1' && u1.quiz && u1.quiz.length) {
    Q = Object.fromEntries(u1.quiz.map(q => [q.id, q]));
    QLIST = u1.quiz.slice();
    DEFS = (u1.defs || []).slice();
    BOOK = u1.book || { groups: [], maps: [] };
    SECTIONS = u1.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u1.qsec || {};
    SEGMENTS = u1.segments.slice();
    MIC = u1.mic || {};
    PARTS = [];
    CARDS = u1.cards || {};
    CUR = { id: 'social-u1l1', subject: 'social', title: u1.title, short: u1.short, hasMap: false };
    return;
  }
  const u2 = window.U1L2 || {};
  if (id === 'social-u1l2' && u2.quiz && u2.quiz.length) {
    Q = Object.fromEntries(u2.quiz.map(q => [q.id, q]));
    QLIST = u2.quiz.slice();
    DEFS = (u2.defs || []).slice();
    BOOK = u2.book || { groups: [], maps: [] };
    SECTIONS = u2.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u2.qsec || {};
    SEGMENTS = u2.segments.slice();
    MIC = u2.mic || {};
    PARTS = [];
    CARDS = u2.cards || {};
    CUR = { id: 'social-u1l2', subject: 'social', title: u2.title, short: u2.short, hasMap: false };
    return;
  }
  const u3 = window.U1L3 || {};
  if (id === 'social-u1l3' && u3.quiz && u3.quiz.length) {
    Q = Object.fromEntries(u3.quiz.map(q => [q.id, q]));
    QLIST = u3.quiz.slice();
    DEFS = (u3.defs || []).slice();
    BOOK = u3.book || { groups: [], maps: [] };
    SECTIONS = u3.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u3.qsec || {};
    SEGMENTS = u3.segments.slice();
    MIC = u3.mic || {};
    PARTS = [];
    CARDS = u3.cards || {};
    CUR = { id: 'social-u1l3', subject: 'social', title: u3.title, short: u3.short, hasMap: false };
    return;
  }
  const u4 = window.U1L4 || {};
  if (id === 'social-u1l4' && u4.quiz && u4.quiz.length) {
    Q = Object.fromEntries(u4.quiz.map(q => [q.id, q]));
    QLIST = u4.quiz.slice();
    DEFS = (u4.defs || []).slice();
    BOOK = u4.book || { groups: [], maps: [] };
    SECTIONS = u4.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u4.qsec || {};
    SEGMENTS = u4.segments.slice();
    MIC = u4.mic || {};
    PARTS = [];
    CARDS = u4.cards || {};
    CUR = { id: 'social-u1l4', subject: 'social', title: u4.title, short: u4.short, hasMap: false };
    return;
  }
  const u21 = window.U2L1 || {};
  if (id === 'social-u2l1' && u21.quiz && u21.quiz.length) {
    Q = Object.fromEntries(u21.quiz.map(q => [q.id, q]));
    QLIST = u21.quiz.slice();
    DEFS = (u21.defs || []).slice();
    BOOK = u21.book || { groups: [], maps: [] };
    SECTIONS = u21.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u21.qsec || {};
    SEGMENTS = u21.segments.slice();
    MIC = u21.mic || {};
    PARTS = [];
    CARDS = u21.cards || {};
    CUR = { id: 'social-u2l1', subject: 'social', title: u21.title, short: u21.short, hasMap: false };
    return;
  }
  const u22 = window.U2L2 || {};
  if (id === 'social-u2l2' && u22.quiz && u22.quiz.length) {
    Q = Object.fromEntries(u22.quiz.map(q => [q.id, q]));
    QLIST = u22.quiz.slice();
    DEFS = (u22.defs || []).slice();
    BOOK = u22.book || { groups: [], maps: [] };
    SECTIONS = u22.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u22.qsec || {};
    SEGMENTS = u22.segments.slice();
    MIC = u22.mic || {};
    PARTS = [];
    CARDS = u22.cards || {};
    CUR = { id: 'social-u2l2', subject: 'social', title: u22.title, short: u22.short, hasMap: false };
    return;
  }
  const u23 = window.U2L3 || {};
  if (id === 'social-u2l3' && u23.quiz && u23.quiz.length) {
    Q = Object.fromEntries(u23.quiz.map(q => [q.id, q]));
    QLIST = u23.quiz.slice();
    DEFS = (u23.defs || []).slice();
    BOOK = u23.book || { groups: [], maps: [] };
    SECTIONS = u23.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u23.qsec || {};
    SEGMENTS = u23.segments.slice();
    MIC = u23.mic || {};
    PARTS = [];
    CARDS = u23.cards || {};
    CUR = { id: 'social-u2l3', subject: 'social', title: u23.title, short: u23.short, hasMap: false };
    return;
  }
  const u24 = window.U2L4 || {};
  if (id === 'social-u2l4' && u24.quiz && u24.quiz.length) {
    Q = Object.fromEntries(u24.quiz.map(q => [q.id, q]));
    QLIST = u24.quiz.slice();
    DEFS = (u24.defs || []).slice();
    BOOK = u24.book || { groups: [], maps: [] };
    SECTIONS = u24.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u24.qsec || {};
    SEGMENTS = u24.segments.slice();
    MIC = u24.mic || {};
    PARTS = [];
    CARDS = u24.cards || {};
    CUR = { id: 'social-u2l4', subject: 'social', title: u24.title, short: u24.short, hasMap: false };
    return;
  }
  const u25 = window.U2L5 || {};
  if (id === 'social-u2l5' && u25.quiz && u25.quiz.length) {
    Q = Object.fromEntries(u25.quiz.map(q => [q.id, q]));
    QLIST = u25.quiz.slice();
    DEFS = (u25.defs || []).slice();
    BOOK = u25.book || { groups: [], maps: [] };
    SECTIONS = u25.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u25.qsec || {};
    SEGMENTS = u25.segments.slice();
    MIC = u25.mic || {};
    PARTS = [];
    CARDS = u25.cards || {};
    CUR = { id: 'social-u2l5', subject: 'social', title: u25.title, short: u25.short, hasMap: true };
    return;
  }
  const u31 = window.U3L1 || {};
  if (id === 'social-u3l1' && u31.quiz && u31.quiz.length) {
    Q = Object.fromEntries(u31.quiz.map(q => [q.id, q]));
    QLIST = u31.quiz.slice();
    DEFS = (u31.defs || []).slice();
    BOOK = u31.book || { groups: [], maps: [] };
    SECTIONS = u31.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u31.qsec || {};
    SEGMENTS = u31.segments.slice();
    MIC = u31.mic || {};
    PARTS = [];
    CARDS = u31.cards || {};
    CUR = { id: 'social-u3l1', subject: 'social', title: u31.title, short: u31.short, hasMap: false };
    return;
  }
  const u32 = window.U3L2 || {};
  if (id === 'social-u3l2' && u32.quiz && u32.quiz.length) {
    Q = Object.fromEntries(u32.quiz.map(q => [q.id, q]));
    QLIST = u32.quiz.slice();
    DEFS = (u32.defs || []).slice();
    BOOK = u32.book || { groups: [], maps: [] };
    SECTIONS = u32.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u32.qsec || {};
    SEGMENTS = u32.segments.slice();
    MIC = u32.mic || {};
    PARTS = [];
    CARDS = u32.cards || {};
    CUR = { id: 'social-u3l2', subject: 'social', title: u32.title, short: u32.short, hasMap: true };
    return;
  }
  const u33 = window.U3L3 || {};
  if (id === 'social-u3l3' && u33.quiz && u33.quiz.length) {
    Q = Object.fromEntries(u33.quiz.map(q => [q.id, q]));
    QLIST = u33.quiz.slice();
    DEFS = (u33.defs || []).slice();
    BOOK = u33.book || { groups: [], maps: [] };
    SECTIONS = u33.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u33.qsec || {};
    SEGMENTS = u33.segments.slice();
    MIC = u33.mic || {};
    PARTS = [];
    CARDS = u33.cards || {};
    CUR = { id: 'social-u3l3', subject: 'social', title: u33.title, short: u33.short, hasMap: true };
    return;
  }
  const u35 = window.U3L5 || {};
  if (id === 'social-u3l5' && u35.quiz && u35.quiz.length) {
    Q = Object.fromEntries(u35.quiz.map(q => [q.id, q]));
    QLIST = u35.quiz.slice();
    DEFS = (u35.defs || []).slice();
    BOOK = u35.book || { groups: [], maps: [] };
    SECTIONS = u35.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = u35.qsec || {};
    SEGMENTS = u35.segments.slice();
    MIC = u35.mic || {};
    PARTS = [];
    CARDS = u35.cards || {};
    CUR = { id: 'social-u3l5', subject: 'social', title: u35.title, short: u35.short, hasMap: false };
    return;
  }
  if (id === 'social-4' && l4.quiz && l4.quiz.length) {
    Q = Object.fromEntries(l4.quiz.map(q => [q.id, q]));
    QLIST = l4.quiz.slice();
    DEFS = (l4.defs || []).slice();
    BOOK = l4.book || { groups: [], maps: [] };
    SECTIONS = l4.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = l4.qsec || {};
    SEGMENTS = l4.segments.slice();
    MIC = l4.mic || {};
    PARTS = [];
    CARDS = l4.cards || {};
    // الشرح في الدرس ده يبقى الفيديو المعتمد، مش كروت صور. الأسئلة وأسئلة الصوت زي ما هي.
    SEGMENTS = l4VideoSegments(SEGMENTS, CARDS);
    CUR = { id: 'social-4', subject: 'social', title: l4.title, short: l4.short, hasMap: false };
    return;
  }
  CARDS = null;
  if (id === 'science-1' && sci.quiz && sci.quiz.length) {
    Q = Object.fromEntries(sci.quiz.map(q => [q.id, q]));
    QLIST = sci.quiz.slice();
    DEFS = (sci.defs || []).slice();
    BOOK = sci.book || { groups: [], maps: [] };
    SECTIONS = sci.sections.slice();
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = sci.qsec || {};
    SEGMENTS = sci.segments.slice();
    MIC = sci.mic || {};
    PARTS = sci.partsMeta.slice();
    CUR = { id: 'science-1', subject: 'science', title: sci.title, short: 'العلوم', hasMap: false, primary: sci.primary || 'en' };
  } else {
    Q = Object.fromEntries(TERRAIN.quiz.map(q => [q.id, q]));
    QLIST = TERRAIN.quiz.slice();
    DEFS = TERRAIN.defs.slice();
    BOOK = TERRAIN.book;
    SECTIONS = TERRAIN.sections;
    SEC = Object.fromEntries(SECTIONS.map(s => [s.id, s]));
    QSEC = TERRAIN.qsec;
    SEGMENTS = TERRAIN.segments;
    MIC = TERRAIN.mic;
    PARTS = TERRAIN.parts;
    CUR = { id: TERRAIN.id, subject: TERRAIN.subject, title: TERRAIN.title, short: TERRAIN.short, hasMap: true };
  }
}
function defsOf(id) { const sci = window.SCIENCE || {}; if (id === 'science-1') return sci.defs || []; const u = { 'social-u3l5': window.U3L5, 'social-u3l3': window.U3L3 }[id]; return (u && u.defs) || (L3.defs || []); }
function saveTest(t) { const s = store(); if (!s.tests) s.tests = []; s.tests.push(t); s.tests = s.tests.slice(-12); saveStore(); }
function removeTest(i) {
  const s = store();
  if (!s.tests || !s.tests[i]) return false;
  s.testsOld = (s.testsOld || []).concat([s.tests[i]]);
  s.tests.splice(i, 1);
  saveStore();
  return true;
}

function testsHome() {
  remember('testsHome');
  endSession(true); stopSpeak();
  const s = store(); const last = (s.tests || []).slice(-1)[0];
  h(`<div class="top"><h1>الاختبارات وأسئلة الكتاب</h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  ${last ? `<p class="note">آخر مرة: ${esc(last.type)}، ${AR(last.right)} صح من ${AR(last.total)}.</p>` : ''}
  ${(s.tests || []).length ? `<div class="card"><h3>نتائج الاختبارات المحفوظة</h3>
    <table><tr><th>الاختبار</th><th>النتيجة</th><th>إرجاع</th></tr>
    ${(s.tests || []).map((t, i) => `<tr><td>${esc(t.type)}</td><td>${AR(t.right)} من ${AR(t.total)}</td>
      <td><button class="btn alt small" data-td="${i}">إرجاع النتيجة دي</button></td></tr>`).join('')}
    </table></div>` : ''}
  <div class="grid">
    <button class="tile" data-go="exam"><h3>اختبار الفهم كله</h3><p>${AR(QLIST.length)} سؤال من الدرس</p></button>
    <button class="tile" data-go="book"><h3>${bookLabel().h}</h3><p>${AR(BOOK.groups.length)} ${bookLabel().p}</p></button>
    ${(CUR.hasMap && BOOK.maps && BOOK.maps.length) ? `<button class="tile" data-go="map"><h3>الخريطة الصماء</h3><p>اكتب مدلول الأرقام على الخريطة</p></button>
` : ''}    <button class="tile" data-go="review"><h3>المراجعة</h3><p>أسئلة مراجعة، وكل جزء بصورة</p></button>
  </div>`);
  document.getElementById('back').onclick = () => intro(CUR.id);
  document.querySelectorAll('[data-td]').forEach(b => {
    armable(b, 'إرجاع النتيجة دي', () => { removeTest(Number(b.dataset.td)); testsHome(); });
  });
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => {
    const g = b.dataset.go;
    if (g === 'exam') examAll(); else if (g === 'book') bookHome(); else if (g === 'map') mapHome(); else reviewPage();
  });
}

/* ---------- أسئلة الكتاب ---------- */
// لو التدريبات من كلام الدرس نفسه مش من صفحات الكتاب، العنوان بيقول كده
function bookLabel() {
  return (BOOK && BOOK.fromLesson)
    ? { h: 'تدريبات الدرس', p: 'تدريب من كلام الدرس' }
    : { h: 'أسئلة الكتاب', p: 'تدريب من كتاب المدرسة' };
}
function bookHome() {
  remember('bookHome');
  endSession(true); stopSpeak();
  h(`<div class="top"><h1>${bookLabel().h}</h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  <p>اختار تدريب. كل تدريب بيخلص لوحده.</p>
  <div class="grid">${BOOK.groups.map(g => `<button class="tile" data-g="${g.id}">
      <h3>${esc(g.title)}</h3><p>${esc(g.page)} · ${AR(g.items.length)} فقرة</p></button>`).join('')}</div>`);
  document.getElementById('back').onclick = testsHome;
  document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => bookGroup(BOOK.groups.find(g => g.id === b.dataset.g)));
}

function bookChoices(g, item) {
  const a = String(item.a || '').trim();
  const enOf = (o) => { const i = (item.choices || []).indexOf(o); return i >= 0 ? ((item.choicesEn || [])[i] || '') : ''; };
  if (item.choices && item.choices.length) {
    const opts = item.choices.slice();
    let right = opts.findIndex(c => c === a || a.includes(c) || c.includes(a));
    if (right < 0) right = 0;
    // ترتيب عشوائي، عشان الإجابة الصح ما تبقاش دايمًا الأول
    const correct = opts[right];
    const rest = opts.filter((_, i) => i !== right).sort(() => Math.random() - 0.5);
    const merged = rest.slice();
    merged.splice(Math.floor(Math.random() * (rest.length + 1)), 0, correct);
    return { options: merged, right: merged.indexOf(correct), optionsEn: merged.map(enOf) };
  }
  if (/^(صواب|خطأ)/.test(a)) return { options: ['صواب', 'خطأ'], right: a.startsWith('صواب') ? 0 : 1 };
  const short = (s) => (s.length > 60 ? s.slice(0, 60) + '…' : s);
  const mine = short(a);
  // البدائل لازم تكون من نفس نوع الإجابة: لو الإجابة كلمة أو جملة قصيرة،
  // ما نعرضش تعريف كامل أو جملة طويلة كاختيار
  const maxLen = mine.length <= 30 ? 30 : 60;
  const pool = [];
  for (const x of g.items) {
    const raw = String(x.a || '').trim();
    if (!raw || raw.length > maxLen) continue;
    const t = short(raw);
    if (t && t !== mine && !pool.includes(t)) pool.push(t);
  }
  pool.sort(() => Math.random() - 0.5);
  const opts = [mine, ...pool.slice(0, 3)].sort(() => Math.random() - 0.5);
  return { options: opts, right: opts.indexOf(mine), optionsEn: opts.map(enOf) };
}

function bookGroup(g, startK) {
  endSession(true); stopSpeak();
  const results = [];
  let k = Math.max(0, Number(startK) || 0);
  // سؤال مالوش بدائل من نفس النوع: بنعرض السؤال بس، والإجابة تبان بزر «أظهر الإجابة»
  const drawReveal = () => {
    const item = g.items[k];
    h(`<div class="top"><h3>${esc(g.title)}</h3><button class="btn alt small" id="back">رجوع ↩</button></div>
    <div class="bar"><i style="width:${Math.round(k * 100 / g.items.length)}%"></i></div>
    <div class="cp">
      <span class="tag">${AR(k + 1)} من ${AR(g.items.length)}</span>
      ${qlineHTML({ text: item.en ? item.q : (isLatin(item.q) ? '' : item.q), en: item.en || (isLatin(item.q) ? item.q : '') })}
      <div id="rev" style="margin-top:14px"></div>
      <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" id="show">أظهر الإجابة</button></div>
    </div>`);
    document.getElementById('back').onclick = bookHome;
    speak(bookSay(item));
    document.getElementById('show').onclick = () => {
      const rev = document.getElementById('rev');
      const sb = document.getElementById('show');
      if (sb) { sb.disabled = true; sb.style.display = 'none'; }
      results.push({ q: item.q, answer: '', right: item.a, ok: true });
      rev.innerHTML = `<div class="card"><p>${esc(item.a || '')}</p></div>
        <div class="fb">${teacherSays(esc(item.w || item.a))}<div class="row" style="margin-top:12px"><button class="btn" id="nx">${k + 1 >= g.items.length ? 'خلصنا' : 'التالي ◀'}</button></div></div>`;
      document.getElementById('nx').onclick = () => { k++; draw(); };
      document.getElementById('nx').scrollIntoView({ block: 'end', behavior: 'smooth' });
      speak(item.sayA || item.w || item.a);
    };
  };
  const draw = () => {
    if (k >= g.items.length) return bookSummary(g, results);
    remember('bookGroup', [g.id, k]);
    const item = g.items[k];
    const { options, right, optionsEn: optsEn } = bookChoices(g, item);
    // «ما المقصود بـ؟» مش تمرين اختيار: السؤال بس، والإجابة تبان بزر «أظهر الإجابة»
    if (/المقصود/.test(g.title || '') || options.length < 2) return drawReveal();
    const multi = options.length > 4;
    h(`<div class="top"><h3>${esc(g.title)}</h3><button class="btn alt small" id="back">رجوع ↩</button></div>
    <div class="bar"><i style="width:${Math.round(k * 100 / g.items.length)}%"></i></div>
    <div class="cp">
      <span class="tag">${AR(k + 1)} من ${AR(g.items.length)}</span>
      ${qlineHTML({ text: item.en ? item.q : (isLatin(item.q) ? '' : item.q), en: item.en || (isLatin(item.q) ? item.q : '') })}
      <div class="opts">${options.map((o, i) => `<button class="opt" data-k="${i}">${optHTML(o, isEnPrimary() ? (optsEn || [])[i] : '')}</button>`).join('')}</div>
      <div id="fb"></div>
    </div>`);
    document.getElementById('back').onclick = bookHome;
    speak(bookSay(item));
    const btns = [...document.querySelectorAll('.opt')];
    btns.forEach(b => b.onclick = () => {
      const i = Number(b.dataset.k);
      const ok = i === right;
      btns.forEach(x => x.disabled = true);
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) btns[right].classList.add('right');
      results.push({ q: item.q, answer: options[i], right: item.a, ok, why: item.w || '' });
      const fb = document.getElementById('fb');
      fb.innerHTML = `<div class="fb">${teacherSays(esc(item.w || item.a))}<div class="row" style="margin-top:12px"><button class="btn" id="nx">${k + 1 >= g.items.length ? 'خلصنا' : 'التالي ◀'}</button></div></div>`;
      document.getElementById('nx').onclick = () => { k++; draw(); };
      document.getElementById('nx').scrollIntoView({ block: 'end', behavior: 'smooth' });
      speak(item.w || item.sayA || item.a);
    });
  };
  draw();
}

function bookSummary(g, results) {
  const right = results.filter(r => r.ok).length;
  const wrong = results.filter(r => !r.ok);
  saveTest({ date: Date.now(), type: g.title, total: results.length, right, wrong: wrong.map(w => ({ prompt: w.q, right: w.right, answer: w.answer, sec: 'f1' })) });
  h(`<div class="top"><h3>${esc(g.title)}</h3><button class="btn alt small" id="back">رجوع ↩</button></div>
  <div class="card" style="text-align:center">${IC.star(90)}<h1>${AR(right)} صح من ${AR(results.length)}</h1></div>
  ${wrong.length ? `<div class="card"><h3>اللي محتاج مراجعة</h3><table><tr><th>السؤال</th><th>الإجابة</th></tr>
    ${wrong.map(w => `<tr><td>${esc(w.q)}</td><td class="ok">${esc(w.right)}</td></tr>`).join('')}</table></div>` : ''}
  <div class="row"><button class="btn" id="again">أعيدي التدريب</button><button class="btn alt" id="more">تدريب تاني</button></div>`);
  document.getElementById('back').onclick = bookHome;
  document.getElementById('again').onclick = () => bookGroup(g);
  document.getElementById('more').onclick = bookHome;
}

/* ---------- درس العلوم بالفيديو ---------- */
function sciIntro(lessonId) {
  const sci = window.SCIENCE || {};
  remember('sciIntro', [lessonId]);
  h(`<div class="top"><h1>العلوم: ${esc(sci.title || 'كيف يتولد الصوت')}</h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  <div class="card">
    <div class="teacher"><div class="face">${IC.teacher(84)}</div><div class="bubble">أهلاً بالطالب الشاطر! الدرس ده عن الصوت. الفيديو بيشرح بالعربي، وكل جملة من الكتاب بتتقال بالإنجليزي وبعدها ترجمتها.</div></div>
    <p>حط التابلت قدامك، ولو بصيت بعيد الفيديو هيقف لحد ما ترجع.</p>
    <p class="privacy">${IC.lock(22)} الكاميرا بتشتغل جوّه التابلت بس. مفيش صورة ولا فيديو بيتسجّل أو بيتبعت لحد.</p>
    <div class="row"><button class="btn" id="go">يلا نشوف الفيديو ◀</button></div>
  </div>`);
  document.getElementById('back').onclick = () => subject('science');
  document.getElementById('go').onclick = () => sciPlay();
}

function sciPlay() {
  const sci = window.SCIENCE || {};
  const parts = (sci.parts || []).slice();
  if (!parts.length) return sciIntro('science-1');
  const lid = sci.lesson || 'science-1';
  endSession(true); stopSpeak();
  const st = store();
  st.lessons[lid] = Object.assign({}, st.lessons[lid] || {}, { status: 'part', date: Date.now() });
  saveStore();
  h(`<div class="top"><h3>${esc(sci.title || 'العلوم')}</h3><button class="btn alt small" id="back">رجوع ↩</button></div>
  <div class="sciwrap">
    <video id="lv" playsinline preload="auto"></video>
    <div class="attnov" id="attnov"><div class="attnbox"><h2>بص على الشاشة</h2><p>الفيديو واقف، وهيكمل لوحده أول ما ترجع تبص.</p></div></div>
    <div class="icupl" id="icupl">
      <div class="seek" id="seek"><div class="fill" id="fill"></div><div class="segs" id="segs"></div></div>
      <div class="times"><span class="cur" id="cur">0:00</span><span class="tot" id="tot">0:00</span></div>
      <div class="ctrls">
        <button class="cbtn fs" id="fsbtn" aria-label="ملء الشاشة">⛶</button>
        <button class="cbtn" id="b15" aria-label="رجوع ١٥ ثانية">↺ 15</button>
        <button class="cbtn play" id="pp" aria-label="تشغيل">▶</button>
        <button class="cbtn" id="f15" aria-label="تقدّم ١٥ ثانية">15 ↻</button>
        <button class="cbtn spd" id="spd" aria-label="سرعة التشغيل">1x</button>
      </div>
    </div>
  </div>
  <p class="note" id="pt">الجزء ١ من ${AR(parts.length)}</p>`);
  document.body.classList.add('vidmode');
  const v = document.getElementById('lv');
  const icu = icuVideo(v, {});
  const goLandscape = async () => {
    try {
      if (!document.fullscreenElement) {
        const el = document.getElementById('lv');
        if (el && el.requestFullscreen) await el.requestFullscreen();
        else if (el && el.webkitEnterFullscreen) el.webkitEnterFullscreen();
        else { const w = document.querySelector('.sciwrap'); if (w && w.requestFullscreen) await w.requestFullscreen(); }
      }
      if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape');
    } catch (e) {}
  };
  document.getElementById('fsbtn').onclick = goLandscape;
  const pt = document.getElementById('pt');
  const ov = document.getElementById('attnov');
  let i = 0, pausedByAtt = false;
  const setPart = (k) => { i = k; v.src = parts[i]; pt.textContent = 'الجزء ' + AR(i + 1) + ' من ' + AR(parts.length); };
  setPart(0);
  v.addEventListener('ended', () => {
    if (i + 1 < parts.length) { setPart(i + 1); v.play().catch(() => {}); return; }
    const s2 = store();
    s2.lessons[lid] = Object.assign({}, s2.lessons[lid] || {}, { status: 'done', date: Date.now() });
    saveStore();
    pt.textContent = 'خلصنا الفيديو ✔';
  });
  document.getElementById('back').onclick = () => subject('science');
  SCIWATCH = () => { try { Attention.stop(); } catch (e) {} };
  if (!monitorOn()) return;
  Attention.resetStats();
  Attention.start(document.getElementById('cam')).then((r) => {
    if (!r || !r.ok) return;   // من غير كاميرا الفيديو بيكمل عادي
    Attention.setCounting(true);
    Attention.onChange((e) => {
      if (!e.attentive && !pausedByAtt && !v.paused) { pausedByAtt = true; v.pause(); ov.style.display = 'flex'; }
      else if (e.attentive && pausedByAtt) { pausedByAtt = false; ov.style.display = 'none'; v.play().catch(() => {}); }
    });
  });
  v.play().catch(() => {});
}

/* ---------- مشغّل فيديو الدرس كامل (أجزاء ورا بعض) ---------- */
let NEXTOFF = null;
/* ---------- مشغّل الدرس على تصميم مشغّل الـ ICU ---------- */
const ICU_SPEDS = [0.75, 1, 1.25, 1.5, 2];
function icuFmt(t) { if (!isFinite(t) || t < 0) t = 0; const m = Math.floor(t / 60), s = Math.floor(t % 60); return m + ':' + (s < 10 ? '0' : '') + s; }
function icuSpeed() { const x = Number(localStorage.getItem('teacher.speed') || 1); return ICU_SPEDS.indexOf(x) >= 0 ? x : 1; }
function icuVideo(v, opts) {
  const $ = (id) => document.getElementById(id);
  const fill = $('fill'), cur = $('cur'), tot = $('tot'), seek = $('seek'), segsEl = $('segs'), pp = $('pp'), spd = $('spd'), b15 = $('b15'), f15 = $('f15');
  let segList = [];
  const dur = () => (isFinite(v.duration) && v.duration > 0) ? v.duration : 0;
  function paint() {
    const d = dur(), t = v.currentTime || 0;
    if (fill) fill.style.width = (d ? Math.min(100, (t / d) * 100) : 0) + '%';
    if (cur) cur.textContent = icuFmt(t);
    if (tot) tot.textContent = icuFmt(d);
    if (pp) pp.textContent = v.paused ? '\u25B6' : '\u275A\u275A';
    let i = -1;
    for (let k = 0; k < segList.length; k++) { if (t >= segList[k].start && t < segList[k].end) { i = k; break; } }
    if (segsEl) Array.prototype.forEach.call(segsEl.children, (el, k) => { el.className = 'seg' + (k < i ? ' done' : '') + (k === i ? ' on' : ''); });
  }
  function applySpd(x) {
    try { v.playbackRate = x; v.defaultPlaybackRate = x; } catch (e) {}
    try { localStorage.setItem('teacher.speed', String(x)); } catch (e) {}
    if (spd) spd.textContent = String(x) + 'x';
  }
  function seekTo(t) { const d = dur(); if (t < 0) t = 0; if (d && t > d) t = d; try { v.currentTime = t; } catch (e) {} paint(); }
  function setSegs(list) {
    segList = (list || []).slice();
    if (segsEl) segsEl.innerHTML = segList.map(() => '<div class="seg"></div>').join('');
    paint();
  }
  if (pp) pp.onclick = () => { if (v.paused) v.play().catch(() => {}); else v.pause(); };
  if (b15) b15.onclick = () => seekTo((v.currentTime || 0) - 15);
  if (f15) f15.onclick = () => seekTo((v.currentTime || 0) + 15);
  if (spd) spd.onclick = () => { const i = ICU_SPEDS.indexOf(icuSpeed()); applySpd(ICU_SPEDS[(i + 1) % ICU_SPEDS.length]); };
  if (seek) {
    let dragging = false;
    const at = (e) => { const r = seek.getBoundingClientRect(); const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; seekTo(Math.max(0, Math.min(1, x / r.width)) * dur()); };
    seek.addEventListener('pointerdown', (e) => { dragging = true; try { seek.setPointerCapture(e.pointerId); } catch (err) {} at(e); });
    seek.addEventListener('pointermove', (e) => { if (dragging) at(e); });
    seek.addEventListener('pointerup', () => { dragging = false; });
    seek.addEventListener('pointercancel', () => { dragging = false; });
  }
  ['timeupdate', 'loadedmetadata', 'play', 'pause', 'ended', 'seeking', 'ratechange', 'durationchange'].forEach((ev) => v.addEventListener(ev, paint));
  v.addEventListener('loadedmetadata', () => applySpd(icuSpeed()));
  applySpd(icuSpeed());
  paint();
  return { setSegs: setSegs, paint: paint };
}
const ICU_PARTDUR = {};
function icuPartDur(src) {
  if (ICU_PARTDUR[src] != null) return Promise.resolve(ICU_PARTDUR[src]);
  return new Promise((res) => {
    const tv = document.createElement('video'); tv.preload = 'metadata';
    tv.onloadedmetadata = () => { const d = tv.duration || 0; if (d > 0) ICU_PARTDUR[src] = d; res(d); };
    tv.onerror = () => res(0);
    tv.src = src;
  });
}
async function segsForPart(lessonId, parts, idx, liveDur) {
  const tbl = (window.SECTIMES || {})[lessonId];
  if (!tbl || !parts || !parts.length) return [];
  let start = 0;
  for (let k = 0; k < idx; k++) {
    const d = await icuPartDur(parts[k]);
    if (!(d > 0)) return [];
    start += d;
  }
  const dur = (liveDur > 0) ? liveDur : await icuPartDur(parts[idx]);
  if (!dur) return [];
  const secs = (typeof SECTIONS !== 'undefined' ? SECTIONS : [])
    .filter((s) => typeof tbl[s.id] === 'number')
    .map((s) => ({ id: s.id, t: tbl[s.id] }))
    .sort((a, b) => a.t - b.t);
  const out = [];
  secs.forEach((s, i) => {
    const e = i + 1 < secs.length ? secs[i + 1].t : Infinity;
    const a = Math.max(s.t, start), b = Math.min(e, start + dur);
    if (b > a) out.push({ start: a - start, end: (isFinite(b) ? b : start + dur) - start });
  });
  return out;
}

// سرعة التشغيل بأرقام عربية: ٠٫٧٥× و ١٫٥× وهكذا
function spdLabel(x) {
  if (x === 1) return 'عادي';
  return String(x).replace('.', '٫').replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]) + '×';
}
// فتح قسم على ثانيته بالظبط: الثواني من أول الدرس، وبنحدد الجزء من مدة الأجزاء الحقيقية
async function playSectionAt(lessonId, secId, vp, tbl) {
  const t = tbl[secId];
  let idx = 0, off = 0;
  if (typeof t === 'number') {
    let rest = t;
    for (let k = 0; k < vp.length - 1; k++) {
      const d = await new Promise(res => {
        const tv = document.createElement('video'); tv.preload = 'metadata';
        tv.onloadedmetadata = () => res(tv.duration || 0); tv.onerror = () => res(0); tv.src = vp[k];
      });
      if (!d || rest < d - 0.05) break;
      rest -= d; idx = k + 1;
    }
    off = rest;
  }
  NEXTOFF = off;
  partsPlay(CUR.title, vp, lessonId, () => sectionsPage(lessonId), idx, null);
  NEXTOFF = null;
}
function partsPlay(title, parts, lessonId, backFn, startIdx, startAt) {
  document.body.classList.add('vidmode');
  if (!parts || !parts.length) return;
  endSession(true); stopSpeak();
  const st = store();
  st.lessons[lessonId] = Object.assign({}, st.lessons[lessonId] || {}, { status: 'part', date: Date.now() });
  saveStore();
  h(`<div class="top"><h3>${esc(title)}</h3><button class="btn alt small" id="back">رجوع ↩</button></div>
  <div class="sciwrap">
    <video id="lv" playsinline preload="auto"></video>
    <div class="attnov" id="attnov"><div class="attnbox"><h2>بص على الشاشة</h2><p>الفيديو واقف، وهيكمل لوحده أول ما ترجع تبص.</p></div></div>
    <div class="icupl" id="icupl">
      <div class="seek" id="seek"><div class="fill" id="fill"></div><div class="segs" id="segs"></div></div>
      <div class="times"><span class="cur" id="cur">0:00</span><span class="tot" id="tot">0:00</span></div>
      <div class="ctrls">
        <button class="cbtn fs" id="fsbtn" aria-label="ملء الشاشة">⛶</button>
        <button class="cbtn" id="b15" aria-label="رجوع ١٥ ثانية">↺ 15</button>
        <button class="cbtn play" id="pp" aria-label="تشغيل">▶</button>
        <button class="cbtn" id="f15" aria-label="تقدّم ١٥ ثانية">15 ↻</button>
        <button class="cbtn spd" id="spd" aria-label="سرعة التشغيل">1x</button>
      </div>
    </div>
  </div>
  <p class="note" id="pt">الجزء ١ من ${AR(parts.length)}</p>`);
  document.body.classList.add('vidmode');
  const v = document.getElementById('lv');
  const icu = icuVideo(v, {});
  const goLandscape = async () => {
    try {
      if (!document.fullscreenElement) {
        const el = document.getElementById('lv');
        if (el && el.requestFullscreen) await el.requestFullscreen();
        else if (el && el.webkitEnterFullscreen) el.webkitEnterFullscreen();
        else { const w = document.querySelector('.sciwrap'); if (w && w.requestFullscreen) await w.requestFullscreen(); }
      }
      if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape');
    } catch (e) {}
  };
  document.getElementById('fsbtn').onclick = goLandscape;
  const pt = document.getElementById('pt');
  const ov = document.getElementById('attnov');
  let i = 0, pausedByAtt = false;
  const setPart = (k) => {
    i = k; v.src = parts[i];
    pt.textContent = 'الجزء ' + AR(i + 1) + ' من ' + AR(parts.length);
    prefetchPart(parts[i + 1]);
    segsForPart(lessonId, parts, i).then((list) => { try { icu.setSegs(list); } catch (e) {} });
  };
  v.addEventListener('loadedmetadata', () => { segsForPart(lessonId, parts, i, v.duration).then((list) => { try { icu.setSegs(list); } catch (e) {} }); });
  const first = Math.max(0, Math.min(parts.length - 1, startIdx || 0));
  setPart(first);
  const firstOff = (typeof NEXTOFF === 'number') ? NEXTOFF : (startAt != null && PARTS[first] && PARTS[first].start != null) ? Math.max(0, startAt - PARTS[first].start) : 0;
  v.addEventListener('ended', () => {
    if (i + 1 < parts.length) { setPart(i + 1); v.play().catch(() => {}); return; }
    const s2 = store();
    s2.lessons[lessonId] = Object.assign({}, s2.lessons[lessonId] || {}, { status: 'done', date: Date.now() });
    saveStore();
    pt.textContent = 'خلصنا الفيديو ✔';
  });
  document.getElementById('back').onclick = () => { try { Attention.stop(); } catch (e) {} backFn(); };
  if (firstOff > 0.1) {
    const go = () => { try { v.currentTime = firstOff; } catch (e) {} v.play().catch(() => {}); };
    if (v.readyState >= 1) go(); else v.addEventListener('loadedmetadata', go, { once: true });
  } else v.play().catch(() => {});
  if (!monitorOn()) return;
  Attention.resetStats();
  Attention.start(document.getElementById('cam')).then((r) => {
    if (!r || !r.ok) return;
    Attention.setCounting(true);
    Attention.onChange((e) => {
      if (!e.attentive && !pausedByAtt && !v.paused) { pausedByAtt = true; v.pause(); ov.style.display = 'flex'; }
      else if (e.attentive && pausedByAtt) { pausedByAtt = false; ov.style.display = 'none'; v.play().catch(() => {}); }
    });
  });
}

document.addEventListener('fullscreenchange', () => {
  document.documentElement.classList.toggle('fs', !!document.fullscreenElement);
});

/* ---------- الخريطة الصماء ---------- */
function mapHome() {
  endSession(true); stopSpeak();
  h(`<div class="top"><h1>الخريطة الصماء</h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  <div class="grid">${BOOK.maps.map((m, i) => `<button class="tile" data-m="${i}"><h3>${esc(m.title)}</h3><p>${AR(m.pins.length)} أرقام</p></button>`).join('')}</div>`);
  document.getElementById('back').onclick = testsHome;
  document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => mapRun(BOOK.maps[Number(b.dataset.m)]));
}

function mapRun(m) {
  endSession(true); stopSpeak();
  const results = [];
  let k = 0;
  const pool = m.pins.map(p => String(p.a));
  const draw = () => {
    if (k >= m.pins.length) {
      const right = results.filter(r => r.ok).length;
      saveTest({ date: Date.now(), type: m.title, total: results.length, right, wrong: results.filter(r => !r.ok) });
      h(`<div class="top"><h3>الخريطة الصماء</h3><button class="btn alt small" id="back">رجوع ↩</button></div>
      <div class="card" style="text-align:center">${IC.star(90)}<h1>${AR(right)} صح من ${AR(results.length)}</h1></div>
      <div class="card"><table><tr><th>الرقم</th><th>الإجابة الصح</th></tr>${m.pins.map(p => `<tr><td>${AR(p.n)}</td><td class="ok">${esc(p.a)}</td></tr>`).join('')}</table></div>
      <div class="row"><button class="btn" id="again">أعيدي</button><button class="btn alt" id="back2">رجوع</button></div>`);
      document.getElementById('back').onclick = mapHome;
      document.getElementById('back2').onclick = mapHome;
      document.getElementById('again').onclick = () => mapRun(m);
      return;
    }
    const pin = m.pins[k];
    const right = pin.a;
    const others = pool.filter(x => x !== right).sort(() => Math.random() - 0.5).slice(0, 3);
    const opts = [right, ...others].sort(() => Math.random() - 0.5);
    h(`<div class="top"><h3>${esc(m.title)}</h3><button class="btn alt small" id="back">رجوع ↩</button></div>
    <div class="bar"><i style="width:${Math.round(k * 100 / m.pins.length)}%"></i></div>
    <div class="cp"><div class="qline">المكان المعلّم على الخريطة معناه إيه؟</div>
      ${mapSvg(pin.id, null, m.hideLabels)}
      <div class="opts">${opts.map((o, i) => `<button class="opt" data-k="${i}">${esc(o)}</button>`).join('')}</div>
      <div id="fb"></div></div>`);
    document.getElementById('back').onclick = mapHome;
    speakFb('المكان المعلّم على الخريطة معناه إيه؟');
    const btns = [...document.querySelectorAll('.opt')];
    btns.forEach(b => b.onclick = () => {
      const i = Number(b.dataset.k); const ok = opts[i] === right;
      btns.forEach(x => x.disabled = true);
      b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) btns[opts.indexOf(right)].classList.add('right');
      results.push({ q: 'الرقم ' + AR(pin.n), ok, right });
      const fb = document.getElementById('fb');
      fb.innerHTML = `<div class="fb">${teacherSays(esc(right))}<div class="row" style="margin-top:12px"><button class="btn" id="nx">${k + 1 >= m.pins.length ? 'خلصنا' : 'التالي ◀'}</button></div></div>`;
      document.getElementById('nx').onclick = () => { k++; draw(); };
      speak(right);
    });
  };
  draw();
}

/* ---------- اختبار الفهم كله ---------- */
function examAll(n, pool, label) {
  endSession(true); stopSpeak();
  const TITLE = label || 'اختبار الفهم';
  const SRC = (pool && pool.length) ? pool.slice() : QLIST.slice();
  const qs = (n ? SRC.sort(() => Math.random() - 0.5).slice(0, Math.min(n, SRC.length)) : SRC).map(prepQ);
  const res = new Array(qs.length).fill(null);
  let k = 0;

  const summary = () => {
    const solved = res.filter(r => r && r.solved).length;
    const firstTry = res.filter(r => r && r.correct).length;
    const retried = solved - firstTry;
    const wrong = qs.map((q, i) => ({ q, r: res[i] })).filter(x => x.r && !x.r.solved);
    saveTest({ date: Date.now(), type: TITLE, total: qs.length, right: solved, wrong: wrong.map(w => ({ prompt: w.q.text, right: w.r.rightText, answer: w.r.answer, sec: w.r.sec })) });
    h(`<div class="top"><h3>${TITLE}</h3><button class="btn alt small" id="back">رجوع ↩</button></div>
    <div class="card" style="text-align:center">${IC.star(100)}<h1>${AR(solved)} صح من ${AR(qs.length)}</h1>${retried > 0 ? `<p class="note">منهم ${AR(retried)} جاوبتيهم صح بعد محاولة تانية.</p>` : ''}</div>
    ${wrong.length ? `<div class="card"><h3>نراجعها بالصور</h3>${wrong.map(w => `<div class="revrow">${w.r.sec && SEC[w.r.sec] ? `<img src="${SEC[w.r.sec].img}" alt="">` : ''}<div><p>${esc(w.q.text)}</p><p class="ok">${esc(w.r.rightText)}</p></div></div>`).join('')}</div>` : '<p class="ok">جاوبت على كل الأسئلة كويس. ممتاز!</p>'}
    <div class="row"><button class="btn" id="again">أعيدي الاختبار</button><button class="btn alt" id="back2">رجوع</button></div>`);
    document.getElementById('back').onclick = testsHome;
    document.getElementById('back2').onclick = testsHome;
    document.getElementById('again').onclick = () => examAll();
    speakFb((solved === qs.length ? 'برافو! كل الإجابات صح.' : 'خلصنا. نشوف اللي محتاج مراجعة سوا.'));
  };

  const navHTML = (done) => `<div class="row" style="margin-top:14px;justify-content:space-between">
      <button class="btn alt small" id="pv"${k === 0 ? ' disabled' : ''}>▶ السابق</button>
      ${done ? `<button class="btn small" id="nx">${k + 1 >= qs.length ? 'خلصنا' : 'التالي ◀'}</button>` : '<span></span>'}
    </div>`;

  const wire = (q) => {
    const pv = document.getElementById('pv'); if (pv) pv.onclick = () => { if (k > 0) { stopSpeak(); k--; draw(); } };
    const nx = document.getElementById('nx'); if (nx) nx.onclick = () => { stopSpeak(); k++; draw(); };
    const bk = document.getElementById('back'); if (bk) bk.onclick = testsHome;
    const rp = document.getElementById('replay'); if (rp) rp.onclick = () => speak(qSay(q));
  };

  const draw = () => {
    if (k >= qs.length) return summary();
    const q = qs[k];
    const r = res[k];
    const head = `<div class="top"><h3>${TITLE}</h3><button class="btn alt small" id="back">رجوع ↩</button></div>
      <div class="bar"><i style="width:${Math.round(k * 100 / qs.length)}%"></i></div>
      <div class="cp"><span class="tag">${AR(k + 1)} من ${AR(qs.length)}</span>
      <div class="qrow"><button class="icobtn" id="replay" aria-label="أعد السؤال">${IC.spk(34)}</button>
        ${qlineHTML(q)}</div>
      ${q.pin ? mapSvg(q.pin) : ''}`;
    if (r) {
      // سؤال اتجاوب عليه: بيتعرض زي ما جاوبت عليه، مع سبب الإجابة، والتنقل شغّال
      h(`${head}<div id="qa">${r.view}</div><div id="fb"><div>${teacherSays(esc(r.reason))}</div></div><div id="nav">${navHTML(true)}</div></div>`);
      document.querySelectorAll('#qa button').forEach(b => { b.disabled = true; });
      wire(q);
      return;
    }
    h(`${head}<div id="qa"></div><div id="fb"></div><div id="nav">${navHTML(false)}</div></div>`);
    wire(q);
    speak(qSay(q));
    runQuestion(q, document.getElementById('qa'), document.getElementById('fb'), (r2) => {
      res[k] = { correct: r2.correct, solved: r2.solved, answer: r2.wrong.join(' / '), rightText: r2.rightText, reason: qReason(q), sec: QSEC[q.id], view: document.getElementById('qa').innerHTML };
      const nav = document.getElementById('nav');
      nav.innerHTML = navHTML(true);
      wire(q);
      nav.scrollIntoView({ block: 'end', behavior: 'smooth' });
    });
  };
  draw();
}

/* ---------- مراجعة بالصور ---------- */
// المراجعة أسئلة: بنسألها وإحنا بنصحح، مش بنعيد شرح.
// بنبدأ بأسئلة الدرس اللي غلطت فيها، ولو مفيش، بكل أسئلة الدرس.
function reviewPool() {
  const s = store(); const last = (s.lessons[CUR.id] || {}).sessions || [];
  const lastS = last[last.length - 1];
  const wrongIds = lastS ? lastS.checkpoints.filter(c => c.type === 'quiz' && c.correct === false).map(c => c.id) : [];
  const pool = QLIST.filter(q => wrongIds.indexOf(q.id) >= 0);
  return { pool: pool.length ? pool : QLIST.slice(), fromWrong: pool.length };
}
function reviewPage() {
  remember('reviewPage');
  endSession(true); stopSpeak();
  const rv = reviewPool();
  const hasQ = rv.pool.length > 0;
  h(`<div class="top"><h1>المراجعة</h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  ${hasQ ? `<div class="card">${teacherSays('المراجعة أسئلة: هسألك وإنت تجاوب، وأنا هصحح وأقولك ليه.')}
    <p class="note">${rv.fromWrong ? AR(rv.fromWrong) + ' سؤال من اللي محتاجين مراجعة' : AR(rv.pool.length) + ' سؤال من الدرس'}</p>
    <div class="row" style="margin-top:12px"><button class="btn" id="rvgo">يلا نراجع ◀</button></div></div>` : ''}
  <div class="card"><h3>كل جزء بصورة</h3><p class="note">اضغط على أي صورة تشغّل الجزء بتاعها.</p>
    <div class="secs">${SECTIONS.map(sec => `<button class="sectile" data-sec="${sec.id}"><img src="${sec.img}" alt=""><span>${esc(sec.name)}</span></button>`).join('')}</div>
  </div>`);
  document.getElementById('back').onclick = testsHome;
  const go = document.getElementById('rvgo');
  if (go) go.onclick = () => examAll(null, rv.pool, 'المراجعة');
  document.querySelectorAll('[data-sec]').forEach(b => b.onclick = () => {
    const pick = videoPartFor(CUR.id, b.dataset.sec);
    if (pick.vp.length) return partsPlay(CUR.title, pick.vp, CUR.id, reviewPage, pick.k, pick.at);
    beginSession(CUR.id, true, (SEC[b.dataset.sec] || {}).a);
  });
}

/* ---------- إرجاع حالة الدروس ---------- */
// بيرجّع حالة درس واحد لـ«لم تبدأ» بس. الإجابات والتعريفات والاختبارات بتفضل محفوظة.
function resetLesson(id) {
  const st = store();
  const l = st.lessons && st.lessons[id];
  if (!l) return false;
  if (l.sessions && l.sessions.length) { l.sessionsOld = (l.sessionsOld || []).concat(l.sessions); }
  l.sessions = [];
  l.status = 'new';
  l.resetAt = Date.now();
  if (id === DEF_LESSON || id === 'science-1') clearDefsFor(defsOf(id));
  saveStore();
  return true;
}
// نفس الحاجة لكل الدروس (اختياري، تحت خالص في صفحة الأهل).

function resetLessonStatus() {
  const st = store();
  let n = 0;
  Object.keys(st.lessons || {}).forEach(id => {
    const l = st.lessons[id]; if (!l) return;
    if (l.sessions && l.sessions.length) { l.sessionsOld = (l.sessionsOld || []).concat(l.sessions); n++; }
    l.sessions = [];
    l.status = 'new';
    l.resetAt = Date.now();
  });
  saveStore();
  return n;
}

/* ---------- نقل التقدّم بين رابط ورابط (ملف على الجهاز، من غير إنترنت) ---------- */
function exportProgress() {
  let nav = null;
  try { nav = JSON.parse(localStorage.getItem(NAV_KEY) || 'null'); } catch (e) { nav = null; }
  const payload = { app: 'tutor', v: 1, exportedAt: new Date().toISOString(), progress: store(), nav: nav };
  const blob = new Blob([JSON.stringify(payload, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'tawgih-progress-' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(a); a.click();
  setTimeout(() => { try { URL.revokeObjectURL(a.href); } catch (e) {} a.remove(); }, 2000);
  return payload;
}

function importProgressFile(file, done) {
  const fr = new FileReader();
  fr.onerror = () => done('الملف مش مقروء');
  fr.onload = () => {
    let p = null;
    try { p = JSON.parse(fr.result); } catch (e) { return done('الملف مش مقروء'); }
    if (!p || p.app !== 'tutor' || !p.progress || typeof p.progress !== 'object' || !p.progress.lessons) {
      return done('الملف مش ملف تقدّم التطبيق');
    }
    memStore = p.progress;
    saveStore();
    if (p.nav) { try { localStorage.setItem(NAV_KEY, JSON.stringify(p.nav)); } catch (e) {} }
    done(null, p);
  };
  fr.readAsText(file);
}

/* ---------- صفحة الأهل ---------- */
/* ---------- المزامنة مع جوجل شيت (الأرقام بس) ---------- */
const SYNC_URL = 'https://script.google.com/macros/s/AKfycbz8hGBfH70KlKemhFr4zO1UkG9nNvrcu1osCQwdzMLYXme6aMwTWYrSDK55iyu8MsMk/exec';

function syncCode() { try { return localStorage.getItem('teacher.synccode') || ''; } catch (e) { return ''; } }
function setSyncCode(c) { try { if (c) localStorage.setItem('teacher.synccode', c); else localStorage.removeItem('teacher.synccode'); } catch (e) {} }
function syncLast() { try { return Number(localStorage.getItem('teacher.synclast') || 0); } catch (e) { return 0; } }
function newSyncCode() {
  const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = '';
  const r = new Uint32Array(12);
  try { crypto.getRandomValues(r); } catch (e) { for (let i = 0; i < 12; i++) r[i] = Math.floor(Math.random() * 1e9); }
  for (let i = 0; i < 12; i++) s += a[r[i] % a.length];
  return s;
}
function syncRows() {
  const out = [];
  SUBJECTS.forEach(s => s.lessons.filter(l => l.ready).forEach(l => {
    const d = store().lessons[l.id]; if (!d) return;
    const last = d.sessions && d.sessions.length ? d.sessions[d.sessions.length - 1] : null;
    const cps = (last && last.checkpoints) || [];
    const qs = cps.filter(c => c.type === 'quiz' || c.type === 'mic');
    const secs = {}; cps.forEach(c => { if (c.sec) secs[c.sec] = true; });
    out.push({ lessonId: l.id, status: d.status || 'new', date: (last && last.date) || d.date || 0,
      minutes: recMinutes(last) || 0, right: qs.filter(c => c.correct === true).length, total: qs.length,
      attempts: qs.filter(c => c.answer).length, sections: secs });
  }));
  return out;
}
function syncPush() {
  const code = syncCode(); if (!code || !SYNC_URL) return;
  try {
    fetch(SYNC_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ app: 'tutor', code: code, dev: deviceId(), at: Date.now(), rows: syncRows() }), mode: 'cors' })
      .then(() => { try { localStorage.setItem('teacher.synclast', String(Date.now())); } catch (e) {} })
      .catch(() => {});
  } catch (e) {}
}
function syncPull() {
  const code = syncCode(); if (!code || !SYNC_URL) return Promise.resolve(null);
  return fetch(SYNC_URL + '?code=' + encodeURIComponent(code), { mode: 'cors' })
    .then(r => r.json()).then(j => (j && j.ok) ? j.rows : null).catch(() => null);
}
function lessonName(id) {
  const all = SUBJECTS.flatMap(s => s.lessons.map(l => ({ s: s, l: l })));
  const hit = all.find(x => x.l.id === id);
  return hit ? (hit.s.name + ' · الدرس ' + AR(hit.l.n)) : id;
}

/* ---------- بوابة الأهل: رقم سري من ٤ أرقام على الجهاز ---------- */
function parentPin() { try { return localStorage.getItem('teacher.parentpin') || ''; } catch (e) { return ''; } }
function setParentPin(p) { try { localStorage.setItem('teacher.parentpin', p); } catch (e) {} }

function parentsGate() {
  endSession(true); stopSpeak();
  if (!parentPin()) return parentSetup();
  h(`<div class="top"><h1>${IC.family(26)} للأهل</h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  <div class="card"><h3>الرقم السري</h3>
    <p class="note">اكتب الرقم السري اللي اخترته أول مرة على التابلت ده.</p>
    <p><input id="pin1" class="pinbox" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></p>
    <p><button class="btn" id="pinok">دخول</button></p>
    <p class="note" id="pinmsg" style="display:none">الرقم غلط. جرّب تاني.</p>
  </div>`);
  document.getElementById('back').onclick = home;
  const go = () => {
    const v = (document.getElementById('pin1').value || '').trim();
    if (v && v === parentPin()) { parentView(); return; }
    const m = document.getElementById('pinmsg'); if (m) m.style.display = 'block';
  };
  document.getElementById('pinok').onclick = go;
  document.getElementById('pin1').onkeydown = (e) => { if (e.key === 'Enter') go(); };
}

function parentSetup() {
  h(`<div class="top"><h1>${IC.family(26)} للأهل</h1><button class="btn alt small" id="back">رجوع ↩</button></div>
  <div class="card"><h3>اختار رقم سري من ٤ أرقام</h3>
    <p class="note">الرقم ده بيتحفظ على التابلت بس، وبيتطلب كل مرة حد يفتح صفحة الأهل. البنت مش هتقدر تفتح الصفحة من غيره.</p>
    <p><input id="pin1" class="pinbox" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="٤ أرقام"></p>
    <p><input id="pin2" class="pinbox" type="password" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="نفس الرقم تاني"></p>
    <p><button class="btn" id="pinsave">حفظ الرقم</button></p>
    <p class="note" id="pinmsg" style="display:none"></p>
  </div>`);
  document.getElementById('back').onclick = home;
  const save = () => {
    const a = (document.getElementById('pin1').value || '').trim();
    const b = (document.getElementById('pin2').value || '').trim();
    const m = document.getElementById('pinmsg');
    if (!/^\d{4}$/.test(a)) { m.style.display = 'block'; m.textContent = 'اكتب ٤ أرقام بالظبط.'; return; }
    if (a !== b) { m.style.display = 'block'; m.textContent = 'الرقمين مش زي بعض. جرّب تاني.'; return; }
    setParentPin(a);
    parentView();
  };
  document.getElementById('pinsave').onclick = save;
  document.getElementById('pin2').onkeydown = (e) => { if (e.key === 'Enter') save(); };
}

/* ---------- صفحة الأهل: بيانات بس، من غير إجابات ولا تعريفات ---------- */
function sectionsOf(lid) {
  if (lid === 'arabic-u3l3' && window.AR1) return window.AR1.sections || [];
  if (lid === 'social-u1l1' && window.U1L1) return window.U1L1.sections || [];
  if (lid === 'social-u1l2' && window.U1L2) return window.U1L2.sections || [];
  if (lid === 'social-u1l3' && window.U1L3) return window.U1L3.sections || [];
  if (lid === 'social-u1l4' && window.U1L4) return window.U1L4.sections || [];
  if (lid === 'social-u2l1' && window.U2L1) return window.U2L1.sections || [];
  if (lid === 'social-u2l2' && window.U2L2) return window.U2L2.sections || [];
  if (lid === 'social-u2l3' && window.U2L3) return window.U2L3.sections || [];
  if (lid === 'social-u2l4' && window.U2L4) return window.U2L4.sections || [];
  if (lid === 'social-u2l5' && window.U2L5) return window.U2L5.sections || [];
  if (lid === 'social-u3l1' && window.U3L1) return window.U3L1.sections || [];
  if (lid === 'social-u3l2' && window.U3L2) return window.U3L2.sections || [];
  if (lid === 'social-u3l5' && window.U3L5) return window.U3L5.sections || [];
  if (lid === 'social-u3l3' && window.U3L3) return window.U3L3.sections || [];
  if (lid === 'social-4' && window.L4) return window.L4.sections || [];
  if (lid === 'science-1' && window.SCIENCE) return window.SCIENCE.sections || [];
  if (window.TERRAIN && window.TERRAIN.sections) return window.TERRAIN.sections || [];
  return [];
}
function recMinutes(rec) {
  if (!rec || !rec.date) return null;
  const endT = rec.endDate || (rec.finished ? rec.date : null);
  if (!endT || endT < rec.date) return null;
  return Math.max(1, Math.round((endT - rec.date) / 60000));
}
function fmtDay(t) { try { return new Date(t).toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { return ''; } }

function renderSync() {
  const box = document.getElementById('syncbox'); if (!box) return;
  const code = syncCode();
  const lastTxt = syncLast() ? fmtDay(syncLast()) + ' ' + new Date(syncLast()).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) : 'لسه ما اتزامنتش';
  if (!code) {
    box.innerHTML = '<p>المزامنة مقفولة على الجهاز ده.</p>' +
      '<p><button class="btn small" id="syncnew">إنشاء كود جديد</button></p>' +
      '<p class="note">أو اكتب الكود اللي عندك من جهاز تاني:</p>' +
      '<p><input id="synccode" class="pinbox" style="width:260px;letter-spacing:3px;font-size:20px" autocomplete="off"></p>' +
      '<p><button class="btn alt small" id="syncjoin">ربط بالكود ده</button></p><p class="note" id="syncmsg" style="display:none"></p>';
    document.getElementById('syncnew').onclick = () => { setSyncCode(newSyncCode()); syncPush(); parentView(); };
    document.getElementById('syncjoin').onclick = () => {
      const v = (document.getElementById('synccode').value || '').trim().toUpperCase();
      const m = document.getElementById('syncmsg');
      if (!/^[A-Z0-9]{8,20}$/.test(v)) { m.style.display = 'block'; m.textContent = 'الكود مش صح. خده من الجهاز التاني زي ما هو.'; return; }
      setSyncCode(v); syncPush(); parentView();
    };
    return;
  }
  const devs = deviceLog().filter(d => d.code === code);
  const devTxt = devs.length
    ? devs.map(d => esc(d.id) + ' · ' + fmtDay(d.at) + ' ' + new Date(d.at).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' }) + ' · ' + AR(d.n) + ' فتحة').join('<br>')
    : 'لسه ما اتسجلش جهاز.';
  box.innerHTML = '<p>كود الطالب: <b style="letter-spacing:2px">' + esc(code) + '</b></p>' +
    '<p class="note">الكود ده هو اللي بيسجل عليه كل تقدم الطالب. الأهل بيفتحوا بنفس الكود من أي جهاز ويشوفوا نفس السجل، والكود الواحد شغال على أكتر من جهاز عادي. آخر مزامنة: ' + esc(lastTxt) + '</p>' +
    '<h3 style="margin-top:14px">الأجهزة اللي فتحت بالكود ده</h3><p class="note">ده مجرد سجل للعرض. الكود نفسه مش مربوط بجهاز، والطالب والأهل يفتحوا من أي جهاز.</p><p class="note">' + devTxt + '</p>' +
    '<p><button class="btn alt small" id="codechg">تغيير كود الطالب على الجهاز ده</button></p>' +
    '<p><button class="btn small" id="syncnow">زامن دلوقتي</button> <button class="btn alt small" id="syncoff">إيقاف المزامنة على الجهاز ده</button></p>' +
    '<p class="note" id="syncmsg" style="display:none"></p>' +
    '<h3 style="margin-top:14px">من السحابة</h3><div id="cloudbox"><p class="note">بنجيب الأرقام…</p></div>';
  document.getElementById('syncnow').onclick = () => { syncPush(); const m = document.getElementById('syncmsg'); m.style.display = 'block'; m.textContent = 'اتزامنت.'; setTimeout(() => parentView(), 800); };
  document.getElementById('syncoff').onclick = () => { setSyncCode(''); parentView(); };
  const chg = document.getElementById('codechg');
  if (chg) chg.onclick = () => { setSyncCode(''); setStudentCode(''); codeGate(); };
}

function parentView() {
  const lessons = SUBJECTS.flatMap(s => s.lessons.filter(l => l.ready).map(l => ({ s, l })));
  const statTag = (st) => st === 'done' ? '<span class="tag done">✔ خلّصته</span>' : st === 'part' ? '<span class="tag part">بدأته ولم يكتمل</span>' : '<span class="tag">لم تبدأ</span>';
  const sum = lessons.map(({ s, l }) => {
    const d = store().lessons[l.id] || {}; const st = d.status || 'new';
    const last = d.sessions && d.sessions.length ? d.sessions[d.sessions.length - 1] : null;
    const cps = (last && last.checkpoints) || [];
    const qs = cps.filter(c => c.type === 'quiz' || c.type === 'mic');
    const right = qs.filter(c => c.correct === true).length;
    const m = recMinutes(last);
    return `<tr><td>${esc(s.name)} · الدرس ${AR(l.n)}</td><td>${st === 'done' ? 'خلصته' : st === 'part' ? 'بدأته' : 'لسه ما بدأتش'}</td>
      <td>${last ? fmtDay(last.date) : '—'}</td><td>${m ? AR(m) + ' د' : '—'}</td>
      <td>${qs.length ? AR(right) + ' من ' + AR(qs.length) : '—'}</td></tr>`;
  }).join('');
  const cards = lessons.map(({ s, l }) => {
    const d = store().lessons[l.id] || {}; const st = d.status || 'new';
    const last = d.sessions && d.sessions.length ? d.sessions[d.sessions.length - 1] : null;
    let body = '<p>لسه ما بدأتش الدرس ده.</p>';
    if (last) {
      const cps = last.checkpoints || [];
      const qs = cps.filter(c => c.type === 'quiz' || c.type === 'mic');
      const right = qs.filter(c => c.correct === true).length;
      const tries = qs.filter(c => c.answer).length;
      const micQs = cps.filter(c => c.type === 'mic');
      const m = recMinutes(last);
      const a = last.attention;
      const attTxt = (last.camera === 'on' && a && a.total) ? AR(Math.round(a.good * 100 / a.total)) + '٪ من فحوصات الانتباه، والشرح وقف ' + AR(a.pauses) + ' مرة' : 'من غير كاميرا';
      const doneSecs = new Set(cps.map(c => c.sec).filter(Boolean));
      const secs = sectionsOf(l.id);
      body = `<p>آخر مرة: ${fmtDay(last.date)}${m ? ' · الوقت: ' + AR(m) + ' دقيقة' : ''}</p>
        <p>عدد المرات: ${AR((d.sessions || []).length)}</p>
        <p>الأسئلة: ${AR(right)} صح من ${AR(qs.length)}${tries ? ' · حاولت ' + AR(tries) + ' مرة غلط' : ''}${micQs.length ? ' · أسئلة صوتية: ' + AR(micQs.length) : ''}</p>
        <p>الانتباه: ${attTxt}</p>
        ${secs.length ? `<table><tr><th>الجزء</th><th>عملته؟</th></tr>${secs.map(sec => `<tr><td>${esc(sec.name)}</td><td>${doneSecs.has(sec.id) ? '<span class="ok">✔ عمله</span>' : 'لسه'}</td></tr>`).join('')}</table>` : ''}
        <p class="note">إجاباتها ونصوص التعريفات مش بتظهر هنا، زي ما طلبت.</p>`;
    }
    const resetBox = `<div class="resetmini" style="margin-top:14px"><p class="note">إرجاع الدرس ده لحالة «لم تبدأ» من الأول، وتعريفاته كمان. الإجابات القديمة بتفضل محفوظة على الجهاز.</p>
      <p><button class="btn warn small" data-r="${l.id}">إرجاع الدرس ده لـ«لم تبدأ»</button></p>
      <p class="note" data-rmsg="${l.id}" style="display:none"></p></div>`;
    return `<div class="card" style="margin-bottom:14px"><h2>${esc(s.name)}، الدرس ${AR(l.n)}: ${esc(l.title || '')}</h2>${statTag(st)}${body}${resetBox}</div>`;
  }).join('');
  const tests = (store().tests || []).slice(-6).reverse();
  const testsTbl = tests.length ? `<div class="card"><h3>نتائج الاختبارات</h3>
    <table><tr><th>الاختبار</th><th>صح</th><th>من</th></tr>
    ${tests.map(t => `<tr><td>${esc(t.type || 'اختبار')}</td><td>${AR(t.right || 0)}</td><td>${AR(t.total || 0)}</td></tr>`).join('')}</table></div>` : '';
  h(`<div class="top"><h1>${IC.family(26)} للأهل</h1><button class="btn alt small" id="back">رجوع ↩</button><button class="btn alt small" id="lock">قفل 🔒</button></div>
  <div class="card"><h3>ملخص الدروس</h3>
    <table><tr><th>الدرس</th><th>الحالة</th><th>آخر مرة</th><th>الوقت</th><th>الأسئلة</th></tr>${sum}</table>
    <p class="note">الأرقام دي من آخر مرة عملت فيها الدرس على التابلت ده.</p>
  </div>
  ${testsTbl}
  <div class="card"><h3>مزامنة مع السحابة</h3>
    <p class="note">الأرقام بتتخزن في جوجل شيت في حسابك، وتقدر تفتحها من أي جهاز بالكود اللي تحت. مفيش إجابات ولا تعريفات بتطلع من التابلت.</p>
    <div id="syncbox"></div>
  </div>
  ${cards}
  <div class="card"><h3>نقل التقدّم لرابط جديد</h3>
    <p class="note">التقدّم محفوظ على هذا الجهاز بس. لو التطبيق بقى على رابط جديد، صدّر ملف هنا واستورده من الرابط الجديد. الملف بيفضل على الجهاز.</p>
    <p><button class="btn small" id="expprog">تصدير ملف التقدّم</button>
    <button class="btn alt small" id="impprog">استيراد ملف التقدّم</button></p>
    <input type="file" id="impfile" accept="application/json,.json" style="display:none">
    <p class="note" id="impmsg" style="display:none"></p>
  </div>
  <div class="card"><h3>المراقبة بالكاميرا</h3>
    <p class="note">لما تكون شغالة: الكاميرا بتراقب انتباه البنت، ولو بصّت بعيد الفيديو يقف. لما تكون مقفولة: مفيش كاميرا خالص.</p>
    <p><button class="btn alt small" id="montog"></button></p>
  </div>
  <p class="privacy">${IC.lock(22)} الكاميرا تُحلَّل داخل التابلت فقط؛ لا صور ولا فيديو ولا وجوه تُحفظ أو تُرسل. كل الأرقام دي محفوظة على هذا التابلت فقط، ومفيش حاجة بتتبعت لأي مكان.</p>
  <p><button class="btn alt small" id="reset">مسح كل التقدّم</button></p>
  <p class="note" id="resetmsg" style="display:none"></p>`);
  document.getElementById('back').onclick = home;
  document.getElementById('lock').onclick = home;
  wireMonitorBtn(document.getElementById('montog'), parentView);
  let armed = 0; const rb = document.getElementById('reset');
  rb.onclick = () => { if (Date.now() - armed < 4000) { memStore = { lessons: {} }; saveStore(); parentView(); } else { armed = Date.now(); rb.textContent = 'اضغط تاني للتأكيد'; } };
  wireLessonResets(() => parentView());
  renderSync();
  syncPull().then(rows => { const box = document.getElementById('cloudbox'); if (!box) return; if (!rows || !rows.length) { box.innerHTML = '<p class="note">لسه مفيش حاجة متزامنة من الأجهزة.</p>'; return; }
    box.innerHTML = '<table><tr><th>الدرس</th><th>الحالة</th><th>الوقت</th><th>الأسئلة</th></tr>' + rows.map(r => '<tr><td>' + esc(lessonName(r.lessonId)) + '</td><td>' + (r.status === 'done' ? 'خلصته' : r.status === 'part' ? 'بدأته' : 'لسه') + '</td><td>' + (r.minutes ? AR(r.minutes) + ' د' : '—') + '</td><td>' + (r.total ? AR(r.right) + ' من ' + AR(r.total) : '—') + '</td></tr>').join('') + '</table>'; });

  const expB = document.getElementById('expprog');
  if (expB) expB.onclick = () => { exportProgress(); const m = document.getElementById('impmsg'); if (m) { m.style.display = 'block'; m.textContent = 'اتعمل ملف التقدّم ونزل على الجهاز. خده معاك للرابط الجديد واستورده من هناك.'; } };
  const impB = document.getElementById('impprog');
  const impF = document.getElementById('impfile');
  if (impB && impF) {
    impB.onclick = () => impF.click();
    impF.onchange = () => {
      const f = impF.files && impF.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        const m = document.getElementById('impmsg'); m.style.display = 'block';
        try { const o = JSON.parse(String(r.result)); if (!o || !o.lessons) throw new Error('bad'); memStore = o; saveStore(); m.textContent = 'تم استيراد التقدّم.'; parentView(); }
        catch (e) { m.textContent = 'الملف مش مقروء. جرّب ملف تاني.'; }
      };
      r.readAsText(f);
    };
  }
}

// كل النصوص الثابتة اللي التطبيق بينطقها (بتتولّد صوتها وقت البناء)
function voiceTexts() {
  const out = [], seen = {};
  const add = (t) => { const x = spokenOf(t); if (!x || seen[x]) return; seen[x] = 1; out.push(x); };
  DEFS.forEach(d => { add(d.term + '. ' + d.def); add('يعني إيه ' + d.term + '؟ قول ورايا.'); });
  Object.keys(MIC || {}).forEach(id => { const m = MIC[id]; if (!m) return; add(m.say); add(m.ok); add(m.no); });
  (L3.quiz || []).forEach(q => { add(q.text); add('برافو! ' + q.why); add('مفيش مشكلة. ' + q.why); });
  // باقي الدروس: نفس القاعدة، عشان كل درس يتولّد صوته وقت البناء
  const L4 = window.L4 || {}, SC = window.SCIENCE || {};
  (L4.quiz || []).forEach(q => { add(q.text); add('برافو! ' + q.why); add('مفيش مشكلة. ' + q.why); add('برافو! ' + (q.why || q.hint)); add('مفيش مشكلة، خلّينا نفهمها سوا. ' + (q.why || q.hint)); });
  Object.keys(L4.mic || {}).forEach(id => { const m = L4.mic[id]; if (m) { add(m.say); add(m.ok); add(m.no); } });
  (L4.defs || []).forEach(d => { add(d.term + '. ' + d.def); add('يعني إيه ' + d.term + '؟ قول ورايا.'); });
  ((L4.book && L4.book.groups) || []).forEach(g => (g.items || []).forEach(it => { add(it.q); add(it.w || it.a); }));
  (SC.quiz || []).forEach(q => { add(q.en || q.text); add('برافو! ' + q.why); add('مفيش مشكلة. ' + q.why); add(q.why); });
  Object.keys(SC.mic || {}).forEach(id => { const m = SC.mic[id]; if (m) { add(m.sayEn || m.say); add(m.ok); add(m.no); } });
  (SC.defs || []).forEach(d => { add(d.term + '. ' + (d.defEn || d.def)); });
  ((SC.book && SC.book.groups) || []).forEach(g => (g.items || []).forEach(it => { add(it.q); add(it.w || it.a); }));
  ((BOOK && BOOK.groups) || []).forEach(g => (g.items || []).forEach(it => { add(it.q); add(it.w || it.a); }));
  ((BOOK && BOOK.maps) || []).forEach(m => (m.pins || []).forEach(pin => { add('الرقم ' + AR(pin.n) + ' على الخريطة معناه إيه؟'); add(String(pin.a)); }));
  add('إنت فين؟ تعالى قدام الشاشة عشان نكمّل الدرس.');
  add('افتح عينيك وبص على الشاشة عشان نكمّل.');
  add('بص عليّا على الشاشة عشان نكمّل الدرس.');
  add('برافو! خلّصت الدرس.');
  return out;
}
if (window.speechSynthesis) speechSynthesis.getVoices();
/* ---------- شريط تثبيت التطبيق ----------
   بيفتح لوحده أول ما الصفحة تتفتح، وبيختفي أول ما يتثبّت أو لو الشاشة أصلًا
   شغالة كتطبيق (standalone). لو المتصفح مش بيدعم التثبيت، بيقولها تعمله من القائمة. */
const INSTALL_KEY = 'teacher.install.v1';
let INSTALL_EVT = null, INSTALL_BAR = null, INSTALL_TRIED = false;
function isStandalone() {
  try { if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true; } catch (e) {}
  return window.navigator.standalone === true;
}
function installStore() { try { return JSON.parse(localStorage.getItem(INSTALL_KEY)) || {}; } catch (e) { return {}; } }
function installMark(patch) { try { localStorage.setItem(INSTALL_KEY, JSON.stringify(Object.assign(installStore(), patch))); } catch (e) {} }
function hideInstallBar() { if (INSTALL_BAR && INSTALL_BAR.isConnected) INSTALL_BAR.remove(); INSTALL_BAR = null; document.body.classList.remove('hasbar'); }
function showInstallBar(kind) {
  if (isStandalone() || INSTALL_BAR) return;
  const st = installStore();
  if (st.installed || st.dismissed) return;
  const bar = document.createElement('div');
  bar.className = 'instbar';
  bar.id = 'instbar';
  bar.innerHTML = kind === 'prompt'
    ? `<div class="insttxt"><b>ثبّت التطبيق على التابلت</b><span>هيبقى أيقونة زي أي تطبيق، وتفتحه من غير متصفح.</span></div>
       <button class="instgo" id="instgo">ثبّت</button><button class="instx" id="instx" aria-label="إخفاء">✕</button>`
    : `<div class="insttxt"><b>ثبّت التطبيق على التابلت</b><span>من قائمة كروم (⋮) اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</span></div>
       <button class="instx" id="instx" aria-label="إخفاء">✕</button>`;
  document.body.insertBefore(bar, document.body.firstChild);
  document.body.classList.add('hasbar');
  INSTALL_BAR = bar;
  const x = document.getElementById('instx');
  if (x) x.onclick = () => { installMark({ dismissed: Date.now() }); hideInstallBar(); };
  const go = document.getElementById('instgo');
  if (go) go.onclick = async () => {
    if (!INSTALL_EVT) return;
    go.disabled = true;
    try {
      INSTALL_EVT.prompt();
      const ch = await INSTALL_EVT.userChoice;
      if (ch && ch.outcome === 'accepted') { installMark({ installed: true }); hideInstallBar(); }
      else { installMark({ dismissed: Date.now() }); hideInstallBar(); }
    } catch (e) { go.disabled = false; }
    INSTALL_EVT = null;
  };
}
// أي خروج من الصفحة أو رجوع من المتصفح أو تصغير التطبيق: كل صوت بيقف
window.addEventListener('pagehide', () => { try { stopAllAudio(); } catch (e) {} });
window.addEventListener('popstate', () => { try { stopAllAudio(); } catch (e) {} });
document.addEventListener('visibilitychange', () => { if (document.hidden) { try { stopAllAudio(); } catch (e) {} } });

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  INSTALL_EVT = e;
  if (!INSTALL_TRIED) { INSTALL_TRIED = true; showInstallBar('prompt'); }
});
window.addEventListener('appinstalled', () => { installMark({ installed: true }); hideInstallBar(); });
// لو المتصفح مش بيبعت حدث التثبيت (سفاري مثلًا)، بنوريها الطريقة من القائمة
setTimeout(() => { if (!INSTALL_EVT) showInstallBar('hint'); }, 2500);

window.__app = { sciIntro, sciPlay, voiceTexts, bookGroup, defCard, diffCard, wordDiff, defsHome, home, finish, resetLesson, resetLessonStatus, clearDef, clearDefs, removeTest, onAttention, sayAway, stopAway, subject, intro, beginSession, sectionsPage, sectionsOverlay, testsHome, bookHome, reviewPage, micCheckpoint, quizCheckpoint, playRange, speak, recognize, get SEGMENTS() { return SEGMENTS; }, get SECTIONS() { return SECTIONS; }, get SEC() { return SEC; }, get MIC() { return MIC; }, get Q() { return Q; }, get QLIST() { return QLIST; }, get BOOK() { return BOOK; }, get CUR() { return CUR; }, get PARTS() { return PARTS; }, useLesson, get S() { return S; }, get PLAY() { return PLAY; } };
// التطبيق بيبدأ دايمًا من شاشة اختيار المادة، عشان مفتاح المراقبة يبقى أول حاجة قدامك
home = wrapScreen('home', home);
subject = wrapScreen('subject', subject);
intro = wrapScreen('intro', intro);
sectionsPage = wrapScreen('sectionsPage', sectionsPage);
defsHome = wrapScreen('defsHome', defsHome);
testsHome = wrapScreen('testsHome', testsHome);
bookHome = wrapScreen('bookHome', bookHome);
bookGroup = wrapScreen('bookGroup', bookGroup);
sciIntro = wrapScreen('sciIntro', sciIntro);
reviewPage = wrapScreen('reviewPage', reviewPage);
parentsGate = wrapScreen('parentsGate', parentsGate);
parentView = wrapScreen('parentView', parentView);
mapHome = wrapScreen('mapHome', mapHome);
forgetNav();
if (studentCode()) { logDevice(); setSyncCode(studentCode()); home(); } else if (codeSkipped()) { home(); } else { codeGate(); }
})();
