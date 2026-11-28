// Montaj Studio v3 — easing, motion presetləri, sürət əyriləri

/* ------------------------------------------------------------ EASING */
const c1 = 1.70158, c2 = c1 * 1.525, c3 = c1 + 1, c4 = (2 * Math.PI) / 3, c5 = (2 * Math.PI) / 4.5;
const bounceOut = (x) => {
  const n1 = 7.5625, d1 = 2.75;
  if (x < 1 / d1) return n1 * x * x;
  if (x < 2 / d1) return n1 * (x -= 1.5 / d1) * x + 0.75;
  if (x < 2.5 / d1) return n1 * (x -= 2.25 / d1) * x + 0.9375;
  return n1 * (x -= 2.625 / d1) * x + 0.984375;
};

export const EASING = {
  linear: { label: 'Xətti', fn: x => x },
  smooth: { label: 'Yumşaq', fn: x => x * x * (3 - 2 * x) },
  easeIn: { label: 'Yavaş başlayan', fn: x => x * x },
  easeOut: { label: 'Yavaş bitən', fn: x => 1 - (1 - x) ** 2 },
  easeInOut: { label: 'Yavaş-sürətli-yavaş', fn: x => x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2 },
  cubicIn: { label: 'Kubik (giriş)', fn: x => x ** 3 },
  cubicOut: { label: 'Kubik (çıxış)', fn: x => 1 - (1 - x) ** 3 },
  cubicInOut: { label: 'Kubik (ikitərəfli)', fn: x => x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2 },
  quartOut: { label: 'Kəskin çıxış', fn: x => 1 - (1 - x) ** 4 },
  quintOut: { label: 'Çox kəskin çıxış', fn: x => 1 - (1 - x) ** 5 },
  expoOut: { label: 'Eksponensial', fn: x => x === 1 ? 1 : 1 - 2 ** (-10 * x) },
  circOut: { label: 'Dairəvi', fn: x => Math.sqrt(1 - (x - 1) ** 2) },
  backIn: { label: 'Geri çəkilən', fn: x => c3 * x ** 3 - c1 * x ** 2 },
  backOut: { label: 'Aşan (overshoot)', fn: x => 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2 },
  backInOut: { label: 'İkitərəfli aşan', fn: x => x < 0.5 ? ((2 * x) ** 2 * ((c2 + 1) * 2 * x - c2)) / 2 : ((2 * x - 2) ** 2 * ((c2 + 1) * (x * 2 - 2) + c2) + 2) / 2 },
  elasticOut: { label: 'Elastik', fn: x => x === 0 ? 0 : x === 1 ? 1 : 2 ** (-10 * x) * Math.sin((x * 10 - 0.75) * c4) + 1 },
  elasticInOut: { label: 'Elastik (ikitərəfli)', fn: x => x === 0 ? 0 : x === 1 ? 1 : x < 0.5 ? -(2 ** (20 * x - 10) * Math.sin((20 * x - 11.125) * c5)) / 2 : (2 ** (-20 * x + 10) * Math.sin((20 * x - 11.125) * c5)) / 2 + 1 },
  bounceOut: { label: 'Tullanan', fn: bounceOut },
  bounceIn: { label: 'Tullanan (giriş)', fn: x => 1 - bounceOut(1 - x) },
  spring: { label: 'Yay (spring)', fn: x => 1 - Math.cos(x * 4.5 * Math.PI) * Math.exp(-x * 6) },
  hold: { label: 'Pilləli (hold)', fn: x => x >= 1 ? 1 : 0 },
};
export const ease = (id, x) => (EASING[id] || EASING.smooth).fn(Math.max(0, Math.min(1, x)));

/* --------------------------------------------------- MOTION PRESETLƏRİ */
// Hər preset: fn(t) → { dx, dy, sc, scx, scy, rot, op, skx, sky, blur }
// t: 0..1 (giriş üçün 0→1, çıxış üçün 1→0 kimi çağırılır), dx/dy kadr payı

const P = {};
const mk = (id, label, group, fn, opts = {}) => { P[id] = { id, label, group, fn, ...opts }; };

