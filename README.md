# Montaj AI

Mətndən video: mövzunu yazırsan — ssenari, AI səhnə şəkilləri, mətn animasiyaları,
keçidlər və rəng işi avtomatik qurulur, MP4 çıxır. Render brauzerdə, server xərci yoxdur.

- 47 vizual üslub · 80 effekt · 81 keçid · 86 hərəkət preseti · 29 mətn animasiyası
- 🧠 Beyin: hansı üslubun və hook-un işlədiyini öyrənir, qaliblərdən yeni variantlar törədir
- AI görüntü: öz serverimiz (RunPod GPU) / pulsuz / OpenAI / Gemini / Fal
- `api/image.js` — öz şəkil serverimiz; açarlar Vercel env-də qalır
- `studio.html` — peşəkar rejim: timeline, keyframe, maska, effekt zənciri

## Öz GPU-nu qoşmaq
Vercel → Settings → Environment Variables:
`RUNPOD_API_KEY`, `RUNPOD_ENDPOINT` (və ya ehtiyat: `FAL_KEY` / `OPENAI_API_KEY` / `GEMINI_API_KEY`)
