// Montaj Studio v3 — layihə modeli, keyframe hesablanması, undo/redo
import { ease } from './motion.js';

export const uid = (p = 'id') => p + '_' + Math.random().toString(36).slice(2, 9);

export const ASPECTS = [
  { id: '9:16', label: 'TikTok / Reels 9:16', w: 1080, h: 1920 },
  { id: '16:9', label: 'YouTube 16:9', w: 1920, h: 1080 },
  { id: '1:1', label: 'Kvadrat 1:1', w: 1080, h: 1080 },
  { id: '4:5', label: 'Instagram 4:5', w: 1080, h: 1350 },
  { id: '3:4', label: 'Portret 3:4', w: 1080, h: 1440 },
  { id: '2:1', label: 'Sinema 2:1', w: 1920, h: 960 },
  { id: '21:9', label: 'Ultra-wide 21:9', w: 2048, h: 858 },
  { id: '4:3', label: 'Klassik 4:3', w: 1440, h: 1080 },
];

export const TRACK_KINDS = {
  video: { label: 'Əsas video', color: '#3b82f6' },
  overlay: { label: 'Üst qat', color: '#8b5cf6' },
  text: { label: 'Mətn', color: '#f59e0b' },
  audio: { label: 'Səs', color: '#10b981' },
};

/* -------------------------------------------------- Animasiya oluna bilən */
export const ANIMATABLE = {
  x: { label: 'Mövqe X', min: -2, max: 2, def: 0, step: 0.001 },
  y: { label: 'Mövqe Y', min: -2, max: 2, def: 0, step: 0.001 },
  scale: { label: 'Ölçü', min: 0.02, max: 6, def: 1, step: 0.001 },
  scaleX: { label: 'Ölçü X', min: 0.02, max: 6, def: 1, step: 0.001 },
  scaleY: { label: 'Ölçü Y', min: 0.02, max: 6, def: 1, step: 0.001 },
  rot: { label: 'Fırlanma', min: -1080, max: 1080, def: 0, step: 0.1 },
  skewX: { label: 'Əyilmə X', min: -60, max: 60, def: 0, step: 0.1 },
  skewY: { label: 'Əyilmə Y', min: -60, max: 60, def: 0, step: 0.1 },
  opacity: { label: 'Şəffaflıq', min: 0, max: 1, def: 1, step: 0.01 },
  round: { label: 'Künc radiusu', min: 0, max: 1, def: 0, step: 0.01 },
  volume: { label: 'Səs', min: 0, max: 3, def: 1, step: 0.01 },
  'mask.size': { label: 'Maska ölçüsü', min: 0.02, max: 2, def: 0.5, step: 0.01 },
  'mask.feather': { label: 'Maska yumşaqlığı', min: 0.001, max: 0.5, def: 0.02, step: 0.001 },
  'mask.x': { label: 'Maska X', min: -1, max: 1, def: 0, step: 0.005 },
  'mask.y': { label: 'Maska Y', min: -1, max: 1, def: 0, step: 0.005 },
  'mask.angle': { label: 'Maska bucağı', min: -180, max: 180, def: 0, step: 1 },
};

export function getProp(clip, path) {
  if (path.includes('.')) {
    const [a, b] = path.split('.');
    return clip[a]?.[b] ?? ANIMATABLE[path]?.def ?? 0;
  }
  return clip[path] ?? ANIMATABLE[path]?.def ?? 0;
}
export function setProp(clip, path, v) {
  if (path.includes('.')) {
    const [a, b] = path.split('.');
    clip[a] = clip[a] || {};
    clip[a][b] = v;
  } else clip[path] = v;
}

/* Keyframe siyahısını verilən vaxtda interpolyasiya et */
export function interpKf(list, localT, fallback = 0) {
  if (!list || !list.length) return fallback;
  if (list.length === 1) return list[0].v;
  if (localT <= list[0].t) return list[0].v;
  if (localT >= list[list.length - 1].t) return list[list.length - 1].v;
  for (let i = 0; i < list.length - 1; i++) {
    const a = list[i], b = list[i + 1];
    if (localT >= a.t && localT <= b.t) {
      const span = b.t - a.t;
      const k = span <= 0 ? 1 : ease(a.e || 'smooth', (localT - a.t) / span);
      return a.v + (b.v - a.v) * k;
    }
  }
  return fallback;
}

/* Keyframe dəyərləndirmə: localT klipin öz vaxtı (saniyə) */
export function evalProp(clip, path, localT) {
  const kfs = clip.kf?.[path];
  if (!kfs || kfs.length === 0) return getProp(clip, path);
  if (kfs.length === 1) return kfs[0].v;
  const list = kfs;
  if (localT <= list[0].t) return list[0].v;
  if (localT >= list[list.length - 1].t) return list[list.length - 1].v;
  for (let i = 0; i < list.length - 1; i++) {
    const a = list[i], b = list[i + 1];
    if (localT >= a.t && localT <= b.t) {
      const span = b.t - a.t;
      const k = span <= 0 ? 1 : ease(a.e || 'smooth', (localT - a.t) / span);
      return a.v + (b.v - a.v) * k;
    }
  }
  return getProp(clip, path);
}

