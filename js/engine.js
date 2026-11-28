// Montaj Studio v3 — kadr render motoru
import { Renderer, buildMatrix } from './gl.js';
import { FX } from './fx-shaders.js';
import { TR } from './tr-shaders.js';
import { evalProp, interpKf, hexToRgb } from './store.js';
import { evalMotion, SPEED_CURVES } from './motion.js';
import { renderText, renderShape } from './text.js';
import { seekTo } from './media.js';

export class Engine {
  constructor(canvas, media) {
    this.R = new Renderer(canvas);
    this.media = media;
    this.project = null;
    this.videos = new Map();     // clipId → {el, ready}
    this.canvases = new Map();   // clipId → canvas (mətn/forma)
    this.exportMode = false;
    this.exportSamples = new Map(); // clipId → VideoSample
  }

  setProject(p) {
    this.project = p;
    this.R.resize(p.w, p.h);
  }

  dispose() {
    for (const v of this.videos.values()) { v.el.pause(); v.el.src = ''; }
    this.videos.clear();
  }

  /* -------- mənbə vaxtı (sürət əyrisi ilə) -------- */
  sourceTime(clip, localT) {
    const sp = clip.speed || 1;
    const curve = SPEED_CURVES[clip.speedCurve || 'linear'];
    let t;
    if (curve && clip.speedCurve && clip.speedCurve !== 'linear' && clip.dur > 0) {
      const n = Math.max(0, Math.min(1, localT / clip.dur));
      t = curve.fn(n) * clip.dur * sp;
    } else {
      t = localT * sp;
    }
    const srcDur = clip.srcDur || null;
    if (clip.reverse && srcDur) return clip.inPoint + Math.max(0, srcDur - t);
    return clip.inPoint + t;
  }

  getVideoEl(clip, m) {
    let v = this.videos.get(clip.id);
    if (!v) {
      const el = document.createElement('video');
      el.src = m.url; el.muted = true; el.playsInline = true; el.preload = 'auto';
      el.crossOrigin = 'anonymous';
      v = { el, ready: false, lastSeek: -1 };
      el.addEventListener('loadeddata', () => { v.ready = true; });
      this.videos.set(clip.id, v);
    }
    return v;
  }

  getCanvas(clipId, w, h) {
    let c = this.canvases.get(clipId);
    if (!c) { c = document.createElement('canvas'); this.canvases.set(clipId, c); }
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    return c;
  }

  /* -------- mənbə teksturası -------- */
  async sourceTexture(clip, localT, { playing, sync }) {
    const R = this.R, P = this.project;
    const m = clip.mediaId ? this.media.get(clip.mediaId) : null;

    if (clip.type === 'text') {
      const cv = this.getCanvas(clip.id, P.w, P.h);
      renderText(cv, clip.text || {}, { localT, dur: clip.dur, W: P.w, H: P.h });
      return { tex: R.upload('tx:' + clip.id, cv), w: P.w, h: P.h, flip: true, fit: 'stretch' };
    }
    if (clip.type === 'shape') {
      const cv = this.getCanvas(clip.id, P.w, P.h);
      renderShape(cv, clip.shape || {}, { localT, dur: clip.dur, W: P.w, H: P.h });
      return { tex: R.upload('sh:' + clip.id, cv), w: P.w, h: P.h, flip: true, fit: 'stretch' };
    }
    if (clip.type === 'color') {
      const cv = this.getCanvas(clip.id, 16, 16);
      const ctx = cv.getContext('2d');
      ctx.fillStyle = clip.color || '#000'; ctx.fillRect(0, 0, 16, 16);
      return { tex: R.upload('cl:' + clip.id, cv), w: 16, h: 16, flip: false, fit: 'stretch' };
    }
    if (!m) return null;
    if (m.type === 'image') {
      if (!m.image) return null;
      return { tex: R.upload('im:' + m.id, m.image), w: m.w, h: m.h, flip: true, fit: clip.fit };
    }
    if (m.type === 'audio') return null;

    // video
    const st = this.sourceTime(clip, localT);
    if (this.exportMode) {
      const sample = this.exportSamples.get(clip.id);
      if (!sample) return null;
      let vf = null;
      try { vf = sample.toVideoFrame(); } catch (e) { return null; }
      const tex = R.upload('vd:' + clip.id, vf);
      try { vf.close(); } catch (e) { }
      return { tex, w: m.w, h: m.h, flip: true, fit: clip.fit };
    }
    const v = this.getVideoEl(clip, m);
    const el = v.el;
    if (el.readyState < 2) {
      if (sync) { await new Promise(r => { const f = () => r(); el.addEventListener('loadeddata', f, { once: true }); setTimeout(f, 1500); }); }
      else return null;
    }
    const target = Math.max(0, Math.min(st, (m.duration || 1) - 0.03));
    if (playing && !clip.reverse && (clip.speedCurve || 'linear') === 'linear') {
      if (el.paused) { el.playbackRate = Math.max(0.0625, Math.min(16, clip.speed || 1)); el.play().catch(() => { }); }
      if (Math.abs(el.currentTime - target) > 0.22) el.currentTime = target;
    } else {
      if (!el.paused) el.pause();
      if (Math.abs(el.currentTime - target) > 0.012) {
        if (sync) await seekTo(el, target);
        else el.currentTime = target;
      }
    }
    return { tex: R.upload('vd:' + clip.id, el), w: m.w || el.videoWidth, h: m.h || el.videoHeight, flip: true, fit: clip.fit };
  }

