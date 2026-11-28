// Montaj Studio v3 — AI Rejissor: mətndən ssenari + avtomatik montaj
// İki rejim: (1) oflayn generator (açar tələb etmir), (2) LLM API (öz açarınla)

import { newClip, uid, sortClips } from './store.js';
import { newText, TEXT_STYLES } from './text.js';

/* ============================================================ ÜSLUBLAR */
export const TONES = {
  energetic: {
    label: 'Enerjili / viral', look: 13, trans: ['whipLeft', 'flashWhite', 'zoomIn', 'glitchCut'],
    animIn: ['popIn', 'zoomIn', 'slideInR', 'whipIn'], loop: 'zoomPump',
    fx: [{ id: 'grade', params: { contrast: 0.18, saturation: 0.25, exposure: 0.05 } }],
    textStyle: 'tiktok', textAnim: 'charPop', hookStyle: 'headline', pace: 0.85,
  },
  calm: {
    label: 'Sakit / güvənli', look: 19, trans: ['fade', 'blurFade', 'dipWhite'],
    animIn: ['fadeIn', 'blurIn', 'zoomOutIn'], loop: 'kenBurnsIn',
    fx: [{ id: 'grade', params: { contrast: 0.06, saturation: 0.08 } }],
    textStyle: 'captionBar', textAnim: 'wordByWord', hookStyle: 'minimal', pace: 1.25,
  },
  luxury: {
    label: 'Lüks / premium', look: 22, trans: ['dipBlack', 'blurFade', 'maskReveal'],
    animIn: ['fadeIn', 'zoomOutIn'], loop: 'driftSlow',
    fx: [{ id: 'vignette', params: { size: 0.72, soft: 0.5, round: 0.6 } }, { id: 'grain', params: { size: 1.3, color: 0 } }],
    textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'outline', pace: 1.35,
  },
  fun: {
    label: 'Əyləncəli', look: 14, trans: ['bounceSlide', 'pushUp', 'randomSquares'],
    animIn: ['bounceIn', 'elasticIn', 'dropIn'], loop: 'wiggle',
    fx: [{ id: 'grade', params: { saturation: 0.3, exposure: 0.08 } }],
    textStyle: 'sticker', textAnim: 'popcorn', hookStyle: 'gradient', pace: 0.9,
  },
  tutorial: {
    label: 'Təlimat / izah', look: 0, trans: ['pushLeft', 'wipeRight', 'fade'],
    animIn: ['slideInR', 'fadeIn'], loop: null,
    fx: [{ id: 'sharpen', params: { radius: 1 } }],
    textStyle: 'captionBar', textAnim: 'wordUp', hookStyle: 'headline', pace: 1.15,
  },
  cinematic: {
    label: 'Kinematik', look: 1, trans: ['dipBlack', 'crossZoom', 'blurFade'],
    animIn: ['fadeIn', 'zoomIn'], loop: 'parallax',
    fx: [{ id: 'vignette', params: { size: 0.75, soft: 0.45, round: 0.6 } }, { id: 'grain', params: { size: 1.5, color: 0 } }],
    textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'outline', pace: 1.4,
  },
  aggressive: {
    label: 'Sərt / diqqət çəkən', look: 9, trans: ['glitchCut', 'rgbSplitCut', 'shake', 'flashColor'],
    animIn: ['glitchIn', 'shakeIn', 'popIn'], loop: 'shakeMid',
    fx: [{ id: 'rgbSplit', params: { amount: 4, angle: 0 } }, { id: 'grade', params: { contrast: 0.25, saturation: 0.15 } }],
    textStyle: 'tiktok', textAnim: 'glitchText', hookStyle: 'headline', pace: 0.75,
  },
  retro: {
    label: 'Retro / VHS', look: 15, trans: ['glitchCut', 'pixelize', 'burnT'],
    animIn: ['glitchIn', 'zoomIn'], loop: 'shakeSoft',
    fx: [{ id: 'vhs', params: { noise: 0.4, wobble: 0.35 } }],
    textStyle: 'outline', textAnim: 'charSpin', hookStyle: 'outline', pace: 1,
  },
};

export const GOALS = {
  sell: 'Satış (məhsul/xidmət)',
  lead: 'Müraciət toplamaq (lead)',
  explain: 'İzah / təlimat',
  brand: 'Tanıtım / brend',
  viral: 'Viral hook / maraq',
  promo: 'Endirim / kampaniya',
};

export const PLATFORMS = {
  tiktok: { label: 'TikTok', aspect: '9:16', hookSec: 1.6, captions: true },
  reels: { label: 'Instagram Reels', aspect: '9:16', hookSec: 1.8, captions: true },
  shorts: { label: 'YouTube Shorts', aspect: '9:16', hookSec: 2, captions: true },
  feed: { label: 'Instagram Feed 4:5', aspect: '4:5', hookSec: 2, captions: true },
  youtube: { label: 'YouTube 16:9', aspect: '16:9', hookSec: 3, captions: false },
};

