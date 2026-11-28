// Montaj Studio v4 — vizual üslub kataloqu (AI video generatoru üçün)
// Hər üslub: palitra + rəng görünüşü + keçidlər + hərəkət + mətn üslubu + effektlər

const S = {};
const def = (id, o) => { S[id] = { id, ...o }; };

/* ---------- 1-10 ---------- */
def('neonNight', {
  label: 'Neon gecə', emoji: '🌃', mood: 'Gecə şəhəri, neon işıqlar',
  palette: ['#07080f', '#1b0a3a', '#22d3ee'], look: 9, grain: 0.08,
  trans: ['glitchCut', 'whipLeft', 'rgbSplitCut', 'zoomPunch'],
  animIn: ['glitchIn', 'popIn', 'hookIn'], loop: 'shakeSoft',
  fx: [{ id: 'grade', params: { contrast: 0.2, saturation: 0.3 } }, { id: 'bloom', amount: 0.5, params: { threshold: 0.6, radius: 14 } }],
  bgFx: [{ id: 'neonGlow', amount: 0.35, params: { hue: 0.52, thick: 1.5 } }],
  textStyle: 'neon', textAnim: 'charPop', hookStyle: 'headline',
  textColor: '#ffffff', strokeColor: '#0891b2', strokeW: 0.012,
  highlightColor: '#22d3ee', ctaColor: '#22d3ee', texture: 'grid', textureOpacity: 0.1, pace: 0.85,
});

def('luxBlack', {
  center: true,
  label: 'Lüks qara', emoji: '🖤', mood: 'Premium, qızıl detallar',
  palette: ['#0a0a0a', '#1a1510', '#d4af37'], look: 22, grain: 0.14,
  trans: ['dipBlack', 'blurFade', 'maskReveal'],
  animIn: ['fadeIn', 'maskUpIn'], loop: 'driftSlow',
  fx: [{ id: 'vignette', amount: 0.8, params: { size: 0.7, soft: 0.5, round: 0.6 } }, { id: 'grain', amount: 0.3, params: { size: 1.3, color: 0 } }],
  textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'outline',
  textColor: '#f5e6c8', strokeColor: '#000000', strokeW: 0, font: 'Georgia, serif',
  uppercase: true, highlightColor: '#d4af37', ctaColor: '#d4af37', pace: 1.4,
});

def('cleanWhite', {
  label: 'Minimal ağ', emoji: '⬜', mood: 'Təmiz, oxunaqlı, korporativ',
  palette: ['#f8fafc', '#e2e8f0', '#0f172a'], look: 0, grain: 0.03,
  trans: ['fade', 'pushLeft', 'wipeRight'],
  animIn: ['fadeIn', 'slideInR', 'maskUpIn'], loop: null,
  fx: [{ id: 'sharpen', amount: 0.5, params: { radius: 1 } }],
  textStyle: 'minimal', textAnim: 'wordUp', hookStyle: 'headline',
  textColor: '#0f172a', strokeColor: '#ffffff', strokeW: 0,
  highlightColor: '#2563eb', ctaColor: '#2563eb', ctaTextColor: '#ffffff', pace: 1.2,
});

def('cinema', {
  center: true,
  label: 'Sinema', emoji: '🎬', mood: 'Film kadrı, teal-orange',
  palette: ['#0b1120', '#1e3a5f', '#f59e0b'], look: 1, grain: 0.12,
  trans: ['dipBlack', 'crossZoom', 'blurFade', 'filmRoll'],
  animIn: ['fadeIn', 'zoomIn'], loop: 'parallax',
  fx: [{ id: 'cinemaBars', amount: 1, params: { ratio: 2.39, soft: 0.001 } }, { id: 'vignette', amount: 0.6, params: { size: 0.78, soft: 0.45, round: 0.6 } }, { id: 'grain', amount: 0.25, params: { size: 1.5, color: 0 } }],
  textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'outline',
  textColor: '#ffffff', strokeColor: '#000000', strokeW: 0, uppercase: true, pace: 1.45,
});

def('tiktokPop', {
  label: 'TikTok enerji', emoji: '⚡', mood: 'Parlaq, sürətli, diqqət çəkən',
  palette: ['#111827', '#7c1d6f', '#fde047'], look: 13, grain: 0.05,
  trans: ['flashWhite', 'whipLeft', 'zoomPunch', 'bounceSlide'],
  animIn: ['popIn', 'bounceIn', 'hookIn', 'swipeIn'], loop: 'zoomPump',
  fx: [{ id: 'grade', params: { contrast: 0.22, saturation: 0.35, exposure: 0.06 } }],
  textStyle: 'tiktok', textAnim: 'charPop', hookStyle: 'headline',
  highlightColor: '#fde047', ctaColor: '#fde047', pace: 0.8,
});

def('retroVhs', {
  label: 'Retro VHS', emoji: '📼', mood: '90-lar, kaset, nostalgiya',
  palette: ['#1a1026', '#3b185f', '#f472b6'], look: 15, grain: 0.2,
  trans: ['glitchCut', 'pixelize', 'tvSwitch', 'burnT'],
  animIn: ['glitchIn', 'zoomIn'], loop: 'shakeSoft',
  fx: [{ id: 'vhs', amount: 0.8, params: { noise: 0.45, wobble: 0.4 } }, { id: 'scanlines', amount: 0.5, params: { count: 420, curve: 0.25 } }],
  textStyle: 'outline', textAnim: 'charSpin', hookStyle: 'outline',
  textColor: '#ffffff', strokeColor: '#f472b6', strokeW: 0.014,
  highlightColor: '#f472b6', ctaColor: '#f472b6', pace: 1,
});