/* --- GİRİŞ --- */
mk('fadeIn', 'Fade', 'in', t => ({ op: t }));
mk('zoomIn', 'Zoom in', 'in', t => ({ op: Math.min(1, t * 2), sc: 0.72 + 0.28 * ease('cubicOut', t) }));
mk('zoomOutIn', 'Zoom out (giriş)', 'in', t => ({ op: Math.min(1, t * 2), sc: 1.35 - 0.35 * ease('cubicOut', t) }));
mk('popIn', 'Pop (overshoot)', 'in', t => ({ op: Math.min(1, t * 3), sc: 0.4 + 0.6 * ease('backOut', t) }));
mk('bounceIn', 'Tullanaraq', 'in', t => ({ op: Math.min(1, t * 3), sc: 0.5 + 0.5 * ease('bounceOut', t) }));
mk('elasticIn', 'Elastik', 'in', t => ({ op: Math.min(1, t * 3), sc: 0.6 + 0.4 * ease('elasticOut', t) }));
mk('springIn', 'Yay', 'in', t => ({ op: Math.min(1, t * 3), sc: 0.8 + 0.2 * ease('spring', t) }));
mk('slideInL', 'Soldan sürüşmə', 'in', t => ({ op: Math.min(1, t * 2.5), dx: -0.6 * (1 - ease('cubicOut', t)) }));
mk('slideInR', 'Sağdan sürüşmə', 'in', t => ({ op: Math.min(1, t * 2.5), dx: 0.6 * (1 - ease('cubicOut', t)) }));
mk('slideInU', 'Aşağıdan sürüşmə', 'in', t => ({ op: Math.min(1, t * 2.5), dy: -0.6 * (1 - ease('cubicOut', t)) }));
mk('slideInD', 'Yuxarıdan sürüşmə', 'in', t => ({ op: Math.min(1, t * 2.5), dy: 0.6 * (1 - ease('cubicOut', t)) }));
mk('flyInL', 'Soldan uçuş', 'in', t => ({ op: 1, dx: -1.2 * (1 - ease('quintOut', t)), rot: -18 * (1 - ease('quintOut', t)) }));
mk('flyInR', 'Sağdan uçuş', 'in', t => ({ op: 1, dx: 1.2 * (1 - ease('quintOut', t)), rot: 18 * (1 - ease('quintOut', t)) }));
mk('dropIn', 'Düşmə', 'in', t => ({ op: 1, dy: 0.9 * (1 - ease('bounceOut', t)), sc: 1 + 0.08 * (1 - ease('bounceOut', t)) }));
mk('rotateIn', 'Fırlanaraq', 'in', t => ({ op: Math.min(1, t * 2), rot: -180 * (1 - ease('cubicOut', t)), sc: 0.5 + 0.5 * ease('cubicOut', t) }));
mk('spinIn', 'Burulma', 'in', t => ({ op: Math.min(1, t * 2), rot: 540 * (1 - ease('quintOut', t)), sc: 0.3 + 0.7 * ease('quintOut', t) }));
mk('flipInX', 'Çevrilmə (üfüqi)', 'in', t => ({ op: Math.min(1, t * 2), scx: Math.max(0.02, Math.abs(Math.cos((1 - ease('cubicOut', t)) * Math.PI))) }));
mk('flipInY', 'Çevrilmə (şaquli)', 'in', t => ({ op: Math.min(1, t * 2), scy: Math.max(0.02, Math.abs(Math.cos((1 - ease('cubicOut', t)) * Math.PI))) }));
mk('blurIn', 'Blur-dan çıxma', 'in', t => ({ op: Math.min(1, t * 1.6), blur: 26 * (1 - ease('cubicOut', t)), sc: 1.06 - 0.06 * t }));
mk('glitchIn', 'Glitch giriş', 'in', t => ({ op: t > 0.1 ? 1 : 0, dx: (1 - t) * (Math.random() - 0.5) * 0.06, glitch: (1 - t) }));
mk('skewIn', 'Əyilərək', 'in', t => ({ op: Math.min(1, t * 2), skx: 35 * (1 - ease('cubicOut', t)), dx: -0.2 * (1 - ease('cubicOut', t)) }));
mk('stretchIn', 'Dartılaraq', 'in', t => ({ op: Math.min(1, t * 2), scx: 0.3 + 0.7 * ease('backOut', t), scy: 1.6 - 0.6 * ease('backOut', t) }));
mk('whipIn', 'Whip giriş', 'in', t => ({ op: 1, dx: -0.8 * (1 - ease('expoOut', t)), blur: 30 * (1 - ease('expoOut', t)) }));
mk('kenIn', 'Ken Burns giriş', 'in', t => ({ op: Math.min(1, t * 2), sc: 1.12 - 0.12 * t, dy: 0.03 * (1 - t) }));
mk('zoomBlurIn', 'Zoom blur giriş', 'in', t => ({ op: Math.min(1, t * 2), sc: 1.5 - 0.5 * ease('quartOut', t), zblur: (1 - ease('quartOut', t)) }));
mk('shakeIn', 'Sarsılaraq', 'in', t => ({ op: Math.min(1, t * 3), dx: (1 - t) * Math.sin(t * 60) * 0.03, dy: (1 - t) * Math.cos(t * 47) * 0.03, sc: 0.9 + 0.1 * t }));

