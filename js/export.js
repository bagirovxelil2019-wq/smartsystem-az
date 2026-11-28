// Montaj Studio v3 — kadr-dəqiq MP4 ixracı (WebCodecs / mediabunny)
import { mediabunny, mixAudio } from './media.js';
import { projectDuration } from './store.js';

class TsChannel {
  constructor() { this.q = []; this.waiters = []; this.closed = false; }
  push(t) {
    if (this.waiters.length) this.waiters.shift()({ value: t, done: false });
    else this.q.push(t);
  }
  close() {
    this.closed = true;
    while (this.waiters.length) this.waiters.shift()({ value: undefined, done: true });
  }
  [Symbol.asyncIterator]() {
    const self = this;
    return {
      [Symbol.asyncIterator]() { return this; },
      next: () => {
        if (self.q.length) return Promise.resolve({ value: self.q.shift(), done: false });
        if (self.closed) return Promise.resolve({ value: undefined, done: true });
        return new Promise(r => self.waiters.push(r));
      },
      return: () => { self.closed = true; return Promise.resolve({ value: undefined, done: true }); },
    };
  }
}

export const QUALITY = {
  low: { label: 'Aşağı (kiçik fayl)', bpp: 0.045 },
  medium: { label: 'Orta', bpp: 0.08 },
  high: { label: 'Yüksək (tövsiyə)', bpp: 0.13 },
  ultra: { label: 'Maksimum', bpp: 0.22 },
};