/* ====================================================== MƏTN KİTABXANASI */
const L = {
  az: {
    hook: {
      viral: ['Diqqət: {T}', '{T} = səhv', 'STOP! {T}', 'Bunu bilmirdin', '3 saniyə ayır', 'Heç kim demir', '{T} haqqında bunu bilmirdin', '{T} ilə ən böyük səhv'],
      sell: ['{T} axtarırsan?', 'Fərqi burdadır', 'Ucuz baha başa gəlir', 'Bir şeyə bax', '{T} seçərkən 1 qayda', 'Bu {T} fərqi hiss etdirir'],
      lead: ['{T} lazımdır?', 'Pulsuz məsləhət', '1 dəqiqəyə həll', 'Nə qədər ödəməlisən?', '{T} üçün pulsuz qiymət'],
      explain: ['{T} necə işləyir?', '3 addımda', 'Sadə izah', 'Başlayanlar üçün', '{T} — 3 addımda'],
      brand: ['Biz {T} edirik', 'Bizim işimiz', 'Niyə məhz biz?', '{T} — bizim işimiz'],
      promo: ['Bu həftə endirim', 'Yalnız bu gün', 'Son şans', '{T} — endirim'],
    },
    problem: ['Çoxu burda səhv edir', 'Problem nədir?', 'Niyə alınmır?', 'Bu tanışdır?', 'Ən çox şikayət'],
    solution: ['Həll sadədir', 'Biz belə edirik', 'Düzgün yol budur', 'Nəticə belə alınır'],
    proof: ['Rəqəmlər', 'Nəticə', 'Niyə işləyir?', 'Təcrübə göstərir'],
    benefit: ['Vaxta qənaət', 'Keyfiyyət zəmanəti', 'Sərfəli qiymət', 'Tez çatdırılma', 'Peşəkar komanda', 'Zəmanətli nəticə', 'Sertifikatlı məhsul', 'Pulsuz konsultasiya'],
    cta: {
      sell: ['Sifariş üçün yaz →', 'Linkə keç, qiyməti gör', 'Profildə link var', 'İndi sifariş et'],
      lead: ['Formu doldur →', 'WhatsApp-a yaz', 'Zəng et, danışaq', 'Pulsuz qiymət al'],
      explain: ['İzlə, daha çox var', 'Saxla, lazım olacaq', 'Şərhdə sualını yaz'],
      brand: ['Bizi izlə', 'Profilə bax', 'Daha çoxu profildə'],
      viral: ['Razısan? Şərh yaz', 'Dostuna göndər', 'İzlə — davamı var'],
      promo: ['Endirimi qaçırma →', 'Kod: İNDİ', 'Son tarix yaxındır'],
    },
    steps: ['Addım 1', 'Addım 2', 'Addım 3', 'Addım 4'],
  },
  tr: {
    hook: {
      viral: ['{T} hakkında bunu bilmiyordun', 'DUR! {T} böyle olmaz', '{T} ile en büyük hata bu', '3 saniye ayır — {T}'],
      sell: ['{T} mı arıyorsun? Dur.', '{T} için ödediğin para boşa', 'Bu {T} farkı hissettirir'],
      lead: ['{T} lazım mı? 1 dakikada çözüm', 'Ücretsiz danışmanlık: {T}'],
      explain: ['{T} nasıl çalışır?', '{T} — 3 adımda'],
      brand: ['Biz {T} yapıyoruz', '{T} — bizim işimiz'],
      promo: ['{T} — bu hafta indirim', 'Sadece bugün: {T}'],
    },
    problem: ['Çoğu burada hata yapıyor:', 'Sorun ne?', 'Neden olmuyor?'],
    solution: ['Çözüm basit:', 'Biz şöyle yapıyoruz:', 'Doğru yol bu:'],
    proof: ['Rakamlar:', 'Sonuç:', 'Neden işe yarıyor?'],
    benefit: ['Zaman tasarrufu', 'Kalite garantisi', 'Uygun fiyat', 'Hızlı teslimat', 'Profesyonel ekip'],
    cta: { sell: ['Sipariş için yaz →', 'Linke git'], lead: ['Formu doldur →', 'WhatsApp\'tan yaz'], explain: ['Takip et'], brand: ['Bizi takip et'], viral: ['Yorum yaz'], promo: ['İndirimi kaçırma →'] },
    steps: ['Adım 1', 'Adım 2', 'Adım 3', 'Adım 4'],
  },
  en: {
    hook: {
      viral: ['You didn\'t know this about {T}', 'STOP! {T} is not like this', 'The biggest mistake with {T}', '3 seconds: {T}'],
      sell: ['Looking for {T}? Wait.', 'You\'re overpaying for {T}', 'This {T} makes the difference'],
      lead: ['Need {T}? Solved in a minute', 'Free advice: {T}'],
      explain: ['How does {T} work?', '{T} — in 3 steps'],
      brand: ['We do {T}', '{T} — that\'s our craft'],
      promo: ['{T} — sale this week', 'Today only: {T}'],
    },
    problem: ['Most people get this wrong:', 'What\'s the problem?', 'Why doesn\'t it work?'],
    solution: ['The fix is simple:', 'Here\'s how we do it:', 'This is the right way:'],
    proof: ['The numbers:', 'The result:', 'Why it works:'],
    benefit: ['Saves time', 'Quality guaranteed', 'Fair price', 'Fast delivery', 'Expert team'],
    cta: { sell: ['Order now →', 'Link in bio'], lead: ['Fill the form →', 'DM us'], explain: ['Follow for more'], brand: ['Follow us'], viral: ['Comment below'], promo: ['Don\'t miss it →'] },
    steps: ['Step 1', 'Step 2', 'Step 3', 'Step 4'],
  },
  ru: {
    hook: {
      viral: ['Ты не знал этого о {T}', 'СТОП! {T} так не делают', 'Главная ошибка с {T}'],
      sell: ['Ищешь {T}? Стой.', 'Ты переплачиваешь за {T}'],
      lead: ['Нужен {T}? Решим за минуту', 'Бесплатная консультация: {T}'],
      explain: ['Как работает {T}?', '{T} — за 3 шага'],
      brand: ['Мы делаем {T}', '{T} — наша работа'],
      promo: ['{T} — скидка на этой неделе'],
    },
    problem: ['Здесь все ошибаются:', 'В чём проблема?'],
    solution: ['Решение простое:', 'Мы делаем так:'],
    proof: ['Цифры:', 'Результат:'],
    benefit: ['Экономия времени', 'Гарантия качества', 'Выгодная цена', 'Быстрая доставка'],
    cta: { sell: ['Заказать →', 'Ссылка в профиле'], lead: ['Заполни форму →'], explain: ['Подпишись'], brand: ['Подпишись'], viral: ['Напиши в комментах'], promo: ['Не упусти →'] },
    steps: ['Шаг 1', 'Шаг 2', 'Шаг 3', 'Шаг 4'],
  },
};