def('pastelSoft', {
  center: true,
  label: 'Pastel yumşaq', emoji: '🩷', mood: 'Zərif, gözəllik, uşaq',
  palette: ['#fdf2f8', '#fce7f3', '#db2777'], look: 14, grain: 0.04,
  trans: ['blurFade', 'fade', 'waterDrop'],
  animIn: ['fadeIn', 'springIn', 'unfoldIn'], loop: 'breathe',
  fx: [{ id: 'softFocus', amount: 0.5, params: { radius: 10, keep: 0.55 } }],
  textStyle: 'minimal', textAnim: 'wordByWord', hookStyle: 'gradient',
  textColor: '#831843', strokeColor: '#ffffff', strokeW: 0.006,
  highlightColor: '#f9a8d4', ctaColor: '#db2777', ctaTextColor: '#ffffff', pace: 1.3,
});

def('brutalRed', {
  label: 'Brutal qırmızı', emoji: '🔴', mood: 'Sərt, iddialı, idman',
  palette: ['#0a0a0a', '#450a0a', '#ef4444'], look: 13, grain: 0.1,
  trans: ['shake', 'flashColor', 'glitchCut', 'zoomPunch'],
  animIn: ['shakeIn', 'popIn', 'stretchIn'], loop: 'shakeMid',
  fx: [{ id: 'grade', params: { contrast: 0.3, saturation: 0.1 } }, { id: 'rgbSplit', amount: 0.3, params: { amount: 5, angle: 0 } }],
  textStyle: 'tiktok', textAnim: 'stamp', hookStyle: 'headline',
  textColor: '#ffffff', strokeColor: '#ef4444', strokeW: 0.05, uppercase: true,
  highlightColor: '#ef4444', ctaColor: '#ef4444', ctaTextColor: '#ffffff', pace: 0.75,
});

def('corpBlue', {
  label: 'Korporativ mavi', emoji: '🔵', mood: 'Etibarlı, biznes, xidmət',
  palette: ['#0c1b33', '#13315c', '#38bdf8'], look: 3, grain: 0.05,
  trans: ['pushLeft', 'fade', 'slideMask', 'wipeRight'],
  animIn: ['slideInR', 'fadeIn', 'maskUpIn'], loop: 'kenBurnsIn',
  fx: [{ id: 'grade', params: { contrast: 0.1, saturation: 0.05, temp: -0.1 } }],
  textStyle: 'captionBar', textAnim: 'wordUp', hookStyle: 'headline',
  textColor: '#ffffff', strokeColor: '#0c1b33', strokeW: 0,
  highlightColor: '#38bdf8', ctaColor: '#38bdf8', texture: 'grid', textureOpacity: 0.08, pace: 1.2,
});

def('gradientMesh', {
  label: 'Qradiyent mesh', emoji: '🟣', mood: 'Modern SaaS, startap',
  palette: ['#1e1b4b', '#4c1d95', '#a78bfa'], look: 18, grain: 0.06,
  trans: ['liquid', 'blurFade', 'morphWarp', 'waterDrop'],
  animIn: ['springIn', 'fadeIn', 'unfoldIn'], loop: 'float',
  fx: [{ id: 'dreamBlur', amount: 0.25, params: { radius: 14, hue: 0.72 } }],
  bgFx: [{ id: 'bokehLights', amount: 0.3, params: { density: 2.5, size: 1.4, hue: 0.72 } }],
  textStyle: 'glass', textAnim: 'wordBlur', hookStyle: 'gradient',
  textColor: '#ffffff', highlightColor: '#a78bfa', ctaColor: '#a78bfa', pace: 1.25,
});

/* ---------- 11-20 ---------- */
def('winterIce', {
  label: 'Qış / buz', emoji: '❄️', mood: 'Soyuq, təmiz, mövsümi',
  palette: ['#0c1a2b', '#1e3a5f', '#a5f3fc'], look: 23, grain: 0.07,
  trans: ['blurFade', 'dipWhite', 'waterDrop', 'pixelize'],
  animIn: ['fadeIn', 'zoomOutIn'], loop: 'driftSlow',
  fx: [{ id: 'frost', amount: 0.4, params: { amount: 0.5, scale: 14 } }],
  bgFx: [{ id: 'snow', amount: 0.6, params: { density: 5, speed: 0.8 } }],
  textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'outline',
  textColor: '#ffffff', strokeColor: '#0e7490', strokeW: 0.008,
  highlightColor: '#a5f3fc', ctaColor: '#a5f3fc', pace: 1.35,
});

def('fireHot', {
  label: 'Alov / isti', emoji: '🔥', mood: 'Güclü, endirim, təcili',
  palette: ['#1a0a00', '#7c2d12', '#fb923c'], look: 20, grain: 0.1,
  trans: ['burnT', 'flashColor', 'zoomPunch', 'whipRight'],
  animIn: ['popIn', 'hookIn', 'dropIn'], loop: 'zoomPump',
  fx: [{ id: 'grade', params: { contrast: 0.2, saturation: 0.3, temp: 0.2 } }],
  bgFx: [{ id: 'fireGlow', amount: 0.5, params: { height: 0.3, speed: 1.6 } }],
  textStyle: 'tiktok', textAnim: 'stamp', hookStyle: 'headline',
  textColor: '#fff7ed', strokeColor: '#7c2d12', strokeW: 0.05, uppercase: true,
  highlightColor: '#fb923c', ctaColor: '#fb923c', pace: 0.8,
});

