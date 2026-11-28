// Montaj Studio v3 — media idarəsi: import, dekod, waveform, səssizlik və ritm aşkarlama
import { uid } from './store.js';

let MB = null;
export async function mediabunny() {
  if (!MB) MB = await import('../vendor/mediabunny.mjs');
  return MB;
}

export const audioCtx = () => {
  if (!window.__actx) window.__actx = new (window.AudioContext || window.webkitAudioContext)();
  return window.__actx;
};

export class MediaStore {
  constructor() { this.items = new Map(); }

  list() { return [...this.items.values()]; }
  get(id) { return this.items.get(id); }

  async add(file) {
    const type = file.type.startsWith('video') ? 'video'
      : file.type.startsWith('image') ? 'image'
        : file.type.startsWith('audio') ? 'audio'
          : (/\.(mp4|mov|webm|mkv|m4v)$/i.test(file.name) ? 'video'
            : /\.(mp3|wav|m4a|aac|ogg|flac)$/i.test(file.name) ? 'audio' : 'image');
    const m = {
      id: uid('m'), name: file.name, file, type,
      url: URL.createObjectURL(file),
      duration: 0, w: 0, h: 0, hasAudio: false,
      audioBuffer: null, peaks: null, thumbs: [], ready: false,
    };
    this.items.set(m.id, m);
    try {
      if (type === 'video') await this.probeVideo(m);
      else if (type === 'image') await this.probeImage(m);
      else await this.probeAudio(m);
    } catch (e) { m.error = String(e.message || e); }
    m.ready = true;
    return m;
  }

  probeVideo(m) {
    return new Promise((res, rej) => {
      const v = document.createElement('video');
      v.preload = 'auto'; v.muted = true; v.playsInline = true;
      v.src = m.url;
      const to = setTimeout(() => rej(new Error('Video açılmadı (timeout)')), 25000);
      v.onloadedmetadata = () => {
        clearTimeout(to);
        m.duration = isFinite(v.duration) ? v.duration : 0;
        m.w = v.videoWidth; m.h = v.videoHeight;
        m.hasAudio = true;
        m.probe = v;
        res(m);
      };
      v.onerror = () => { clearTimeout(to); rej(new Error('Bu video formatı brauzerdə açılmır')); };
    });
  }

  probeImage(m) {
    return new Promise((res, rej) => {
      const i = new Image();
      i.onload = () => { m.w = i.naturalWidth; m.h = i.naturalHeight; m.duration = 5; m.image = i; res(m); };
      i.onerror = () => rej(new Error('Şəkil açılmadı'));
      i.src = m.url;
    });
  }

  async probeAudio(m) {
    const buf = await m.file.arrayBuffer();
    const ab = await audioCtx().decodeAudioData(buf.slice(0));
    m.audioBuffer = ab; m.duration = ab.duration; m.hasAudio = true;
    m.peaks = computePeaks(ab, 1400);
    return m;
  }

  // Video faylın səsini (varsa) dekod et
  async ensureAudio(m) {
    if (m.audioBuffer || m.audioChecked) return m.audioBuffer;
    m.audioChecked = true;
    try {
      const buf = await m.file.arrayBuffer();
      const ab = await audioCtx().decodeAudioData(buf.slice(0));
      m.audioBuffer = ab;
      m.peaks = m.peaks || computePeaks(ab, 1400);
      m.hasAudio = true;
    } catch (e) { m.hasAudio = false; }
    return m.audioBuffer;
  }

  // İxrac üçün dəqiq kadr oxuyucusu
  async ensureDecoder(m) {
    if (m.decoder) return m.decoder;
    const { Input, BlobSource, ALL_FORMATS, VideoSampleSink } = await mediabunny();
    const input = new Input({ source: new BlobSource(m.file), formats: ALL_FORMATS });
    const track = await input.getPrimaryVideoTrack();
    if (!track) throw new Error('Video treki tapılmadı: ' + m.name);
    const sink = new VideoSampleSink(track);
    m.decoder = { input, track, sink };
    return m.decoder;
  }

  async thumbnails(m, count = 10) {
    if (m.thumbs.length || m.type !== 'video') return m.thumbs;
    const v = document.createElement('video');
    v.src = m.url; v.muted = true; v.preload = 'auto';
    await new Promise(r => { v.onloadeddata = r; v.onerror = r; setTimeout(r, 8000); });
    const cv = document.createElement('canvas');
    const ch = 56, cw = Math.max(20, Math.round(ch * (m.w / Math.max(m.h, 1)) || 32));
    cv.width = cw; cv.height = ch;
    const ctx = cv.getContext('2d');
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count * Math.max(m.duration, 0.1);
      try {
        await seekTo(v, t);
        ctx.drawImage(v, 0, 0, cw, ch);
        m.thumbs.push(cv.toDataURL('image/jpeg', 0.55));
      } catch (e) { break; }
    }
    v.src = ''; return m.thumbs;
  }

  release(id) {
    const m = this.items.get(id);
    if (!m) return;
    URL.revokeObjectURL(m.url);
    this.items.delete(id);
  }
}