/* --- ÇIXIŞ (t: 1 → 0 kimi verilir, yəni 1 = tam görünür) --- */
mk('fadeOut', 'Fade', 'out', t => ({ op: t }));
mk('zoomOutO', 'Zoom out', 'out', t => ({ op: Math.min(1, t * 2), sc: 0.72 + 0.28 * ease('cubicIn', t) }));
mk('zoomInO', 'Zoom in (çıxış)', 'out', t => ({ op: Math.min(1, t * 2), sc: 1.4 - 0.4 * ease('cubicIn', t) }));
mk('popOut', 'Pop çıxış', 'out', t => ({ op: Math.min(1, t * 3), sc: 0.3 + 0.7 * ease('backIn', t) }));
mk('slideOutL', 'Sola sürüşmə', 'out', t => ({ op: Math.min(1, t * 2.5), dx: -0.6 * (1 - ease('cubicIn', t)) }));
mk('slideOutR', 'Sağa sürüşmə', 'out', t => ({ op: Math.min(1, t * 2.5), dx: 0.6 * (1 - ease('cubicIn', t)) }));
mk('slideOutU', 'Yuxarı sürüşmə', 'out', t => ({ op: Math.min(1, t * 2.5), dy: 0.6 * (1 - ease('cubicIn', t)) }));
mk('slideOutD', 'Aşağı sürüşmə', 'out', t => ({ op: Math.min(1, t * 2.5), dy: -0.6 * (1 - ease('cubicIn', t)) }));
mk('flyOutR', 'Sağa uçuş', 'out', t => ({ op: 1, dx: 1.3 * (1 - ease('cubicIn', t)), rot: 20 * (1 - ease('cubicIn', t)) }));
mk('dropOut', 'Aşağı düşmə', 'out', t => ({ op: 1, dy: -1.2 * (1 - ease('cubicIn', t)), rot: -12 * (1 - t) }));
mk('rotateOut', 'Fırlanaraq çıxış', 'out', t => ({ op: Math.min(1, t * 2), rot: 180 * (1 - ease('cubicIn', t)), sc: 0.4 + 0.6 * ease('cubicIn', t) }));
mk('flipOutX', 'Çevrilərək çıxış', 'out', t => ({ op: Math.min(1, t * 2), scx: Math.max(0.02, Math.abs(Math.cos((1 - ease('cubicIn', t)) * Math.PI))) }));
mk('blurOut', 'Blur-a keçid', 'out', t => ({ op: Math.min(1, t * 1.6), blur: 26 * (1 - ease('cubicIn', t)), sc: 1 + 0.06 * (1 - t) }));
mk('whipOut', 'Whip çıxış', 'out', t => ({ op: 1, dx: 0.8 * (1 - ease('expoOut', 1 - (1 - t))), blur: 30 * (1 - t) }));
mk('glitchOut', 'Glitch çıxış', 'out', t => ({ op: t > 0.08 ? 1 : 0, glitch: (1 - t) }));
mk('stretchOut', 'Dartılaraq çıxış', 'out', t => ({ op: Math.min(1, t * 2), scx: 0.2 + 0.8 * ease('cubicIn', t), scy: 1.8 - 0.8 * ease('cubicIn', t) }));
mk('shrinkOut', 'Nöqtəyə yığılma', 'out', t => ({ op: 1, sc: ease('cubicIn', t), rot: 90 * (1 - t) }));