def('natureGreen', {
  label: 'Təbiət', emoji: '🌿', mood: 'Eko, kənd, sağlamlıq',
  palette: ['#052e16', '#14532d', '#86efac'], look: 6, grain: 0.08,
  trans: ['fade', 'inkBleed', 'liquid', 'maskReveal'],
  animIn: ['fadeIn', 'maskUpIn', 'springIn'], loop: 'sway',
  fx: [{ id: 'grade', params: { saturation: 0.2, contrast: 0.08 } }, { id: 'vignette', amount: 0.4, params: { size: 0.8, soft: 0.5, round: 0.6 } }],
  bgFx: [{ id: 'dust', amount: 0.35, params: { density: 4, speed: 0.4 } }],
  textStyle: 'minimal', textAnim: 'wordUp', hookStyle: 'headline',
  textColor: '#f0fdf4', strokeColor: '#052e16', strokeW: 0.01,
  highlightColor: '#86efac', ctaColor: '#86efac', pace: 1.3,
});

def('sandOrganic', {
  center: true,
  label: 'Qum / bej', emoji: '🟤', mood: 'Təbii, əl işi, kafe',
  palette: ['#1c1917', '#44403c', '#e7e5e4'], look: 19, grain: 0.16,
  trans: ['inkBleed', 'fade', 'pageCurl', 'maskReveal'],
  animIn: ['fadeIn', 'maskUpIn'], loop: 'kenBurnsIn',
  fx: [{ id: 'paper', amount: 0.4, params: { scale: 6, warm: 0.6 } }, { id: 'grain', amount: 0.3, params: { size: 1.6, color: 0 } }],
  textStyle: 'quote', textAnim: 'wordByWord', hookStyle: 'minimal',
  textColor: '#fafaf9', strokeColor: '#1c1917', strokeW: 0, font: 'Georgia, serif',
  highlightColor: '#d6d3d1', ctaColor: '#e7e5e4', ctaTextColor: '#1c1917', pace: 1.4,
});

def('cyberpunk', {
  label: 'Siberpunk', emoji: '🤖', mood: 'Futuristik, texnoloji',
  palette: ['#0a0118', '#2e1065', '#f0abfc'], look: 9, grain: 0.1,
  trans: ['glitchCut', 'rgbSplitCut', 'spinSquares', 'tvSwitch'],
  animIn: ['glitchIn', 'swipeIn', 'hookIn'], loop: 'tiltShake',
  fx: [{ id: 'chromAb', amount: 0.4, params: { amount: 0.35 } }, { id: 'scanlines', amount: 0.35, params: { count: 600, curve: 0.1 } }],
  bgFx: [{ id: 'hologram', amount: 0.4, params: { lines: 420, hue: 0.78 } }],
  textStyle: 'outline', textAnim: 'glitchText', hookStyle: 'headline',
  textColor: '#f0abfc', strokeColor: '#4c1d95', strokeW: 0.012, uppercase: true,
  highlightColor: '#f0abfc', ctaColor: '#f0abfc', texture: 'grid', textureOpacity: 0.14, pace: 0.85,
});

def('matrixGreen', {
  label: 'Matrix', emoji: '💾', mood: 'Kod, data, IT',
  palette: ['#000000', '#021d10', '#22c55e'], look: 6, grain: 0.1,
  trans: ['pixelize', 'glitchCut', 'dropBlocks', 'tvSwitch'],
  animIn: ['glitchIn', 'popIn', 'swipeIn'], loop: 'stutter',
  fx: [{ id: 'grade', params: { contrast: 0.25, saturation: -0.2 } }],
  bgFx: [{ id: 'matrixRain', amount: 0.75, params: { cols: 34, speed: 1.4 } }],
  textStyle: 'outline', textAnim: 'typewriter', hookStyle: 'outline',
  textColor: '#22c55e', strokeColor: '#000000', strokeW: 0.01,
  font: '"Courier New", monospace', uppercase: true,
  highlightColor: '#22c55e', ctaColor: '#22c55e', pace: 1,
});

def('holo', {
  label: 'Holoqram', emoji: '🔮', mood: 'Hi-tech təqdimat',
  palette: ['#04121f', '#0b2b45', '#67e8f9'], look: 3, grain: 0.06,
  trans: ['blindsV', 'slideMask', 'spinSquares', 'blurFade'],
  animIn: ['unfoldIn', 'maskUpIn', 'swipeIn'], loop: 'perspTilt',
  fx: [{ id: 'hologram', amount: 0.5, params: { lines: 500, hue: 0.52 } }],
  textStyle: 'glass', textAnim: 'maskSide', hookStyle: 'outline',
  textColor: '#e0fbff', highlightColor: '#67e8f9', ctaColor: '#67e8f9',
  texture: 'dots', textureOpacity: 0.12, pace: 1.2,
});