const pick = (arr, seed) => arr[Math.floor(Math.abs(Math.sin(seed * 9301 + 49297) * 233280) % arr.length)];

// Ekran mətni qısa olmalıdır: siyahıdan uzunluğa görə ən uyğununu seç
// xam şablonu qaytarır (beyin şablon üzərindən öyrənsin deyə)
const pickShortRaw = (arr, seed, sub, maxLen = 34) => {
  const n = arr.length;
  const start = Math.floor(Math.abs(Math.sin(seed * 9301 + 49297) * 233280) % n);
  let best = arr[start];
  for (let i = 0; i < n; i++) {
    const raw = arr[(start + i) % n];
    if (!raw.includes('{T}')) continue;
    if (sub(raw).length <= maxLen) return raw;
    if (sub(raw).length < sub(best).length) best = raw;
  }
  for (let i = 0; i < n; i++) {
    const raw = arr[(start + i) % n];
    if (sub(raw).length <= maxLen) return raw;
  }
  return best;
};

/* ------------------------------------------------- mövzunun çıxarılması */
function parsePrompt(prompt) {
  const p = (prompt || '').trim();
  const out = { topic: p, brand: null, audience: null, number: null, price: null };
  const brand = p.match(/\b([A-ZƏÖĞÜŞÇİ][\wƏöğüşçıİ.]{2,}(?:\.[a-z]{2,4})?)\b/);
  if (brand) out.brand = brand[1];
  const num = p.match(/(\d+[.,]?\d*)\s*(manat|azn|₼|\$|usd|eur|%|faiz)/i);
  if (num) out.price = num[0];
  const aud = p.match(/(ustalar|müştərilər|analar|gənclər|sahibkarlar|həkimlər|tələbələr|qadınlar|kişilər|biznes|şirkətlər)/i);
  if (aud) out.audience = aud[1];
  // qısa mövzu: 2-3 mənalı söz (hook kadra sığsın deyə)
  const STOP = /^(və|ilə|üçün|haqqında|olan|bir|bu|o|da|də|ki,?|the|a|an|for|with|about|and|or|to|of|in|on|я|и|для|о|с)$/i;
  const words = p.replace(/([.,;!?—–])(?=\s|$)/g, ' ').replace(/[,;!?—–]/g, ' ').split(/\s+/).filter(w => w && !STOP.test(w));
  let short = words.slice(0, 3).join(' ');
  if (short.length > 24) short = words.slice(0, 2).join(' ');
  if (short.length > 24) short = out.brand || words[0] || 'məhsul';
  out.short = short || 'məhsul';
  out.title = words.slice(0, 6).join(' ');
  return out;
}

