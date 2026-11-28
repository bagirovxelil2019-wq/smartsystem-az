// Montaj AI — öz şəkil serverimiz (Vercel serverless function)
// Brauzer buraya müraciət edir, açar yalnız serverdə qalır.
// Dəstək: RunPod serverless (öz GPU) → Fal → OpenAI → Gemini (hansı konfiqurasiya olunubsa)
//
// Vercel-də Environment Variables:
//   RUNPOD_API_KEY, RUNPOD_ENDPOINT   (öz GPU endpoint-i; əsas yol)
//   RUNPOD_MODEL_INPUT                (ixtiyari JSON şablonu, {{prompt}} {{w}} {{h}})
//   FAL_KEY | OPENAI_API_KEY | GEMINI_API_KEY   (ehtiyat yollar)
//   GEN_DAILY_LIMIT                   (bir IP üçün gündəlik limit, default 60)

const mem = globalThis.__montajRate || (globalThis.__montajRate = new Map());

function rateOk(ip, limit) {
  const day = new Date().toISOString().slice(0, 10);
  const key = ip + '|' + day;
  const n = (mem.get(key) || 0) + 1;
  mem.set(key, n);
  if (mem.size > 5000) mem.clear();
  return n <= limit;
}

const json = (res, code, obj) => {
  res.statusCode = code;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(obj));
};

