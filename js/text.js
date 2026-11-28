// Montaj Studio v3 — mətn və altyazı motoru (Canvas 2D → tekstura)
import { ease } from './motion.js';

export const FONTS = [
  { id: 'system-ui, sans-serif', label: 'Sistem (sans)' },
  { id: '"Arial Black", Arial, sans-serif', label: 'Arial Black (qalın)' },
  { id: 'Impact, "Arial Narrow Bold", sans-serif', label: 'Impact' },
  { id: '"Trebuchet MS", sans-serif', label: 'Trebuchet' },
  { id: 'Verdana, sans-serif', label: 'Verdana' },
  { id: 'Tahoma, sans-serif', label: 'Tahoma' },
  { id: 'Georgia, serif', label: 'Georgia (serif)' },
  { id: '"Times New Roman", serif', label: 'Times' },
  { id: '"Courier New", monospace', label: 'Courier (mono)' },
  { id: '"Comic Sans MS", cursive', label: 'Comic Sans' },
  { id: 'Optima, Candara, sans-serif', label: 'Optima' },
];

export const TEXT_STYLES = {
  tiktok: {
    label: 'TikTok (ağ + qara kontur)',
    apply: t => Object.assign(t, {
      font: '"Arial Black", Arial, sans-serif', weight: 900, size: 0.062, color: '#ffffff',
      stroke: { w: 0.09, color: '#000000' }, shadow: { x: 0, y: 0.004, blur: 0.01, color: '#000000', op: 0.5 },
      bg: { on: false }, uppercase: false, letterSpacing: 0, align: 'center', y: 0.3,
    }),
  },
  captionBar: {
    label: 'Altyazı paneli',
    apply: t => Object.assign(t, {
      font: 'system-ui, sans-serif', weight: 700, size: 0.045, color: '#ffffff',
      stroke: { w: 0, color: '#000' }, shadow: { x: 0, y: 0, blur: 0, color: '#000', op: 0 },
      bg: { on: true, color: '#000000', op: 0.72, pad: 0.022, radius: 0.012 }, align: 'center', y: 0.34,
    }),
  },
  karaoke: {
    label: 'Karaoke (söz-söz işıqlanan)',
    apply: t => Object.assign(t, {
      font: '"Arial Black", Arial, sans-serif', weight: 900, size: 0.058, color: '#ffffff',
      stroke: { w: 0.075, color: '#111111' }, highlight: { on: true, color: '#ffe100', mode: 'word' },
      anim: 'karaoke', bg: { on: false }, align: 'center', y: 0.3,
    }),
  },
  headline: {
    label: 'Başlıq (böyük)',
    apply: t => Object.assign(t, {
      font: '"Arial Black", Arial, sans-serif', weight: 900, size: 0.105, color: '#ffffff',
      stroke: { w: 0, color: '#000' }, shadow: { x: 0, y: 0.01, blur: 0.03, color: '#000000', op: 0.55 },
      uppercase: true, letterSpacing: -0.015, lineHeight: 1.0, align: 'center', y: 0,
    }),
  },
  neon: {
    label: 'Neon',
    apply: t => Object.assign(t, {
      font: 'system-ui, sans-serif', weight: 800, size: 0.075, color: '#ffffff',
      stroke: { w: 0.012, color: '#00e5ff' }, shadow: { x: 0, y: 0, blur: 0.06, color: '#00e5ff', op: 1 },
      bg: { on: false }, uppercase: true, letterSpacing: 0.02, align: 'center',
    }),
  },
  gradient: {
    label: 'Qradiyent',
    apply: t => Object.assign(t, {
      font: '"Arial Black", Arial, sans-serif', weight: 900, size: 0.085, uppercase: true,
      gradient: { on: true, from: '#ffd400', to: '#ff2d55', angle: 90 },
      stroke: { w: 0.02, color: '#1a1a1a' }, align: 'center',
    }),
  },
  sticker: {
    label: 'Stiker (rəngli fon)',
    apply: t => Object.assign(t, {
      font: 'system-ui, sans-serif', weight: 800, size: 0.05, color: '#111111',
      bg: { on: true, color: '#ffe100', op: 1, pad: 0.026, radius: 0.5 },
      stroke: { w: 0, color: '#000' }, rotate: -4, align: 'center',
    }),
  },
  minimal: {
    label: 'Minimal (nazik)',
    apply: t => Object.assign(t, {
      font: 'system-ui, sans-serif', weight: 400, size: 0.04, color: '#ffffff',
      stroke: { w: 0, color: '#000' }, letterSpacing: 0.08, uppercase: true,
      shadow: { x: 0, y: 0.002, blur: 0.008, color: '#000', op: 0.4 }, align: 'center',
    }),
  },
  quote: {
    label: 'Sitat (serif)',
    apply: t => Object.assign(t, {
      font: 'Georgia, serif', weight: 400, size: 0.055, color: '#ffffff', italic: true,
      stroke: { w: 0, color: '#000' }, lineHeight: 1.4, maxWidth: 0.78,
      shadow: { x: 0, y: 0.004, blur: 0.02, color: '#000', op: 0.5 }, align: 'center',
    }),
  },
  threeD: {
    label: '3D kölgə',
    apply: t => Object.assign(t, {
      font: '"Arial Black", Arial, sans-serif', weight: 900, size: 0.09, color: '#ffffff',
      stroke: { w: 0.02, color: '#000000' }, extrude: { on: true, depth: 0.012, color: '#ff2d55' },
      uppercase: true, align: 'center',
    }),
  },
  outline: {
    label: 'Yalnız kontur',
    apply: t => Object.assign(t, {
      font: '"Arial Black", Arial, sans-serif', weight: 900, size: 0.095, color: 'transparent',
      stroke: { w: 0.022, color: '#ffffff' }, uppercase: true, align: 'center',
    }),
  },
  glass: {
    label: 'Şüşə fon',
    apply: t => Object.assign(t, {
      font: 'system-ui, sans-serif', weight: 700, size: 0.046, color: '#ffffff',
      bg: { on: true, color: '#ffffff', op: 0.16, pad: 0.028, radius: 0.09, border: '#ffffff55' },
      stroke: { w: 0, color: '#000' }, align: 'center',
    }),
  },
};