/* ========================================== OFLAYN SSENARİ GENERATORU */
export function generateScript({
  prompt = '', seconds = 30, goal = 'sell', tone = 'energetic', lang = 'az',
  platform = 'tiktok', sceneCount = 0, bullets = '', variant = 0, hookTemplate = null,
} = {}) {
  const T = TONES[tone] || TONES.energetic;
  const lib = L[lang] || L.az;
  const P = parsePrompt(prompt);
  const seed = (prompt || 'x').length + seconds + goal.length + variant * 7;
  const topic = P.short;
  const sub = (s) => s.replace(/\{T\}/g, topic).replace(/\{B\}/g, P.brand || topic);

  const userBullets = (bullets || '').split('\n').map(s => s.trim()).filter(Boolean);

  // rol şablonu
  let roles;
  if (goal === 'explain') roles = ['hook', 'step', 'step', 'step', 'result', 'cta'];
  else if (goal === 'viral') roles = ['hook', 'fact', 'fact', 'peak', 'cta'];
  else if (goal === 'brand') roles = ['hook', 'who', 'what', 'proof', 'cta'];
  else if (goal === 'promo') roles = ['hook', 'offer', 'benefit', 'urgency', 'cta'];
  else if (goal === 'lead') roles = ['hook', 'problem', 'solution', 'proof', 'cta'];
  else roles = ['hook', 'problem', 'solution', 'benefit', 'proof', 'cta'];

  const target = sceneCount || Math.max(3, Math.min(9, Math.round(seconds / (T.pace * 4))));
  while (roles.length > target) roles.splice(roles.length - 2, 1);
  while (roles.length < target) roles.splice(roles.length - 1, 0, 'benefit');

  const weights = { hook: 1.15, problem: 1, solution: 1.2, benefit: 0.9, proof: 1, step: 1.1, fact: 0.95, peak: 1.1, result: 1.05, who: 1, what: 1.1, offer: 1.15, urgency: 0.9, cta: 1.1 };
  const totalW = roles.reduce((a, r) => a + (weights[r] || 1), 0);

  let bi = 0, si = 0, usedHook = null;
  const used = new Set();
  const uniq = (arr, sd) => {
    for (let k = 0; k < arr.length; k++) {
      const v = arr[(sd + k) % arr.length];
      if (!used.has(v)) { used.add(v); return v; }
    }
    return arr[sd % arr.length];
  };
  const scenes = roles.map((role, i) => {
    const dur = +(seconds * (weights[role] || 1) / totalW).toFixed(2);
    let onScreen = '', narration = '';
    switch (role) {
      case 'hook': {
        const pool = lib.hook[goal] || lib.hook.viral;
        const raw = (hookTemplate && typeof hookTemplate === 'string')
          ? hookTemplate : pickShortRaw(pool, seed + i, sub, 32);
        usedHook = raw;
        onScreen = sub(raw);
        narration = sub(pick(pool, seed + i));
        break;
      }
      case 'problem':
        onScreen = userBullets[bi] || uniq(lib.problem, seed + i);
        narration = `${pick(lib.problem, seed + i)} ${topic}`;
        if (userBullets[bi]) bi++;
        break;
      case 'what':
        onScreen = userBullets[bi] || uniq(lib.benefit, seed + i * 5);
        narration = `${P.brand || topic}: ${onScreen}`;
        if (userBullets[bi]) bi++;
        break;
      case 'solution':
        onScreen = userBullets[bi] || `${P.brand || topic}`;
        narration = `${pick(lib.solution, seed + i)} ${P.brand || topic}`;
        if (userBullets[bi]) bi++;
        break;
      case 'benefit': case 'fact': case 'offer':
        onScreen = userBullets[bi] || uniq(lib.benefit, seed + i * 3);
        narration = onScreen;
        if (userBullets[bi]) bi++;
        break;
      case 'step':
        onScreen = `${lib.steps[si] || ''} — ${userBullets[bi] || topic}`;
        narration = onScreen; si++; if (userBullets[bi]) bi++;
        break;
      case 'proof': case 'result': case 'peak':
        onScreen = userBullets[bi] || (P.price ? P.price : uniq(lib.proof, seed + i));
        narration = onScreen; if (userBullets[bi]) bi++;
        break;
      case 'who':
        onScreen = P.brand || topic; narration = `${P.brand || topic}`; break;
      case 'urgency':
        onScreen = lang === 'az' ? 'Son tarix yaxınlaşır' : 'Limited time'; narration = onScreen; break;
      case 'cta':
        onScreen = pick(lib.cta[goal] || lib.cta.sell, seed + i);
        narration = onScreen; break;
    }
    return {
      role, dur, onScreen: String(onScreen).trim(), narration: String(narration).trim(),
      style: role === 'hook' ? T.hookStyle : role === 'cta' ? 'sticker' : T.textStyle,
      anim: role === 'hook' ? T.textAnim : role === 'cta' ? 'stamp' : T.textAnim,
    };
  });

  return {
    title: P.title || 'Video',
    topic, brand: P.brand, goal, tone, lang, platform, hookTemplate: usedHook,
    seconds: +scenes.reduce((a, s) => a + s.dur, 0).toFixed(2),
    scenes,
    source: 'oflayn',
  };
}

// Beyin üçün: verilən dil və məqsəd üzrə hook şablonları
export function hookTemplates(lang = 'az', goal = 'sell') {
  const lib = L[lang] || L.az;
  return [...(lib.hook[goal] || lib.hook.viral)];
}

