// Montaj Studio v3 — timeline: çoxlaylı, drag/trim/split/snap, keyframe lenti
import { TRACK_KINDS, fmtTime, projectDuration, sortClips, splitClip, uid } from './store.js';
import { TR } from './tr-shaders.js';

export class Timeline {
  constructor(root, app) {
    this.root = root; this.app = app;
    this.pxPerSec = 80;
    this.scroll = 0;
    this.snap = true;
    this.dragState = null;
    this.build();
  }

  build() {
    this.root.innerHTML = `
      <div class="tl-toolbar">
        <div class="tl-tools">
          <button class="btn icon" data-act="split" title="Böl (S)">⫽</button>
          <button class="btn icon" data-act="del" title="Sil (Delete)">🗑</button>
          <button class="btn icon" data-act="dup" title="Təkrarla (Ctrl+D)">⧉</button>
          <button class="btn icon" data-act="closeGaps" title="Boşluqları yığ">⇥</button>
          <span class="sep"></span>
          <button class="btn icon" data-act="addTrack" title="Trek əlavə et">＋ trek</button>
          <button class="btn icon" data-act="marker" title="Marker (M)">⚑</button>
          <span class="sep"></span>
          <label class="chk"><input type="checkbox" data-act="snapToggle" checked> Snap</label>
        </div>
        <div class="tl-zoom">
          <span id="tlTime" class="mono">00:00.00</span>
          <button class="btn icon" data-act="zoomOut">−</button>
          <input type="range" min="12" max="400" value="80" data-act="zoom">
          <button class="btn icon" data-act="zoomIn">+</button>
          <button class="btn icon" data-act="fit" title="Ekrana sığdır">⤢</button>
        </div>
      </div>
      <div class="tl-body">
        <div class="tl-heads" id="tlHeads"></div>
        <div class="tl-scroll" id="tlScroll">
          <div class="tl-inner" id="tlInner">
            <canvas id="tlRuler" class="tl-ruler"></canvas>
            <div id="tlTracks" class="tl-tracks"></div>
            <div id="tlPlayhead" class="tl-playhead"><div class="ph-head"></div></div>
          </div>
        </div>
      </div>`;
    this.heads = this.root.querySelector('#tlHeads');
    this.scrollEl = this.root.querySelector('#tlScroll');
    this.inner = this.root.querySelector('#tlInner');
    this.ruler = this.root.querySelector('#tlRuler');
    this.tracksEl = this.root.querySelector('#tlTracks');
    this.playhead = this.root.querySelector('#tlPlayhead');
    this.timeLabel = this.root.querySelector('#tlTime');

    this.root.addEventListener('click', e => {
      const b = e.target.closest('[data-act]');
      if (!b) return;
      const act = b.dataset.act;
      if (act === 'split') this.app.splitAtPlayhead();
      else if (act === 'del') this.app.deleteSelection();
      else if (act === 'dup') this.app.duplicateSelection();
      else if (act === 'closeGaps') this.app.closeGapsOnTrack();
      else if (act === 'addTrack') this.app.addTrackPrompt();
      else if (act === 'marker') this.app.addMarker();
      else if (act === 'zoomIn') this.setZoom(this.pxPerSec * 1.4);
      else if (act === 'zoomOut') this.setZoom(this.pxPerSec / 1.4);
      else if (act === 'fit') this.fit();
    });
    this.root.querySelector('[data-act="zoom"]').addEventListener('input', e => this.setZoom(+e.target.value));
    this.root.querySelector('[data-act="snapToggle"]').addEventListener('change', e => { this.snap = e.target.checked; });

    this.scrollEl.addEventListener('scroll', () => { this.scroll = this.scrollEl.scrollLeft; this.drawRuler(); });
    this.scrollEl.addEventListener('wheel', e => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const before = this.timeAt(e.clientX);
        this.setZoom(this.pxPerSec * (e.deltaY < 0 ? 1.12 : 0.89));
        const after = this.timeAt(e.clientX);
        this.scrollEl.scrollLeft += (before - after) * this.pxPerSec;
      }
    }, { passive: false });

    // playhead sürüşdürmə
    const scrub = (e) => {
      const t = Math.max(0, this.timeAt(e.clientX));
      this.app.seek(t);
    };
    this.ruler.addEventListener('pointerdown', e => {
      this.ruler.setPointerCapture(e.pointerId);
      scrub(e);
      const mv = (ev) => scrub(ev);
      const up = () => { this.ruler.removeEventListener('pointermove', mv); this.ruler.removeEventListener('pointerup', up); };
      this.ruler.addEventListener('pointermove', mv);
      this.ruler.addEventListener('pointerup', up);
    });

    window.addEventListener('resize', () => this.draw());
  }

  timeAt(clientX) {
    const r = this.inner.getBoundingClientRect();
    return (clientX - r.left) / this.pxPerSec;
  }
  xOf(t) { return t * this.pxPerSec; }

  setZoom(v) {
    this.pxPerSec = Math.max(8, Math.min(600, v));
    this.root.querySelector('[data-act="zoom"]').value = Math.min(400, this.pxPerSec);
    this.draw();
  }
  fit() {
    const d = Math.max(3, projectDuration(this.app.project));
    const w = this.scrollEl.clientWidth - 40;
    this.setZoom(w / d);
    this.scrollEl.scrollLeft = 0;
  }

  /* ----------------------------------------------------------- DRAW */
  draw() {
    const P = this.app.project;
    const dur = Math.max(10, projectDuration(P) + 6);
    this.inner.style.width = (dur * this.pxPerSec + 200) + 'px';
    this.drawHeads();
    this.drawTracks();
    this.drawRuler();
    this.updatePlayhead();
  }

  drawHeads() {
    const P = this.app.project;
    this.heads.innerHTML = '';
    const spacer = document.createElement('div');
    spacer.className = 'tl-head-spacer';
    this.heads.appendChild(spacer);
    P.tracks.forEach((tr, i) => {
      const k = TRACK_KINDS[tr.kind] || TRACK_KINDS.video;
      const el = document.createElement('div');
      el.className = 'tl-head' + (this.app.activeTrack === tr.id ? ' active' : '');
      el.innerHTML = `
        <span class="dot" style="background:${k.color}"></span>
        <span class="nm" title="${tr.name}">${tr.name}</span>
        <span class="hbtns">
          ${tr.kind === 'audio'
          ? `<button data-tt="mute" title="Səssiz">${tr.mute ? '🔇' : '🔊'}</button>`
          : `<button data-tt="hide" title="Gizlət">${tr.hidden ? '🚫' : '👁'}</button>`}
          <button data-tt="lock" title="Kilid">${tr.locked ? '🔒' : '🔓'}</button>
          <button data-tt="up" title="Yuxarı">▲</button>
          <button data-tt="down" title="Aşağı">▼</button>
          <button data-tt="rm" title="Treki sil">✕</button>
        </span>`;
      el.addEventListener('click', (e) => {
        const b = e.target.closest('[data-tt]');
        this.app.activeTrack = tr.id;
        if (b) {
          const a = b.dataset.tt;
          if (a === 'mute') tr.mute = !tr.mute;
          if (a === 'hide') tr.hidden = !tr.hidden;
          if (a === 'lock') tr.locked = !tr.locked;
          if (a === 'up' && i > 0) { P.tracks.splice(i - 1, 0, P.tracks.splice(i, 1)[0]); }
          if (a === 'down' && i < P.tracks.length - 1) { P.tracks.splice(i + 1, 0, P.tracks.splice(i, 1)[0]); }
          if (a === 'rm') {
            if (P.tracks.length > 1 && confirm(`"${tr.name}" trekini silmək?`)) P.tracks.splice(i, 1);
          }
          this.app.commit('trek');
        }
        this.draw(); this.app.renderPreview();
      });
      this.heads.appendChild(el);
    });
  }

  drawRuler() {
    const c = this.ruler, P = this.app.project;
    const w = this.inner.clientWidth || this.scrollEl.clientWidth;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.max(100, w * dpr); c.height = 30 * dpr;
    c.style.width = w + 'px'; c.style.height = '30px';
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, 30);
    ctx.fillStyle = '#12151c'; ctx.fillRect(0, 0, w, 30);
    const pps = this.pxPerSec;
    const steps = [0.04, 0.1, 0.2, 0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300];
    const step = steps.find(s => s * pps > 62) || 600;
    ctx.strokeStyle = '#2a3140'; ctx.fillStyle = '#7d879b';
    ctx.font = '10px ui-monospace, monospace'; ctx.textBaseline = 'top';
    const dur = (w / pps) + step;
    for (let t = 0; t < dur; t += step) {
      const x = Math.round(t * pps) + 0.5;
      ctx.beginPath(); ctx.moveTo(x, 18); ctx.lineTo(x, 30); ctx.stroke();
      ctx.fillText(step < 1 ? t.toFixed(2) + 's' : fmtTime(t, P.fps).slice(0, 5), x + 3, 3);
      for (let i = 1; i < 5; i++) {
        const xx = Math.round((t + step * i / 5) * pps) + 0.5;
        ctx.beginPath(); ctx.moveTo(xx, 25); ctx.lineTo(xx, 30); ctx.stroke();
      }
    }
    // ritm nöqtələri
    if (P.beats?.length) {
      ctx.fillStyle = '#10b98188';
      for (const b of P.beats) { const x = b * pps; if (x > -5 && x < w + 5) ctx.fillRect(x, 24, 1.5, 6); }
    }
    // markerlər
    for (const m of (P.markers || [])) {
      const x = m.t * pps;
      ctx.fillStyle = m.color || '#f59e0b';
      ctx.beginPath(); ctx.moveTo(x, 2); ctx.lineTo(x + 7, 2); ctx.lineTo(x, 12); ctx.closePath(); ctx.fill();
    }
  }

  drawTracks() {
    const P = this.app.project;
    this.tracksEl.innerHTML = '';
    for (const tr of P.tracks) {
      const row = document.createElement('div');
      row.className = 'tl-row' + (tr.kind === 'audio' ? ' audio' : '');
      row.dataset.track = tr.id;
      for (const c of tr.clips) row.appendChild(this.clipEl(tr, c));
      row.addEventListener('pointerdown', (e) => {
        if (e.target === row) { this.app.select(null); this.app.activeTrack = tr.id; this.draw(); }
      });
      this.tracksEl.appendChild(row);

      // keyframe lenti (seçilmiş klip bu trekdədir)
      const sel = this.app.selection;
      if (sel && tr.clips.find(c => c.id === sel)) {
        const clip = tr.clips.find(c => c.id === sel);
        const lane = document.createElement('div');
        lane.className = 'tl-kflane';
        const keys = Object.keys(clip.kf || {});
        if (keys.length) {
          const set = new Map();
          for (const k of keys) for (const kf of clip.kf[k]) {
            const t = Math.round(kf.t * 100) / 100;
            set.set(t, (set.get(t) || 0) + 1);
          }
          for (const [t, n] of set) {
            const d = document.createElement('div');
            d.className = 'kf';
            d.style.left = this.xOf(clip.start + t) + 'px';
            d.title = `${n} keyframe · ${t.toFixed(2)}s (sağ klik: sil)`;
            d.addEventListener('click', () => this.app.seek(clip.start + t));
            d.addEventListener('contextmenu', (e) => {
              e.preventDefault();
              for (const k of keys) clip.kf[k] = clip.kf[k].filter(x => Math.abs(x.t - t) > 0.02);
              for (const k of keys) if (!clip.kf[k].length) delete clip.kf[k];
              this.app.commit('keyframe sil'); this.draw(); this.app.renderPreview();
            });
            lane.appendChild(d);
          }
        } else {
          lane.innerHTML = `<span class="kf-hint">Keyframe yoxdur — sağ paneldə ◆ düyməsi ilə əlavə et</span>`;
        }
        this.tracksEl.appendChild(lane);
      }
    }
  }

  clipEl(track, clip) {
    const k = TRACK_KINDS[track.kind] || TRACK_KINDS.video;
    const el = document.createElement('div');
    el.className = 'tl-clip' + (this.app.selection === clip.id ? ' sel' : '');
    el.dataset.clip = clip.id;
    el.style.left = this.xOf(clip.start) + 'px';
    el.style.width = Math.max(10, this.xOf(clip.dur)) + 'px';
    el.style.setProperty('--c', k.color);
    const m = clip.mediaId ? this.app.media.get(clip.mediaId) : null;

    let inner = '';
    if (m?.thumbs?.length && clip.dur > 0.3) {
      inner += `<div class="thumbs">${m.thumbs.map(t => `<i style="background-image:url(${t})"></i>`).join('')}</div>`;
    }
    if (track.kind === 'audio' || (m && m.type === 'audio')) inner += `<canvas class="wave"></canvas>`;
    inner += `<div class="lbl">${clip.transIn?.id ? '<b class="tr-badge" title="Keçid: ' + (TR[clip.transIn.id]?.label || '') + '">⇄</b>' : ''}
      ${clip.type === 'text' ? '🅣 ' : clip.type === 'shape' ? '◆ ' : ''}${esc(clip.name || m?.name || 'klip')}
      ${(clip.fx?.length ? `<span class="fxn">fx${clip.fx.length}</span>` : '')}
      ${(clip.speed && clip.speed !== 1 ? `<span class="fxn">${clip.speed}×</span>` : '')}
      ${(Object.keys(clip.kf || {}).length ? `<span class="fxn">◆</span>` : '')}</div>`;
    inner += `<div class="h l"></div><div class="h r"></div>`;
    if (clip.fadeIn > 0) inner += `<div class="fade in" style="width:${this.xOf(clip.fadeIn)}px"></div>`;
    if (clip.fadeOut > 0) inner += `<div class="fade out" style="width:${this.xOf(clip.fadeOut)}px"></div>`;
    el.innerHTML = inner;

    const wave = el.querySelector('.wave');
    if (wave && m?.peaks) requestAnimationFrame(() => this.drawWave(wave, m, clip));

    el.addEventListener('pointerdown', (e) => this.startDrag(e, track, clip, el));
    el.addEventListener('dblclick', () => { this.app.select(clip.id); this.app.openInspector('transform'); });
    el.addEventListener('contextmenu', (e) => { e.preventDefault(); this.app.select(clip.id); this.app.clipMenu(e, track, clip); });
    return el;
  }

  drawWave(cv, m, clip) {
    const w = Math.max(10, Math.round(this.xOf(clip.dur))), h = 26;
    const dpr = Math.min(2, devicePixelRatio || 1);
    cv.width = w * dpr; cv.height = h * dpr;
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,.55)';
    const peaks = m.peaks, n = peaks.length;
    const srcDur = m.duration || 1;
    for (let x = 0; x < w; x++) {
      const st = clip.inPoint + (x / w) * clip.dur * (clip.speed || 1);
      const i = Math.max(0, Math.min(n - 1, Math.floor((st / srcDur) * n)));
      const v = peaks[i] || 0;
      const hh = Math.max(1, v * h * 0.95);
      ctx.fillRect(x, (h - hh) / 2, 1, hh);
    }
  }

  updatePlayhead() {
    const x = this.xOf(this.app.time);
    this.playhead.style.left = x + 'px';
    if (this.timeLabel) this.timeLabel.textContent = fmtTime(this.app.time, this.app.project.fps);
    const sl = this.scrollEl;
    if (this.app.playing) {
      if (x - sl.scrollLeft > sl.clientWidth - 120) sl.scrollLeft = x - sl.clientWidth + 160;
      if (x < sl.scrollLeft) sl.scrollLeft = Math.max(0, x - 40);
    }
  }

  /* ----------------------------------------------------------- DRAG */
  snapPoints(exceptClip) {
    const P = this.app.project;
    const pts = [0, this.app.time];
    for (const tr of P.tracks) for (const c of tr.clips) {
      if (c === exceptClip) continue;
      pts.push(c.start, c.start + c.dur);
    }
    for (const m of (P.markers || [])) pts.push(m.t);
    if (P.beats) pts.push(...P.beats);
    return pts;
  }
  doSnap(t, exceptClip) {
    if (!this.snap) return t;
    const tol = 8 / this.pxPerSec;
    let best = t, bd = tol;
    for (const p of this.snapPoints(exceptClip)) {
      const d = Math.abs(p - t);
      if (d < bd) { bd = d; best = p; }
    }
    return Math.max(0, best);
  }

  startDrag(e, track, clip, el) {
    if (track.locked) { this.app.toast('Trek kiliddədir'); return; }
    e.preventDefault();
    this.app.select(clip.id);
    this.app.activeTrack = track.id;
    const rect = el.getBoundingClientRect();
    const edge = e.clientX - rect.left < 9 ? 'l' : rect.right - e.clientX < 9 ? 'r' : null;
    const t0 = this.timeAt(e.clientX);
    const st = { clip, track, edge, startT: clip.start, startDur: clip.dur, startIn: clip.inPoint, grabT: t0, moved: false };
    el.setPointerCapture(e.pointerId);

    const move = (ev) => {
      const t = this.timeAt(ev.clientX);
      const dt = t - st.grabT;
      if (Math.abs(dt) * this.pxPerSec > 2) st.moved = true;
      const m = clip.mediaId ? this.app.media.get(clip.mediaId) : null;
      const srcDur = m?.duration || Infinity;
      if (st.edge === 'l') {
        let ns = this.doSnap(st.startT + dt, clip);
        ns = Math.max(0, Math.min(ns, st.startT + st.startDur - 0.08));
        const delta = ns - st.startT;
        const ni = st.startIn + delta * (clip.speed || 1);
        if (ni < 0 && m) { return; }
        clip.start = ns; clip.dur = st.startDur - delta; clip.inPoint = Math.max(0, ni);
      } else if (st.edge === 'r') {
        let ne = this.doSnap(st.startT + st.startDur + dt, clip);
        let nd = Math.max(0.08, ne - clip.start);
        if (m && m.type !== 'image' && isFinite(srcDur)) {
          nd = Math.min(nd, Math.max(0.08, (srcDur - clip.inPoint) / (clip.speed || 1)));
        }
        clip.dur = nd;
      } else {
        let ns = this.doSnap(st.startT + dt, clip);
        clip.start = Math.max(0, ns);
        // trek dəyişmə
        const rows = [...this.tracksEl.querySelectorAll('.tl-row')];
        const over = rows.find(r => {
          const b = r.getBoundingClientRect();
          return ev.clientY >= b.top && ev.clientY <= b.bottom;
        });
        if (over && over.dataset.track !== st.track.id) {
          const nt = this.app.project.tracks.find(x => x.id === over.dataset.track);
          if (nt && !nt.locked && this.app.canHost(nt, clip)) {
            st.track.clips = st.track.clips.filter(c => c !== clip);
            nt.clips.push(clip); sortClips(nt);
            st.track = nt; this.app.activeTrack = nt.id;
            this.draw();
            return;
          }
        }
      }
      el.style.left = this.xOf(clip.start) + 'px';
      el.style.width = Math.max(10, this.xOf(clip.dur)) + 'px';
      const wv = el.querySelector('.wave');
      if (wv && m?.peaks) this.drawWave(wv, m, clip);
    };
    const up = () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      sortClips(st.track);
      if (st.moved) this.app.commit(st.edge ? 'kəsim' : 'yerdəyişmə');
      this.draw(); this.app.renderPreview();
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
  }
}

const esc = s => String(s || '').replace(/[<>&]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c]));
