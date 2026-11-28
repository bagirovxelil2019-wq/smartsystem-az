// Montaj AI — səhnələr üçün AI görüntü (şəkil) generatoru
// Provayderlər: pulsuz (açarsız) · OpenAI · Gemini · Fal — açar yalnız brauzerdə saxlanılır.

export const IMG_PROVIDERS = {
  server: { label: 'Bizim server (öz GPU)', key: false, note: 'Açar lazım deyil — serverdə saxlanılır' },
  free: { label: 'Pulsuz (açar lazım deyil)', key: false, note: 'Açıq Flux modeli — gözləmə 4-10 san' },
  openai: { label: 'OpenAI (gpt-image-1)', key: true, note: 'Ən keyfiyyətli, ödənişli' },
  gemini: { label: 'Google Gemini', key: true, note: 'Sürətli, ucuz' },
  fal: { label: 'Fal.ai (Flux)', key: true, note: 'Çox sürətli' },
  none: { label: 'AI görüntü yox (qrafika fon)', key: false, note: '' },
};

/* ---------------------------------------------- görüntü promptu */
const STYLE_WORDS = {
  neonNight: 'neon lit night city, cyan and magenta rim light, wet asphalt reflections, cinematic',
  luxBlack: 'luxury dark product photography, black and gold, soft studio light, elegant',
  cleanWhite: 'bright clean minimal studio, white background, soft shadows, editorial',
  cinema: 'cinematic film still, teal and orange grade, shallow depth of field, anamorphic',
  tiktokPop: 'vibrant punchy colors, high energy, bold lighting, social media aesthetic',
  retroVhs: 'retro 90s vhs look, grainy, analog colors, nostalgic',
  pastelSoft: 'soft pastel tones, gentle light, airy, delicate',
  brutalRed: 'high contrast dramatic red and black, hard light, bold',
  corpBlue: 'clean corporate photography, blue tones, professional, bright office',
  gradientMesh: 'modern 3d abstract gradient shapes, purple and blue, soft glow, glass',
  winterIce: 'cold winter light, ice blue tones, frost, crisp',
  fireHot: 'warm fiery orange light, embers, dramatic heat, intense',
  natureGreen: 'lush natural greenery, soft daylight, organic, fresh',
  sandOrganic: 'warm beige organic textures, natural materials, artisanal, soft shadows',
  cyberpunk: 'cyberpunk futuristic scene, holographic magenta light, high tech, detailed',
  matrixGreen: 'dark server room, green code glow, technology, moody',
  holo: 'futuristic holographic interface, cyan glow, hi-tech presentation, clean',
  newspaper: 'documentary photo, high contrast, editorial journalism, grainy',
  sketchHand: 'hand drawn pencil illustration style, paper texture, light sketch',
  comic: 'bold comic book illustration, halftone dots, dynamic, colorful',
  ocean: 'ocean water, turquoise light, refreshing, travel photography',
  sunset: 'golden hour sunset light, warm glow, lens flare, beautiful',
  noir: 'black and white film noir, dramatic shadows, high contrast, moody',
  electricYellow: 'bold yellow and black graphic scene, high energy, striking',
  medical: 'clean modern clinic, soft blue and white, professional healthcare',
  food: 'appetizing food photography, warm light, steam, close up, delicious',
  auto: 'automotive photography, dark metallic, motion blur, powerful',
  industrial: 'construction site, industrial materials, worker, orange safety tones, realistic',
  beauty: 'beauty close up, soft glowing skin, pink tones, elegant',
  sport: 'athletic action shot, dynamic motion, dramatic gym light, powerful',
  education: 'modern classroom, bright, students learning, clean',
  realEstate: 'modern interior architecture, wide angle, natural light, premium',
};

// Azərbaycanca mətndən ingiliscə vizual prompt
export function imagePrompt(scene, styleId, topic, extra = '') {
  const sw = STYLE_WORDS[styleId] || 'cinematic photography, professional lighting';
  const base = `${topic}${extra ? ', ' + extra : ''}`;
  const roleHint = {
    hook: 'eye catching hero shot, dramatic',
    problem: 'problem situation, damaged or messy detail, realistic',
    solution: 'the solution in action, clean professional result',
    benefit: 'close up detail showing quality',
    proof: 'professional result, satisfying detail',
    step: 'step by step process shot',
    cta: 'inviting final hero shot',
  }[scene.role] || 'relevant professional shot';
  return `${base}, ${roleHint}, ${sw}, vertical composition, no text, no watermark, no letters, photorealistic, highly detailed`;
}