export function seekTo(video, t) {
  return new Promise((res, rej) => {
    const done = () => { video.removeEventListener('seeked', done); res(); };
    const to = setTimeout(() => { video.removeEventListener('seeked', done); res(); }, 3000);
    video.addEventListener('seeked', () => { clearTimeout(to); done(); }, { once: true });
    try { video.currentTime = Math.max(0, t); } catch (e) { clearTimeout(to); rej(e); }
  });
}

/* --------------------------------------------------------- WAVEFORM */
export function computePeaks(buffer, n = 1200) {
  const ch = buffer.numberOfChannels;
  const len = buffer.length;
  const step = Math.max(1, Math.floor(len / n));
  const peaks = new Float32Array(n);
  const data = [];
  for (let c = 0; c < Math.min(ch, 2); c++) data.push(buffer.getChannelData(c));
  for (let i = 0; i < n; i++) {
    const s = i * step, e = Math.min(len, s + step);
    let mx = 0;
    for (const d of data) {
      for (let j = s; j < e; j += Math.max(1, Math.floor((e - s) / 60))) {
        const v = Math.abs(d[j]); if (v > mx) mx = v;
      }
    }
    peaks[i] = mx;
  }
  return peaks;
}

/* ------------------------------------------------- SƏSSİZLİK AŞKARLAMA */
// threshold: dB (-45 kimi), minSilence: saniyə, pad: kəsim ətrafında buraxılan
export function detectSilence(buffer, { thresholdDb = -42, minSilence = 0.35, pad = 0.06 } = {}) {
  const sr = buffer.sampleRate;
  const win = Math.floor(sr * 0.02);
  const data = buffer.getChannelData(0);
  const thr = 10 ** (thresholdDb / 20);
  const frames = Math.floor(data.length / win);
  const loud = new Uint8Array(frames);
  for (let i = 0; i < frames; i++) {
    let sum = 0;
    for (let j = 0; j < win; j += 4) { const v = data[i * win + j] || 0; sum += v * v; }
    loud[i] = Math.sqrt(sum / (win / 4)) > thr ? 1 : 0;
  }
  // kiçik boşluqları birləşdir
  const segs = [];
  let i = 0;
  while (i < frames) {
    if (loud[i]) {
      let j = i; while (j < frames && (loud[j] || (j + 5 < frames && (loud[j + 1] || loud[j + 2] || loud[j + 3] || loud[j + 4])))) j++;
      segs.push({ start: Math.max(0, (i * win) / sr - pad), end: Math.min(buffer.duration, (j * win) / sr + pad) });
      i = j;
    } else i++;
  }
  // qonşu segmentləri birləşdir
  const merged = [];
  for (const s of segs) {
    const last = merged[merged.length - 1];
    if (last && s.start - last.end < minSilence) last.end = Math.max(last.end, s.end);
    else merged.push({ ...s });
  }
  return merged.filter(s => s.end - s.start > 0.12);
}

/* ---------------------------------------------------- RİTM AŞKARLAMA */
export function detectBeats(buffer, { sensitivity = 1.35 } = {}) {
  const sr = buffer.sampleRate;
  const mono = buffer.getChannelData(0);
  const hop = Math.floor(sr * 0.01);           // 10ms
  const win = Math.floor(sr * 0.04);
  const n = Math.floor((mono.length - win) / hop);
  const flux = new Float32Array(Math.max(0, n));
  let prev = 0;
  for (let i = 0; i < n; i++) {
    let sum = 0;
    for (let j = 0; j < win; j += 3) { const v = mono[i * hop + j] || 0; sum += v * v; }
    const e = Math.sqrt(sum / (win / 3));
    flux[i] = Math.max(0, e - prev);
    prev = e * 0.82 + prev * 0.18;
  }
  // adaptiv hədd
  const beats = [];
  const W = 45;
  for (let i = 1; i < n - 1; i++) {
    let m = 0, c = 0;
    for (let j = Math.max(0, i - W); j < Math.min(n, i + W); j++) { m += flux[j]; c++; }
    m /= Math.max(c, 1);
    if (flux[i] > m * sensitivity && flux[i] >= flux[i - 1] && flux[i] >= flux[i + 1]) {
      const t = (i * hop) / sr;
      if (!beats.length || t - beats[beats.length - 1] > 0.17) beats.push(t);
    }
  }
  // BPM qiymətləndirmə
  let bpm = 0;
  if (beats.length > 4) {
    const iv = [];
    for (let i = 1; i < beats.length; i++) iv.push(beats[i] - beats[i - 1]);
    iv.sort((a, b) => a - b);
    const med = iv[Math.floor(iv.length / 2)];
    bpm = med > 0 ? Math.round(60 / med) : 0;
    while (bpm && bpm < 70) bpm *= 2;
    while (bpm > 190) bpm = Math.round(bpm / 2);
  }
  return { beats, bpm };
}