export const TEXT_ANIMS = {
  none: { label: 'Yox', unit: 'all' },
  fade: { label: 'Fade', unit: 'all' },
  typewriter: { label: 'Yazı makinası', unit: 'char' },
  charPop: { label: 'Hərf-hərf pop', unit: 'char' },
  charUp: { label: 'Hərflər aşağıdan', unit: 'char' },
  charDown: { label: 'Hərflər yuxarıdan', unit: 'char' },
  charSpin: { label: 'Hərflər fırlanaraq', unit: 'char' },
  charFlip: { label: 'Hərflər çevrilərək', unit: 'char' },
  wave: { label: 'Dalğa', unit: 'char', loop: true },
  bounceChar: { label: 'Hərflər tullanır', unit: 'char', loop: true },
  rainbow: { label: 'Göy qurşağı', unit: 'char', loop: true },
  wordByWord: { label: 'Söz-söz', unit: 'word' },
  wordPop: { label: 'Söz-söz pop', unit: 'word' },
  wordUp: { label: 'Sözlər aşağıdan', unit: 'word' },
  wordBlur: { label: 'Sözlər blur-dan', unit: 'word' },
  popcorn: { label: 'Popkorn (qarışıq)', unit: 'char' },
  karaoke: { label: 'Karaoke (söz işıqlanır)', unit: 'word' },
  highlightSweep: { label: 'İşıqlı süpürmə', unit: 'word' },
  maskUp: { label: 'Maska (aşağıdan açılır)', unit: 'line' },
  maskSide: { label: 'Maska (yandan açılır)', unit: 'line' },
  lineUp: { label: 'Sətirlər aşağıdan', unit: 'line' },
  stamp: { label: 'Möhür', unit: 'all' },
  elastic: { label: 'Elastik', unit: 'all' },
  shake: { label: 'Sarsıntı', unit: 'all', loop: true },
  flicker: { label: 'Neon titrəyiş', unit: 'all', loop: true },
  glitchText: { label: 'Glitch', unit: 'char', loop: true },
  counter: { label: 'Rəqəm sayğacı', unit: 'all' },
  underline: { label: 'Alt xətt çəkilir', unit: 'all' },
  boxExpand: { label: 'Fon açılır', unit: 'all' },
};

export function newText(o = {}) {
  return {
    content: 'Mətn yaz', segments: null,
    font: '"Arial Black", Arial, sans-serif', weight: 900, italic: false,
    size: 0.062, color: '#ffffff', letterSpacing: 0, lineHeight: 1.18,
    stroke: { w: 0.085, color: '#000000' },
    shadow: { x: 0, y: 0.004, blur: 0.012, color: '#000000', op: 0.5 },
    bg: { on: false, color: '#000000', op: 0.7, pad: 0.022, radius: 0.012, border: null },
    gradient: { on: false, from: '#ffd400', to: '#ff2d55', angle: 90 },
    extrude: { on: false, depth: 0.01, color: '#ff2d55' },
    highlight: { on: false, color: '#ffe100', mode: 'word' },
    align: 'center', valign: 'center', x: 0, y: 0.3, rotate: 0,
    uppercase: false, maxWidth: 0.86,
    anim: 'charPop', animDur: 0.6, animStagger: 0.035, animOut: 'none', animOutDur: 0.4,
    ...o,
  };
}

const px = (v, h) => v * h;

// Azərbaycan dilinə uyğun böyük hərf çevirməsi (i → İ, ı → I)
const AZ_UP = { 'i': 'İ', 'ı': 'I', 'ə': 'Ə', 'ö': 'Ö', 'ü': 'Ü', 'ş': 'Ş', 'ç': 'Ç', 'ğ': 'Ğ' };
export const azUpper = (s) => String(s || '').replace(/[iıəöüşçğ]/g, c => AZ_UP[c]).toUpperCase();