def('newspaper', {
  center: true,
  label: 'Qəzet / mono', emoji: '📰', mood: 'Ciddi, faktlar, xəbər',
  palette: ['#f5f5f4', '#e7e5e4', '#18181b'], look: 7, grain: 0.14,
  trans: ['pageCurl', 'pushLeft', 'fade', 'filmRoll'],
  animIn: ['slideInR', 'fadeIn'], loop: null,
  fx: [{ id: 'halftone', amount: 0.3, params: { size: 6, angle: 30 } }, { id: 'paper', amount: 0.5, params: { scale: 5, warm: 0.3 } }],
  textStyle: 'minimal', textAnim: 'typewriter', hookStyle: 'headline',
  textColor: '#18181b', strokeColor: '#ffffff', strokeW: 0,
  font: 'Georgia, serif', uppercase: true,
  highlightColor: '#fbbf24', ctaColor: '#18181b', ctaTextColor: '#ffffff', pace: 1.2,
});

def('sketchHand', {
  label: 'Eskiz', emoji: '✏️', mood: 'İzah, dərs, lövhə',
  palette: ['#fafaf9', '#f5f5f4', '#1f2937'], look: 0, grain: 0.1,
  trans: ['inkBleed', 'fade', 'wipeRight'],
  animIn: ['fadeIn', 'unfoldIn'], loop: null,
  fx: [{ id: 'sketch', amount: 0.55, params: { strength: 1.2 } }],
  textStyle: 'minimal', textAnim: 'typewriter', hookStyle: 'headline',
  textColor: '#1f2937', strokeColor: '#ffffff', strokeW: 0,
  font: '"Comic Sans MS", cursive',
  highlightColor: '#fde047', ctaColor: '#1f2937', ctaTextColor: '#ffffff', pace: 1.25,
});

def('comic', {
  label: 'Komiks', emoji: '💥', mood: 'Əyləncəli, cəlbedici',
  palette: ['#1e1b4b', '#be123c', '#fbbf24'], look: 13, grain: 0.06,
  trans: ['spinSquares', 'bounceSlide', 'starWipe', 'zoomPunch'],
  animIn: ['bounceIn', 'popIn', 'elasticIn'], loop: 'wiggle',
  fx: [{ id: 'toon', amount: 0.5, params: { steps: 5, edge: 1.4 } }, { id: 'halftone', amount: 0.25, params: { size: 8, angle: 15 } }],
  textStyle: 'sticker', textAnim: 'popcorn', hookStyle: 'gradient',
  highlightColor: '#fbbf24', ctaColor: '#fbbf24', texture: 'dots', textureOpacity: 0.15, pace: 0.9,
});

/* ---------- 21-30 ---------- */
def('ocean', {
  center: true,
  label: 'Okean', emoji: '🌊', mood: 'Səyahət, sərinlik',
  palette: ['#042f3f', '#075985', '#22d3ee'], look: 3, grain: 0.06,
  trans: ['waterDrop', 'rippleT', 'liquid', 'blurFade'],
  animIn: ['fadeIn', 'springIn'], loop: 'float',
  fx: [{ id: 'grade', params: { saturation: 0.2, temp: -0.12 } }],
  bgFx: [{ id: 'waterReflect', amount: 0.4, params: { line: 0.7, amount: 0.012 } }],
  textStyle: 'minimal', textAnim: 'wave', hookStyle: 'outline',
  textColor: '#ecfeff', strokeColor: '#083344', strokeW: 0.008,
  highlightColor: '#22d3ee', ctaColor: '#22d3ee', pace: 1.3,
});

def('sunset', {
  center: true,
  label: 'Günəş batımı', emoji: '🌅', mood: 'Romantik, isti, estetik',
  palette: ['#2d1b2e', '#7c2d4f', '#fbbf24'], look: 10, grain: 0.1,
  trans: ['lightLeakT', 'blurFade', 'dipColor', 'crossZoom'],
  animIn: ['fadeIn', 'zoomIn'], loop: 'kenBurnsIn',
  fx: [{ id: 'lightLeak', amount: 0.5, params: { hue: 0.07, angle: 35, speed: 0.3 } }, { id: 'grain', amount: 0.25, params: { size: 1.4, color: 0 } }],
  textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'gradient',
  textColor: '#fff7ed', strokeColor: '#431407', strokeW: 0.006,
  highlightColor: '#fbbf24', ctaColor: '#fbbf24', pace: 1.4,
});

def('noir', {
  center: true,
  label: 'Noir', emoji: '🎩', mood: 'Ağ-qara, dramatik',
  palette: ['#09090b', '#27272a', '#fafafa'], look: 7, grain: 0.2,
  trans: ['dipBlack', 'filmRoll', 'blurFade', 'maskReveal'],
  animIn: ['fadeIn', 'maskUpIn'], loop: 'driftSlow',
  fx: [{ id: 'bw', amount: 1, params: { contrast: 0.35 } }, { id: 'vignette', amount: 0.8, params: { size: 0.68, soft: 0.5, round: 0.6 } }, { id: 'grain', amount: 0.4, params: { size: 1.7, color: 0 } }],
  textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'outline',
  textColor: '#fafafa', strokeColor: '#000000', strokeW: 0,
  font: 'Georgia, serif', uppercase: true,
  highlightColor: '#fafafa', ctaColor: '#fafafa', ctaTextColor: '#09090b', pace: 1.5,
});