/* ------------------------------------------- SƏS MİKSİ (ixrac üçün) */
export async function mixAudio(project, media, duration, sampleRate = 48000) {
  const ctxLen = Math.max(1, Math.ceil(duration * sampleRate));
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const off = new OAC(2, ctxLen, sampleRate);
  const master = off.createGain();
  master.gain.value = project.masterVolume ?? 1;
  master.connect(off.destination);

  // "ducking" üçün nitq treklərinin aktiv aralıqları
  const voiceRanges = [];
  for (const tr of project.tracks) {
    for (const c of tr.clips) {
      if (c.type === 'audio' || tr.kind !== 'audio') {
        if (c.__voice) voiceRanges.push([c.start, c.start + c.dur]);
      }
    }
  }

  let used = 0;
  for (const tr of project.tracks) {
    if (tr.mute) continue;
    for (const c of tr.clips) {
      const m = c.mediaId ? media.get(c.mediaId) : null;
      if (!m) continue;
      if (c.muted) continue;
      const ab = m.audioBuffer || (m.type !== 'image' ? await (async () => { await mediaEnsure(media, m); return m.audioBuffer; })() : null);
      if (!ab) continue;
      const src = off.createBufferSource();
      src.buffer = ab;
      const sp = Math.max(0.1, Math.min(8, c.speed || 1));
      src.playbackRate.value = sp;
      const g = off.createGain();
      const vol = (c.volume ?? 1) * (tr.volume ?? 1);
      const t0 = c.start, t1 = c.start + c.dur;
      g.gain.setValueAtTime(vol, Math.max(0, t0));
      // keyframe ilə səs
      const kf = c.kf?.volume;
      if (kf && kf.length) {
        for (const k of kf) {
          const at = t0 + k.t;
          if (at >= 0 && at <= duration) g.gain.linearRampToValueAtTime(Math.max(0.0001, k.v * (tr.volume ?? 1)), at);
        }
      }
      if (c.fadeIn > 0) {
        g.gain.setValueAtTime(0.0001, Math.max(0, t0));
        g.gain.linearRampToValueAtTime(vol, Math.max(0, t0) + c.fadeIn);
      }
      if (c.fadeOut > 0) {
        g.gain.setValueAtTime(vol, Math.max(0, t1 - c.fadeOut));
        g.gain.linearRampToValueAtTime(0.0001, Math.max(0.01, t1));
      }
      // ducking: nitq olanda musiqini azalt
      if (c.ducking) {
        for (const [a, b] of voiceRanges) {
          if (b <= t0 || a >= t1) continue;
          const s = Math.max(t0, a), e = Math.min(t1, b);
          g.gain.setValueAtTime(vol, Math.max(0, s - 0.25));
          g.gain.linearRampToValueAtTime(vol * 0.22, Math.max(0.01, s));
          g.gain.setValueAtTime(vol * 0.22, Math.max(0.02, e));
          g.gain.linearRampToValueAtTime(vol, Math.min(duration, e + 0.4));
        }
      }
      let node = src;
      // sadə EQ
      if (c.eq && (c.eq.low || c.eq.mid || c.eq.high)) {
        const lo = off.createBiquadFilter(); lo.type = 'lowshelf'; lo.frequency.value = 220; lo.gain.value = c.eq.low || 0;
        const mid = off.createBiquadFilter(); mid.type = 'peaking'; mid.frequency.value = 1400; mid.Q.value = 0.8; mid.gain.value = c.eq.mid || 0;
        const hi = off.createBiquadFilter(); hi.type = 'highshelf'; hi.frequency.value = 5200; hi.gain.value = c.eq.high || 0;
        node.connect(lo); lo.connect(mid); mid.connect(hi); node = hi;
      }
      node.connect(g); g.connect(master);
      const when = Math.max(0, t0);
      const offset = Math.max(0, c.inPoint || 0);
      const dur = Math.max(0.01, Math.min(c.dur, (ab.duration - offset) / sp));
      try { src.start(when, offset, dur); used++; } catch (e) { }
    }
  }
  if (!used) return null;
  return await off.startRendering();
}

async function mediaEnsure(store, m) {
  if (store.ensureAudio) return store.ensureAudio(m);
}