export async function exportVideo(engine, media, project, opts = {}) {
  const {
    fps = project.fps || 30,
    quality = 'high',
    scale = 1,
    onProgress = () => { },
    signal = null,
    includeAudio = true,
  } = opts;

  const MB = await mediabunny();
  const {
    Output, Mp4OutputFormat, WebMOutputFormat, BufferTarget,
    CanvasSource, AudioBufferSource, getFirstEncodableVideoCodec, getFirstEncodableAudioCodec,
  } = MB;

  const duration = opts.duration || projectDuration(project);
  if (duration <= 0.05) throw new Error('Timeline boşdur');

  const outW = Math.round(project.w * scale / 2) * 2;
  const outH = Math.round(project.h * scale / 2) * 2;

  // kodek seçimi
  const mp4 = new Mp4OutputFormat({ fastStart: 'in-memory' });
  let format = mp4, ext = 'mp4';
  let vcodec = await getFirstEncodableVideoCodec(mp4.getSupportedVideoCodecs(), { width: outW, height: outH });
  if (!vcodec) {
    const webm = new WebMOutputFormat();
    vcodec = await getFirstEncodableVideoCodec(webm.getSupportedVideoCodecs(), { width: outW, height: outH });
    if (!vcodec) throw new Error('Bu brauzerdə video kodlama dəstəklənmir (WebCodecs yoxdur)');
    format = webm; ext = 'webm';
  }
  let acodec = null;
  if (includeAudio) {
    try { acodec = await getFirstEncodableAudioCodec(format.getSupportedAudioCodecs()); } catch (e) { acodec = null; }
  }

  const output = new Output({ format, target: new BufferTarget() });
  const bitrate = Math.max(800e3, Math.round(outW * outH * fps * (QUALITY[quality]?.bpp ?? 0.13)));

  // render canvas (engine öz canvas-ını istifadə edir; ölçü fərqlənərsə ara canvas)
  const srcCanvas = engine.R.canvas;
  let encCanvas = srcCanvas, encCtx = null;
  if (outW !== project.w || outH !== project.h) {
    encCanvas = document.createElement('canvas');
    encCanvas.width = outW; encCanvas.height = outH;
    encCtx = encCanvas.getContext('2d');
  }

  const videoSource = new CanvasSource(encCanvas, { codec: vcodec, bitrate });
  output.addVideoTrack(videoSource, { frameRate: fps });

  let audioSource = null, mixed = null;
  if (acodec) {
    onProgress({ phase: 'audio', percent: 0, text: 'Səs qarışdırılır…' });
    try { mixed = await mixAudio(project, media, duration); } catch (e) { mixed = null; }
    if (mixed) {
      audioSource = new AudioBufferSource({ codec: acodec, bitrate: 192e3 });
      output.addAudioTrack(audioSource);
    }
  }

  output.setMetadataTags({ title: project.name || 'Montaj Studio', comment: 'Montaj Studio v3' });
  await output.start();

  // hər video klip üçün kadr oxuyucusu
  const readers = new Map();
  const ensureReader = async (clip) => {
    if (readers.has(clip.id)) return readers.get(clip.id);
    const m = media.get(clip.mediaId);
    const dec = await media.ensureDecoder(m);
    const ch = new TsChannel();
    const gen = dec.sink.samplesAtTimestamps(ch);
    const r = { ch, gen, last: null };
    readers.set(clip.id, r);
    return r;
  };

  engine.exportMode = true;
  engine.pauseAll();
  const total = Math.max(1, Math.round(duration * fps));
  const t0 = performance.now();

  try {
    for (let f = 0; f < total; f++) {
      if (signal?.aborted) throw new Error('İxrac dayandırıldı');
      const t = f / fps;
      const active = engine.activeVideoClips(t);

      // hər aktiv klip üçün lazım olan mənbə kadrını al
      for (const clip of active) {
        const m = media.get(clip.mediaId);
        if (!m || m.type !== 'video') continue;
        let r;
        try { r = await ensureReader(clip); } catch (e) { continue; }
        const st = Math.max(0, Math.min(engine.sourceTime(clip, Math.max(0, t - clip.start)), (m.duration || 1) - 1 / fps));
        r.ch.push(st);
        const res = await r.gen.next();
        const sample = res.done ? null : res.value;
        if (r.last && r.last !== sample) { try { r.last.close(); } catch (e) { } }
        r.last = sample;
        if (sample) engine.exportSamples.set(clip.id, sample);
        else engine.exportSamples.delete(clip.id);
      }
      // artıq aktiv olmayanları təmizlə
      for (const id of [...engine.exportSamples.keys()]) {
        if (!active.find(c => c.id === id)) engine.exportSamples.delete(id);
      }

      await engine.renderFrame(t, { playing: false, sync: false });
      if (encCtx) encCtx.drawImage(srcCanvas, 0, 0, outW, outH);
      await videoSource.add(f / fps, 1 / fps);

      if (f % 3 === 0 || f === total - 1) {
        const pct = ((f + 1) / total) * 100;
        const el = (performance.now() - t0) / 1000;
        const eta = pct > 1 ? el * (100 - pct) / pct : 0;
        onProgress({
          phase: 'video', percent: pct, frame: f + 1, total,
          text: `Kadr ${f + 1}/${total} · ${pct.toFixed(1)}% · qalan ≈ ${fmtEta(eta)}`,
        });
        await new Promise(r => setTimeout(r, 0));
      }
    }

    if (audioSource && mixed) {
      onProgress({ phase: 'audio2', percent: 99, text: 'Səs yazılır…' });
      await audioSource.add(mixed);
      audioSource.close();
    }
    videoSource.close();
    onProgress({ phase: 'finalize', percent: 99.5, text: 'Fayl yığılır…' });
    await output.finalize();
    const buffer = output.target.buffer;
    const blob = new Blob([buffer], { type: ext === 'mp4' ? 'video/mp4' : 'video/webm' });
    onProgress({ phase: 'done', percent: 100, text: 'Hazır' });
    return { blob, ext, codec: vcodec, audio: !!(audioSource && mixed), seconds: (performance.now() - t0) / 1000 };
  } finally {
    engine.exportMode = false;
    for (const r of readers.values()) {
      r.ch.close();
      try { if (r.last) r.last.close(); } catch (e) { }
      try { await r.gen.return?.(); } catch (e) { }
    }
    engine.exportSamples.clear();
  }
}

const fmtEta = (s) => {
  if (!isFinite(s) || s <= 0) return '—';
  const m = Math.floor(s / 60), ss = Math.round(s % 60);
  return m ? `${m}d ${ss}s` : `${ss}s`;
};

/* --------------------------------------------- Kadr şəkli (cover) */
export async function exportFrame(engine, time, type = 'image/png') {
  await engine.renderFrame(time, { playing: false, sync: true });
  return new Promise(res => engine.R.canvas.toBlob(res, type, 0.95));
}