/* ============================================== LLM (öz açarınla, ixtiyari) */
export async function generateScriptLLM(opts, { provider = 'openai', key, model } = {}) {
  if (!key) throw new Error('API açarı yoxdur');
  const sys = `Sən peşəkar qısa video (Reels/TikTok) ssenari yazan rejissorsan.
Cavabı YALNIZ JSON kimi ver, başqa heç nə yazma. Format:
{"title":"...","scenes":[{"role":"hook|problem|solution|benefit|proof|cta","dur":3.2,"onScreen":"ekranda görünən qısa mətn (maks 6 söz)","narration":"səsləndirmə mətni (1-2 cümlə)"}]}
Qaydalar: ümumi müddət ${opts.seconds} saniyə olmalıdır; ${opts.sceneCount || 5}-ə yaxın səhnə; dil: ${opts.lang === 'az' ? 'Azərbaycan dili' : opts.lang}; ton: ${TONES[opts.tone]?.label}; məqsəd: ${GOALS[opts.goal]}.
Ekran mətnləri qısa və zərbəli olsun, klişelərdən qaç.`;
  const user = `Mövzu: ${opts.prompt}\n${opts.bullets ? 'Vacib məqamlar:\n' + opts.bullets : ''}`;

  let url, headers, body;
  if (provider === 'anthropic') {
    url = 'https://api.anthropic.com/v1/messages';
    headers = { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' };
    body = { model: model || 'claude-sonnet-4-5', max_tokens: 1500, system: sys, messages: [{ role: 'user', content: user }] };
  } else if (provider === 'gemini') {
    url = `https://generativelanguage.googleapis.com/v1beta/models/${model || 'gemini-2.0-flash'}:generateContent?key=${encodeURIComponent(key)}`;
    headers = { 'content-type': 'application/json' };
    body = { systemInstruction: { parts: [{ text: sys }] }, contents: [{ parts: [{ text: user }] }] };
  } else {
    url = provider === 'openrouter' ? 'https://openrouter.ai/api/v1/chat/completions' : 'https://api.openai.com/v1/chat/completions';
    headers = { 'content-type': 'application/json', authorization: 'Bearer ' + key };
    body = { model: model || (provider === 'openrouter' ? 'openai/gpt-4o-mini' : 'gpt-4o-mini'), messages: [{ role: 'system', content: sys }, { role: 'user', content: user }], temperature: 0.8 };
  }
  const r = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
  if (!r.ok) throw new Error('API xətası ' + r.status + ': ' + (await r.text()).slice(0, 160));
  const j = await r.json();
  let txt = provider === 'anthropic' ? j.content?.[0]?.text
    : provider === 'gemini' ? j.candidates?.[0]?.content?.parts?.[0]?.text
      : j.choices?.[0]?.message?.content;
  txt = (txt || '').replace(/```json|```/g, '').trim();
  const data = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));
  const T = TONES[opts.tone] || TONES.energetic;
  data.scenes = (data.scenes || []).map(s => ({
    role: s.role || 'benefit', dur: +s.dur || 3,
    onScreen: s.onScreen || '', narration: s.narration || s.onScreen || '',
    style: s.role === 'hook' ? T.hookStyle : s.role === 'cta' ? 'sticker' : T.textStyle,
    anim: s.role === 'hook' ? T.textAnim : s.role === 'cta' ? 'stamp' : T.textAnim,
  }));
  return { ...data, tone: opts.tone, goal: opts.goal, lang: opts.lang, source: provider };
}

/* ================================================ MONTAJIN QURULMASI */
const PALETTES = [
  ['#0f172a', '#1e3a8a', '#60a5fa'], ['#111827', '#7c2d12', '#f59e0b'],
  ['#0b132b', '#1c2541', '#5bc0be'], ['#1a0b2e', '#4c1d95', '#c084fc'],
  ['#0a0a0a', '#1f2937', '#ffffff'], ['#042f2e', '#065f46', '#34d399'],
  ['#1f0a0a', '#7f1d1d', '#fca5a5'], ['#0c0a09', '#44403c', '#fbbf24'],
];