/* --- DAVAMLI (loop) --- */
mk('kenBurnsIn', 'Ken Burns (yaxınlaşma)', 'loop', (t, a = 1) => ({ sc: 1 + 0.18 * a * t }));
mk('kenBurnsOut', 'Ken Burns (uzaqlaşma)', 'loop', (t, a = 1) => ({ sc: 1 + 0.18 * a * (1 - t) }));
mk('panRight', 'Sağa pan', 'loop', (t, a = 1) => ({ sc: 1 + 0.12 * a, dx: -0.1 * a * (t - 0.5) * 2 }));
mk('panLeft', 'Sola pan', 'loop', (t, a = 1) => ({ sc: 1 + 0.12 * a, dx: 0.1 * a * (t - 0.5) * 2 }));
mk('panUp', 'Yuxarı pan', 'loop', (t, a = 1) => ({ sc: 1 + 0.12 * a, dy: -0.1 * a * (t - 0.5) * 2 }));
mk('panDown', 'Aşağı pan', 'loop', (t, a = 1) => ({ sc: 1 + 0.12 * a, dy: 0.1 * a * (t - 0.5) * 2 }));
mk('diagZoom', 'Diaqonal zoom', 'loop', (t, a = 1) => ({ sc: 1 + 0.2 * a * t, dx: -0.06 * a * t, dy: 0.04 * a * t }));
mk('pulse', 'Nəbz', 'loop', (t, a = 1, sp = 1, d = 1) => ({ sc: 1 + 0.04 * a * Math.sin(t * d * sp * 2 * Math.PI * 2) }));
mk('heartbeat', 'Ürək döyüntüsü', 'loop', (t, a = 1, sp = 1, d = 1) => {
  const ph = (t * d * sp) % 1;
  const k = Math.exp(-ph * 9) * Math.sin(ph * 26) + Math.exp(-((ph - 0.18) ** 2) * 60) * 0.6;
  return { sc: 1 + 0.05 * a * Math.max(0, k) };
});
mk('breathe', 'Nəfəs', 'loop', (t, a = 1, sp = 1, d = 1) => ({ sc: 1 + 0.025 * a * Math.sin(t * d * sp * Math.PI) }));
mk('float', 'Üzən', 'loop', (t, a = 1, sp = 1, d = 1) => ({ dy: 0.012 * a * Math.sin(t * d * sp * 2 * Math.PI * 0.8), dx: 0.008 * a * Math.cos(t * d * sp * 2 * Math.PI * 0.5) }));
mk('sway', 'Yellənmə', 'loop', (t, a = 1, sp = 1, d = 1) => ({ rot: 2.2 * a * Math.sin(t * d * sp * 2 * Math.PI * 0.7) }));
mk('shakeSoft', 'Yüngül sarsıntı', 'loop', (t, a = 1, sp = 1, d = 1) => {
  const u = t * d * sp * 14;
  return { dx: 0.004 * a * Math.sin(u * 2.1), dy: 0.004 * a * Math.cos(u * 1.7) };
});
mk('shakeMid', 'Orta sarsıntı', 'loop', (t, a = 1, sp = 1, d = 1) => {
  const u = t * d * sp * 22;
  return { dx: 0.009 * a * Math.sin(u * 2.3), dy: 0.009 * a * Math.cos(u * 1.9), rot: 0.5 * a * Math.sin(u * 3.1) };
});
mk('shakeHard', 'Güclü sarsıntı', 'loop', (t, a = 1, sp = 1, d = 1) => {
  const u = t * d * sp * 34;
  return { dx: 0.02 * a * Math.sin(u * 2.7), dy: 0.018 * a * Math.cos(u * 2.2), rot: 1.2 * a * Math.sin(u * 3.7), sc: 1 + 0.01 * a };
});
mk('handheld', 'Əl kamerası', 'loop', (t, a = 1, sp = 1, d = 1) => {
  const u = t * d * sp;
  const n = (f, o) => Math.sin(u * f + o) * 0.5 + Math.sin(u * f * 2.3 + o * 1.7) * 0.3;
  return { dx: 0.009 * a * n(2.1, 0), dy: 0.008 * a * n(1.7, 2), rot: 0.6 * a * n(1.3, 4), sc: 1.03 };
});
mk('vibrate', 'Vibrasiya', 'loop', (t, a = 1, sp = 1, d = 1) => {
  const u = Math.floor(t * d * sp * 60);
  const r = (s) => (Math.sin(s * 127.1) * 43758.5453) % 1;
  return { dx: 0.006 * a * (r(u) - 0.5) * 2, dy: 0.006 * a * (r(u + 7) - 0.5) * 2 };
});
mk('rotateLoop', 'Fasiləsiz fırlanma', 'loop', (t, a = 1, sp = 1, d = 1) => ({ rot: 360 * a * sp * t }));
mk('bounceLoop', 'Tullanma', 'loop', (t, a = 1, sp = 1, d = 1) => {
  const ph = (t * d * sp * 1.5) % 1;
  return { dy: 0.05 * a * Math.abs(Math.sin(ph * Math.PI)), scy: 1 - 0.03 * a * Math.abs(Math.cos(ph * Math.PI)) };
});
mk('wiggle', 'Oynaqlıq', 'loop', (t, a = 1, sp = 1, d = 1) => ({ rot: 4 * a * Math.sin(t * d * sp * 2 * Math.PI * 1.6), sc: 1 + 0.01 * a * Math.cos(t * d * sp * 7) }));
mk('zoomPump', 'Ritmik zoom', 'loop', (t, a = 1, sp = 1, d = 1) => {
  const ph = (t * d * sp * 2) % 1;
  return { sc: 1 + 0.07 * a * Math.exp(-ph * 5) };
});
mk('tiltShake', 'Əyilən sarsıntı', 'loop', (t, a = 1, sp = 1, d = 1) => {
  const u = t * d * sp * 18;
  return { rot: 2 * a * Math.sin(u), skx: 2 * a * Math.cos(u * 0.8) };
});
mk('driftSlow', 'Yavaş sürüşmə', 'loop', (t, a = 1) => ({ sc: 1 + 0.08 * a, dx: 0.04 * a * Math.sin(t * Math.PI), dy: -0.03 * a * t }));
mk('parallax', 'Parallaks', 'loop', (t, a = 1) => ({ sc: 1 + 0.15 * a, dx: -0.07 * a * (t - 0.5) * 2, dy: 0.02 * a * Math.sin(t * Math.PI) }));