def('electricYellow', {
  label: 'Elektrik sarı', emoji: '💛', mood: 'Diqqət, endirim, gənc',
  palette: ['#18181b', '#3f3f00', '#facc15'], look: 13, grain: 0.05,
  trans: ['flashColor', 'zoomPunch', 'dropBlocks', 'whipLeft'],
  animIn: ['popIn', 'swipeIn', 'stretchIn'], loop: 'vibrate',
  fx: [{ id: 'grade', params: { contrast: 0.25, saturation: 0.3 } }],
  textStyle: 'tiktok', textAnim: 'charPop', hookStyle: 'headline',
  textColor: '#facc15', strokeColor: '#18181b', strokeW: 0.05, uppercase: true,
  highlightColor: '#facc15', ctaColor: '#facc15', texture: 'grid', textureOpacity: 0.1, pace: 0.78,
});

def('medical', {
  center: true,
  label: 'Tibbi / təmiz', emoji: '🩺', mood: 'Klinika, həkim, etibar',
  palette: ['#f0f9ff', '#dbeafe', '#0369a1'], look: 19, grain: 0.03,
  trans: ['fade', 'wipeRight', 'slideMask'],
  animIn: ['fadeIn', 'slideInR', 'maskUpIn'], loop: null,
  fx: [{ id: 'softFocus', amount: 0.3, params: { radius: 8, keep: 0.6 } }],
  textStyle: 'captionBar', textAnim: 'wordUp', hookStyle: 'headline',
  textColor: '#0c4a6e', strokeColor: '#ffffff', strokeW: 0,
  highlightColor: '#0ea5e9', ctaColor: '#0369a1', ctaTextColor: '#ffffff', pace: 1.25,
});

def('food', {
  label: 'Yemək', emoji: '🍽️', mood: 'Restoran, dadlı, isti',
  palette: ['#1c1210', '#78350f', '#fcd34d'], look: 20, grain: 0.08,
  trans: ['crossZoom', 'blurFade', 'zoomIn', 'waterDrop'],
  animIn: ['zoomIn', 'popIn'], loop: 'creepIn',
  fx: [{ id: 'grade', params: { saturation: 0.25, temp: 0.15, contrast: 0.12 } }, { id: 'bloom', amount: 0.3, params: { threshold: 0.75, radius: 10 } }],
  textStyle: 'sticker', textAnim: 'charPop', hookStyle: 'gradient',
  highlightColor: '#fcd34d', ctaColor: '#fcd34d', pace: 1.15,
});

def('auto', {
  label: 'Avtomobil', emoji: '🚗', mood: 'Sürət, güc, texnika',
  palette: ['#09090b', '#1e293b', '#f97316'], look: 13, grain: 0.08,
  trans: ['whipLeft', 'zoomPunch', 'glitchCut', 'spinBlurT'],
  animIn: ['whipIn', 'hookIn', 'swipeIn'], loop: 'scanPan',
  fx: [{ id: 'grade', params: { contrast: 0.25, saturation: 0.15 } }, { id: 'speedLines', amount: 0.3, params: { count: 70, speed: 2.5 } }],
  textStyle: 'tiktok', textAnim: 'stamp', hookStyle: 'headline',
  textColor: '#ffffff', strokeColor: '#f97316', strokeW: 0.04, uppercase: true,
  highlightColor: '#f97316', ctaColor: '#f97316', pace: 0.85,
});

def('industrial', {
  label: 'İnşaat / sənaye', emoji: '🏗️', mood: 'Tikinti, usta, möhkəm',
  palette: ['#18181b', '#3f3f46', '#f59e0b'], look: 2, grain: 0.1,
  trans: ['dropBlocks', 'pushUp', 'wipeRight', 'zoomPunch'],
  animIn: ['dropIn', 'slideInR', 'popIn'], loop: 'handheld',
  fx: [{ id: 'grade', params: { contrast: 0.18, saturation: 0.1 } }, { id: 'sharpen', amount: 0.6, params: { radius: 1 } }],
  textStyle: 'tiktok', textAnim: 'charUp', hookStyle: 'headline',
  textColor: '#ffffff', strokeColor: '#18181b', strokeW: 0.055, uppercase: true,
  highlightColor: '#f59e0b', ctaColor: '#f59e0b', texture: 'grid', textureOpacity: 0.1, pace: 0.95,
});

def('beauty', {
  center: true,
  label: 'Gözəllik', emoji: '💅', mood: 'Salon, baxım, zəriflik',
  palette: ['#2b1a24', '#5b2c3f', '#f9a8d4'], look: 19, grain: 0.05,
  trans: ['blurFade', 'lightLeakT', 'waterDrop', 'fade'],
  animIn: ['fadeIn', 'springIn', 'unfoldIn'], loop: 'breathe',
  fx: [{ id: 'softFocus', amount: 0.55, params: { radius: 12, keep: 0.5 } }, { id: 'bloom', amount: 0.25, params: { threshold: 0.8, radius: 12 } }],
  bgFx: [{ id: 'sparkle', amount: 0.35, params: { density: 14, speed: 1 } }],
  textStyle: 'minimal', textAnim: 'wordByWord', hookStyle: 'gradient',
  textColor: '#fff1f2', strokeColor: '#4c0519', strokeW: 0.005,
  highlightColor: '#f9a8d4', ctaColor: '#f9a8d4', ctaTextColor: '#4c0519', pace: 1.3,
});