export function buildEdit(project, media, script, opts = {}) {
  const {
    useMedia = true, captions = true, beats = null, paletteIndex = 0,
    addShapes = true, mediaIds = null, style = null,
  } = opts;
  const T = style ? { ...(TONES[script.tone] || TONES.energetic), ...style } : (TONES[script.tone] || TONES.energetic);
  const pal = style?.palette || PALETTES[paletteIndex % PALETTES.length];

  // trekləri təmizlə (səs trekindən başqa)
  for (const tr of project.tracks) {
    if (tr.kind === 'audio') continue;
    tr.clips = [];
  }
  const vt = project.tracks.find(t => t.kind === 'video');
  const ot = project.tracks.find(t => t.kind === 'overlay');
  const tt = project.tracks.find(t => t.kind === 'text');

  const pool = (mediaIds ? mediaIds.map(id => media.get(id)) : media.list())
    .filter(m => m && (m.type === 'video' || m.type === 'image'));
  const hasMedia = useMedia && pool.length > 0;

  let t = 0, numIdx = 1;
  script.scenes.forEach((sc, i) => {
    const dur = Math.max(0.6, sc.dur);
    // ---- fon qatı
    const aiM = opts.sceneMedia?.[i] ? media.get(opts.sceneMedia[i]) : null;
    const bgM = aiM || (hasMedia ? pool[i % pool.length] : null);
    if (bgM) {
      const m = bgM;
      const srcDur = m.duration || 5;
      const seg = Math.max(0, Math.min(srcDur - dur, (Math.floor(i / pool.length) * dur * 1.7) % Math.max(0.1, srcDur - dur || 0.1)));
      const c = newClip({
        type: m.type === 'image' ? 'image' : 'video', mediaId: m.id,
        name: sc.role, start: t, dur, inPoint: m.type === 'image' ? 0 : seg,
        srcDur, fit: 'cover',
        fx: T.fx.map(f => ({ id: f.id, amount: 1, on: true, params: { ...f.params } })),
        animIn: { id: T.animIn[i % T.animIn.length], dur: Math.min(0.5, dur * 0.35), amount: 1 },
        animLoop: aiM
          ? { id: ['kenBurnsIn', 'panRight', 'kenBurnsOut', 'panLeft', 'diagZoom', 'parallax'][i % 6], amount: 1, speed: 1 }
          : (T.loop ? { id: T.loop, amount: 0.9, speed: 1 } : null),
      });
      if (aiM) {
        // AI şəkli üzərində mətn oxunsun deyə yumşaq qaraltma
        c.fx = [
          ...c.fx,
          { id: 'vignette', amount: 0.75, on: true, params: { size: 0.72, soft: 0.6, round: 0.55 } },
          { id: 'grade', amount: 1, on: true, params: { exposure: -0.12, contrast: 0.08, saturation: 0.05, temp: 0, tint: 0, highlights: 0, shadows: -0.08, vibrance: 0.1 } },
        ];
      }
      if (i > 0) {
        const trId = T.trans[i % T.trans.length];
        c.transIn = { id: trId, dur: Math.min(0.45, dur * 0.5), amount: 1, params: {} };
      }
      vt.clips.push(c);
    } else {
      // mediasız: qradiyent fon + forma
      const bg = newClip({
        type: 'shape', name: 'fon ' + sc.role, start: t, dur, fit: 'stretch',
        shape: {
          kind: 'gradientBg', from: i % 2 ? pal[1] : pal[0], to: i % 2 ? pal[0] : pal[1],
          angle: 120 + i * 25, grain: T.grain ?? 0.1, x: 0, y: 0, size: 1, opacity: 1,
        },
        animLoop: { id: 'kenBurnsIn', amount: 0.5, speed: 1 },
        fx: (T.bgFx || []).map(f => ({ id: f.id, amount: f.amount ?? 1, on: true, params: { ...f.params } })),
      });
      if (i > 0) bg.transIn = { id: T.trans[i % T.trans.length], dur: Math.min(0.45, dur * 0.5), amount: 1, params: {} };
      vt.clips.push(bg);
      if (T.texture) {
        ot.clips.push(newClip({
          type: 'shape', name: 'tekstura', start: t, dur, fit: 'stretch',
          shape: {
            kind: T.texture, color: pal[2], size: T.textureSize ?? 0.06,
            strokeW: 0.0015, opacity: T.textureOpacity ?? 0.12,
          },
        }));
      }
      if (addShapes) {
        ot.clips.push(newClip({
          type: 'shape', name: 'aksent', start: t, dur, fit: 'stretch',
          shape: {
            kind: ['ring', 'burst', 'blob', 'waveLine', 'chevron'][i % 5],
            x: i % 2 ? 0.26 : -0.26, y: -0.28 - (i % 3) * 0.05, size: 0.62,
            color: pal[2], strokeColor: pal[2], strokeW: 0.008, filled: i % 5 === 2, animate: true, opacity: 0.5,
            points: 10,
          },
          animIn: { id: 'popIn', dur: 0.4, amount: 1 },
          animLoop: { id: 'float', amount: 1, speed: 1 },
        }));
      }
    }

    // ---- kompozisiya (layout) elementləri
    const LO = layoutFor(sc.role, i, T);
    const accent = pal[2];
    if (LO.bar && sc.onScreen) {
      ot.clips.push(newClip({
        type: 'shape', name: 'zolaq', start: t + 0.08, dur: Math.max(0.4, dur - 0.1), fit: 'stretch',
        shape: {
          kind: 'rect', x: LO.barX ?? (LO.align === 'left' ? -0.26 : 0), y: LO.barY ?? (LO.y - 0.075),
          size: LO.barSize ?? 0.1, ratio: LO.barRatio ?? 4.2, color: accent, filled: true,
          radius: 0.12, opacity: 0.95,
        },
        animIn: { id: 'unfoldIn', dur: 0.35, amount: 1 },
      }));
    }
    if (LO.card) {
      ot.clips.push(newClip({
        type: 'shape', name: 'kart', start: t + 0.04, dur: Math.max(0.4, dur - 0.08), fit: 'stretch',
        shape: {
          kind: 'rect', x: 0, y: LO.y, size: LO.cardSize ?? 0.62, ratio: LO.cardRatio ?? 1.5,
          color: T.cardColor || pal[0], filled: true, radius: 0.07, opacity: LO.cardOpacity ?? 0.82,
        },
        animIn: { id: 'popIn', dur: 0.35, amount: 1 },
      }));
      ot.clips.push(newClip({
        type: 'shape', name: 'kart kənar', start: t + 0.04, dur: Math.max(0.4, dur - 0.08), fit: 'stretch',
        shape: {
          kind: 'rect', x: 0, y: LO.y, size: LO.cardSize ?? 0.62, ratio: LO.cardRatio ?? 1.5,
          color: accent, strokeColor: accent, strokeW: 0.004, filled: false, radius: 0.07, opacity: 0.6,
        },
        animIn: { id: 'popIn', dur: 0.4, amount: 1 },
      }));
    }
    if (LO.num) {
      const nt = newText();
      nt.content = String(numIdx++).padStart(2, '0');
      nt.font = T.font || '"Arial Black", Arial, sans-serif';
      nt.weight = 900; nt.size = 0.085; nt.color = accent;
      nt.stroke = { w: 0, color: '#000' };
      nt.shadow = { x: 0, y: 0, blur: 0, color: '#000', op: 0 };
      nt.align = 'left'; nt.x = LO.numX ?? -0.3; nt.y = (LO.y ?? 0) + (LO.numDy ?? 0.11);
      nt.anim = 'charPop'; nt.animDur = 0.4; nt.uppercase = false;
      tt.clips.push(newClip({
        type: 'text', name: 'nömrə', start: t + 0.06, dur: Math.max(0.4, dur - 0.1), text: nt, fit: 'stretch',
      }));
    }

    // ---- mətn qatı
    if (sc.onScreen) {
      const txt = newText();
      const styleName = T.textStyle && sc.role !== 'hook' && sc.role !== 'cta' ? T.textStyle : sc.style;
      (TEXT_STYLES[styleName] || TEXT_STYLES.tiktok).apply(txt);
      if (T.textColor) txt.color = T.textColor;
      if (T.strokeColor != null) txt.stroke = { w: T.strokeW ?? txt.stroke?.w ?? 0, color: T.strokeColor };
      if (T.font) txt.font = T.font;
      if (T.uppercase != null) txt.uppercase = T.uppercase;
      if (sc.role === 'cta' && T.ctaColor) { txt.bg = { on: true, color: T.ctaColor, op: 1, pad: 0.026, radius: 0.5 }; txt.color = T.ctaTextColor || '#111111'; txt.stroke = { w: 0, color: '#000' }; }
      if (T.highlightColor) txt.highlight = { on: txt.highlight?.on ?? false, color: T.highlightColor, mode: 'word' };
      txt.content = sc.onScreen;
      txt.anim = (T.textAnimOverride && sc.role !== 'hook') ? T.textAnimOverride : (sc.anim || 'charPop');
      txt.animDur = Math.min(0.55, dur * 0.35);
      // uzun mətndə hərf gecikməsini azalt ki, sətir ~0.45 san-ə tam oxunsun
      txt.animStagger = Math.min(0.035, 0.45 / Math.max(6, String(sc.onScreen).length));
      txt.animOut = 'fade'; txt.animOutDur = 0.22;
      // kompozisiya
      txt.size = LO.size;
      txt.align = LO.align;
      txt.x = LO.x ?? 0;
      txt.y = LO.y ?? 0;
      txt.maxWidth = LO.maxWidth ?? 0.84;
      txt.lineHeight = LO.lineHeight ?? 1.08;
      if (txt.size > 0.06 && (txt.letterSpacing || 0) > 0.02) txt.letterSpacing = 0.02;
      if (LO.accentWords && accent) txt.accent = { color: accent, words: LO.accentWords };
      if (sc.role === 'cta' && !T.ctaColor) { txt.bg = { on: true, color: accent, op: 1, pad: 0.026, radius: 0.5 }; txt.color = pal[0]; txt.stroke = { w: 0, color: '#000' }; }
      tt.clips.push(newClip({
        type: 'text', name: sc.onScreen.slice(0, 16), start: t + Math.min(0.04, dur * 0.04),
        dur: Math.max(0.5, dur - 0.05), text: txt, fit: 'stretch',
        animIn: sc.role === 'cta' ? { id: 'popIn', dur: 0.35, amount: 1 } : null,
      }));
    }
    t += dur;
  });

  // brend sətri (kadrın yuxarısında, bütün video boyu)
  const brandName = (script.brand || script.topic || '').trim();
  if (addShapes && brandName && t > 3) {
    const bt = newText();
    bt.content = brandName;
    bt.font = T.font || 'system-ui, sans-serif';
    bt.weight = 700; bt.size = 0.021; bt.color = T.textColor || '#ffffff';
    bt.letterSpacing = 0.16; bt.uppercase = true;
    bt.stroke = { w: 0, color: '#000' };
    bt.shadow = { x: 0, y: 0.002, blur: 0.01, color: '#000000', op: 0.45 };
    bt.align = 'center'; bt.x = 0; bt.y = 0.44; bt.anim = 'fade'; bt.animDur = 0.6;
    tt.clips.push(newClip({
      type: 'text', name: 'brend', start: 0, dur: t, text: bt, fit: 'stretch', opacity: 0.75,
    }));
    ot.clips.push(newClip({
      type: 'shape', name: 'brend xətt', start: 0, dur: t, fit: 'stretch',
      shape: { kind: 'line', x: 0, y: 0.415, size: 0.12, color: pal[2], strokeW: 0.0035, opacity: 0.8, animate: false },
      animIn: { id: 'unfoldIn', dur: 0.5, amount: 1 },
    }));
  }

  // proqres zolağı
  if (addShapes && t > 3) {
    ot.clips.push(newClip({
      type: 'shape', name: 'proqres', start: 0, dur: t, fit: 'stretch',
      shape: { kind: 'progressBar', x: 0, y: -0.46, size: 0.58, color: hasMedia ? '#ffffff' : pal[2], strokeW: 0.008, filled: true, animate: true, opacity: 0.8 },
    }));
  }

  // görünüş
  project.look = { id: 'look', amount: hasMedia ? 1 : 0.5, params: { kind: T.look, fade: 0 } };

  // ritmə oturtma
  if (beats?.length && hasMedia) {
    let bi = 0;
    for (const c of vt.clips) {
      const near = beats.reduce((best, b) => Math.abs(b - c.start) < Math.abs(best - c.start) ? b : best, beats[0]);
      if (Math.abs(near - c.start) < 0.35) c.start = near;
    }
    sortClips(vt);
    for (let i = 0; i < vt.clips.length - 1; i++) vt.clips[i].dur = Math.max(0.4, vt.clips[i + 1].start - vt.clips[i].start);
  }

  for (const tr of project.tracks) sortClips(tr);
  return { duration: t, scenes: script.scenes.length, withMedia: hasMedia };
}