/* --- ƏLAVƏ HƏRƏKƏTLƏR (v3.1) --- */
mk('dollyZoom', 'Dolly zoom (Hitchcock)', 'loop', (t, a = 1) => ({ sc: 1 + 0.22 * a * Math.sin(t * Math.PI), skx: 1.5 * a * Math.sin(t * Math.PI) }));
mk('orbit', 'Orbit', 'loop', (t, a = 1, sp = 1, d = 1) => ({ dx: 0.03 * a * Math.cos(t * d * sp * 2 * Math.PI * 0.5), dy: 0.03 * a * Math.sin(t * d * sp * 2 * Math.PI * 0.5), sc: 1 + 0.06 * a }));
mk('figure8', 'Səkkiz (figure 8)', 'loop', (t, a = 1, sp = 1, d = 1) => { const u = t * d * sp * 2 * Math.PI * 0.4; return { dx: 0.035 * a * Math.sin(u), dy: 0.02 * a * Math.sin(u * 2), sc: 1 + 0.07 * a }; });
mk('pendulum', 'Rəqqas', 'loop', (t, a = 1, sp = 1, d = 1) => ({ rot: 6 * a * Math.sin(t * d * sp * 2 * Math.PI * 0.6) * Math.exp(-t * 0.15), sc: 1 + 0.02 * a }));
mk('stutter', 'Pilləli (stutter)', 'loop', (t, a = 1, sp = 1, d = 1) => { const st = Math.floor(t * d * sp * 8) / (d * sp * 8 || 1); return { sc: 1 + 0.05 * a * (st * 3 % 1), dx: 0.006 * a * ((st * 7) % 1 - 0.5) }; });
mk('perspTilt', 'Perspektiv əyilmə', 'loop', (t, a = 1, sp = 1, d = 1) => ({ skx: 4 * a * Math.sin(t * d * sp * 1.2), sky: 2 * a * Math.cos(t * d * sp * 0.9), sc: 1 + 0.05 * a }));
mk('flyThrough', 'İçindən keçmə', 'loop', (t, a = 1) => ({ sc: 1 + 0.55 * a * t, op: 1 }));
mk('scanPan', 'Skan pan', 'loop', (t, a = 1, sp = 1, d = 1) => { const u = (t * d * sp * 0.5) % 1; return { sc: 1 + 0.18 * a, dx: 0.09 * a * (u < 0.5 ? (u * 4 - 1) : (3 - u * 4)) }; });
mk('creepIn', 'Yavaş yaxınlaşma', 'loop', (t, a = 1) => ({ sc: 1 + 0.4 * a * Math.pow(t, 2.2) }));
mk('tiltUp', 'Yuxarı kadrlama', 'loop', (t, a = 1) => ({ sc: 1 + 0.14 * a, dy: -0.07 * a * (t - 0.5) * 2, rot: 0.6 * a * (t - 0.5) }));
mk('glideL', 'Sola süzülmə', 'loop', (t, a = 1) => ({ sc: 1 + 0.14 * a, dx: 0.07 * a * (t - 0.5) * 2 }));
mk('zoomSnap', 'Kəskin zoom (snap)', 'loop', (t, a = 1, sp = 1, d = 1) => { const ph = (t * d * sp * 1.2) % 1; return { sc: 1 + 0.12 * a * (ph < 0.08 ? 1 - ph / 0.08 : 0) }; });