def('sport', {
  label: 'İdman', emoji: '🏋️', mood: 'Motivasiya, zal, enerji',
  palette: ['#0a0a0a', '#172554', '#22d3ee'], look: 8, grain: 0.1,
  trans: ['zoomPunch', 'shake', 'flashWhite', 'whipRight'],
  animIn: ['hookIn', 'shakeIn', 'popIn'], loop: 'zoomPump',
  fx: [{ id: 'grade', params: { contrast: 0.3, saturation: 0.1 } }, { id: 'vignette', amount: 0.5, params: { size: 0.72, soft: 0.45, round: 0.6 } }],
  textStyle: 'tiktok', textAnim: 'stamp', hookStyle: 'headline',
  textColor: '#ffffff', strokeColor: '#000000', strokeW: 0.055, uppercase: true,
  highlightColor: '#22d3ee', ctaColor: '#22d3ee', pace: 0.8,
});

def('education', {
  label: 'Təhsil', emoji: '🎓', mood: 'Kurs, dərs, aydın',
  palette: ['#0f172a', '#1e40af', '#fbbf24'], look: 0, grain: 0.04,
  trans: ['pushLeft', 'slideMask', 'fade', 'blindsV'],
  animIn: ['slideInR', 'maskUpIn', 'fadeIn'], loop: null,
  fx: [{ id: 'sharpen', amount: 0.5, params: { radius: 1 } }],
  textStyle: 'captionBar', textAnim: 'wordUp', hookStyle: 'headline',
  textColor: '#ffffff', strokeColor: '#0f172a', strokeW: 0,
  highlightColor: '#fbbf24', ctaColor: '#fbbf24', ctaTextColor: '#0f172a',
  texture: 'dots', textureOpacity: 0.1, pace: 1.2,
});

def('realEstate', {
  center: true,
  label: 'Daşınmaz əmlak', emoji: '🏠', mood: 'Mənzil, ofis, baxış',
  palette: ['#111827', '#334155', '#e2e8f0'], look: 21, grain: 0.05,
  trans: ['crossZoom', 'maskReveal', 'blurFade', 'slideMask'],
  animIn: ['fadeIn', 'zoomOutIn'], loop: 'parallax',
  fx: [{ id: 'grade', params: { contrast: 0.12, saturation: 0.05 } }, { id: 'sharpen', amount: 0.4, params: { radius: 1 } }],
  textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'minimal',
  textColor: '#f8fafc', strokeColor: '#0f172a', strokeW: 0.004, uppercase: true,
  highlightColor: '#e2e8f0', ctaColor: '#e2e8f0', ctaTextColor: '#111827', pace: 1.4,
});