function layout(ctx, t, W, H, sizeOverride) {
  const size = sizeOverride ?? px(t.size, H);
  ctx.font = `${t.italic ? 'italic ' : ''}${t.weight || 700} ${size}px ${t.font}`;
  ctx.textBaseline = 'alphabetic';
  const ls = (t.letterSpacing || 0) * size;
  const maxW = (t.maxWidth || 0.9) * W;
  const raw = (t.uppercase ? azUpper(t.__content || '') : (t.__content || ''));
  const paras = raw.split('\n');
  const lines = [];
  for (const para of paras) {
    const words = para.split(/(\s+)/).filter(x => x !== '');
    let cur = [], curW = 0;
    const measure = (s) => ctx.measureText(s).width + ls * s.length;
    for (const w of words) {
      const wW = measure(w);
      if (curW + wW > maxW && cur.length && w.trim()) { lines.push(cur); cur = []; curW = 0; }
      if (!w.trim() && !cur.length) continue;
      cur.push(w); curW += wW;
    }
    if (cur.length) lines.push(cur);
    if (!words.length) lines.push([]);
  }
  const lh = size * (t.lineHeight || 1.2);
  const out = { size, ls, lh, lines: [], width: 0, height: lines.length * lh };
  let charIdx = 0, wordIdx = 0;
  lines.forEach((wordsArr, li) => {
    const text = wordsArr.join('');
    const lw = ctx.measureText(text).width + ls * text.length;
    out.width = Math.max(out.width, lw);
    const items = [];
    let cx = 0;
    for (const w of wordsArr) {
      const isSpace = !w.trim();
      const wStart = cx;
      const chars = [];
      for (const ch of w) {
        const cw = ctx.measureText(ch).width + ls;
        chars.push({ ch, x: cx, w: cw, i: charIdx });
        if (ch.trim()) charIdx++;
        cx += cw;
      }
      items.push({ text: w, isSpace, x: wStart, w: cx - wStart, chars, i: isSpace ? -1 : wordIdx });
      if (!isSpace) wordIdx++;
    }
    out.lines.push({ words: items, width: lw, index: li });
  });
  out.charCount = charIdx; out.wordCount = wordIdx;
  // ən uzun sözün indeksi (vurğu üçün)
  let best = -1, bestLen = 0;
  for (const ln of out.lines) for (const w of ln.words) {
    if (w.isSpace) continue;
    const len = w.text.replace(/[^\p{L}\p{N}]/gu, '').length;
    if (len > bestLen) { bestLen = len; best = w.i; }
  }
  out.__longest = best;
  return out;
}

function alignX(line, L, W, t) {
  const pad = 0;
  if (t.align === 'left') return (W - L.width) / 2 - (L.width - line.width) / 2 + pad - (W - L.width) / 2 + (W - L.width) / 2;
  if (t.align === 'right') return (L.width - line.width);
  return (L.width - line.width) / 2;
}