  /* -------- klipi tam kadra çevir -------- */
  async renderClipLayer(clip, time, opts) {
    const R = this.R, P = this.project;
    const localT = time - clip.start;
    const src = await this.sourceTexture(clip, Math.max(0, localT), opts);
    if (!src || !src.tex) return null;

    const mo = evalMotion(clip, Math.max(0, Math.min(localT, clip.dur)), clip.dur);
    const g = (k) => evalProp(clip, k, Math.max(0, localT));

    const layer = R.acquire();
    R.clear(layer, 0, 0, 0, 0);
    const crop = clip.crop || { l: 0, t: 0, r: 0, b: 0 };
    const mat = buildMatrix({
      w: Math.max(1, src.w * (1 - crop.l - crop.r)), h: Math.max(1, src.h * (1 - crop.t - crop.b)),
      fw: P.w, fh: P.h,
      x: g('x') + mo.dx, y: g('y') + mo.dy,
      scale: g('scale') * mo.sc, scaleX: g('scaleX') * mo.scx, scaleY: g('scaleY') * mo.scy,
      rot: g('rot') + mo.rot, skewX: g('skewX') + mo.skx, skewY: g('skewY') + mo.sky,
      anchorX: clip.anchorX || 0, anchorY: clip.anchorY || 0,
      fit: src.fit || clip.fit || 'cover',
    });
    R.composite(layer, src.tex, {
      flipV: src.flip, mat,
      crop: [crop.l, crop.t, 1 - crop.r, 1 - crop.b],
      opacity: 1, blend: 'normal',
      mask: { type: 'none' }, round: g('round'),
      border: clip.border?.w > 0 ? [clip.border.w, ...hexToRgb(clip.border.color)] : [0, 1, 1, 1],
    });

    // effekt zənciri
    let cur = layer;
    const ctx = { time: time, prog: clip.dur > 0 ? localT / clip.dur : 0, seed: clip.__seed || (clip.__seed = Math.random() * 100) };
    for (let i = 0; i < (clip.fx || []).length; i++) {
      const f = clip.fx[i];
      if (!f || f.on === false || !FX[f.id]) continue;
      const params = {};
      for (const pp of FX[f.id].params) {
        const fallback = f.params?.[pp.id] ?? pp.def;
        params[pp.id] = interpKf(clip.kf?.[`fx:${i}:${pp.id}`], localT, fallback);
      }
      params.__amount = interpKf(clip.kf?.[`fx:${i}:amount`], localT, f.amount ?? 1);
      cur = R.applyEffect(cur, f.id, params, ctx);
    }
    // motion mənşəli effektlər
    if (mo.blur > 0.3) cur = R.applyEffect(cur, 'blur', { radius: mo.blur, __amount: 1 }, ctx);
    if (mo.zblur > 0.01) cur = R.applyEffect(cur, 'zoomBlur', { strength: mo.zblur, cx: 0.5, cy: 0.5, __amount: 1 }, ctx);
    if (mo.glitch > 0.01) cur = R.applyEffect(cur, 'glitch', { speed: 4, shift: 0.1 * mo.glitch, rgb: 1, __amount: mo.glitch }, ctx);

    return { fbo: cur, opacity: Math.max(0, Math.min(1, g('opacity') * mo.op)), clip };
  }