/* ---------- 33-47 ---------- */
def('graffiti', {
  label: 'Küçə / qraffiti', emoji: '🎨', mood: 'Gənc, küçə mədəniyyəti',
  palette: ['#0f0f12', '#3b0764', '#fb7185'], look: 13, grain: 0.14,
  trans: ['spinSquares', 'glitchCut', 'dropBlocks', 'bounceSlide'],
  animIn: ['popIn', 'swipeIn', 'shakeIn'], loop: 'wiggle',
  fx: [{ id: 'grade', params: { contrast: 0.25, saturation: 0.3 } }, { id: 'halftone', amount: 0.2, params: { size: 7, angle: 20 } }],
  textStyle: 'sticker', textAnim: 'popcorn', hookStyle: 'gradient',
  highlightColor: '#fb7185', ctaColor: '#fb7185', texture: 'dots', textureOpacity: 0.14, pace: 0.85,
});
def('paperCut', {
  center: true,
  label: 'Kağız kəsmə', emoji: '📄', mood: 'Sadə, isti, əl işi',
  palette: ['#fef3c7', '#fde68a', '#92400e'], look: 19, grain: 0.1,
  trans: ['pageCurl', 'inkBleed', 'fade', 'slideMask'],
  animIn: ['unfoldIn', 'fadeIn', 'springIn'], loop: 'float',
  fx: [{ id: 'paper', amount: 0.55, params: { scale: 7, warm: 0.7 } }],
  textStyle: 'minimal', textAnim: 'wordUp', hookStyle: 'headline',
  textColor: '#78350f', strokeColor: '#fffbeb', strokeW: 0.004,
  highlightColor: '#b45309', ctaColor: '#92400e', ctaTextColor: '#fffbeb', pace: 1.25,
});
def('blueprint', {
  label: 'Çertyoj', emoji: '📐', mood: 'Texniki, mühəndis, layihə',
  palette: ['#04203f', '#0c3b6e', '#7dd3fc'], look: 3, grain: 0.06,
  trans: ['blindsV', 'wipeRight', 'slideMask', 'spinSquares'],
  animIn: ['slideInR', 'unfoldIn'], loop: 'scanPan',
  fx: [{ id: 'grade', params: { contrast: 0.12, saturation: -0.1, temp: -0.15 } }],
  textStyle: 'outline', textAnim: 'typewriter', hookStyle: 'outline',
  textColor: '#e0f2fe', strokeColor: '#0c4a6e', strokeW: 0.008,
  font: '"Courier New", monospace', uppercase: true,
  highlightColor: '#7dd3fc', ctaColor: '#7dd3fc', texture: 'grid', textureOpacity: 0.22, pace: 1.2,
});
def('chrome', {
  label: 'Maye xrom', emoji: '🪩', mood: 'Futuristik, moda, premium',
  palette: ['#0b0b10', '#2a2a3a', '#cbd5e1'], look: 21, grain: 0.05,
  trans: ['liquid', 'morphWarp', 'warpZoom', 'blurFade'],
  animIn: ['springIn', 'zoomOutIn'], loop: 'perspTilt',
  fx: [{ id: 'chromAb', amount: 0.3, params: { amount: 0.3 } }, { id: 'bloom', amount: 0.4, params: { threshold: 0.7, radius: 14 } }],
  textStyle: 'outline', textAnim: 'maskUp', hookStyle: 'outline',
  textColor: '#f8fafc', strokeColor: '#94a3b8', strokeW: 0.01, uppercase: true,
  highlightColor: '#cbd5e1', ctaColor: '#cbd5e1', ctaTextColor: '#0b0b10', pace: 1.3,
});
def('desertSun', {
  center: true,
  label: 'Səhra günəşi', emoji: '🏜️', mood: 'İsti, təbii, səyahət',
  palette: ['#431407', '#9a3412', '#fed7aa'], look: 20, grain: 0.12,
  trans: ['lightLeakT', 'crossZoom', 'blurFade', 'burnT'],
  animIn: ['fadeIn', 'zoomIn'], loop: 'kenBurnsIn',
  fx: [{ id: 'lightLeak', amount: 0.45, params: { hue: 0.08, angle: 25, speed: 0.25 } }, { id: 'grain', amount: 0.25, params: { size: 1.5, color: 0 } }],
  textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'headline',
  textColor: '#fff7ed', strokeColor: '#431407', strokeW: 0.006,
  highlightColor: '#fed7aa', ctaColor: '#fed7aa', ctaTextColor: '#431407', pace: 1.35,
});
def('deepSpace', {
  label: 'Kosmos', emoji: '🚀', mood: 'Elm, texnologiya, sirli',
  palette: ['#020617', '#1e1b4b', '#818cf8'], look: 9, grain: 0.08,
  trans: ['crossZoom', 'warpZoom', 'dipBlack', 'spinBlurT'],
  animIn: ['zoomIn', 'fadeIn'], loop: 'creepIn',
  fx: [{ id: 'vignette', amount: 0.7, params: { size: 0.7, soft: 0.5, round: 0.6 } }],
  bgFx: [{ id: 'sparkle', amount: 0.5, params: { density: 20, speed: 0.6 } }],
  textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'outline',
  textColor: '#e0e7ff', strokeColor: '#020617', strokeW: 0.006, uppercase: true,
  highlightColor: '#818cf8', ctaColor: '#818cf8', pace: 1.4,
});
def('forestFog', {
  center: true,
  label: 'Dumanlı meşə', emoji: '🌲', mood: 'Sakit, təbii, atmosferik',
  palette: ['#0b1a14', '#14532d', '#d1fae5'], look: 11, grain: 0.1,
  trans: ['blurFade', 'fade', 'inkBleed', 'maskReveal'],
  animIn: ['fadeIn', 'blurIn'], loop: 'driftSlow',
  fx: [{ id: 'fog', amount: 0.45, params: { amount: 0.4, speed: 0.3 } }, { id: 'vignette', amount: 0.5, params: { size: 0.75, soft: 0.5, round: 0.6 } }],
  textStyle: 'quote', textAnim: 'wordByWord', hookStyle: 'minimal',
  textColor: '#ecfdf5', strokeColor: '#052e16', strokeW: 0.005,
  highlightColor: '#6ee7b7', ctaColor: '#d1fae5', ctaTextColor: '#064e3b', pace: 1.45,
});
def('popArt', {
  label: 'Pop-art', emoji: '🟡', mood: 'Parlaq, cəsarətli, retro-pop',
  palette: ['#1e1b4b', '#db2777', '#fde047'], look: 13, grain: 0.05,
  trans: ['spinSquares', 'starWipe', 'zoomPunch', 'checker'],
  animIn: ['popIn', 'bounceIn', 'stretchIn'], loop: 'zoomPump',
  fx: [{ id: 'posterize', amount: 0.4, params: { steps: 6 } }, { id: 'halftone', amount: 0.3, params: { size: 9, angle: 25 } }],
  textStyle: 'sticker', textAnim: 'charPop', hookStyle: 'gradient',
  highlightColor: '#fde047', ctaColor: '#fde047', texture: 'dots', textureOpacity: 0.18, pace: 0.85,
});
def('glassMorph', {
  center: true,
  label: 'Şüşə (glass)', emoji: '🧊', mood: 'Modern app, təmiz UI',
  palette: ['#0f172a', '#1e293b', '#67e8f9'], look: 21, grain: 0.04,
  trans: ['blurFade', 'slideMask', 'fade', 'blindsV'],
  animIn: ['fadeIn', 'maskUpIn', 'springIn'], loop: 'float',
  fx: [{ id: 'softFocus', amount: 0.3, params: { radius: 9, keep: 0.6 } }],
  bgFx: [{ id: 'bokehLights', amount: 0.25, params: { density: 2, size: 1.6, hue: 0.52 } }],
  textStyle: 'glass', textAnim: 'wordBlur', hookStyle: 'minimal',
  textColor: '#f0f9ff', highlightColor: '#67e8f9', ctaColor: '#67e8f9', ctaTextColor: '#0f172a', pace: 1.25,
});
def('terminal', {
  label: 'Terminal', emoji: '⌨️', mood: 'Developer, kod, IT xidməti',
  palette: ['#000000', '#0a0f0a', '#4ade80'], look: 0, grain: 0.08,
  trans: ['pixelize', 'tvSwitch', 'glitchCut', 'dropBlocks'],
  animIn: ['glitchIn', 'popIn'], loop: 'stutter',
  fx: [{ id: 'scanlines', amount: 0.4, params: { count: 700, curve: 0.12 } }],
  textStyle: 'outline', textAnim: 'typewriter', hookStyle: 'outline',
  textColor: '#4ade80', strokeColor: '#000000', strokeW: 0.006,
  font: '"Courier New", monospace',
  highlightColor: '#4ade80', ctaColor: '#4ade80', ctaTextColor: '#000000',
  texture: 'grid', textureOpacity: 0.1, pace: 1.1,
});
def('editorial', {
  center: true,
  label: 'Jurnal', emoji: '📖', mood: 'Moda, redaksiya, zərif',
  palette: ['#faf7f2', '#e7e0d6', '#18181b'], look: 19, grain: 0.07,
  trans: ['pageCurl', 'fade', 'maskReveal', 'slideMask'],
  animIn: ['maskUpIn', 'fadeIn'], loop: 'kenBurnsIn',
  fx: [{ id: 'grade', params: { contrast: 0.08, saturation: -0.08 } }],
  textStyle: 'quote', textAnim: 'maskUp', hookStyle: 'headline',
  textColor: '#18181b', strokeColor: '#ffffff', strokeW: 0,
  font: 'Georgia, serif', uppercase: true,
  highlightColor: '#a16207', ctaColor: '#18181b', ctaTextColor: '#faf7f2', pace: 1.4,
});
def('kids', {
  label: 'Uşaq / şən', emoji: '🧸', mood: 'Uşaq məhsulları, oyun, təhsil',
  palette: ['#1e3a8a', '#2563eb', '#fde047'], look: 14, grain: 0.04,
  trans: ['bounceSlide', 'starWipe', 'spinSquares', 'waterDrop'],
  animIn: ['bounceIn', 'elasticIn', 'dropIn'], loop: 'bounceLoop',
  fx: [{ id: 'grade', params: { saturation: 0.35, exposure: 0.08 } }],
  textStyle: 'sticker', textAnim: 'popcorn', hookStyle: 'gradient',
  highlightColor: '#fde047', ctaColor: '#fde047', texture: 'dots', textureOpacity: 0.16, pace: 0.9,
});
def('wedding', {
  center: true,
  label: 'Toy / zərif', emoji: '💍', mood: 'Toy, nişan, xatirə',
  palette: ['#2b1b24', '#6b4a57', '#fce7f3'], look: 18, grain: 0.08,
  trans: ['blurFade', 'lightLeakT', 'fade', 'waterDrop'],
  animIn: ['fadeIn', 'springIn'], loop: 'breathe',
  fx: [{ id: 'softFocus', amount: 0.6, params: { radius: 14, keep: 0.45 } }, { id: 'bloom', amount: 0.3, params: { threshold: 0.78, radius: 14 } }],
  bgFx: [{ id: 'sparkle', amount: 0.3, params: { density: 10, speed: 0.8 } }],
  textStyle: 'quote', textAnim: 'wordByWord', hookStyle: 'minimal',
  textColor: '#fff1f2', strokeColor: '#4c0519', strokeW: 0.004,
  font: 'Georgia, serif',
  highlightColor: '#fbcfe8', ctaColor: '#fce7f3', ctaTextColor: '#4c0519', pace: 1.45,
});
def('blackFriday', {
  label: 'Endirim / Black Friday', emoji: '🏷️', mood: 'Kampaniya, təcili, güclü',
  palette: ['#09090b', '#18181b', '#f43f5e'], look: 13, grain: 0.07,
  trans: ['flashColor', 'zoomPunch', 'dropBlocks', 'glitchCut'],
  animIn: ['popIn', 'hookIn', 'swipeIn'], loop: 'zoomSnap',
  fx: [{ id: 'grade', params: { contrast: 0.3, saturation: 0.2 } }],
  textStyle: 'tiktok', textAnim: 'stamp', hookStyle: 'headline',
  textColor: '#ffffff', strokeColor: '#09090b', strokeW: 0.05, uppercase: true,
  highlightColor: '#f43f5e', ctaColor: '#f43f5e', ctaTextColor: '#ffffff', pace: 0.75,
});
def('orientalGold', {
  center: true,
  label: 'Şərq / naxış', emoji: '🕌', mood: 'Yerli kolorit, bayram, milli',
  palette: ['#140d06', '#3f2a12', '#e0b973'], look: 22, grain: 0.12,
  trans: ['maskReveal', 'dipBlack', 'inkBleed', 'blurFade'],
  animIn: ['fadeIn', 'maskUpIn'], loop: 'driftSlow',
  fx: [{ id: 'vignette', amount: 0.7, params: { size: 0.72, soft: 0.5, round: 0.6 } }, { id: 'grain', amount: 0.3, params: { size: 1.4, color: 0 } }],
  textStyle: 'minimal', textAnim: 'maskUp', hookStyle: 'outline',
  textColor: '#fdf6e8', strokeColor: '#140d06', strokeW: 0.005,
  font: 'Georgia, serif',
  highlightColor: '#e0b973', ctaColor: '#e0b973', ctaTextColor: '#140d06',
  texture: 'dots', textureOpacity: 0.1, pace: 1.4,
});

export const STYLES = S;
export const styleList = () => Object.values(S);