module.exports = async function handler(req, res) {
  res.setHeader('access-control-allow-origin', '*');
  res.setHeader('access-control-allow-headers', 'content-type');
  res.setHeader('access-control-allow-methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
  if (req.method !== 'POST') return json(res, 405, { error: 'yalnız POST' });

  let body = req.body;
  if (!body || typeof body === 'string') {
    try { body = JSON.parse(body || '{}'); } catch { body = {}; }
  }
  const prompt = String(body.prompt || '').slice(0, 1500);
  const w = Math.min(1536, Math.max(256, +body.w || 768));
  const h = Math.min(1536, Math.max(256, +body.h || 1344));
  const seed = Math.floor(+body.seed || Math.random() * 1e6);
  if (!prompt) return json(res, 400, { error: 'prompt boşdur' });

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'anon';
  const limit = +(process.env.GEN_DAILY_LIMIT || 60);
  if (!rateOk(ip, limit)) return json(res, 429, { error: `gündəlik limit (${limit}) doldu` });

  const providers = [];
  if (process.env.RUNPOD_API_KEY && process.env.RUNPOD_ENDPOINT) providers.push(runpod);
  if (process.env.FAL_KEY) providers.push(fal);
  if (process.env.OPENAI_API_KEY) providers.push(openai);
  if (process.env.GEMINI_API_KEY) providers.push(gemini);

  if (!providers.length) {
    return json(res, 503, {
      error: 'server hələ qurulmayıb',
      hint: 'Vercel → Settings → Environment Variables: RUNPOD_API_KEY + RUNPOD_ENDPOINT (və ya FAL_KEY / OPENAI_API_KEY / GEMINI_API_KEY) əlavə et',
    });
  }

  const errors = [];
  for (const p of providers) {
    try {
      const out = await p({ prompt, w, h, seed });
      if (out?.b64) return json(res, 200, { image: out.b64, mime: out.mime || 'image/png', via: p.name });
    } catch (e) {
      errors.push(p.name + ': ' + (e.message || e).toString().slice(0, 200));
    }
  }
  return json(res, 502, { error: 'şəkil alınmadı', details: errors });
};

/* ------------------------------------------------- RunPod (öz GPU) */
async function runpod({ prompt, w, h, seed }) {
  const ep = process.env.RUNPOD_ENDPOINT.replace(/^https?:\/\/[^/]+\/v2\//, '').replace(/\/$/, '');
  const base = `https://api.runpod.ai/v2/${ep}`;
  const tpl = process.env.RUNPOD_MODEL_INPUT;
  let input;
  if (tpl) {
    input = JSON.parse(
      tpl.replace(/\{\{prompt\}\}/g, JSON.stringify(prompt).slice(1, -1))
        .replace(/\{\{w\}\}/g, w).replace(/\{\{h\}\}/g, h).replace(/\{\{seed\}\}/g, seed)
    );
  } else {
    input = { prompt, width: w, height: h, num_inference_steps: 8, guidance_scale: 3.5, seed };
  }
  const headers = { 'content-type': 'application/json', authorization: 'Bearer ' + process.env.RUNPOD_API_KEY };

  // əvvəlcə runsync (90 san-a qədər)
  let r = await fetch(`${base}/runsync`, { method: 'POST', headers, body: JSON.stringify({ input }) });
  let j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(r.status + ' ' + JSON.stringify(j).slice(0, 180));

  // uzun sürərsə növbəyə düşür — polling
  if (j.status && ['IN_QUEUE', 'IN_PROGRESS'].includes(j.status) && j.id) {
    const until = Date.now() + 110000;
    while (Date.now() < until) {
      await new Promise(s => setTimeout(s, 1500));
      const sr = await fetch(`${base}/status/${j.id}`, { headers });
      j = await sr.json();
      if (j.status === 'COMPLETED') break;
      if (['FAILED', 'CANCELLED', 'TIMED_OUT'].includes(j.status)) throw new Error('RunPod: ' + j.status + ' ' + JSON.stringify(j.error || '').slice(0, 140));
    }
  }
  const b64 = findImage(j.output ?? j);
  if (!b64) throw new Error('cavabda şəkil tapılmadı: ' + JSON.stringify(j).slice(0, 200));
  if (/^https?:\/\//.test(b64)) return { b64: await urlToB64(b64) };
  return { b64: b64.replace(/^data:[^,]+,/, '') };
}

// müxtəlif worker cavab formatlarından şəkli tap
function findImage(o, depth = 0) {
  if (!o || depth > 5) return null;
  if (typeof o === 'string') {
    if (o.length > 200 && /^[A-Za-z0-9+/=\s]+$/.test(o.slice(0, 120))) return o;
    if (/^data:image\//.test(o)) return o;
    if (/^https?:\/\/.*\.(png|jpe?g|webp)(\?|$)/i.test(o)) return o;
    return null;
  }
  if (Array.isArray(o)) { for (const x of o) { const r = findImage(x, depth + 1); if (r) return r; } return null; }
  if (typeof o === 'object') {
    for (const k of ['image', 'image_base64', 'images', 'image_url', 'url', 'output', 'data', 'result', 'artifacts', 'base64']) {
      if (o[k] != null) { const r = findImage(o[k], depth + 1); if (r) return r; }
    }
    for (const v of Object.values(o)) { const r = findImage(v, depth + 1); if (r) return r; }
  }
  return null;
}

async function urlToB64(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error('şəkil endirilmədi ' + r.status);
  const buf = Buffer.from(await r.arrayBuffer());
  return buf.toString('base64');
}

/* ------------------------------------------------- ehtiyat provayderlər */
async function fal({ prompt, w, h, seed }) {
  const r = await fetch('https://fal.run/fal-ai/flux/schnell', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Key ' + process.env.FAL_KEY },
    body: JSON.stringify({ prompt, image_size: w > h ? 'landscape_16_9' : 'portrait_16_9', num_images: 1, seed }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(JSON.stringify(j).slice(0, 180));
  const u = j.images?.[0]?.url;
  if (!u) throw new Error('şəkil yoxdur');
  return { b64: await urlToB64(u) };
}

async function openai({ prompt, w, h }) {
  const r = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + process.env.OPENAI_API_KEY },
    body: JSON.stringify({ model: 'gpt-image-1', prompt, size: w > h ? '1536x1024' : '1024x1536', n: 1 }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(JSON.stringify(j.error || j).slice(0, 180));
  const b64 = j.data?.[0]?.b64_json;
  if (!b64) throw new Error('şəkil yoxdur');
  return { b64 };
}

async function gemini({ prompt }) {
  const model = 'gemini-2.0-flash-preview-image-generation';
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${process.env.GEMINI_API_KEY}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['IMAGE', 'TEXT'] } }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error(JSON.stringify(j.error || j).slice(0, 180));
  const part = j.candidates?.[0]?.content?.parts?.find(p => p.inlineData || p.inline_data);
  const d = part?.inlineData || part?.inline_data;
  if (!d?.data) throw new Error('şəkil yoxdur');
  return { b64: d.data, mime: d.mimeType || 'image/png' };
}