  /* -------- bir trek -------- */
  async renderTrack(base, track, time, opts) {
    const R = this.R;
    const items = [];
    for (const c of track.clips) {
      const tIn = c.transIn?.id && TR[c.transIn.id] ? Math.max(0.05, c.transIn.dur || 0.5) : 0;
      const next = track.clips.find(x => Math.abs(x.start - (c.start + c.dur)) < 0.02 && x.transIn?.id && TR[x.transIn.id]);
      const tOut = next ? Math.max(0.05, next.transIn.dur || 0.5) : 0;
      const a = c.start - tIn / 2, b = c.start + c.dur + tOut / 2;
      if (time >= a - 1e-6 && time < b) items.push({ clip: c, tIn, tOut, next });
    }
    if (!items.length) return base;

    // keçid cütlüyü
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const c = it.clip;
      const pair = items.find(o => o !== it && Math.abs(o.clip.start - (c.start + c.dur)) < 0.02);
      if (pair && pair.clip.transIn?.id && TR[pair.clip.transIn.id]) {
        const d = Math.max(0.05, pair.clip.transIn.dur || 0.5);
        const t0 = pair.clip.start - d / 2;
        const p = Math.max(0, Math.min(1, (time - t0) / d));
        const LA = await this.renderClipLayer(c, time, opts);
        const LB = await this.renderClipLayer(pair.clip, time, opts);
        if (!LA && !LB) { items.splice(items.indexOf(pair), 1); continue; }
        let fbo;
        if (!LA) fbo = LB.fbo; else if (!LB) fbo = LA.fbo;
        else {
          fbo = R.applyTransition(LA.fbo, LB.fbo, pair.clip.transIn.id, pair.clip.transIn.params, p,
            pair.clip.transIn.amount ?? 1, { time, seed: 7 });
        }
        const op = LA && LB ? (LA.opacity * (1 - p) + LB.opacity * p) : (LA ? LA.opacity : LB.opacity);
        base = R.composite(base, fbo.tex, {
          flipV: false, mat: IDENTITY, crop: [0, 0, 1, 1], opacity: op,
          blend: (p < 0.5 ? c.blend : pair.clip.blend) || 'normal',
          mask: p < 0.5 ? c.mask : pair.clip.mask, round: 0, border: [0, 1, 1, 1],
        });
        R.release(fbo);
        items.splice(items.indexOf(pair), 1);
        continue;
      }
      // tək klip
      const L = await this.renderClipLayer(c, time, opts);
      if (!L) continue;
      base = R.composite(base, L.fbo.tex, {
        flipV: false, mat: IDENTITY, crop: [0, 0, 1, 1],
        opacity: L.opacity, blend: c.blend || 'normal',
        mask: c.mask, round: 0, border: [0, 1, 1, 1],
      });
      R.release(L.fbo);
    }
    return base;
  }

  /* -------- tam kadr -------- */
  async renderFrame(time, opts = {}) {
    const R = this.R, P = this.project;
    if (!P) return;
    const bg = hexToRgb(P.bg || '#000000');
    let base = R.acquire();
    R.clear(base, bg[0], bg[1], bg[2], 1);
    for (let i = P.tracks.length - 1; i >= 0; i--) {
      const tr = P.tracks[i];
      if (tr.hidden || tr.kind === 'audio') continue;
      base = await this.renderTrack(base, tr, time, opts);
    }
    // çıxış səviyyəsində görünüş
    if (P.look && P.look.id && FX[P.look.id]) {
      const ctx = { time, prog: 0, seed: 3 };
      const params = {};
      for (const pp of FX[P.look.id].params) params[pp.id] = P.look.params?.[pp.id] ?? pp.def;
      params.__amount = P.look.amount ?? 1;
      base = R.applyEffect(base, P.look.id, params, ctx);
    }
    R.present(base, [bg[0], bg[1], bg[2], 1]);
    R.release(base);
  }

  /* -------- aktiv video kliplər (ixrac üçün) -------- */
  activeVideoClips(time) {
    const out = [];
    for (const tr of this.project.tracks) {
      if (tr.hidden || tr.kind === 'audio') continue;
      for (const c of tr.clips) {
        if (c.type !== 'video' || !c.mediaId) continue;
        const tIn = c.transIn?.id ? Math.max(0.05, c.transIn.dur || 0.5) : 0;
        const next = tr.clips.find(x => Math.abs(x.start - (c.start + c.dur)) < 0.02 && x.transIn?.id);
        const tOut = next ? Math.max(0.05, next.transIn.dur || 0.5) : 0;
        if (time >= c.start - tIn / 2 - 1e-6 && time < c.start + c.dur + tOut / 2) out.push(c);
      }
    }
    return out;
  }

  pauseAll() { for (const v of this.videos.values()) { try { v.el.pause(); } catch (e) { } } }
}

const IDENTITY = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