/* ---------------------------------------------- generasiya */
export async function generateImage({ provider = 'free', key = '', prompt, w = 768, h = 1344, seed = 0, signal }) {
  if (provider === 'server') {
    const r = await fetch('/api/image', {
      method: 'POST', signal,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ prompt, w, h, seed }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.hint ? j.error + ' — ' + j.hint : (j.error || 'server xətası ' + r.status));
    if (!j.image) throw new Error('server şəkil qaytarmadı');
    return b64ToBlob(j.image, j.mime || 'image/png');
  }
  if (provider === 'free') {
    const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}`
      + `?width=${w}&height=${h}&model=flux&nologo=true&enhance=true&seed=${seed || Math.floor(Math.random() * 1e6)}`;
    const r = await fetch(url, { signal, mode: 'cors' });
    if (!r.ok) throw new Error('pulsuz servis cavab vermədi (' + r.status + ')');
    return await r.blob();
  }
  if (provider === 'openai') {
    if (!key) throw new Error('OpenAI açarı yoxdur');
    const r = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST', signal,
      headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key },
      body: JSON.stringify({ model: 'gpt-image-1', prompt, size: w > h ? '1536x1024' : '1024x1536', n: 1 }),
    });
    if (!r.ok) throw new Error('OpenAI: ' + (await r.text()).slice(0, 140));
    const j = await r.json();
    const b64 = j.data?.[0]?.b64_json;
    if (!b64) throw new Error('OpenAI şəkil qaytarmadı');
    return b64ToBlob(b64, 'image/png');
  }
  if (provider === 'gemini') {
    if (!key) throw new Error('Gemini açarı yoxdur');
    const model = 'gemini-2.0-flash-preview-image-generation';
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST', signal,
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseModalities: ['IMAGE', 'TEXT'] },
      }),
    });
    if (!r.ok) throw new Error('Gemini: ' + (await r.text()).slice(0, 140));
    const j = await r.json();
    const part = j.candidates?.[0]?.content?.parts?.find(p => p.inlineData || p.inline_data);
    const d = part?.inlineData || part?.inline_data;
    if (!d?.data) throw new Error('Gemini şəkil qaytarmadı');
    return b64ToBlob(d.data, d.mimeType || d.mime_type || 'image/png');
  }
  if (provider === 'fal') {
    if (!key) throw new Error('Fal açarı yoxdur');
    const r = await fetch('https://fal.run/fal-ai/flux/schnell', {
      method: 'POST', signal,
      headers: { 'content-type': 'application/json', authorization: 'Key ' + key },
      body: JSON.stringify({ prompt, image_size: w > h ? 'landscape_16_9' : 'portrait_16_9', num_images: 1 }),
    });
    if (!r.ok) throw new Error('Fal: ' + (await r.text()).slice(0, 140));
    const j = await r.json();
    const u = j.images?.[0]?.url;
    if (!u) throw new Error('Fal şəkil qaytarmadı');
    const ir = await fetch(u, { signal });
    return await ir.blob();
  }
  throw new Error('naməlum provayder');
}

function b64ToBlob(b64, type) {
  const bin = atob(b64);
  const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new Blob([arr], { type });
}

/* --------------------- bütün səhnələr üçün paralel generasiya */
export async function generateSceneImages({
  script, styleId, topic, provider, key, w, h, onProgress = () => { }, signal, extra = '',
}) {
  const scenes = script.scenes;
  let done = 0;
  const jobs = scenes.map(async (sc, i) => {
    const p = imagePrompt(sc, styleId, topic, extra);
    try {
      const blob = await generateImage({ provider, key, prompt: p, w, h, seed: (i + 1) * 7777, signal });
      done++; onProgress({ done, total: scenes.length, index: i, ok: true });
      return { index: i, blob, prompt: p };
    } catch (e) {
      done++; onProgress({ done, total: scenes.length, index: i, ok: false, error: e.message });
      return { index: i, blob: null, error: e.message, prompt: p };
    }
  });
  return await Promise.all(jobs);
}