mk('hookIn', 'Hook (zoom + sarsıntı)', 'in', t => ({ op: Math.min(1, t * 4), sc: 1.45 - 0.45 * ease('quintOut', t), dx: (1 - t) * Math.sin(t * 70) * 0.02, blur: 14 * (1 - ease('quintOut', t)) }));
mk('swipeIn', 'Swipe (telefon kimi)', 'in', t => ({ op: 1, dx: 1.0 * (1 - ease('expoOut', t)), sc: 0.92 + 0.08 * ease('expoOut', t) }));
mk('unfoldIn', 'Açılma', 'in', t => ({ op: Math.min(1, t * 2), scy: 0.02 + 0.98 * ease('backOut', t) }));
mk('maskUpIn', 'Aşağıdan qalxma', 'in', t => ({ op: Math.min(1, t * 2.5), dy: -0.25 * (1 - ease('quartOut', t)), sc: 0.96 + 0.04 * ease('quartOut', t) }));
mk('swipeOut', 'Swipe çıxış', 'out', t => ({ op: 1, dx: -1.0 * (1 - ease('cubicIn', t)), sc: 0.92 + 0.08 * ease('cubicIn', t) }));
mk('foldOut', 'Qatlanma', 'out', t => ({ op: Math.min(1, t * 2), scy: 0.02 + 0.98 * ease('cubicIn', t) }));
mk('blurOutFast', 'Sürətli blur çıxış', 'out', t => ({ op: Math.min(1, t * 2), blur: 34 * (1 - t), sc: 1 + 0.1 * (1 - t) }));

export const MOTION = P;
export const MOTION_GROUPS = { in: 'Giriş animasiyası', out: 'Çıxış animasiyası', loop: 'Davamlı hərəkət' };