export function addKeyframe(clip, path, t, v, e = 'smooth') {
  clip.kf = clip.kf || {};
  const list = clip.kf[path] = clip.kf[path] || [];
  const i = list.findIndex(k => Math.abs(k.t - t) < 0.005);
  if (i >= 0) { list[i].v = v; list[i].e = e; }
  else { list.push({ t, v, e }); list.sort((a, b) => a.t - b.t); }
  return list;
}
export function removeKeyframe(clip, path, t) {
  const list = clip.kf?.[path]; if (!list) return;
  const i = list.findIndex(k => Math.abs(k.t - t) < 0.02);
  if (i >= 0) list.splice(i, 1);
  if (list.length === 0) delete clip.kf[path];
}
export function hasKeyframeAt(clip, path, t) {
  return !!clip.kf?.[path]?.some(k => Math.abs(k.t - t) < 0.02);
}

/* ---------------------------------------------------------- Klip qurma */
export function newClip(o = {}) {
  return {
    id: uid('c'), type: 'video', mediaId: null, name: 'Klip',
    start: 0, dur: 3, inPoint: 0,
    speed: 1, speedCurve: 'linear', reverse: false,
    x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rot: 0, skewX: 0, skewY: 0,
    opacity: 1, anchorX: 0, anchorY: 0, fit: 'cover',
    crop: { l: 0, t: 0, r: 0, b: 0 }, round: 0, border: { w: 0, color: '#ffffff' },
    blend: 'normal', mask: { type: 'none', size: 0.5, feather: 0.03, invert: false, x: 0, y: 0, angle: 0 },
    fx: [], animIn: null, animOut: null, animLoop: null, kf: {},
    transIn: null,
    volume: 1, fadeIn: 0, fadeOut: 0, ducking: false,
    text: null, shape: null, color: '#ffffff',
    ...o,
  };
}

export function newProject(aspect = '9:16') {
  const a = ASPECTS.find(x => x.id === aspect) || ASPECTS[0];
  return {
    version: 3, name: 'Yeni layihə', aspect: a.id, w: a.w, h: a.h, fps: 30, bg: '#000000',
    tracks: [
      { id: uid('t'), kind: 'text', name: 'Mətn 1', hidden: false, locked: false, clips: [] },
      { id: uid('t'), kind: 'overlay', name: 'Üst qat 1', hidden: false, locked: false, clips: [] },
      { id: uid('t'), kind: 'video', name: 'Video 1', hidden: false, locked: false, clips: [] },
      { id: uid('t'), kind: 'audio', name: 'Səs 1', mute: false, locked: false, volume: 1, clips: [] },
    ],
    markers: [], beats: [], masterVolume: 1,
  };
}

export function projectDuration(p) {
  let d = 0;
  for (const t of p.tracks) for (const c of t.clips) d = Math.max(d, c.start + c.dur);
  return d;
}

export function clipsAt(track, time) {
  return track.clips.filter(c => time >= c.start - 1e-6 && time < c.start + c.dur - 1e-6);
}

export function sortClips(track) { track.clips.sort((a, b) => a.start - b.start); }

export function findClip(p, id) {
  for (const t of p.tracks) { const c = t.clips.find(x => x.id === id); if (c) return { track: t, clip: c }; }
  return null;
}

/* Boşluqları yığ (ripple) */
export function closeGaps(track) {
  sortClips(track);
  let cur = 0;
  for (const c of track.clips) { c.start = cur; cur += c.dur; }
}

/* Klipi verilən vaxtda böl */
export function splitClip(track, clip, time) {
  if (time <= clip.start + 0.02 || time >= clip.start + clip.dur - 0.02) return null;
  const offs = time - clip.start;
  const b = JSON.parse(JSON.stringify(clip));
  b.id = uid('c');
  b.start = time; b.dur = clip.dur - offs;
  b.inPoint = clip.inPoint + offs * (clip.speed || 1);
  b.transIn = null;
  // keyframeləri bölüşdür
  if (clip.kf) {
    const ka = {}, kb = {};
    for (const [k, list] of Object.entries(clip.kf)) {
      const A = list.filter(x => x.t <= offs), B = list.filter(x => x.t > offs).map(x => ({ ...x, t: x.t - offs }));
      if (A.length) ka[k] = A; if (B.length) kb[k] = B;
    }
    clip.kf = ka; b.kf = kb;
  }
  clip.dur = offs;
  clip.animOut = null; b.animIn = null;
  track.clips.push(b); sortClips(track);
  return b;
}

/* ------------------------------------------------------------- HISTORY */
export class History {
  constructor(limit = 80) { this.stack = []; this.i = -1; this.limit = limit; }
  push(state, label = '') {
    const snap = JSON.stringify(state);
    if (this.i >= 0 && this.stack[this.i]?.snap === snap) return;
    this.stack = this.stack.slice(0, this.i + 1);
    this.stack.push({ snap, label });
    if (this.stack.length > this.limit) this.stack.shift();
    this.i = this.stack.length - 1;
  }
  undo() { if (this.i > 0) { this.i--; return JSON.parse(this.stack[this.i].snap); } return null; }
  redo() { if (this.i < this.stack.length - 1) { this.i++; return JSON.parse(this.stack[this.i].snap); } return null; }
  get canUndo() { return this.i > 0; }
  get canRedo() { return this.i < this.stack.length - 1; }
}

export const fmtTime = (s, fps = 30) => {
  s = Math.max(0, s || 0);
  const m = Math.floor(s / 60), sec = Math.floor(s % 60), f = Math.floor((s % 1) * fps);
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${String(f).padStart(2, '0')}`;
};

export const hexToRgb = (hex) => {
  const h = (hex || '#000000').replace('#', '');
  const n = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  return [parseInt(n.slice(0, 2), 16) / 255, parseInt(n.slice(2, 4), 16) / 255, parseInt(n.slice(4, 6), 16) / 255];
};