/* ------------------------------------------------ KOMPOZİSİYA (layout) */
// Hər səhnə rolu üçün kadr quruluşu: mətnin ölçüsü, yeri, vurğu elementləri
function layoutFor(role, i, T) {
  const C = T.center === true;      // üslub mərkəzə düzülməyi tələb edirsə
  const L = {
    hook: {
      size: 0.1, align: C ? 'center' : 'left', x: C ? 0 : -0.04, y: 0.17,
      maxWidth: 0.86, lineHeight: 1.02, accentWords: 'longest',
      bar: true, barY: -0.015, barX: C ? 0 : -0.26, barSize: 0.019, barRatio: 13,
    },
    problem: {
      size: 0.072, align: C ? 'center' : 'left', x: C ? 0 : -0.02, y: -0.02,
      maxWidth: 0.8, num: !C, numX: -0.32, numDy: 0.13, accentWords: 'numbers',
    },
    solution: {
      size: 0.078, align: 'center', x: 0, y: 0, maxWidth: 0.74,
      card: true, cardSize: 0.52, cardRatio: 1.55, accentWords: 'longest',
    },
    benefit: {
      size: 0.072, align: C ? 'center' : 'left', x: C ? 0 : -0.02, y: -0.02,
      maxWidth: 0.8, num: !C, numX: -0.32, numDy: 0.13, accentWords: 'numbers',
    },
    fact: { size: 0.075, align: 'center', y: 0, maxWidth: 0.8, accentWords: 'numbers' },
    offer: { size: 0.085, align: 'center', y: 0.02, maxWidth: 0.8, bar: true, barY: -0.085, barSize: 0.018, barRatio: 10, accentWords: 'numbers' },
    step: {
      size: 0.07, align: C ? 'center' : 'left', x: C ? 0 : -0.02, y: -0.02,
      maxWidth: 0.78, num: true, numX: C ? 0 : -0.32, numDy: 0.13,
    },
    proof: { size: 0.115, align: 'center', y: 0.04, maxWidth: 0.82, lineHeight: 1, accentWords: 'numbers' },
    result: { size: 0.1, align: 'center', y: 0.03, maxWidth: 0.82, accentWords: 'numbers' },
    peak: { size: 0.105, align: 'center', y: 0.02, maxWidth: 0.84, accentWords: 'longest' },
    who: { size: 0.095, align: 'center', y: 0.05, maxWidth: 0.8, bar: true, barY: -0.05, barSize: 0.017, barRatio: 9 },
    what: { size: 0.075, align: 'center', y: 0, maxWidth: 0.76, card: true, cardSize: 0.5, cardRatio: 1.6 },
    urgency: { size: 0.082, align: 'center', y: 0, maxWidth: 0.8, accentWords: 'last' },
    cta: { size: 0.058, align: 'center', y: -0.02, maxWidth: 0.74 },
  }[role] || { size: 0.075, align: 'center', y: 0, maxWidth: 0.8, accentWords: 'longest' };
  // kiçik variasiya ki, hər səhnə eyni görünməsin
  if (!L.card && !L.bar && i % 2 === 1 && L.align === 'left') L.y = (L.y ?? 0) - 0.06;
  return { ...L, ...(T.layoutOverrides?.[role] || {}) };
}

/* -------------------------------------- səsləndirmə mətni (kopyalamaq üçün) */
export function narrationText(script) {
  return script.scenes.map((s, i) => `${i + 1}. [${s.role}] ${s.narration}`).join('\n');
}
export function srtFromScript(script) {
  let t = 0, out = [];
  const fmt = (x) => {
    const h = String(Math.floor(x / 3600)).padStart(2, '0');
    const m = String(Math.floor(x / 60) % 60).padStart(2, '0');
    const s = String(Math.floor(x % 60)).padStart(2, '0');
    const ms = String(Math.round((x % 1) * 1000)).padStart(3, '0');
    return `${h}:${m}:${s},${ms}`;
  };
  script.scenes.forEach((s, i) => {
    out.push(`${i + 1}\n${fmt(t)} --> ${fmt(t + s.dur)}\n${s.narration || s.onScreen}\n`);
    t += s.dur;
  });
  return out.join('\n');
}