function hexA(hex, a) {
  const h = (hex || '#000000').replace('#', '');
  const n = h.length === 3 ? h.split('').map(c => c + c).join('') : h.slice(0, 6);
  const r = parseInt(n.slice(0, 2), 16), g = parseInt(n.slice(2, 4), 16), b = parseInt(n.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

// localT: klip daxilində vaxt; dur: klip müddəti
export function renderText(canvas, t, { localT = 0, dur = 3, W, H }) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);

  // altyazı seqmentləri
  let content = t.content, segStart = 0, segDur = dur, words = null;
  if (t.segments && t.segments.length) {
    const seg = t.segments.find(s => localT >= s.start && localT < s.end) || null;
    if (!seg) return;
    content = seg.text; segStart = seg.start; segDur = seg.end - seg.start;
    words = seg.words || null;
  }
  const tt = { ...t, __content: content };
  let L = layout(ctx, tt, W, H);
  if (!L.lines.length) return;
  // kadra sığmayan mətni avtomatik kiçilt
  {
    const maxW = (t.maxWidth || 0.9) * W;
    const maxH = H * (t.maxHeight || 0.72);
    const k = Math.min(1, maxW / Math.max(L.width, 1), maxH / Math.max(L.height, 1));
    if (k < 0.985) {
      L = layout(ctx, tt, W, H, Math.max(8, L.size * k * 0.985));
      ctx.font = `${tt.italic ? 'italic ' : ''}${tt.weight || 700} ${L.size}px ${tt.font}`;
    }
  }

  const size = L.size;
  const baseX = W * 0.5 + (t.x || 0) * W;
  const blockH = L.height;
  let topY;
  if (t.valign === 'top') topY = H * 0.08 - (t.y || 0) * H;
  else if (t.valign === 'bottom') topY = H * 0.92 - blockH - (t.y || 0) * H;
  else topY = (H - blockH) / 2 - (t.y || 0) * H;

  const lt = localT - segStart;
  const anim = TEXT_ANIMS[t.anim] ? t.anim : 'none';
  const aDur = Math.max(0.05, t.animDur || 0.5);
  const stag = t.animStagger ?? 0.035;
  const outAnim = t.animOut && TEXT_ANIMS[t.animOut] ? t.animOut : 'none';
  const oDur = Math.max(0.05, t.animOutDur || 0.4);
  const outT = segDur - lt;

  ctx.save();
  ctx.translate(baseX, topY);
  if (t.rotate) { ctx.rotate((t.rotate * Math.PI) / 180); }

  // fon paneli
  if (t.bg?.on) {
    const pad = px(t.bg.pad ?? 0.02, H);
    const r = Math.min((t.bg.radius ?? 0.01) * Math.min(W, H), blockH / 2 + pad);
    let bw = L.width + pad * 2, bh = blockH + pad * 1.3;
    let gp = 1;
    if (anim === 'boxExpand') gp = ease('backOut', Math.min(1, lt / aDur));
    ctx.save();
    ctx.globalAlpha = (t.bg.op ?? 0.7) * (anim === 'fade' || anim === 'none' ? Math.min(1, lt / aDur) : 1);
    ctx.beginPath();
    const x0 = -bw * gp / 2, y0 = -pad * 0.9;
    roundRect(ctx, x0, y0, bw * gp, bh, r);
    ctx.fillStyle = t.bg.color || '#000';
    ctx.fill();
    if (t.bg.border) { ctx.strokeStyle = t.bg.border; ctx.lineWidth = Math.max(1, size * 0.04); ctx.stroke(); }
    ctx.restore();
  }

  const drawGlyph = (str, x, y, o) => {
    const { scale = 1, scaleY = 1, dy = 0, dx = 0, rot = 0, alpha = 1, blur = 0, color, glow = 0 } = o || {};
    if (alpha <= 0.002) return;
    ctx.save();
    ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
    ctx.translate(x + dx, y + dy);
    if (rot) ctx.rotate(rot * Math.PI / 180);
    if (scale !== 1 || scaleY !== 1) ctx.scale(scale, scale * scaleY);
    if (blur > 0.01) ctx.filter = `blur(${blur.toFixed(2)}px)`;

    // 3D extrude
    if (t.extrude?.on) {
      const d = px(t.extrude.depth || 0.01, H);
      ctx.fillStyle = t.extrude.color || '#000';
      for (let i = d; i > 0; i -= Math.max(1, d / 8)) ctx.fillText(str, i * 0.7, i);
    }
    // kölgə
    if (t.shadow && (t.shadow.op ?? 0) > 0) {
      ctx.shadowColor = hexA(t.shadow.color, t.shadow.op ?? 0.5);
      ctx.shadowOffsetX = px(t.shadow.x || 0, H);
      ctx.shadowOffsetY = px(t.shadow.y || 0, H);
      ctx.shadowBlur = px(t.shadow.blur || 0, H) + glow * size * 0.5;
    }
    // kontur
    if ((t.stroke?.w || 0) > 0.0001) {
      ctx.lineWidth = px(t.stroke.w, H) * 0.5 * size / px(0.06, H) * 0.06 / 0.06;
      ctx.lineWidth = t.stroke.w * size;
      ctx.lineJoin = 'round'; ctx.miterLimit = 2;
      ctx.strokeStyle = t.stroke.color || '#000';
      ctx.strokeText(str, 0, 0);
    }
    ctx.shadowBlur = ctx.shadowOffsetX = ctx.shadowOffsetY = 0;
    // doldurma
    let fill = color || t.color || '#fff';
    if (t.gradient?.on) {
      const ang = (t.gradient.angle || 90) * Math.PI / 180;
      const r = size;
      const g = ctx.createLinearGradient(-Math.cos(ang) * r, -Math.sin(ang) * r, Math.cos(ang) * r, Math.sin(ang) * r);
      g.addColorStop(0, t.gradient.from || '#fff'); g.addColorStop(1, t.gradient.to || '#000');
      fill = g;
    }
    if (fill !== 'transparent') { ctx.fillStyle = fill; ctx.fillText(str, 0, 0); }
    ctx.restore();
  };

  // tək-tək element animasiyası
  const unitAnim = (idx, count, loopPhase) => {
    const delay = Math.min(idx * stag, Math.max(0, segDur - aDur * 0.5));
    const p = Math.max(0, Math.min(1, (lt - delay) / aDur));
    const o = { alpha: 1, scale: 1, scaleY: 1, dx: 0, dy: 0, rot: 0, blur: 0, glow: 0 };
    switch (anim) {
      case 'fade': o.alpha = ease('smooth', Math.min(1, lt / aDur)); break;
      case 'typewriter': o.alpha = lt > delay ? 1 : 0; break;
      case 'charPop': case 'wordPop':
        o.alpha = p > 0 ? 1 : 0; o.scale = 0.2 + 0.8 * ease('backOut', p); break;
      case 'charUp': case 'wordUp': case 'lineUp':
        o.alpha = ease('smooth', p); o.dy = (1 - ease('cubicOut', p)) * size * 0.9; break;
      case 'charDown':
        o.alpha = ease('smooth', p); o.dy = -(1 - ease('cubicOut', p)) * size * 0.9; break;
      case 'charSpin':
        o.alpha = ease('smooth', p); o.rot = (1 - ease('cubicOut', p)) * -180; o.scale = 0.3 + 0.7 * p; break;
      case 'charFlip':
        o.alpha = p > 0 ? 1 : 0; o.scaleY = Math.max(0.03, Math.abs(Math.cos((1 - ease('cubicOut', p)) * Math.PI))); break;
      case 'wave':
        o.dy = Math.sin(loopPhase * 2.2 - idx * 0.45) * size * 0.14; o.alpha = ease('smooth', Math.min(1, lt / 0.3)); break;
      case 'bounceChar': {
        const ph = ((loopPhase * 0.5 - idx * 0.1) % 1 + 1) % 1;
        o.dy = -Math.abs(Math.sin(ph * Math.PI)) * size * 0.2;
        o.alpha = ease('smooth', Math.min(1, lt / 0.3)); break;
      }
      case 'rainbow':
        o.color = `hsl(${(loopPhase * 60 + idx * 24) % 360} 95% 60%)`;
        o.alpha = ease('smooth', Math.min(1, lt / 0.3)); break;
      case 'wordByWord': o.alpha = lt > delay ? 1 : 0; break;
      case 'wordBlur':
        o.alpha = ease('smooth', p); o.blur = (1 - p) * size * 0.35; break;
      case 'popcorn': {
        const r = Math.abs(Math.sin(idx * 127.1) * 43758.5453) % 1;
        const d2 = Math.min(r * aDur * 2.2, Math.max(0, segDur - 0.1));
        const pp = Math.max(0, Math.min(1, (lt - d2) / (aDur * 0.6)));
        o.alpha = pp > 0 ? 1 : 0; o.scale = 0.1 + 0.9 * ease('backOut', pp); break;
      }
      case 'glitchText': {
        const g = Math.max(0, 1 - lt / aDur);
        const r1 = Math.abs(Math.sin((idx + Math.floor(lt * 18)) * 91.3) * 4758.5) % 1;
        o.dx = (r1 - 0.5) * size * 0.4 * g;
        o.alpha = r1 > 0.1 || g < 0.05 ? 1 : 0.3; break;
      }
      case 'stamp':
        o.alpha = Math.min(1, lt / (aDur * 0.3));
        o.scale = 1 + 1.2 * (1 - ease('quintOut', Math.min(1, lt / aDur))); break;
      case 'elastic':
        o.alpha = Math.min(1, lt / (aDur * 0.3));
        o.scale = 0.4 + 0.6 * ease('elasticOut', Math.min(1, lt / aDur)); break;
      case 'shake': {
        const u = lt * 26;
        o.dx = Math.sin(u * 2.1) * size * 0.035; o.dy = Math.cos(u * 1.8) * size * 0.03;
        o.alpha = ease('smooth', Math.min(1, lt / 0.25)); break;
      }
      case 'flicker': {
        const f = Math.abs(Math.sin(lt * 9.1) * Math.sin(lt * 23.3));
        o.alpha = (0.55 + 0.45 * f) * ease('smooth', Math.min(1, lt / 0.2));
        o.glow = 0.8 + 0.5 * f; break;
      }
      default: o.alpha = 1;
    }
    // çıxış animasiyası
    if (outAnim !== 'none' && outT < oDur) {
      const q = Math.max(0, Math.min(1, outT / oDur));
      if (outAnim === 'fade') o.alpha *= q;
      else if (outAnim === 'charPop' || outAnim === 'wordPop') { o.alpha *= q > 0 ? 1 : 0; o.scale *= ease('cubicIn', q); }
      else if (outAnim === 'charUp' || outAnim === 'wordUp' || outAnim === 'lineUp') { o.alpha *= q; o.dy -= (1 - q) * size * 0.8; }
      else if (outAnim === 'charDown') { o.alpha *= q; o.dy += (1 - q) * size * 0.8; }
      else if (outAnim === 'stamp') { o.alpha *= q; o.scale *= 1 + (1 - q) * 0.5; }
      else o.alpha *= q;
    }
    return o;
  };

  const loopPhase = lt * 3;
  const activeWord = words ? words.findIndex(w => lt >= w.start - segStart && lt < w.end - segStart) : -1;

  L.lines.forEach((line, li) => {
    const lineY = li * L.lh + size * 0.82;
    let ox;
    if (t.align === 'left') ox = -L.width / 2;
    else if (t.align === 'right') ox = L.width / 2 - line.width;
    else ox = -line.width / 2;

    // sətir maskası
    const lineMask = (anim === 'maskUp' || anim === 'maskSide');
    if (lineMask) {
      const delay = li * Math.max(stag * 4, 0.08);
      const p = Math.max(0, Math.min(1, (lt - delay) / aDur));
      ctx.save();
      ctx.beginPath();
      if (anim === 'maskUp') {
        const h = L.lh * ease('cubicOut', p);
        ctx.rect(ox - 20, lineY - size * 0.9 + (L.lh - h), line.width + 40, h);
      } else {
        ctx.rect(ox - 20, lineY - size * 0.95, (line.width + 40) * ease('cubicOut', p), L.lh);
      }
      ctx.clip();
    }

    for (const w of line.words) {
      if (w.isSpace) continue;
      const wordActive = words && activeWord >= 0 && w.i === activeWord;
      let hiColor = null;
      if (t.highlight?.on && anim === 'karaoke') {
        if (words) hiColor = (w.i <= activeWord) ? t.highlight.color : null;
        else {
          const k = Math.floor((lt / Math.max(segDur, 0.01)) * L.wordCount + 0.0001);
          hiColor = w.i <= k ? t.highlight.color : null;
        }
      }
      if (anim === 'highlightSweep') {
        const prog = Math.min(1, lt / Math.max(aDur * L.wordCount * 0.5, 0.2));
        if (w.i / Math.max(L.wordCount, 1) < prog) {
          ctx.save();
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = t.highlight?.color || '#ffe100';
          roundRect(ctx, ox + w.x - size * 0.08, lineY - size * 0.78, w.w + size * 0.16, size * 1.02, size * 0.12);
          ctx.fill(); ctx.restore();
        }
      }
      if (wordActive && t.highlight?.on && anim !== 'karaoke') {
        ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = t.highlight.color;
        roundRect(ctx, ox + w.x - size * 0.08, lineY - size * 0.78, w.w + size * 0.16, size * 1.02, size * 0.12);
        ctx.fill(); ctx.restore();
      }

      // vurğulanan sözlər (accent rəngi)
      let accentColor = null;
      if (t.accent?.color && !hiColor) {
        const sel = t.accent.words;
        if (Array.isArray(sel)) { if (sel.includes(w.i)) accentColor = t.accent.color; }
        else if (sel === 'numbers') { if (/\d/.test(w.text)) accentColor = t.accent.color; }
        else if (sel === 'longest') { if (w.i === L.__longest) accentColor = t.accent.color; }
        else if (sel === 'last') { if (w.i === L.wordCount - 1) accentColor = t.accent.color; }
        else if (sel === 'first') { if (w.i === 0) accentColor = t.accent.color; }
      }
      if (accentColor) hiColor = accentColor;

      const unit = TEXT_ANIMS[anim]?.unit || 'all';
      if (unit === 'char') {
        for (const c of w.chars) {
          if (!c.ch.trim()) continue;
          const o = unitAnim(c.i, L.charCount, loopPhase);
          if (hiColor) o.color = hiColor;
          drawGlyph(c.ch, ox + c.x + c.w / 2 - (ctx.measureText(c.ch).width) / 2, lineY, {
            ...o, dx: (o.dx || 0), scale: o.scale, // mərkəzə görə
          });
        }
      } else if (unit === 'word') {
        const o = unitAnim(w.i, L.wordCount, loopPhase);
        if (hiColor) o.color = hiColor;
        if (anim === 'karaoke' && wordActive) { o.scale = 1.08; }
        drawGlyph(w.text, ox + w.x, lineY, o);
      } else if (unit === 'line') {
        const o = unitAnim(li, L.lines.length, loopPhase);
        drawGlyph(w.text, ox + w.x, lineY, o);
      } else {
        const o = unitAnim(0, 1, loopPhase);
        drawGlyph(w.text, ox + w.x, lineY, o);
      }
    }
    if (lineMask) ctx.restore();

    // alt xətt
    if (anim === 'underline' && li === L.lines.length - 1) {
      const p = ease('cubicOut', Math.max(0, Math.min(1, (lt - aDur * 0.3) / aDur)));
      ctx.save();
      ctx.strokeStyle = t.highlight?.color || t.color || '#fff';
      ctx.lineWidth = size * 0.07; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ox, lineY + size * 0.22);
      ctx.lineTo(ox + line.width * p, lineY + size * 0.22);
      ctx.stroke(); ctx.restore();
    }
  });
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, Math.min(w, h) / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/* ---------------------------------------------------------- FORMALAR */
export const SHAPES = {
  rect: 'Düzbucaqlı', circle: 'Dairə', triangle: 'Üçbucaq', star: 'Ulduz',
  arrow: 'Oxu', heart: 'Ürək', line: 'Xətt', ring: 'Halqa', badge: 'Nişan',
  progressBar: 'Proqres zolağı', lowerThird: 'Alt lent', bubble: 'Danışıq qabarcığı',
  gradientBg: 'Qradiyent fon', grid: 'Şəbəkə fonu', dots: 'Nöqtə fonu',
  blob: 'Yumşaq ləkə', burst: 'Partlayış', chevron: 'Şevron', frameBox: 'Kadr çərçivəsi',
  counterRing: 'Dairəvi sayğac', waveLine: 'Dalğa xətti',
};