/* --------------------------------------------- GIF (sadə, palitralı) */
export async function exportGif(engine, project, { fps = 12, duration, scale = 0.5, onProgress = () => { } } = {}) {
  const total = Math.max(1, Math.round((duration || projectDuration(project)) * fps));
  const w = Math.round(project.w * scale), h = Math.round(project.h * scale);
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  const frames = [];
  for (let f = 0; f < total; f++) {
    await engine.renderFrame(f / fps, { playing: false, sync: true });
    ctx.drawImage(engine.R.canvas, 0, 0, w, h);
    frames.push(ctx.getImageData(0, 0, w, h));
    onProgress({ percent: (f + 1) / total * 100, text: `GIF kadr ${f + 1}/${total}` });
  }
  return encodeGif(frames, w, h, Math.round(100 / fps));
}

// Minimal GIF89a koder (median-cut palitra, LZW)
function encodeGif(frames, w, h, delay) {
  const bytes = [];
  const push = (...a) => bytes.push(...a);
  const short = (v) => push(v & 255, (v >> 8) & 255);
  push(0x47, 0x49, 0x46, 0x38, 0x39, 0x61);
  short(w); short(h);
  push(0xf7, 0, 0);
  // qlobal palitra: 6-7-6 web-safe + boz
  const pal = [];
  for (let r = 0; r < 6; r++) for (let g = 0; g < 7; g++) for (let b = 0; b < 6; b++)
    pal.push([Math.round(r * 255 / 5), Math.round(g * 255 / 6), Math.round(b * 255 / 5)]);
  while (pal.length < 256) { const v = Math.round((pal.length - 252) * 36); pal.push([v, v, v]); }
  for (let i = 0; i < 256; i++) push(pal[i][0], pal[i][1], pal[i][2]);
  push(0x21, 0xff, 0x0b); 'NETSCAPE2.0'.split('').forEach(c => push(c.charCodeAt(0)));
  push(3, 1, 0, 0, 0);
  const idx = (r, g, b) => Math.round(r / 255 * 5) * 42 + Math.round(g / 255 * 6) * 6 + Math.round(b / 255 * 5);
  for (const fr of frames) {
    push(0x21, 0xf9, 4, 0, delay & 255, (delay >> 8) & 255, 0, 0);
    push(0x2c); short(0); short(0); short(w); short(h); push(0);
    const pixels = new Uint8Array(w * h);
    const d = fr.data;
    for (let i = 0, p = 0; i < d.length; i += 4, p++) pixels[p] = idx(d[i], d[i + 1], d[i + 2]);
    push(8);
    lzw(pixels, 8).forEach(chunk => { push(chunk.length); chunk.forEach(b => push(b)); });
    push(0);
  }
  push(0x3b);
  return new Blob([new Uint8Array(bytes)], { type: 'image/gif' });
}

function lzw(pixels, minCode) {
  const clear = 1 << minCode, eoi = clear + 1;
  let codeSize = minCode + 1, next = eoi + 1;
  let dict = new Map();
  const out = []; let cur = [], bits = 0, acc = 0;
  const emit = (code) => {
    acc |= code << bits; bits += codeSize;
    while (bits >= 8) { cur.push(acc & 255); acc >>= 8; bits -= 8; if (cur.length === 255) { out.push(cur); cur = []; } }
  };
  const reset = () => { dict = new Map(); next = eoi + 1; codeSize = minCode + 1; };
  emit(clear); reset();
  let prefix = String(pixels[0]);
  for (let i = 1; i < pixels.length; i++) {
    const k = pixels[i], key = prefix + ',' + k;
    if (dict.has(key)) { prefix = key; continue; }
    emit(prefix.includes(',') ? dict.get(prefix) : Number(prefix));
    dict.set(key, next++);
    if (next > (1 << codeSize)) { if (codeSize < 12) codeSize++; else { emit(clear); reset(); } }
    prefix = String(k);
  }
  emit(prefix.includes(',') ? dict.get(prefix) : Number(prefix));
  emit(eoi);
  if (bits > 0) { cur.push(acc & 255); }
  if (cur.length) out.push(cur);
  return out;
}