export function motionList(group) {
  return Object.values(P).filter(x => x.group === group);
}

// Klip üçün yekun hərəkət: giriş + çıxış + loop birləşdirilir
export function evalMotion(clip, localT, dur) {
  const out = { dx: 0, dy: 0, sc: 1, scx: 1, scy: 1, rot: 0, op: 1, skx: 0, sky: 0, blur: 0, zblur: 0, glitch: 0 };
  const add = (r, w = 1) => {
    if (!r) return;
    if (r.dx) out.dx += r.dx * w; if (r.dy) out.dy += r.dy * w;
    if (r.sc != null) out.sc *= 1 + (r.sc - 1) * w;
    if (r.scx != null) out.scx *= 1 + (r.scx - 1) * w;
    if (r.scy != null) out.scy *= 1 + (r.scy - 1) * w;
    if (r.rot) out.rot += r.rot * w;
    if (r.op != null) out.op *= r.op;
    if (r.skx) out.skx += r.skx * w; if (r.sky) out.sky += r.sky * w;
    if (r.blur) out.blur = Math.max(out.blur, r.blur * w);
    if (r.zblur) out.zblur = Math.max(out.zblur, r.zblur * w);
    if (r.glitch) out.glitch = Math.max(out.glitch, r.glitch * w);
  };
  if (clip.animLoop?.id && P[clip.animLoop.id]) {
    const a = clip.animLoop.amount ?? 1, sp = clip.animLoop.speed ?? 1;
    add(P[clip.animLoop.id].fn(dur > 0 ? localT / dur : 0, a, sp, dur || 1));
  }
  if (clip.animIn?.id && P[clip.animIn.id]) {
    const d = Math.max(0.05, Math.min(clip.animIn.dur ?? 0.5, dur));
    if (localT < d) add(P[clip.animIn.id].fn(localT / d, clip.animIn.amount ?? 1));
  }
  if (clip.animOut?.id && P[clip.animOut.id]) {
    const d = Math.max(0.05, Math.min(clip.animOut.dur ?? 0.5, dur));
    const tr = dur - localT;
    if (tr < d) add(P[clip.animOut.id].fn(tr / d, clip.animOut.amount ?? 1));
  }
  return out;
}

/* ------------------------------------------------- SÜRƏT ƏYRİLƏRİ */
// fn(t 0..1) → mənbə vaxtının normalizə olunmuş mövqeyi (0..1), monoton artan
export const SPEED_CURVES = {
  linear: { label: 'Sabit', fn: t => t },
  montage: { label: 'Montaj', fn: t => t < 0.3 ? t * 0.55 / 0.3 : t < 0.7 ? 0.55 + (t - 0.3) * 0.25 / 0.4 : 0.8 + (t - 0.7) * 0.2 / 0.3 },
  hero: { label: 'Hero', fn: t => t < 0.25 ? t * 0.1 / 0.25 : t < 0.75 ? 0.1 + (t - 0.25) * 0.8 / 0.5 : 0.9 + (t - 0.75) * 0.1 / 0.25 },
  bullet: { label: 'Bullet time', fn: t => t < 0.4 ? t * 0.45 / 0.4 : t < 0.6 ? 0.45 + (t - 0.4) * 0.06 / 0.2 : 0.51 + (t - 0.6) * 0.49 / 0.4 },
  jumpIn: { label: 'Sürətli giriş', fn: t => Math.pow(t, 0.55) },
  jumpOut: { label: 'Sürətli çıxış', fn: t => Math.pow(t, 1.8) },
  flashIn: { label: 'Flaş giriş', fn: t => t < 0.15 ? t * 0.5 / 0.15 : 0.5 + (t - 0.15) * 0.5 / 0.85 },
  slowFast: { label: 'Yavaş → sürətli', fn: t => t * t },
  fastSlow: { label: 'Sürətli → yavaş', fn: t => 1 - (1 - t) ** 2 },
  rampFreeze: { label: 'Yavaşıyıb donan', fn: t => 1 - (1 - t) ** 3 },
};