export function renderShape(canvas, sh, { localT = 0, dur = 3, W, H }) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, W, H);
  const cx = W / 2 + (sh.x || 0) * W, cy = H / 2 - (sh.y || 0) * H;
  const s = (sh.size || 0.3) * Math.min(W, H);
  const pr = Math.max(0, Math.min(1, dur > 0 ? localT / dur : 0));

  // tam kadrı dolduran fonlar
  if (sh.kind === 'gradientBg') {
    const a = ((sh.angle ?? 120) * Math.PI) / 180;
    const r = Math.hypot(W, H) / 2;
    const g = ctx.createLinearGradient(W / 2 - Math.cos(a) * r, H / 2 - Math.sin(a) * r, W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r);
    g.addColorStop(0, sh.from || '#0f172a');
    g.addColorStop(1, sh.to || '#3b82f6');
    ctx.globalAlpha = sh.opacity ?? 1;
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // yumşaq işıq ləkəsi
    const rg = ctx.createRadialGradient(W * (0.3 + 0.2 * Math.sin(localT * 0.5)), H * 0.3, 10, W * 0.5, H * 0.45, Math.max(W, H) * 0.8);
    rg.addColorStop(0, 'rgba(255,255,255,0.14)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    if (sh.grain) {
      ctx.globalAlpha = sh.grain;
      for (let i = 0; i < 1400; i++) {
        ctx.fillStyle = Math.random() > 0.5 ? '#fff' : '#000';
        ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
      }
    }
    ctx.globalAlpha = 1;
    return;
  }
  if (sh.kind === 'grid' || sh.kind === 'dots') {
    ctx.globalAlpha = sh.opacity ?? 0.5;
    ctx.strokeStyle = ctx.fillStyle = sh.color || '#ffffff';
    const step = Math.max(14, (sh.size || 0.1) * Math.min(W, H));
    const off = (localT * 12) % step;
    if (sh.kind === 'grid') {
      ctx.lineWidth = Math.max(1, (sh.strokeW || 0.002) * Math.min(W, H));
      for (let x = -off; x < W + step; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (let y = -off; y < H + step; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    } else {
      const r = Math.max(1.5, step * 0.07);
      for (let x = -off; x < W + step; x += step)
        for (let y = -off; y < H + step; y += step) { ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
    return;
  }

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((sh.rotate || 0) * Math.PI / 180);
  ctx.fillStyle = sh.color || '#ffffff';
  ctx.strokeStyle = sh.strokeColor || sh.color || '#fff';
  ctx.lineWidth = (sh.strokeW || 0.02) * Math.min(W, H);
  ctx.globalAlpha = sh.opacity ?? 1;
  const filled = sh.filled !== false;
  const p = Math.max(0, Math.min(1, dur > 0 ? localT / dur : 0));
  const AR = sh.ratio || 1;
  switch (sh.kind) {
    case 'circle':
      ctx.beginPath(); ctx.ellipse(0, 0, s / 2 * AR, s / 2, 0, 0, Math.PI * 2);
      filled ? ctx.fill() : ctx.stroke(); break;
    case 'ring':
      ctx.beginPath(); ctx.arc(0, 0, s / 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (sh.animate ? p : 1));
      ctx.stroke(); break;
    case 'triangle':
      ctx.beginPath(); ctx.moveTo(0, -s / 2); ctx.lineTo(s / 2, s / 2); ctx.lineTo(-s / 2, s / 2); ctx.closePath();
      filled ? ctx.fill() : ctx.stroke(); break;
    case 'star': {
      ctx.beginPath();
      const n = sh.points || 5;
      for (let i = 0; i < n * 2; i++) {
        const r = i % 2 ? s * 0.22 : s * 0.5;
        const a = -Math.PI / 2 + (i * Math.PI) / n;
        i ? ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath(); filled ? ctx.fill() : ctx.stroke(); break;
    }
    case 'arrow': {
      const w = s, hh = s * 0.3;
      ctx.beginPath();
      ctx.moveTo(-w / 2, -hh / 3); ctx.lineTo(w * 0.15, -hh / 3); ctx.lineTo(w * 0.15, -hh);
      ctx.lineTo(w / 2, 0); ctx.lineTo(w * 0.15, hh); ctx.lineTo(w * 0.15, hh / 3); ctx.lineTo(-w / 2, hh / 3);
      ctx.closePath(); filled ? ctx.fill() : ctx.stroke(); break;
    }
    case 'heart': {
      ctx.beginPath();
      const k = s / 2;
      ctx.moveTo(0, k * 0.65);
      ctx.bezierCurveTo(k * 1.3, -k * 0.2, k * 0.55, -k * 1.1, 0, -k * 0.45);
      ctx.bezierCurveTo(-k * 0.55, -k * 1.1, -k * 1.3, -k * 0.2, 0, k * 0.65);
      ctx.closePath(); filled ? ctx.fill() : ctx.stroke(); break;
    }
    case 'line':
      ctx.beginPath(); ctx.moveTo(-s / 2, 0); ctx.lineTo(-s / 2 + s * (sh.animate ? p : 1), 0);
      ctx.lineCap = 'round'; ctx.stroke(); break;
    case 'progressBar': {
      const w = s * 1.6, hh = (sh.strokeW || 0.02) * Math.min(W, H) * 1.2;
      ctx.globalAlpha = (sh.opacity ?? 1) * 0.3;
      roundRect(ctx, -w / 2, -hh / 2, w, hh, hh / 2); ctx.fill();
      ctx.globalAlpha = sh.opacity ?? 1;
      roundRect(ctx, -w / 2, -hh / 2, w * p, hh, hh / 2); ctx.fill(); break;
    }
    case 'lowerThird': {
      const w = s * 2.2, hh = s * 0.42;
      const k = sh.animate ? Math.min(1, p * 4) : 1;
      roundRect(ctx, -w / 2, -hh / 2, w * k, hh, hh * 0.18); ctx.fill(); break;
    }
    case 'badge': {
      const w = s, hh = s * 0.42;
      roundRect(ctx, -w / 2, -hh / 2, w, hh, hh / 2); filled ? ctx.fill() : ctx.stroke(); break;
    }
    case 'bubble': {
      const w = s * 1.4, hh = s * 0.8;
      roundRect(ctx, -w / 2, -hh / 2, w, hh, hh * 0.28); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-w * 0.12, hh / 2); ctx.lineTo(w * 0.04, hh / 2 + hh * 0.26); ctx.lineTo(w * 0.14, hh / 2);
      ctx.closePath(); ctx.fill(); break;
    }
    case 'blob': {
      ctx.beginPath();
      const n = 7, rr = s / 2;
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 2;
        const k = rr * (0.78 + 0.22 * Math.sin(a * 3 + localT * 1.4) * Math.cos(a * 2 - localT));
        const x = Math.cos(a) * k, y = Math.sin(a) * k;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.closePath(); filled ? ctx.fill() : ctx.stroke(); break;
    }
    case 'burst': {
      const n = sh.points || 12;
      ctx.lineCap = 'round';
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + localT * 0.6;
        const r0 = s * 0.26 * (sh.animate ? Math.min(1, pr * 3) : 1);
        const r1 = r0 + s * (0.16 + 0.1 * Math.sin(i * 2.1 + localT * 4));
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
        ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); ctx.stroke();
      }
      break;
    }
    case 'chevron': {
      const w = s, hh = s * 0.5;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (let i = 0; i < 3; i++) {
        const o = -w * 0.3 + i * w * 0.3;
        ctx.globalAlpha = (sh.opacity ?? 1) * (0.35 + 0.65 * Math.abs(Math.sin(localT * 3 - i * 0.8)));
        ctx.beginPath(); ctx.moveTo(o - w * 0.12, -hh / 2); ctx.lineTo(o + w * 0.08, 0); ctx.lineTo(o - w * 0.12, hh / 2);
        ctx.stroke();
      }
      ctx.globalAlpha = sh.opacity ?? 1; break;
    }
    case 'frameBox': {
      const w = s * 1.6, hh = s * 2.2, c2 = s * 0.22;
      ctx.lineCap = 'round';
      const pts = [[-w / 2, -hh / 2, 1, 1], [w / 2, -hh / 2, -1, 1], [-w / 2, hh / 2, 1, -1], [w / 2, hh / 2, -1, -1]];
      for (const [x, y, dx, dy] of pts) {
        ctx.beginPath(); ctx.moveTo(x + dx * c2, y); ctx.lineTo(x, y); ctx.lineTo(x, y + dy * c2); ctx.stroke();
      }
      break;
    }
    case 'counterRing': {
      ctx.globalAlpha = (sh.opacity ?? 1) * 0.25;
      ctx.beginPath(); ctx.arc(0, 0, s / 2, 0, 6.2832); ctx.stroke();
      ctx.globalAlpha = sh.opacity ?? 1;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(0, 0, s / 2, -Math.PI / 2, -Math.PI / 2 + 6.2832 * pr); ctx.stroke();
      ctx.font = `700 ${s * 0.26}px system-ui, sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(Math.round(pr * (sh.to ?? 100)) + (sh.suffix || ''), 0, 0);
      break;
    }
    case 'waveLine': {
      ctx.lineCap = 'round';
      ctx.beginPath();
      const w = s * 2;
      for (let x = -w / 2; x <= w / 2; x += 4) {
        const y = Math.sin(x * 0.02 + localT * 4) * s * 0.12 * (0.4 + 0.6 * Math.abs(Math.sin(x * 0.004 + localT)));
        x === -w / 2 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke(); break;
    }
    default:
      roundRect(ctx, -s / 2 * AR, -s / 2, s * AR, s, (sh.radius || 0) * s);
      filled ? ctx.fill() : ctx.stroke();
  }
  ctx.restore();
}
