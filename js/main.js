// Montaj Studio v3 — tətbiq nüvəsi
import {
  ASPECTS, TRACK_KINDS, ANIMATABLE, History, newProject, newClip, uid,
  projectDuration, sortClips, splitClip, findClip, closeGaps, fmtTime,
  evalProp, interpKf, addKeyframe, removeKeyframe, hasKeyframeAt, getProp, setProp,
} from './store.js';
import { FX, FX_GROUPS } from './fx-shaders.js';
import { TR, TR_GROUPS } from './tr-shaders.js';
import { MOTION, MOTION_GROUPS, motionList, EASING, SPEED_CURVES } from './motion.js';
import { BLEND_MODES, MASK_TYPES } from './gl.js';
import { MediaStore, audioCtx, detectSilence, detectBeats } from './media.js';
import { Engine } from './engine.js';
import { Timeline } from './timeline.js';
import { newText, TEXT_STYLES, TEXT_ANIMS, FONTS, SHAPES } from './text.js';
import { exportVideo, exportFrame, exportGif, QUALITY } from './export.js';
import { TONES, GOALS, PLATFORMS, generateScript, generateScriptLLM, buildEdit, narrationText, srtFromScript } from './ai.js';

const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const LOOKS = [
  ['Təbii', 0], ['Sinema (teal-orange)', 1], ['İsti film', 2], ['Soyuq film', 3],
  ['Vintage 70s', 4], ['Kodak', 5], ['Fuji', 6], ['Noir', 7], ['Bleach bypass', 8],
  ['Cyberpunk', 9], ['Gün batımı', 10], ['Moody', 11], ['Mat (fade)', 12],
  ['Kontrast pop', 13], ['Pastel', 14], ['VHS', 15], ['Sepiya köhnə', 16],
  ['İnfraqırmızı', 17], ['Dreamy', 18], ['Təmiz gözəllik', 19], ['Yemək (isti)', 20],
  ['Məhsul (təmiz)', 21], ['Qara lüks', 22], ['Qış mavisi', 23],
];

const app = {
  project: null, media: new MediaStore(), engine: null, timeline: null,
  history: new History(), time: 0, playing: false, selection: null, activeTrack: null,
  inspTab: 'transform', leftTab: 'media', rendering: false, pendingRender: false,
  audioNodes: [], playStart: 0, playFrom: 0, lastFrameT: 0, fps: 0,
};
window.app = app;

/* ======================================================= BAŞLANĞIC */
function init() {
  app.project = newProject('9:16');
  app.activeTrack = app.project.tracks.find(t => t.kind === 'video').id;
  try {
    app.engine = new Engine($('#view'), app.media);
  } catch (e) {
    document.body.innerHTML = `<div style="padding:40px;font:14px system-ui;color:#eee">
      <h2>WebGL2 işləmir</h2><p>${esc(e.message)}</p><p>Chrome, Edge və ya Safari 16+ ilə açın.</p></div>`;
    return;
  }
  app.engine.setProject(app.project);
  app.timeline = new Timeline($('#tl'), app);
  app.history.push(app.project, 'start');

  // format seçimi
  const asp = $('#aspect');
  ASPECTS.forEach(a => asp.appendChild(el('option', '', `${a.label}`)).value = a.id);
  asp.value = app.project.aspect;
  asp.addEventListener('change', () => {
    const a = ASPECTS.find(x => x.id === asp.value);
    app.project.aspect = a.id; app.project.w = a.w; app.project.h = a.h;
    app.engine.setProject(app.project);
    fitCanvas(); commit('format'); renderPreview();
  });
  $('#projName').addEventListener('input', e => { app.project.name = e.target.value; });

  // sol tablar
  $('#leftTabs').addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    app.leftTab = b.dataset.p;
    [...$('#leftTabs').children].forEach(x => x.classList.toggle('on', x === b));
    document.querySelectorAll('#left .pane').forEach(p => p.classList.add('hide'));
    $('#pane-' + app.leftTab).classList.remove('hide');
    renderLeftPane();
  });
  $('#rightTabs').addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    openInspector(b.dataset.i);
  });
  $('#mobTabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    [...$('#mobTabs').children].forEach(x => x.classList.toggle('on', x === b));
    const m = b.dataset.m;
    $('#left').classList.toggle('show', m === 'left');
    $('#right').classList.toggle('show', m === 'right');
    if (m === 'center') { $('#left').classList.remove('show'); $('#right').classList.remove('show'); }
    fitCanvas();
  });

  // oynatma
  $('#playBtn').addEventListener('click', () => app.playing ? pause() : play());
  $('#prevFrame').addEventListener('click', () => step(-1));
  $('#nextFrame').addEventListener('click', () => step(1));
  $('#scrub').addEventListener('input', e => {
    const d = Math.max(0.1, projectDuration(app.project));
    seek((+e.target.value / 1000) * d);
  });
  $('#guideBtn').addEventListener('click', () => $('#guides').classList.toggle('on'));
  $('#undo').addEventListener('click', undo);
  $('#redo').addEventListener('click', redo);
  $('#shotBtn').addEventListener('click', saveShot);
  $('#exportBtn').addEventListener('click', openExport);
  $('#saveProj').addEventListener('click', saveProject);
  $('#loadProj').addEventListener('click', () => $('#projPick').click());
  $('#projPick').addEventListener('change', e => { if (e.target.files[0]) loadProject(e.target.files[0]); });
  $('#filePick').addEventListener('change', e => addFiles([...e.target.files]));
  $('#infoOk').addEventListener('click', () => $('#infoModal').classList.add('hide'));

  // drag & drop
  document.addEventListener('dragover', e => { e.preventDefault(); });
  document.addEventListener('drop', e => {
    e.preventDefault();
    const f = [...(e.dataTransfer?.files || [])];
    if (f.length) addFiles(f);
  });

  window.addEventListener('keydown', onKey);
  window.addEventListener('resize', fitCanvas);

  renderLeftPane(); renderInspector(); app.timeline.draw();
  fitCanvas(); renderPreview();
  requestAnimationFrame(loop);
  restoreAuto();
  shaderSelfTest();
}

function fitCanvas() {
  const st = $('#stage'), cw = $('#canvasWrap'), P = app.project;
  const pad = 20;
  const aw = st.clientWidth - pad, ah = st.clientHeight - pad;
  const s = Math.min(aw / P.w, ah / P.h);
  cw.style.width = Math.max(40, P.w * s) + 'px';
  cw.style.height = Math.max(40, P.h * s) + 'px';
  $('#view').style.width = '100%'; $('#view').style.height = '100%';
}

function shaderSelfTest() {
  // bütün shaderləri kompilyasiya et, xətalı olanları konsola yaz
  const R = app.engine.R;
  let bad = [];
  for (const id of Object.keys(FX)) if (!R.fxProgram(id)) bad.push('fx:' + id);
  for (const id of Object.keys(TR)) if (!R.trProgram(id)) bad.push('tr:' + id);
  window.__shaderErrors = R.shaderErrors;
  window.__shaderBad = bad;
  if (bad.length) console.warn('Shader xətaları:', R.shaderErrors);
  else console.log(`Shader testi OK: ${Object.keys(FX).length} effekt, ${Object.keys(TR).length} keçid`);
}

/* ======================================================= PREVIEW */
let renderToken = 0;
async function renderPreview(sync = true) {
  if (!app.engine) return;
  if (app.rendering) { app.pendingRender = true; return; }
  app.rendering = true;
  const my = ++renderToken;
  try {
    await app.engine.renderFrame(app.time, { playing: app.playing, sync: sync && !app.playing });
  } catch (e) { console.error('render', e); }
  app.rendering = false;
  updateTimeLabel();
  if (app.pendingRender && my === renderToken) { app.pendingRender = false; renderPreview(false); }
}
app.renderPreview = renderPreview;

function updateTimeLabel() {
  const d = projectDuration(app.project);
  $('#timeLbl').textContent = `${fmtTime(app.time, app.project.fps)} / ${fmtTime(d, app.project.fps)}`;
  $('#scrub').value = d > 0 ? Math.round((app.time / d) * 1000) : 0;
  app.timeline?.updatePlayhead();
}

function loop(ts) {
  if (app.playing) {
    const d = projectDuration(app.project);
    const now = audioCtx().currentTime;
    app.time = app.playFrom + (now - app.playStart);
    if (app.time >= d) { app.time = d; pause(); }
    renderPreview(false);
    if (app.lastFrameT) {
      const dt = ts - app.lastFrameT;
      app.fps = app.fps ? app.fps * 0.9 + (1000 / dt) * 0.1 : 1000 / dt;
      $('#fpsBadge').textContent = Math.round(app.fps) + ' fps';
    }
    app.lastFrameT = ts;
  }
  requestAnimationFrame(loop);
}

function play() {
  if (app.playing) return;
  const d = projectDuration(app.project);
  if (app.time >= d - 0.01) app.time = 0;
  app.playing = true;
  $('#playBtn').textContent = '⏸';
  const ctx = audioCtx();
  ctx.resume?.();
  app.playStart = ctx.currentTime; app.playFrom = app.time;
  startAudio(app.time);
}
function pause() {
  app.playing = false;
  $('#playBtn').textContent = '▶';
  app.engine.pauseAll();
  stopAudio();
  app.lastFrameT = 0;
  renderPreview(true);
}
function seek(t) {
  const d = Math.max(0, projectDuration(app.project));
  app.time = clamp(t, 0, Math.max(d, 0.001));
  if (app.playing) { app.playStart = audioCtx().currentTime; app.playFrom = app.time; stopAudio(); startAudio(app.time); }
  renderPreview(!app.playing);
  app.timeline?.updatePlayhead();
}
function step(n) { pause(); seek(app.time + n / (app.project.fps || 30)); }
app.seek = seek; app.pause = pause;

/* ---- önizləmə səsi ---- */
function startAudio(from) {
  const ctx = audioCtx();
  stopAudio();
  for (const tr of app.project.tracks) {
    if (tr.mute) continue;
    for (const c of tr.clips) {
      const m = c.mediaId ? app.media.get(c.mediaId) : null;
      if (!m || !m.audioBuffer || c.muted) continue;
      const end = c.start + c.dur;
      if (end <= from) continue;
      const sp = clamp(c.speed || 1, 0.1, 8);
      const startsIn = Math.max(0, c.start - from);
      const skip = Math.max(0, from - c.start);
      const offset = (c.inPoint || 0) + skip * sp;
      const remain = Math.max(0.02, (c.dur - skip));
      if (offset >= m.audioBuffer.duration) continue;
      const src = ctx.createBufferSource();
      src.buffer = m.audioBuffer; src.playbackRate.value = sp;
      const g = ctx.createGain();
      g.gain.value = (c.volume ?? 1) * (tr.volume ?? 1) * (app.project.masterVolume ?? 1);
      src.connect(g); g.connect(ctx.destination);
      try { src.start(ctx.currentTime + startsIn, offset, Math.min(remain, m.audioBuffer.duration - offset)); } catch (e) { continue; }
      app.audioNodes.push(src);
    }
  }
}
function stopAudio() {
  for (const n of app.audioNodes) { try { n.stop(); } catch (e) { } }
  app.audioNodes = [];
}

/* ======================================================= HISTORY */
function commit(label) {
  app.history.push(app.project, label);
  $('#undo').disabled = !app.history.canUndo;
  $('#redo').disabled = !app.history.canRedo;
  autosave();
}
app.commit = commit;
function undo() {
  const s = app.history.undo(); if (!s) return;
  app.project = s; app.engine.setProject(s);
  app.timeline.draw(); renderInspector(); renderPreview(); toast('Geri alındı');
}
function redo() {
  const s = app.history.redo(); if (!s) return;
  app.project = s; app.engine.setProject(s);
  app.timeline.draw(); renderInspector(); renderPreview(); toast('İrəli');
}

function autosave() {
  try {
    localStorage.setItem('montaj:auto', JSON.stringify({ at: Date.now(), p: app.project }));
  } catch (e) { }
}
function restoreAuto() {
  try {
    const raw = localStorage.getItem('montaj:auto');
    if (!raw) return;
    const { at, p } = JSON.parse(raw);
    if (!p || !projectDuration(p)) return;
    const mins = Math.round((Date.now() - at) / 60000);
    showInfo('Bərpa', `Son layihə (${mins} dəq əvvəl, "${esc(p.name || '')}") yaddaşda var.<br><br>
      <button class="btn pri" id="doRestore">Bərpa et</button>
      <span class="hint">Media faylları yenidən əlavə edilməlidir.</span>`);
    setTimeout(() => {
      $('#doRestore')?.addEventListener('click', () => {
        app.project = p; app.engine.setProject(p);
        $('#projName').value = p.name || ''; $('#aspect').value = p.aspect || '9:16';
        app.activeTrack = p.tracks[0]?.id;
        fitCanvas(); app.timeline.draw(); renderInspector(); renderPreview();
        $('#infoModal').classList.add('hide');
        toast('Layihə bərpa edildi — mediaları yenidən əlavə et', 'ok');
      });
    }, 30);
  } catch (e) { }
}

/* ======================================================= MEDIA */
async function addFiles(files) {
  if (!files?.length) return;
  toast(`${files.length} fayl yüklənir…`);
  for (const f of files) {
    const m = await app.media.add(f);
    if (m.error) { toast(m.name + ': ' + m.error, 'err'); continue; }
    if (m.type === 'video') { app.media.ensureAudio(m); app.media.thumbnails(m, 10).then(() => app.timeline.draw()); }
    addClipFromMedia(m, false);
  }
  renderLeftPane(); app.timeline.draw(); commit('media'); renderPreview();
  toast('Media əlavə edildi', 'ok');
}

function trackFor(kind) {
  const P = app.project;
  let tr = P.tracks.find(t => t.id === app.activeTrack);
  if (!tr || !canHost(tr, { type: kind })) {
    tr = P.tracks.find(t => canHost(t, { type: kind }));
  }
  if (!tr) {
    tr = { id: uid('t'), kind: kind === 'audio' ? 'audio' : 'video', name: 'Trek', clips: [] };
    P.tracks.push(tr);
  }
  return tr;
}

function canHost(track, clip) {
  if (!track) return false;
  if (track.kind === 'audio') return clip.type === 'audio';
  return clip.type !== 'audio';
}
app.canHost = canHost;

function addClipFromMedia(m, doCommit = true) {
  const P = app.project;
  const type = m.type === 'audio' ? 'audio' : m.type === 'image' ? 'image' : 'video';
  const tr = trackFor(type);
  const end = tr.clips.reduce((a, c) => Math.max(a, c.start + c.dur), 0);
  const c = newClip({
    type, mediaId: m.id, name: m.name.replace(/\.[^.]+$/, ''),
    start: end, dur: type === 'image' ? 4 : Math.min(m.duration || 4, 600),
    inPoint: 0, srcDur: m.duration,
    fit: 'cover',
  });
  if (type === 'audio') { c.fadeIn = 0.05; c.fadeOut = 0.3; }
  tr.clips.push(c); sortClips(tr);
  app.selection = c.id; app.activeTrack = tr.id;
  if (doCommit) { commit('klip'); app.timeline.draw(); renderInspector(); renderPreview(); }
  return c;
}

/* ======================================================= SEÇİM */
function select(id) {
  app.selection = id;
  app.timeline?.drawTracks();
  app.timeline?.draw();
  renderInspector();
}
app.select = select;
function sel() { return app.selection ? findClip(app.project, app.selection) : null; }

function openInspector(tab) {
  app.inspTab = tab;
  [...$('#rightTabs').children].forEach(x => x.classList.toggle('on', x.dataset.i === tab));
  renderInspector();
}
app.openInspector = openInspector;

/* ======================================================= KLAVİATURA */
function onKey(e) {
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (mod && e.key.toLowerCase() === 'd') { e.preventDefault(); duplicateSelection(); return; }
  if (mod && e.key.toLowerCase() === 'c') { const s = sel(); if (s) { app.clipboard = JSON.parse(JSON.stringify(s.clip)); toast('Kopyalandı'); } return; }
  if (mod && e.key.toLowerCase() === 'v') { pasteClip(); return; }
  if (mod && e.key.toLowerCase() === 's') { e.preventDefault(); saveProject(); return; }
  switch (e.key) {
    case ' ': e.preventDefault(); app.playing ? pause() : play(); break;
    case 'ArrowLeft': e.preventDefault(); step(e.shiftKey ? -10 : -1); break;
    case 'ArrowRight': e.preventDefault(); step(e.shiftKey ? 10 : 1); break;
    case 'Home': seek(0); break;
    case 'End': seek(projectDuration(app.project)); break;
    case 'Delete': case 'Backspace': deleteSelection(); break;
    case 's': case 'S': splitAtPlayhead(); break;
    case 'm': case 'M': addMarker(); break;
    case 'k': case 'K': app.playing ? pause() : play(); break;
    case '+': case '=': app.timeline.setZoom(app.timeline.pxPerSec * 1.3); break;
    case '-': app.timeline.setZoom(app.timeline.pxPerSec / 1.3); break;
  }
}

function splitAtPlayhead() {
  const s = sel();
  const t = app.time;
  if (s && t > s.clip.start && t < s.clip.start + s.clip.dur) {
    const b = splitClip(s.track, s.clip, t);
    if (b) { commit('böl'); app.selection = b.id; app.timeline.draw(); renderInspector(); toast('Bölündü'); }
    return;
  }
  // seçim yoxdursa aktiv trekdə playhead altındakı klip
  const tr = app.project.tracks.find(x => x.id === app.activeTrack);
  const c = tr?.clips.find(c => t > c.start && t < c.start + c.dur);
  if (c) { const b = splitClip(tr, c, t); if (b) { commit('böl'); app.timeline.draw(); toast('Bölündü'); } }
  else toast('Playhead altında klip yoxdur');
}
app.splitAtPlayhead = splitAtPlayhead;

function deleteSelection() {
  const s = sel(); if (!s) return;
  s.track.clips = s.track.clips.filter(c => c !== s.clip);
  app.selection = null;
  commit('sil'); app.timeline.draw(); renderInspector(); renderPreview();
}
app.deleteSelection = deleteSelection;

function duplicateSelection() {
  const s = sel(); if (!s) return;
  const c = JSON.parse(JSON.stringify(s.clip));
  c.id = uid('c'); c.start = s.clip.start + s.clip.dur;
  s.track.clips.push(c); sortClips(s.track);
  app.selection = c.id;
  commit('təkrarla'); app.timeline.draw(); renderInspector();
}
app.duplicateSelection = duplicateSelection;

function pasteClip() {
  if (!app.clipboard) return;
  const c = JSON.parse(JSON.stringify(app.clipboard));
  c.id = uid('c'); c.start = app.time;
  const tr = trackFor(c.type);
  tr.clips.push(c); sortClips(tr);
  app.selection = c.id;
  commit('yerləşdir'); app.timeline.draw(); renderInspector(); renderPreview();
}

function closeGapsOnTrack() {
  const tr = app.project.tracks.find(x => x.id === app.activeTrack);
  if (!tr) return;
  closeGaps(tr); commit('boşluqlar'); app.timeline.draw(); renderPreview();
}
app.closeGapsOnTrack = closeGapsOnTrack;

function addMarker() {
  app.project.markers = app.project.markers || [];
  app.project.markers.push({ t: app.time, label: 'M' + (app.project.markers.length + 1), color: '#f59e0b' });
  commit('marker'); app.timeline.drawRuler(); toast('Marker əlavə edildi');
}
app.addMarker = addMarker;

function addTrackPrompt() {
  const kinds = Object.entries(TRACK_KINDS);
  const m = el('div', 'ctx');
  m.style.left = '180px'; m.style.bottom = '220px';
  kinds.forEach(([k, v]) => {
    const b = el('button', '', `${v.label} treki`);
    b.onclick = () => {
      const n = app.project.tracks.filter(t => t.kind === k).length + 1;
      const tr = { id: uid('t'), kind: k, name: `${v.label} ${n}`, clips: [], hidden: false, locked: false, volume: 1 };
      const idx = k === 'audio' ? app.project.tracks.length : 0;
      app.project.tracks.splice(idx, 0, tr);
      app.activeTrack = tr.id;
      commit('trek'); app.timeline.draw(); m.remove();
    };
    m.appendChild(b);
  });
  document.body.appendChild(m);
  setTimeout(() => document.addEventListener('pointerdown', function h() { m.remove(); document.removeEventListener('pointerdown', h); }), 10);
}
app.addTrackPrompt = addTrackPrompt;

function clipMenu(e, track, clip) {
  document.querySelectorAll('.ctx').forEach(x => x.remove());
  const m = el('div', 'ctx');
  m.style.left = Math.min(e.clientX, innerWidth - 190) + 'px';
  m.style.top = Math.min(e.clientY, innerHeight - 260) + 'px';
  const item = (label, fn) => { const b = el('button', '', label); b.onclick = () => { fn(); m.remove(); }; m.appendChild(b); };
  item('✂ Playhead-də böl', splitAtPlayhead);
  item('⧉ Təkrarla', duplicateSelection);
  item('🗑 Sil', deleteSelection);
  m.appendChild(el('hr'));
  item('⇤ Başlanğıcı playhead-ə kəs', () => {
    const d = app.time - clip.start;
    if (d > 0 && d < clip.dur - 0.05) { clip.start = app.time; clip.dur -= d; clip.inPoint += d * (clip.speed || 1); commit('kəs'); app.timeline.draw(); }
  });
  item('⇥ Sonu playhead-ə kəs', () => {
    const d = app.time - clip.start;
    if (d > 0.05 && d < clip.dur) { clip.dur = d; commit('kəs'); app.timeline.draw(); }
  });
  item('⊢ Playhead-ə sürüşdür', () => { clip.start = app.time; sortClips(track); commit('yerdəyişmə'); app.timeline.draw(); });
  m.appendChild(el('hr'));
  item('📋 Xüsusiyyətləri kopyala', () => { app.styleClip = JSON.parse(JSON.stringify(clip)); toast('Üslub kopyalandı'); });
  item('📌 Üslubu yapışdır', () => {
    if (!app.styleClip) return toast('Əvvəlcə üslub kopyala', 'err');
    const s = app.styleClip;
    Object.assign(clip, {
      scale: s.scale, scaleX: s.scaleX, scaleY: s.scaleY, rot: s.rot, x: s.x, y: s.y,
      opacity: s.opacity, blend: s.blend, round: s.round, fit: s.fit,
      fx: JSON.parse(JSON.stringify(s.fx || [])), mask: JSON.parse(JSON.stringify(s.mask || {})),
      animIn: s.animIn, animOut: s.animOut, animLoop: s.animLoop,
    });
    commit('üslub'); renderInspector(); renderPreview(); app.timeline.draw();
  });
  item('🔁 Tərsinə oynat', () => { clip.reverse = !clip.reverse; clip.srcDur = clip.srcDur || clip.dur * (clip.speed || 1); commit('reverse'); renderPreview(); });
  item('🔇 Səsi söndür/aç', () => { clip.muted = !clip.muted; commit('mute'); app.timeline.draw(); });
  document.body.appendChild(m);
  setTimeout(() => document.addEventListener('pointerdown', function h() { m.remove(); document.removeEventListener('pointerdown', h); }), 10);
}
app.clipMenu = clipMenu;

/* ======================================================= SOL PANELLƏR */
function renderLeftPane() {
  const p = app.leftTab;
  if (p === 'media') paneMedia();
  else if (p === 'text') paneText();
  else if (p === 'fx') paneFx();
  else if (p === 'trans') paneTrans();
  else if (p === 'motion') paneMotion();
  else if (p === 'look') paneLook();
  else if (p === 'shape') paneShape();
  else if (p === 'auto') paneAuto();
  else if (p === 'ai') paneAI();
}

/* ======================================================= AI REJİSSOR */
const aiState = {
  prompt: '', bullets: '', goal: 'sell', tone: 'energetic', platform: 'tiktok',
  lang: 'az', seconds: 30, scenes: 0, useMedia: true, script: null,
  provider: 'offline', key: '', model: '',
};
try { Object.assign(aiState, JSON.parse(localStorage.getItem('montaj:ai') || '{}')); aiState.script = null; } catch (e) { }
const saveAI = () => { try { localStorage.setItem('montaj:ai', JSON.stringify({ ...aiState, script: null })); } catch (e) { } };

function paneAI() {
  const c = $('#pane-ai'); c.innerHTML = '';
  c.appendChild(el('div', 'hint', '<b>AI Rejissor</b> — mövzunu yaz, ssenarini və montajı özü qursun. Media yoxdursa, mətn + qrafika səhnələri yaradır.'));

  const ta = el('textarea'); ta.rows = 3; ta.placeholder = 'Nə haqqında video? Məs: "Mr.Fix Aqualastic su izolyasiyası, ustalara satış, zəmanətli məhsul"';
  ta.value = aiState.prompt;
  ta.oninput = () => { aiState.prompt = ta.value; };
  c.appendChild(ta);

  const bl = el('textarea'); bl.rows = 3; bl.placeholder = 'Vacib məqamlar (hər sətirdə bir — ekranda belə görünəcək)\nMəs:\n10 il zəmanət\n1 saata quraşdırma\nPulsuz ölçü';
  bl.value = aiState.bullets;
  bl.oninput = () => { aiState.bullets = bl.value; };
  c.appendChild(bl);

  const mkSel = (label, obj, key, labelFn) => {
    const s = el('select');
    Object.entries(obj).forEach(([id, v]) => {
      const o = el('option', '', labelFn ? labelFn(v) : v);
      o.value = id; s.appendChild(o);
    });
    s.value = aiState[key];
    s.onchange = () => { aiState[key] = s.value; saveAI(); if (key === 'platform') applyPlatformAspect(); };
    return row(label, s);
  };
  c.appendChild(mkSel('Məqsəd', GOALS, 'goal'));
  c.appendChild(mkSel('Ton', TONES, 'tone', v => v.label));
  c.appendChild(mkSel('Platforma', PLATFORMS, 'platform', v => v.label));
  c.appendChild(mkSel('Dil', { az: 'Azərbaycan', tr: 'Türkçe', en: 'English', ru: 'Русский' }, 'lang'));
  c.appendChild(row('Uzunluq (s)', slider(aiState.seconds, 8, 90, 1, v => { aiState.seconds = v; }, () => saveAI())));
  c.appendChild(row('Səhnə sayı', slider(aiState.scenes, 0, 10, 1, v => { aiState.scenes = v; }, () => saveAI())));
  const um = el('label', 'chk', `<input type="checkbox" ${aiState.useMedia ? 'checked' : ''}> Kitabxanadakı videolardan istifadə et`);
  um.querySelector('input').onchange = e => { aiState.useMedia = e.target.checked; saveAI(); };
  c.appendChild(um);

  const bWrite = el('button', 'btn pri', '📝 Ssenari yaz');
  bWrite.style.cssText = 'width:100%;margin:8px 0 6px';
  bWrite.onclick = () => writeScript(false);
  c.appendChild(bWrite);

  const bBuild = el('button', 'btn pri', '🎬 Ssenari + montaj qur');
  bBuild.style.cssText = 'width:100%;margin-bottom:6px';
  bBuild.onclick = () => writeScript(true);
  c.appendChild(bBuild);

  // ssenari nəticəsi
  if (aiState.script) {
    const sc = aiState.script;
    c.appendChild(el('div', 'group-t', `Ssenari · ${sc.scenes.length} səhnə · ${sc.seconds || sc.scenes.reduce((a, s) => a + s.dur, 0).toFixed(1)}s · ${sc.source}`));
    sc.scenes.forEach((s, i) => {
      const box = el('div', 'fxitem');
      box.appendChild(el('div', 'hd', `<span class="nm">${i + 1}. ${esc(s.role)}</span><span class="badge">${(+s.dur).toFixed(1)}s</span>`));
      const t1 = el('input'); t1.type = 'text'; t1.value = s.onScreen; t1.placeholder = 'Ekran mətni';
      t1.oninput = () => { s.onScreen = t1.value; };
      box.appendChild(t1);
      const t2 = el('textarea'); t2.rows = 2; t2.value = s.narration; t2.placeholder = 'Səsləndirmə';
      t2.style.marginTop = '4px';
      t2.oninput = () => { s.narration = t2.value; };
      box.appendChild(t2);
      const dr = slider(+s.dur, 0.6, 12, 0.1, v => { s.dur = v; }, () => { });
      box.appendChild(row('Müddət', dr));
      c.appendChild(box);
    });
    const g = el('div', 'grid');
    const b1 = el('div', 'card', '<div class="ic">🎬</div><div class="nm">Montajı qur</div>');
    b1.onclick = () => doBuild(aiState.script);
    const b2 = el('div', 'card', '<div class="ic">📋</div><div class="nm">Mətni kopyala</div>');
    b2.onclick = async () => {
      try { await navigator.clipboard.writeText(narrationText(aiState.script)); toast('Səsləndirmə mətni kopyalandı', 'ok'); }
      catch (e) { showInfo('Səsləndirmə mətni', `<pre style="white-space:pre-wrap">${esc(narrationText(aiState.script))}</pre>`); }
    };
    const b3 = el('div', 'card', '<div class="ic">💬</div><div class="nm">Altyazı əlavə et</div>');
    b3.onclick = () => { importSrt(srtFromScript(aiState.script)); };
    const b4 = el('div', 'card', '<div class="ic">💾</div><div class="nm">SRT yüklə</div>');
    b4.onclick = () => download(new Blob([srtFromScript(aiState.script)], { type: 'text/plain' }), 'ssenari.srt');
    g.append(b1, b2, b3, b4);
    c.appendChild(g);
  }

  // LLM
  c.appendChild(el('div', 'group-t', 'Həqiqi AI ilə yazmaq (ixtiyari)'));
  const pv = el('select');
  [['offline', 'Oflayn generator (açarsız)'], ['openai', 'OpenAI'], ['anthropic', 'Anthropic (Claude)'], ['gemini', 'Google Gemini'], ['openrouter', 'OpenRouter']]
    .forEach(([v, l]) => { const o = el('option', '', l); o.value = v; pv.appendChild(o); });
  pv.value = aiState.provider;
  pv.onchange = () => { aiState.provider = pv.value; saveAI(); paneAI(); };
  c.appendChild(row('Mənbə', pv));
  if (aiState.provider !== 'offline') {
    const k = el('input'); k.type = 'password'; k.placeholder = 'API açarı (yalnız bu brauzerdə saxlanılır)';
    k.value = aiState.key;
    k.oninput = () => { aiState.key = k.value; saveAI(); };
    c.appendChild(row('Açar', k));
    const md = el('input'); md.type = 'text'; md.placeholder = 'model (boş = standart)';
    md.value = aiState.model;
    md.oninput = () => { aiState.model = md.value; saveAI(); };
    c.appendChild(row('Model', md));
    c.appendChild(el('div', 'hint', 'Açar yalnız sənin brauzerində saxlanılır, bizim serverə getmir. Sorğu birbaşa provayderə gedir.'));
  }
}

function applyPlatformAspect() {
  const pf = PLATFORMS[aiState.platform];
  if (!pf) return;
  const a = ASPECTS.find(x => x.id === pf.aspect);
  if (!a || app.project.aspect === a.id) return;
  app.project.aspect = a.id; app.project.w = a.w; app.project.h = a.h;
  $('#aspect').value = a.id;
  app.engine.setProject(app.project);
  fitCanvas(); renderPreview();
}

async function writeScript(thenBuild) {
  if (!aiState.prompt.trim()) return toast('Əvvəlcə mövzunu yaz', 'err');
  const opts = {
    prompt: aiState.prompt, bullets: aiState.bullets, seconds: aiState.seconds,
    goal: aiState.goal, tone: aiState.tone, lang: aiState.lang,
    platform: aiState.platform, sceneCount: aiState.scenes || 0,
  };
  try {
    if (aiState.provider !== 'offline' && aiState.key) {
      toast('AI ssenari yazır…');
      aiState.script = await generateScriptLLM(opts, { provider: aiState.provider, key: aiState.key, model: aiState.model });
    } else {
      aiState.script = generateScript(opts);
    }
  } catch (e) {
    toast('AI xətası: ' + e.message, 'err');
    aiState.script = generateScript(opts);
  }
  applyPlatformAspect();
  paneAI();
  if (thenBuild) doBuild(aiState.script);
  else toast('Ssenari hazırdır — düzəliş edib "Montajı qur" düyməsinə bas', 'ok');
}

function doBuild(script) {
  if (!script) return;
  const res = buildEdit(app.project, app.media, script, {
    useMedia: aiState.useMedia,
    beats: app.project.beats?.length ? app.project.beats : null,
    paletteIndex: (aiState.prompt || '').length,
  });
  commit('AI montaj');
  app.timeline.draw(); renderInspector(); renderPreview();
  app.timeline.fit();
  seek(0);
  toast(`Montaj quruldu: ${res.scenes} səhnə · ${res.duration.toFixed(1)}s · ${res.withMedia ? 'videolarla' : 'qrafika ilə'}`, 'ok');
}

function paneMedia() {
  const c = $('#pane-media'); c.innerHTML = '';
  const drop = el('div', 'drop', '📁 <b>Media əlavə et</b><br><span style="font-size:11px">video, şəkil, səs — sürükləyib burax</span>');
  drop.onclick = () => $('#filePick').click();
  c.appendChild(drop);
  const list = app.media.list();
  if (!list.length) { c.appendChild(el('div', 'empty', 'Kitabxana boşdur')); return; }
  for (const m of list) {
    const it = el('div', 'media-item');
    const th = el('div', 'th', m.thumbs?.[0] ? '' : (m.type === 'audio' ? '🎵' : m.type === 'image' ? '🖼' : '🎬'));
    if (m.thumbs?.[0]) th.style.backgroundImage = `url(${m.thumbs[0]})`;
    it.appendChild(th);
    it.appendChild(el('div', 'i', `<div class="nm">${esc(m.name)}</div>
      <div class="sub">${m.type} · ${m.duration ? m.duration.toFixed(1) + 's' : ''} ${m.w ? `· ${m.w}×${m.h}` : ''}</div>`));
    const add = el('button', 'btn sm', '＋');
    add.title = 'Timeline-a əlavə et';
    add.onclick = (e) => { e.stopPropagation(); addClipFromMedia(m); toast('Əlavə edildi'); };
    it.appendChild(add);
    const rm = el('button', 'btn sm ghost', '✕');
    rm.onclick = (e) => {
      e.stopPropagation();
      for (const tr of app.project.tracks) tr.clips = tr.clips.filter(x => x.mediaId !== m.id);
      app.media.release(m.id); renderLeftPane(); app.timeline.draw(); commit('media sil'); renderPreview();
    };
    it.appendChild(rm);
    c.appendChild(it);
  }
}

function paneText() {
  const c = $('#pane-text'); c.innerHTML = '';
  c.appendChild(el('div', 'group-t', 'Mətn üslubları'));
  const g = el('div', 'grid');
  for (const [id, st] of Object.entries(TEXT_STYLES)) {
    const card = el('div', 'card', `<div class="ic">🅣</div><div class="nm">${esc(st.label)}</div>`);
    card.onclick = () => addTextClip(id);
    g.appendChild(card);
  }
  c.appendChild(g);
  c.appendChild(el('div', 'group-t', 'Hazır bloklar'));
  const g2 = el('div', 'grid');
  const presets = [
    ['Hook (diqqət cəlb)', 'headline', 'BUNU BİLMİRDİN!'],
    ['Alt yazı', 'captionBar', 'Burada izah'],
    ['Karaoke altyazı', 'karaoke', 'Söz-söz işıqlanan mətn'],
    ['CTA (çağırış)', 'sticker', 'Linkə keç →'],
    ['Sitat', 'quote', '"Sitat mətni burada"'],
    ['Nömrə / addım', 'headline', '01'],
  ];
  for (const [label, style, txt] of presets) {
    const card = el('div', 'card', `<div class="ic">▦</div><div class="nm">${esc(label)}</div>`);
    card.onclick = () => addTextClip(style, txt);
    g2.appendChild(card);
  }
  c.appendChild(g2);
  c.appendChild(el('div', 'group-t', 'Altyazı idxalı'));
  const ta = el('textarea');
  ta.rows = 4; ta.placeholder = 'SRT məzmununu buraya yapışdır (00:00:01,000 --> 00:00:03,000)';
  c.appendChild(ta);
  const b = el('button', 'btn pri', 'SRT-dən altyazı yarat');
  b.style.marginTop = '6px';
  b.onclick = () => importSrt(ta.value);
  c.appendChild(b);
  c.appendChild(el('div', 'hint', 'Mətn seçildikdən sonra sağ paneldəki “Mətn” tabında şrift, rəng, kontur və animasiyanı dəyiş.'));
}

function addTextClip(styleId, content) {
  const t = newText();
  if (TEXT_STYLES[styleId]) TEXT_STYLES[styleId].apply(t);
  if (content) t.content = content;
  const tr = app.project.tracks.find(x => x.kind === 'text') || trackFor('text');
  const c = newClip({
    type: 'text', name: (content || t.content).slice(0, 18), start: app.time, dur: 3,
    text: t, fit: 'stretch',
  });
  tr.clips.push(c); sortClips(tr);
  app.selection = c.id; app.activeTrack = tr.id;
  commit('mətn'); app.timeline.draw(); openInspector('text'); renderPreview();
  toast('Mətn əlavə edildi');
}

function paneFx() {
  const c = $('#pane-fx'); c.innerHTML = '';
  const s = sel();
  c.appendChild(el('div', 'hint', s ? `Seçilmiş: <b>${esc(s.clip.name)}</b> — effektə klik et.` : 'Əvvəlcə timeline-da klip seç.'));
  const search = el('input'); search.type = 'text'; search.placeholder = 'Effekt axtar…';
  search.oninput = () => renderList(search.value.toLowerCase());
  c.appendChild(search);
  const host = el('div'); c.appendChild(host);
  function renderList(q = '') {
    host.innerHTML = '';
    for (const [gid, gname] of Object.entries(FX_GROUPS)) {
      const items = Object.entries(FX).filter(([id, f]) => f.group === gid &&
        (!q || f.label.toLowerCase().includes(q) || id.toLowerCase().includes(q)));
      if (!items.length) continue;
      host.appendChild(el('div', 'group-t', gname));
      const g = el('div', 'grid');
      for (const [id, f] of items) {
        const card = el('div', 'card', `<div class="nm">${esc(f.label)}</div><div class="sub">${(f.params || []).length} parametr</div>`);
        card.onclick = () => applyFx(id);
        g.appendChild(card);
      }
      host.appendChild(g);
    }
  }
  renderList();
}

function applyFx(id) {
  const s = sel();
  if (!s) return toast('Klip seçilməyib', 'err');
  s.clip.fx = s.clip.fx || [];
  if (s.clip.fx.length >= 8) return toast('Maksimum 8 effekt', 'err');
  const params = {};
  for (const p of FX[id].params) params[p.id] = p.def;
  s.clip.fx.push({ id, amount: 1, on: true, params });
  commit('effekt'); openInspector('fx'); app.timeline.draw(); renderPreview();
  toast(FX[id].label + ' əlavə edildi', 'ok');
}

function paneTrans() {
  const c = $('#pane-trans'); c.innerHTML = '';
  const s = sel();
  c.appendChild(el('div', 'hint', 'Keçid klipin <b>başlanğıcına</b> qoyulur — yəni özündən əvvəlki klipdən keçid. Klip seç, sonra keçidə klik et.'));
  if (s) {
    const cur = s.clip.transIn;
    c.appendChild(el('div', 'hint', cur ? `Hazırkı: <b>${esc(TR[cur.id]?.label || cur.id)}</b> · ${cur.dur}s` : 'Keçid yoxdur'));
    if (cur) {
      const r = row('Müddət', slider(cur.dur ?? 0.5, 0.1, 3, 0.05, v => { cur.dur = v; renderPreview(); }, () => commit('keçid')));
      c.appendChild(r);
      const rm = el('button', 'btn sm', 'Keçidi sil');
      rm.onclick = () => { s.clip.transIn = null; commit('keçid'); renderLeftPane(); app.timeline.draw(); renderPreview(); };
      c.appendChild(rm);
    }
  }
  for (const [gid, gname] of Object.entries(TR_GROUPS)) {
    const items = Object.entries(TR).filter(([id, t]) => t.group === gid);
    if (!items.length) continue;
    c.appendChild(el('div', 'group-t', gname));
    const g = el('div', 'grid');
    for (const [id, t] of items) {
      const card = el('div', 'card' + (s?.clip.transIn?.id === id ? ' on' : ''), `<div class="nm">${esc(t.label)}</div>`);
      card.onclick = () => applyTransition(id);
      g.appendChild(card);
    }
    c.appendChild(g);
  }
}

function applyTransition(id) {
  const s = sel();
  if (!s) return toast('Klip seçilməyib', 'err');
  const prev = s.track.clips.filter(c => c.start + c.dur <= s.clip.start + 0.03).pop();
  if (!prev) return toast('Bu klipdən əvvəl klip yoxdur', 'err');
  if (Math.abs(prev.start + prev.dur - s.clip.start) > 0.05) {
    s.clip.start = prev.start + prev.dur; sortClips(s.track);
    toast('Kliplər birləşdirildi');
  }
  const params = {};
  for (const p of (TR[id].params || [])) params[p.id] = p.def;
  const maxD = Math.min(prev.dur, s.clip.dur) * 0.9;
  s.clip.transIn = { id, dur: Math.min(0.6, Math.max(0.15, maxD)), amount: 1, params };
  commit('keçid'); renderLeftPane(); app.timeline.draw(); renderPreview();
  seek(Math.max(0, s.clip.start - s.clip.transIn.dur / 2));
  toast(TR[id].label, 'ok');
}

function paneMotion() {
  const c = $('#pane-motion'); c.innerHTML = '';
  const s = sel();
  c.appendChild(el('div', 'hint', 'Giriş/çıxış animasiyası və davamlı hərəkət. Klip seç və seçimə klik et.'));
  for (const [gid, gname] of Object.entries(MOTION_GROUPS)) {
    c.appendChild(el('div', 'group-t', gname));
    const g = el('div', 'grid');
    for (const m of motionList(gid)) {
      const active = gid === 'in' ? s?.clip.animIn?.id === m.id : gid === 'out' ? s?.clip.animOut?.id === m.id : s?.clip.animLoop?.id === m.id;
      const card = el('div', 'card' + (active ? ' on' : ''), `<div class="nm">${esc(m.label)}</div>`);
      card.onclick = () => applyMotion(m.id, gid);
      g.appendChild(card);
    }
    c.appendChild(g);
    const clr = el('button', 'btn sm ghost', '✕ ' + gname + ' sil');
    clr.onclick = () => {
      const s2 = sel(); if (!s2) return;
      if (gid === 'in') s2.clip.animIn = null; else if (gid === 'out') s2.clip.animOut = null; else s2.clip.animLoop = null;
      commit('motion'); renderLeftPane(); renderInspector(); renderPreview();
    };
    c.appendChild(clr);
  }
}

function applyMotion(id, group) {
  const s = sel();
  if (!s) return toast('Klip seçilməyib', 'err');
  const o = group === 'loop'
    ? { id, amount: 1, speed: 1 }
    : { id, dur: Math.min(0.6, s.clip.dur * 0.4), amount: 1 };
  if (group === 'in') s.clip.animIn = o;
  else if (group === 'out') s.clip.animOut = o;
  else s.clip.animLoop = o;
  commit('motion'); renderLeftPane(); openInspector('anim'); app.timeline.draw(); renderPreview();
  if (group === 'in') seek(s.clip.start + 0.05);
  else if (group === 'out') seek(s.clip.start + s.clip.dur - Math.min(0.5, s.clip.dur * 0.3));
  toast(MOTION[id].label, 'ok');
}

function paneLook() {
  const c = $('#pane-look'); c.innerHTML = '';
  c.appendChild(el('div', 'hint', 'Bütün videoya tətbiq olunan rəng görünüşü (çıxış səviyyəsində).'));
  const g = el('div', 'grid');
  for (const [label, k] of LOOKS) {
    const on = app.project.look?.params?.kind === k && app.project.look?.id === 'look';
    const card = el('div', 'card' + (on ? ' on' : ''), `<div class="nm">${esc(label)}</div>`);
    card.onclick = () => {
      app.project.look = { id: 'look', amount: 1, params: { kind: k, fade: 0 } };
      commit('görünüş'); renderLeftPane(); renderPreview();
    };
    g.appendChild(card);
  }
  c.appendChild(g);
  if (app.project.look) {
    c.appendChild(el('div', 'group-t', 'Tənzimləmə'));
    c.appendChild(row('Güc', slider(app.project.look.amount ?? 1, 0, 1, 0.01, v => { app.project.look.amount = v; renderPreview(); }, () => commit('görünüş'))));
    c.appendChild(row('Mat', slider(app.project.look.params.fade ?? 0, 0, 1, 0.01, v => { app.project.look.params.fade = v; renderPreview(); }, () => commit('görünüş'))));
    const rm = el('button', 'btn sm', 'Görünüşü sil');
    rm.onclick = () => { app.project.look = null; commit('görünüş'); renderLeftPane(); renderPreview(); };
    c.appendChild(rm);
  }
  c.appendChild(el('div', 'group-t', 'Fon rəngi'));
  const bg = el('input'); bg.type = 'color'; bg.value = app.project.bg || '#000000';
  bg.oninput = () => { app.project.bg = bg.value; renderPreview(); };
  bg.onchange = () => commit('fon');
  c.appendChild(bg);
}

function paneShape() {
  const c = $('#pane-shape'); c.innerHTML = '';
  c.appendChild(el('div', 'group-t', 'Formalar və qrafika'));
  const g = el('div', 'grid');
  for (const [k, label] of Object.entries(SHAPES)) {
    const card = el('div', 'card', `<div class="ic">◆</div><div class="nm">${esc(label)}</div>`);
    card.onclick = () => addShapeClip(k);
    g.appendChild(card);
  }
  c.appendChild(g);
  c.appendChild(el('div', 'group-t', 'Fon / rəng qatı'));
  const g2 = el('div', 'grid');
  for (const [label, col] of [['Qara', '#000000'], ['Ağ', '#ffffff'], ['Mavi', '#3b82f6'], ['Sarı', '#ffe100'], ['Qırmızı', '#ef4444'], ['Yaşıl', '#10b981']]) {
    const card = el('div', 'card', `<div class="ic" style="color:${col}">■</div><div class="nm">${label}</div>`);
    card.onclick = () => {
      const tr = trackFor('color');
      const c2 = newClip({ type: 'color', name: 'Rəng ' + label, start: app.time, dur: 2, color: col, fit: 'stretch' });
      tr.clips.push(c2); sortClips(tr); app.selection = c2.id;
      commit('rəng'); app.timeline.draw(); renderInspector(); renderPreview();
    };
    g2.appendChild(card);
  }
  c.appendChild(g2);
}

function addShapeClip(kind) {
  const tr = app.project.tracks.find(x => x.kind === 'overlay') || trackFor('shape');
  const c = newClip({
    type: 'shape', name: SHAPES[kind] || kind, start: app.time, dur: 2.5, fit: 'stretch',
    shape: { kind, x: 0, y: 0, size: 0.3, color: '#ffe100', strokeColor: '#ffffff', strokeW: 0.012, filled: true, rotate: 0, opacity: 1, animate: true, points: 5, radius: 0.08, ratio: 1 },
  });
  tr.clips.push(c); sortClips(tr); app.selection = c.id; app.activeTrack = tr.id;
  commit('forma'); app.timeline.draw(); openInspector('text'); renderPreview();
}

function paneAuto() {
  const c = $('#pane-auto'); c.innerHTML = '';

  c.appendChild(el('div', 'group-t', 'Avtomatik montaj'));
  const b1 = el('button', 'btn pri', '🔇 Səssiz yerləri kəs');
  b1.style.width = '100%'; b1.style.marginBottom = '6px';
  b1.onclick = autoCutSilence;
  c.appendChild(b1);
  c.appendChild(el('div', 'hint', 'Seçilmiş klipin (və ya aktiv trekdəki ilk klipin) səsini analiz edir, nitq olmayan hissələri silir.'));
  const thr = slider(-42, -60, -20, 1, v => { app.silenceThr = v; });
  c.appendChild(row('Hədd (dB)', thr));

  c.appendChild(el('div', 'group-t', 'Ritmə görə kəsim'));
  const b2 = el('button', 'btn', '🥁 Ritmi tap (BPM)');
  b2.style.width = '100%'; b2.onclick = findBeats;
  c.appendChild(b2);
  const b3 = el('button', 'btn', '✂ Ritmə görə kliplər bərabərləşdir');
  b3.style.width = '100%'; b3.style.marginTop = '6px'; b3.onclick = beatSync;
  c.appendChild(b3);
  const b3b = el('button', 'btn', '⚡ Ritmə zoom pulse əlavə et');
  b3b.style.width = '100%'; b3b.style.marginTop = '6px'; b3b.onclick = beatPulse;
  c.appendChild(b3b);
  c.appendChild(el('div', 'hint', 'Səs trekindəki musiqini analiz edir; kəsikləri və zoom effektini ritmə oturdur.'));

  c.appendChild(el('div', 'group-t', 'Hazır montaj şablonları'));
  const g = el('div', 'grid');
  const TPL = [
    ['Dinamik hook', 'hook'], ['Ritmik montaj', 'beat'], ['Təmiz izah', 'clean'],
    ['Kinematik', 'cine'], ['Məhsul reklamı', 'product'], ['Vlog', 'vlog'],
    ['Sitat / mətn', 'quote'], ['Retro VHS', 'retro'],
  ];
  for (const [label, id] of TPL) {
    const card = el('div', 'card', `<div class="ic">⚡</div><div class="nm">${esc(label)}</div>`);
    card.onclick = () => applyTemplate(id);
    g.appendChild(card);
  }
  c.appendChild(g);

  c.appendChild(el('div', 'group-t', 'Toplu əməliyyat'));
  const ops = [
    ['Hamısına Ken Burns', () => eachVideoClip(c2 => { c2.animLoop = { id: 'kenBurnsIn', amount: 1, speed: 1 }; })],
    ['Hamısına fade keçid', () => eachClipWithPrev((c2) => { c2.transIn = { id: 'fade', dur: 0.4, amount: 1, params: {} }; })],
    ['Hamısına zoom giriş', () => eachVideoClip(c2 => { c2.animIn = { id: 'zoomIn', dur: 0.4, amount: 1 }; })],
    ['Hamısını kadra sığdır', () => eachVideoClip(c2 => { c2.fit = 'contain'; })],
    ['Hamısını kadrı doldur', () => eachVideoClip(c2 => { c2.fit = 'cover'; })],
    ['Bütün effektləri sil', () => eachVideoClip(c2 => { c2.fx = []; })],
    ['Bütün animasiyaları sil', () => eachVideoClip(c2 => { c2.animIn = c2.animOut = c2.animLoop = null; })],
    ['Səs səviyyəsini bərabərləşdir', () => { for (const tr of app.project.tracks) for (const c2 of tr.clips) c2.volume = 1; }],
  ];
  for (const [label, fn] of ops) {
    const b = el('button', 'btn sm', label);
    b.style.cssText = 'width:100%;margin-bottom:5px;text-align:left';
    b.onclick = () => { fn(); commit('toplu'); app.timeline.draw(); renderPreview(); toast('Tətbiq edildi', 'ok'); };
    c.appendChild(b);
  }
}

function eachVideoClip(fn) {
  for (const tr of app.project.tracks) {
    if (tr.kind === 'audio') continue;
    for (const c of tr.clips) if (c.type === 'video' || c.type === 'image') fn(c);
  }
}
function eachClipWithPrev(fn) {
  for (const tr of app.project.tracks) {
    if (tr.kind === 'audio') continue;
    sortClips(tr);
    for (let i = 1; i < tr.clips.length; i++) {
      const prev = tr.clips[i - 1], c = tr.clips[i];
      if (Math.abs(prev.start + prev.dur - c.start) < 0.08) fn(c, prev);
    }
  }
}

async function autoCutSilence() {
  const s = sel();
  let track = s?.track, clip = s?.clip;
  if (!clip) {
    const tr = app.project.tracks.find(x => x.id === app.activeTrack) || app.project.tracks[0];
    track = tr; clip = tr?.clips[0];
  }
  if (!clip?.mediaId) return toast('Səsli klip seçin', 'err');
  const m = app.media.get(clip.mediaId);
  await app.media.ensureAudio(m);
  if (!m.audioBuffer) return toast('Bu klipdə səs yoxdur', 'err');
  toast('Analiz edilir…');
  const segs = detectSilence(m.audioBuffer, { thresholdDb: app.silenceThr ?? -42, minSilence: 0.3, pad: 0.07 });
  if (!segs.length) return toast('Nitq tapılmadı', 'err');
  // klipin aralığına düşən segmentlər
  const inA = clip.inPoint, inB = clip.inPoint + clip.dur * (clip.speed || 1);
  const keep = segs.filter(x => x.end > inA && x.start < inB)
    .map(x => ({ start: Math.max(x.start, inA), end: Math.min(x.end, inB) }));
  if (!keep.length) return toast('Bu aralıqda nitq yoxdur', 'err');
  const base = JSON.parse(JSON.stringify(clip));
  track.clips = track.clips.filter(c => c !== clip);
  let cursor = clip.start;
  for (const k of keep) {
    const c = JSON.parse(JSON.stringify(base));
    c.id = uid('c');
    c.inPoint = k.start;
    c.dur = (k.end - k.start) / (base.speed || 1);
    c.start = cursor; cursor += c.dur;
    c.kf = {}; c.transIn = null;
    track.clips.push(c);
  }
  sortClips(track);
  const removed = (base.dur - (cursor - base.start));
  commit('səssizlik kəsimi'); app.timeline.draw(); renderPreview();
  toast(`${keep.length} parça saxlanıldı, ${removed.toFixed(1)}s kəsildi`, 'ok');
}

async function findBeats() {
  const at = app.project.tracks.find(t => t.kind === 'audio' && t.clips.length);
  const clip = at?.clips[0] || sel()?.clip;
  if (!clip?.mediaId) return toast('Musiqi trekinə səs əlavə et', 'err');
  const m = app.media.get(clip.mediaId);
  await app.media.ensureAudio(m);
  if (!m.audioBuffer) return toast('Səs tapılmadı', 'err');
  toast('Ritm analiz edilir…');
  const { beats, bpm } = detectBeats(m.audioBuffer);
  app.project.beats = beats.map(b => clip.start + (b - (clip.inPoint || 0)) / (clip.speed || 1)).filter(t => t >= 0);
  app.project.bpm = bpm;
  commit('ritm'); app.timeline.drawRuler();
  toast(`${beats.length} vuruş · ≈${bpm} BPM`, 'ok');
}

function beatSync() {
  const beats = app.project.beats;
  if (!beats?.length) return toast('Əvvəlcə ritmi tap', 'err');
  const tr = app.project.tracks.find(x => x.id === app.activeTrack && x.kind !== 'audio')
    || app.project.tracks.find(x => x.kind === 'video');
  if (!tr?.clips.length) return toast('Video klip yoxdur', 'err');
  sortClips(tr);
  const every = Math.max(1, Math.round(app.beatEvery || 2));
  const pts = beats.filter((_, i) => i % every === 0);
  let cursor = pts[0] ?? 0;
  let bi = 1;
  for (const c of tr.clips) {
    const next = pts[bi] ?? (cursor + 0.6);
    c.start = cursor;
    const want = Math.max(0.25, next - cursor);
    const m = c.mediaId ? app.media.get(c.mediaId) : null;
    const maxDur = m && m.type === 'video' ? Math.max(0.25, (m.duration - c.inPoint) / (c.speed || 1)) : want;
    c.dur = Math.min(want, maxDur);
    cursor = c.start + c.dur; bi++;
  }
  commit('ritm kəsimi'); app.timeline.draw(); renderPreview();
  toast('Kliplər ritmə oturduldu', 'ok');
}

function beatPulse() {
  const beats = app.project.beats;
  if (!beats?.length) return toast('Əvvəlcə ritmi tap', 'err');
  let n = 0;
  for (const tr of app.project.tracks) {
    if (tr.kind === 'audio') continue;
    for (const c of tr.clips) {
      if (c.type !== 'video' && c.type !== 'image') continue;
      c.kf = c.kf || {};
      const list = [];
      for (const b of beats) {
        const lt = b - c.start;
        if (lt < -0.05 || lt > c.dur) continue;
        list.push({ t: Math.max(0, lt), v: 1.06, e: 'expoOut' });
        list.push({ t: Math.min(c.dur, lt + 0.18), v: 1.0, e: 'smooth' });
        n++;
      }
      if (list.length) { c.kf.scale = list.sort((a, b2) => a.t - b2.t); }
    }
  }
  commit('ritm pulse'); app.timeline.draw(); renderPreview();
  toast(`${n} zoom keyframe əlavə edildi`, 'ok');
}

function importSrt(txt) {
  if (!txt?.trim()) return toast('SRT mətni boşdur', 'err');
  const blocks = txt.replace(/\r/g, '').split(/\n\n+/);
  const segs = [];
  for (const b of blocks) {
    const mm = b.match(/(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)/);
    if (!mm) continue;
    const toS = (h, m2, s2, ms) => +h * 3600 + +m2 * 60 + +s2 + +ms / 1000;
    const start = toS(mm[1], mm[2], mm[3], mm[4]);
    const end = toS(mm[5], mm[6], mm[7], mm[8]);
    const lines = b.split('\n').filter(l => l.trim() && !/-->/.test(l) && !/^\d+$/.test(l.trim()));
    if (lines.length) segs.push({ start, end, text: lines.join('\n') });
  }
  if (!segs.length) return toast('SRT oxunmadı', 'err');
  const t = newText();
  TEXT_STYLES.captionBar.apply(t);
  t.segments = segs; t.anim = 'fade'; t.animDur = 0.18;
  const tr = app.project.tracks.find(x => x.kind === 'text') || trackFor('text');
  const c = newClip({
    type: 'text', name: 'Altyazı (' + segs.length + ')', start: 0,
    dur: Math.max(...segs.map(s => s.end)) + 0.2, text: t, fit: 'stretch',
  });
  tr.clips.push(c); sortClips(tr); app.selection = c.id;
  commit('altyazı'); app.timeline.draw(); renderPreview();
  toast(segs.length + ' altyazı əlavə edildi', 'ok');
}

function applyTemplate(id) {
  const P = app.project;
  const vids = [];
  for (const tr of P.tracks) { if (tr.kind !== 'audio') for (const c of tr.clips) if (c.type === 'video' || c.type === 'image') vids.push(c); }
  if (!vids.length) return toast('Əvvəlcə video/şəkil əlavə et', 'err');
  const T = {
    hook: { look: 1, trans: 'whipLeft', tdur: 0.3, anim: 'zoomIn', loop: 'kenBurnsIn', fx: [{ id: 'sharpen', amount: 0.5, params: { radius: 1 } }], text: ['BUNU İZLƏ!', 'headline', 'charPop'] },
    beat: { look: 13, trans: 'flashWhite', tdur: 0.22, anim: 'popIn', loop: 'zoomPump', fx: [{ id: 'grade', amount: 1, params: { contrast: 0.15, saturation: 0.2 } }], text: null },
    clean: { look: 19, trans: 'fade', tdur: 0.35, anim: 'fadeIn', loop: null, fx: [], text: null },
    cine: { look: 1, trans: 'dipBlack', tdur: 0.6, anim: 'fadeIn', loop: 'driftSlow', fx: [{ id: 'vignette', amount: 0.7, params: { size: 0.7, soft: 0.5, round: 0.6 } }, { id: 'grain', amount: 0.3, params: { size: 1.4, color: 0 } }], text: null },
    product: { look: 21, trans: 'zoomIn', tdur: 0.35, anim: 'popIn', loop: 'parallax', fx: [{ id: 'sharpen', amount: 0.6, params: { radius: 1 } }, { id: 'bloom', amount: 0.35, params: { threshold: 0.75, radius: 10 } }], text: ['YENİ', 'sticker', 'stamp'] },
    vlog: { look: 2, trans: 'coverLeft', tdur: 0.3, anim: 'slideInR', loop: 'handheld', fx: [], text: null },
    quote: { look: 12, trans: 'blurFade', tdur: 0.5, anim: 'blurIn', loop: 'breathe', fx: [{ id: 'blur', amount: 0.35, params: { radius: 6 } }], text: ['"Sitat mətni"', 'quote', 'wordByWord'] },
    retro: { look: 15, trans: 'glitchCut', tdur: 0.25, anim: 'glitchIn', loop: 'shakeSoft', fx: [{ id: 'vhs', amount: 0.75, params: { noise: 0.45, wobble: 0.4 } }], text: null },
  }[id];
  if (!T) return;
  P.look = { id: 'look', amount: 1, params: { kind: T.look, fade: 0 } };
  let first = true;
  for (const tr of P.tracks) {
    if (tr.kind === 'audio') continue;
    sortClips(tr);
    for (let i = 0; i < tr.clips.length; i++) {
      const c = tr.clips[i];
      if (c.type !== 'video' && c.type !== 'image') continue;
      c.fx = JSON.parse(JSON.stringify(T.fx.map(f => ({ ...f, on: true, params: { ...fxDefaults(f.id), ...f.params } }))));
      c.animIn = T.anim ? { id: T.anim, dur: Math.min(0.5, c.dur * 0.35), amount: 1 } : null;
      c.animLoop = T.loop ? { id: T.loop, amount: 1, speed: 1 } : null;
      const prev = tr.clips[i - 1];
      if (prev && Math.abs(prev.start + prev.dur - c.start) < 0.1 && TR[T.trans]) {
        c.transIn = { id: T.trans, dur: Math.min(T.tdur, Math.min(prev.dur, c.dur) * 0.8), amount: 1, params: trDefaults(T.trans) };
      }
    }
  }
  if (T.text && first) {
    first = false;
    const t = newText(); TEXT_STYLES[T.text[1]].apply(t);
    t.content = T.text[0]; t.anim = T.text[2]; t.animDur = 0.55;
    const tr = P.tracks.find(x => x.kind === 'text') || trackFor('text');
    tr.clips.push(newClip({ type: 'text', name: 'Hook', start: 0, dur: Math.min(2.2, projectDuration(P)), text: t, fit: 'stretch' }));
    sortClips(tr);
  }
  commit('şablon'); app.timeline.draw(); renderInspector(); renderPreview();
  toast('Şablon tətbiq edildi', 'ok');
}
const fxDefaults = (id) => Object.fromEntries((FX[id]?.params || []).map(p => [p.id, p.def]));
const trDefaults = (id) => Object.fromEntries((TR[id]?.params || []).map(p => [p.id, p.def]));

/* ======================================================= INSPECTOR */
function row(label, node, kfKey) {
  const r = el('div', 'row');
  r.appendChild(el('label', '', label));
  if (node.el) { r.appendChild(node.el); if (node.val) r.appendChild(node.val); }
  else r.appendChild(node);
  if (kfKey) r.appendChild(kfButton(kfKey));
  return r;
}

function slider(value, min, max, step, onInput, onDone) {
  const i = el('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step; i.value = value;
  const v = el('span', 'v', fmtNum(value));
  i.oninput = () => { v.textContent = fmtNum(+i.value); onInput(+i.value); };
  i.onchange = () => onDone?.(+i.value);
  return { el: i, val: v, input: i };
}
const fmtNum = (n) => Math.abs(n) >= 100 ? n.toFixed(0) : Math.abs(n) >= 10 ? n.toFixed(1) : n.toFixed(2);

function kfButton(path) {
  const s = sel();
  const b = el('button', 'kfb', '◆');
  if (!s) return b;
  const lt = app.time - s.clip.start;
  const on = hasKeyframeAt(s.clip, path, lt);
  b.classList.toggle('on', on);
  b.title = on ? 'Keyframe sil' : 'Bu nöqtədə keyframe əlavə et';
  b.onclick = () => {
    const s2 = sel(); if (!s2) return;
    const t = clamp(app.time - s2.clip.start, 0, s2.clip.dur);
    if (hasKeyframeAt(s2.clip, path, t)) removeKeyframe(s2.clip, path, t);
    else {
      let cur;
      if (path.startsWith('fx:')) {
        const [, i, pid] = path.split(':');
        const f = s2.clip.fx[+i];
        cur = pid === 'amount' ? (f.amount ?? 1) : (f.params?.[pid] ?? 0);
      } else cur = evalProp(s2.clip, path, t);
      addKeyframe(s2.clip, path, t, cur, 'smooth');
    }
    commit('keyframe'); renderInspector(); app.timeline.draw(); renderPreview();
  };
  return b;
}

function propSlider(path, label) {
  const s = sel(); if (!s) return el('div');
  const A = ANIMATABLE[path] || { min: 0, max: 1, def: 0, step: 0.01, label: path };
  const lt = clamp(app.time - s.clip.start, 0, s.clip.dur);
  const kfd = s.clip.kf?.[path];
  const cur = kfd?.length ? interpKf(kfd, lt, getProp(s.clip, path)) : getProp(s.clip, path);
  const sl = slider(cur, A.min, A.max, A.step, v => {
    const s2 = sel(); if (!s2) return;
    const t = clamp(app.time - s2.clip.start, 0, s2.clip.dur);
    if (s2.clip.kf?.[path]?.length) addKeyframe(s2.clip, path, t, v, 'smooth');
    else setProp(s2.clip, path, v);
    renderPreview();
  }, () => { commit(path); app.timeline.draw(); });
  const r = row(label || A.label, sl, path);
  if (kfd?.length) r.style.background = '#f59e0b10';
  return r;
}

function renderInspector() {
  const host = $('#insp'); host.innerHTML = '';
  const s = sel();
  if (!s) {
    host.appendChild(el('div', 'empty', 'Klip seçilməyib.<br><br>Timeline-da klipə klik et.'));
    host.appendChild(el('div', 'group-t', 'Layihə'));
    host.appendChild(row('FPS', (() => {
      const sl = el('select');
      [24, 25, 30, 50, 60].forEach(f => { const o = el('option', '', String(f)); o.value = f; sl.appendChild(o); });
      sl.value = app.project.fps;
      sl.onchange = () => { app.project.fps = +sl.value; commit('fps'); };
      return sl;
    })()));
    host.appendChild(row('Ümumi səs', slider(app.project.masterVolume ?? 1, 0, 2, 0.01,
      v => { app.project.masterVolume = v; }, () => commit('səs'))));
    const kb = el('div', 'hint', `<b>Qısayollar</b><br>
      Space — oynat · S — böl · M — marker · Del — sil<br>
      Ctrl+D — təkrarla · Ctrl+Z — geri · ←/→ — kadr<br>
      Ctrl+təkər — timeline zoom`);
    host.appendChild(kb);
    return;
  }
  const c = s.clip;
  const t = app.inspTab;
  host.appendChild(el('div', 'group-t', `${esc(c.name)} · ${c.dur.toFixed(2)}s`));

  if (t === 'transform') {
    const nm = el('input'); nm.type = 'text'; nm.value = c.name || '';
    nm.oninput = () => { c.name = nm.value; app.timeline.draw(); };
    host.appendChild(row('Ad', nm));
    host.appendChild(propSlider('x', 'Mövqe X'));
    host.appendChild(propSlider('y', 'Mövqe Y'));
    host.appendChild(propSlider('scale', 'Ölçü'));
    host.appendChild(propSlider('scaleX', 'Ölçü X'));
    host.appendChild(propSlider('scaleY', 'Ölçü Y'));
    host.appendChild(propSlider('rot', 'Fırlanma'));
    host.appendChild(propSlider('skewX', 'Əyilmə X'));
    host.appendChild(propSlider('skewY', 'Əyilmə Y'));
    host.appendChild(propSlider('opacity', 'Şəffaflıq'));
    host.appendChild(propSlider('round', 'Künc radiusu'));
    const fit = el('select');
    [['cover', 'Kadrı doldur'], ['contain', 'Tam sığdır'], ['stretch', 'Dart'], ['width', 'Enə görə'], ['height', 'Hündürlüyə görə']]
      .forEach(([v, l]) => { const o = el('option', '', l); o.value = v; fit.appendChild(o); });
    fit.value = c.fit || 'cover';
    fit.onchange = () => { c.fit = fit.value; commit('fit'); renderPreview(); };
    host.appendChild(row('Yerləşmə', fit));
    const bl = el('select');
    BLEND_MODES.forEach(b => { const o = el('option', '', b.label); o.value = b.id; bl.appendChild(o); });
    bl.value = c.blend || 'normal';
    bl.onchange = () => { c.blend = bl.value; commit('blend'); renderPreview(); };
    host.appendChild(row('Qarışdırma', bl));

    host.appendChild(el('div', 'group-t', 'Kəsim (crop)'));
    for (const [k, l] of [['l', 'Sol'], ['t', 'Üst'], ['r', 'Sağ'], ['b', 'Alt']]) {
      host.appendChild(row(l, slider(c.crop?.[k] || 0, 0, 0.45, 0.005, v => {
        c.crop = c.crop || { l: 0, t: 0, r: 0, b: 0 }; c.crop[k] = v; renderPreview();
      }, () => commit('crop'))));
    }
    host.appendChild(el('div', 'group-t', 'Çərçivə'));
    host.appendChild(row('Qalınlıq', slider(c.border?.w || 0, 0, 0.1, 0.002, v => {
      c.border = c.border || { w: 0, color: '#ffffff' }; c.border.w = v; renderPreview();
    }, () => commit('çərçivə'))));
    const bc = el('input'); bc.type = 'color'; bc.value = c.border?.color || '#ffffff';
    bc.oninput = () => { c.border = c.border || { w: 0 }; c.border.color = bc.value; renderPreview(); };
    host.appendChild(row('Rəng', bc));
    const rst = el('button', 'btn sm', 'Formanı sıfırla');
    rst.onclick = () => {
      Object.assign(c, { x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rot: 0, skewX: 0, skewY: 0, opacity: 1, round: 0, crop: { l: 0, t: 0, r: 0, b: 0 } });
      commit('sıfırla'); renderInspector(); renderPreview();
    };
    host.appendChild(rst);
  }

  if (t === 'fx') {
    if (!c.fx?.length) host.appendChild(el('div', 'empty', 'Effekt yoxdur.<br>Sol paneldəki “Effekt” tabından seç.'));
    (c.fx || []).forEach((f, i) => {
      const fx = FX[f.id]; if (!fx) return;
      const box = el('div', 'fxitem');
      const hd = el('div', 'hd');
      hd.innerHTML = `<span class="nm">${esc(fx.label)}</span>`;
      const on = el('button', '', f.on === false ? '○' : '●'); on.title = 'Aç/bağla';
      on.onclick = () => { f.on = f.on === false; commit('fx'); renderInspector(); renderPreview(); };
      const up = el('button', '', '↑'); up.onclick = () => { if (i > 0) { c.fx.splice(i - 1, 0, c.fx.splice(i, 1)[0]); commit('fx'); renderInspector(); renderPreview(); } };
      const dn = el('button', '', '↓'); dn.onclick = () => { if (i < c.fx.length - 1) { c.fx.splice(i + 1, 0, c.fx.splice(i, 1)[0]); commit('fx'); renderInspector(); renderPreview(); } };
      const rm = el('button', '', '✕'); rm.onclick = () => { c.fx.splice(i, 1); commit('fx'); renderInspector(); app.timeline.draw(); renderPreview(); };
      hd.append(on, up, dn, rm);
      box.appendChild(hd);
      box.appendChild(row('Güc', slider(f.amount ?? 1, 0, 1, 0.01, v => { f.amount = v; renderPreview(); }, () => commit('fx')), `fx:${i}:amount`));
      if (f.id === 'look') {
        const sl = el('select');
        LOOKS.forEach(([l, k]) => { const o = el('option', '', l); o.value = k; sl.appendChild(o); });
        sl.value = f.params.kind ?? 0;
        sl.onchange = () => { f.params.kind = +sl.value; commit('fx'); renderPreview(); };
        box.appendChild(row('Növ', sl));
      }
      for (const p of fx.params) {
        if (p.hidden) continue;
        const cur = f.params?.[p.id] ?? p.def;
        box.appendChild(row(p.label, slider(cur, p.min, p.max, p.step || (p.max - p.min) / 100,
          v => { f.params[p.id] = v; renderPreview(); }, () => commit('fx')), `fx:${i}:${p.id}`));
      }
      host.appendChild(box);
    });
  }

  if (t === 'anim') {
    for (const [gid, gname, key] of [['in', 'Giriş', 'animIn'], ['out', 'Çıxış', 'animOut'], ['loop', 'Davamlı', 'animLoop']]) {
      host.appendChild(el('div', 'group-t', gname));
      const sl = el('select');
      const none = el('option', '', '— yoxdur —'); none.value = ''; sl.appendChild(none);
      motionList(gid).forEach(m => { const o = el('option', '', m.label); o.value = m.id; sl.appendChild(o); });
      sl.value = c[key]?.id || '';
      sl.onchange = () => {
        c[key] = sl.value ? (gid === 'loop' ? { id: sl.value, amount: 1, speed: 1 } : { id: sl.value, dur: Math.min(0.6, c.dur * 0.4), amount: 1 }) : null;
        commit('anim'); renderInspector(); renderPreview();
      };
      host.appendChild(row('Növ', sl));
      if (c[key]) {
        if (gid !== 'loop') host.appendChild(row('Müddət', slider(c[key].dur ?? 0.5, 0.05, Math.max(0.3, c.dur), 0.05, v => { c[key].dur = v; renderPreview(); }, () => commit('anim'))));
        host.appendChild(row('Güc', slider(c[key].amount ?? 1, 0, 2, 0.05, v => { c[key].amount = v; renderPreview(); }, () => commit('anim'))));
        if (gid === 'loop') host.appendChild(row('Sürət', slider(c[key].speed ?? 1, 0.1, 4, 0.05, v => { c[key].speed = v; renderPreview(); }, () => commit('anim'))));
      }
    }
    host.appendChild(el('div', 'group-t', 'Keyframe-lər'));
    const keys = Object.keys(c.kf || {});
    if (!keys.length) host.appendChild(el('div', 'hint', 'Keyframe yoxdur. İstənilən parametrin yanındaki ◆ düyməsi ilə playhead-də keyframe qoy, playhead-i tərpət, dəyəri dəyiş — animasiya yaranır.'));
    for (const k of keys) {
      const box = el('div', 'fxitem');
      box.appendChild(el('div', 'hd', `<span class="nm">${esc(ANIMATABLE[k]?.label || k)}</span><span class="badge">${c.kf[k].length}</span>`));
      c.kf[k].forEach((kf, i) => {
        const r = el('div', 'row');
        r.appendChild(el('label', '', kf.t.toFixed(2) + 's'));
        const es2 = el('select');
        Object.entries(EASING).forEach(([id, e]) => { const o = el('option', '', e.label); o.value = id; es2.appendChild(o); });
        es2.value = kf.e || 'smooth';
        es2.onchange = () => { kf.e = es2.value; commit('easing'); renderPreview(); };
        r.appendChild(es2);
        const go = el('button', 'btn sm ghost', '→'); go.onclick = () => seek(c.start + kf.t);
        const rm = el('button', 'btn sm ghost', '✕');
        rm.onclick = () => { c.kf[k].splice(i, 1); if (!c.kf[k].length) delete c.kf[k]; commit('kf'); renderInspector(); app.timeline.draw(); renderPreview(); };
        r.append(go, rm);
        box.appendChild(r);
      });
      const clr = el('button', 'btn sm', 'Hamısını sil');
      clr.onclick = () => { delete c.kf[k]; commit('kf'); renderInspector(); app.timeline.draw(); renderPreview(); };
      box.appendChild(clr);
      host.appendChild(box);
    }
  }

  if (t === 'mask') {
    c.mask = c.mask || { type: 'none', size: 0.5, feather: 0.03, invert: false, x: 0, y: 0, angle: 0 };
    const sl = el('select');
    MASK_TYPES.forEach(m => { const o = el('option', '', m.label); o.value = m.id; sl.appendChild(o); });
    sl.value = c.mask.type;
    sl.onchange = () => { c.mask.type = sl.value; commit('maska'); renderInspector(); renderPreview(); };
    host.appendChild(row('Forma', sl));
    if (c.mask.type !== 'none') {
      host.appendChild(propSlider('mask.size', 'Ölçü'));
      host.appendChild(propSlider('mask.feather', 'Yumşaqlıq'));
      host.appendChild(propSlider('mask.x', 'Mövqe X'));
      host.appendChild(propSlider('mask.y', 'Mövqe Y'));
      host.appendChild(propSlider('mask.angle', 'Bucaq'));
      const inv = el('label', 'chk', `<input type="checkbox" ${c.mask.invert ? 'checked' : ''}> Tərsinə`);
      inv.querySelector('input').onchange = (e) => { c.mask.invert = e.target.checked; commit('maska'); renderPreview(); };
      host.appendChild(inv);
      host.appendChild(el('div', 'hint', 'Maska + “Üst qat” treki = split-screen, yaşıl ekran əvəzi, fokus effektləri. Maska parametrlərinə keyframe qoysan hərəkət edən maska alınır.'));
    }
    host.appendChild(el('div', 'group-t', 'Yaşıl ekran (chroma key)'));
    const ck = el('button', 'btn', c.fx?.some(f => f.id === 'chromaKey') ? 'Chroma key parametrlərinə keç' : '＋ Chroma key əlavə et');
    ck.onclick = () => {
      if (!c.fx?.some(f => f.id === 'chromaKey')) applyFx('chromaKey');
      else openInspector('fx');
    };
    host.appendChild(ck);
  }

  if (t === 'speed') {
    host.appendChild(row('Sürət', slider(c.speed || 1, 0.1, 5, 0.05, v => {
      const old = c.speed || 1;
      const srcLen = c.dur * old;
      c.speed = v; c.dur = Math.max(0.1, srcLen / v);
      renderPreview(); app.timeline.draw();
    }, () => commit('sürət'))));
    const cv = el('select');
    Object.entries(SPEED_CURVES).forEach(([id, s2]) => { const o = el('option', '', s2.label); o.value = id; cv.appendChild(o); });
    cv.value = c.speedCurve || 'linear';
    cv.onchange = () => { c.speedCurve = cv.value; commit('sürət əyrisi'); renderPreview(); };
    host.appendChild(row('Sürət əyrisi', cv));
    const rv = el('label', 'chk', `<input type="checkbox" ${c.reverse ? 'checked' : ''}> Tərsinə oynat`);
    rv.querySelector('input').onchange = e => {
      c.reverse = e.target.checked;
      c.srcDur = c.srcDur || c.dur * (c.speed || 1);
      commit('reverse'); renderPreview();
    };
    host.appendChild(rv);
    host.appendChild(el('div', 'group-t', 'Vaxt'));
    host.appendChild(row('Başlama', slider(c.start, 0, Math.max(10, projectDuration(app.project) + 5), 0.01,
      v => { c.start = v; app.timeline.draw(); renderPreview(); }, () => { sortClips(s.track); commit('vaxt'); })));
    host.appendChild(row('Müddət', slider(c.dur, 0.1, 60, 0.01,
      v => { c.dur = v; app.timeline.draw(); renderPreview(); }, () => commit('vaxt'))));
    host.appendChild(row('Mənbə başı', slider(c.inPoint || 0, 0, Math.max(1, (app.media.get(c.mediaId)?.duration || 10)), 0.01,
      v => { c.inPoint = v; renderPreview(); app.timeline.draw(); }, () => commit('inPoint'))));
    host.appendChild(el('div', 'hint', 'Sürət əyrisi klip daxilində sürəti dəyişir: “Hero” ortada yavaşıdır, “Bullet time” zərbə anını saxlayır.'));
  }

  if (t === 'audio') {
    const m = c.mediaId ? app.media.get(c.mediaId) : null;
    if (!m?.hasAudio) host.appendChild(el('div', 'hint', 'Bu klipdə səs yoxdur.'));
    host.appendChild(propSlider('volume', 'Səs səviyyəsi'));
    host.appendChild(row('Fade in', slider(c.fadeIn || 0, 0, Math.min(5, c.dur), 0.05, v => { c.fadeIn = v; app.timeline.draw(); }, () => commit('fade'))));
    host.appendChild(row('Fade out', slider(c.fadeOut || 0, 0, Math.min(5, c.dur), 0.05, v => { c.fadeOut = v; app.timeline.draw(); }, () => commit('fade'))));
    const mu = el('label', 'chk', `<input type="checkbox" ${c.muted ? 'checked' : ''}> Səssiz`);
    mu.querySelector('input').onchange = e => { c.muted = e.target.checked; commit('mute'); app.timeline.draw(); };
    host.appendChild(mu);
    const dk = el('label', 'chk', `<input type="checkbox" ${c.ducking ? 'checked' : ''}> Ducking (nitq olanda azalt)`);
    dk.querySelector('input').onchange = e => { c.ducking = e.target.checked; commit('ducking'); };
    host.appendChild(dk);
    const vc = el('label', 'chk', `<input type="checkbox" ${c.__voice ? 'checked' : ''}> Bu klip nitqdir`);
    vc.querySelector('input').onchange = e => { c.__voice = e.target.checked; commit('nitq'); };
    host.appendChild(vc);
    host.appendChild(el('div', 'group-t', 'Ekvalayzer'));
    c.eq = c.eq || { low: 0, mid: 0, high: 0 };
    for (const [k, l] of [['low', 'Bas'], ['mid', 'Orta'], ['high', 'Yuxarı']]) {
      host.appendChild(row(l, slider(c.eq[k] || 0, -18, 18, 0.5, v => { c.eq[k] = v; }, () => commit('eq'))));
    }
    host.appendChild(el('div', 'hint', 'EQ və ducking yalnız ixracda və qarışdırmada tətbiq olunur.'));
  }

  if (t === 'text') {
    if (c.type === 'text') renderTextInspector(host, c);
    else if (c.type === 'shape') renderShapeInspector(host, c);
    else if (c.type === 'color') {
      const col = el('input'); col.type = 'color'; col.value = c.color || '#000000';
      col.oninput = () => { c.color = col.value; renderPreview(); };
      col.onchange = () => commit('rəng');
      host.appendChild(row('Rəng', col));
    } else host.appendChild(el('div', 'hint', 'Bu klip mətn deyil. Sol paneldən mətn əlavə et.'));
  }
}

function renderTextInspector(host, c) {
  const t = c.text = c.text || newText();
  const ta = el('textarea'); ta.rows = 3; ta.value = t.content || '';
  ta.oninput = () => { t.content = ta.value; c.name = ta.value.slice(0, 18); renderPreview(); app.timeline.draw(); };
  ta.onchange = () => commit('mətn');
  host.appendChild(el('div', 'group-t', 'Məzmun'));
  host.appendChild(ta);
  if (t.segments?.length) host.appendChild(el('div', 'hint', `${t.segments.length} altyazı seqmenti — məzmun seqmentlərdən gəlir.`));

  host.appendChild(el('div', 'group-t', 'Üslub'));
  const st = el('select');
  const none = el('option', '', '— üslub seç —'); none.value = ''; st.appendChild(none);
  Object.entries(TEXT_STYLES).forEach(([id, s2]) => { const o = el('option', '', s2.label); o.value = id; st.appendChild(o); });
  st.onchange = () => { if (st.value) { TEXT_STYLES[st.value].apply(t); commit('üslub'); renderInspector(); renderPreview(); } };
  host.appendChild(row('Hazır üslub', st));
  const fn = el('select');
  FONTS.forEach(f => { const o = el('option', '', f.label); o.value = f.id; fn.appendChild(o); });
  fn.value = t.font;
  fn.onchange = () => { t.font = fn.value; commit('şrift'); renderPreview(); };
  host.appendChild(row('Şrift', fn));
  host.appendChild(row('Ölçü', slider(t.size, 0.015, 0.25, 0.002, v => { t.size = v; renderPreview(); }, () => commit('mətn'))));
  host.appendChild(row('Qalınlıq', slider(t.weight || 700, 100, 900, 100, v => { t.weight = v; renderPreview(); }, () => commit('mətn'))));
  const col = el('input'); col.type = 'color'; col.value = t.color === 'transparent' ? '#ffffff' : (t.color || '#ffffff');
  col.oninput = () => { t.color = col.value; renderPreview(); }; col.onchange = () => commit('rəng');
  host.appendChild(row('Rəng', col));
  host.appendChild(row('Hərf aralığı', slider(t.letterSpacing || 0, -0.05, 0.3, 0.005, v => { t.letterSpacing = v; renderPreview(); }, () => commit('mətn'))));
  host.appendChild(row('Sətir aralığı', slider(t.lineHeight || 1.2, 0.8, 2.2, 0.02, v => { t.lineHeight = v; renderPreview(); }, () => commit('mətn'))));
  host.appendChild(row('Maks en', slider(t.maxWidth || 0.86, 0.3, 1, 0.01, v => { t.maxWidth = v; renderPreview(); }, () => commit('mətn'))));
  const al = el('select');
  [['left', 'Sol'], ['center', 'Mərkəz'], ['right', 'Sağ']].forEach(([v, l]) => { const o = el('option', '', l); o.value = v; al.appendChild(o); });
  al.value = t.align || 'center';
  al.onchange = () => { t.align = al.value; commit('align'); renderPreview(); };
  host.appendChild(row('Düzləndirmə', al));
  const uc = el('label', 'chk', `<input type="checkbox" ${t.uppercase ? 'checked' : ''}> BÖYÜK HƏRFLƏR`);
  uc.querySelector('input').onchange = e => { t.uppercase = e.target.checked; commit('mətn'); renderPreview(); };
  host.appendChild(uc);

  host.appendChild(el('div', 'group-t', 'Mövqe'));
  host.appendChild(row('X', slider(t.x || 0, -0.5, 0.5, 0.005, v => { t.x = v; renderPreview(); }, () => commit('mətn'))));
  host.appendChild(row('Y', slider(t.y || 0, -0.5, 0.5, 0.005, v => { t.y = v; renderPreview(); }, () => commit('mətn'))));
  host.appendChild(row('Fırlanma', slider(t.rotate || 0, -45, 45, 0.5, v => { t.rotate = v; renderPreview(); }, () => commit('mətn'))));
  const va = el('select');
  [['center', 'Mərkəz'], ['top', 'Üst'], ['bottom', 'Alt']].forEach(([v, l]) => { const o = el('option', '', l); o.value = v; va.appendChild(o); });
  va.value = t.valign || 'center';
  va.onchange = () => { t.valign = va.value; commit('mətn'); renderPreview(); };
  host.appendChild(row('Şaquli', va));

  host.appendChild(el('div', 'group-t', 'Kontur və kölgə'));
  t.stroke = t.stroke || { w: 0, color: '#000' };
  host.appendChild(row('Kontur', slider(t.stroke.w || 0, 0, 0.25, 0.005, v => { t.stroke.w = v; renderPreview(); }, () => commit('mətn'))));
  const sc = el('input'); sc.type = 'color'; sc.value = t.stroke.color || '#000000';
  sc.oninput = () => { t.stroke.color = sc.value; renderPreview(); };
  host.appendChild(row('Kontur rəngi', sc));
  t.shadow = t.shadow || { x: 0, y: 0, blur: 0, color: '#000', op: 0 };
  host.appendChild(row('Kölgə gücü', slider(t.shadow.op || 0, 0, 1, 0.02, v => { t.shadow.op = v; renderPreview(); }, () => commit('mətn'))));
  host.appendChild(row('Kölgə blur', slider(t.shadow.blur || 0, 0, 0.1, 0.002, v => { t.shadow.blur = v; renderPreview(); }, () => commit('mətn'))));
  host.appendChild(row('Kölgə Y', slider(t.shadow.y || 0, -0.03, 0.03, 0.001, v => { t.shadow.y = v; renderPreview(); }, () => commit('mətn'))));

  host.appendChild(el('div', 'group-t', 'Fon paneli'));
  t.bg = t.bg || { on: false, color: '#000000', op: 0.7, pad: 0.02, radius: 0.01 };
  const bgOn = el('label', 'chk', `<input type="checkbox" ${t.bg.on ? 'checked' : ''}> Fon göstər`);
  bgOn.querySelector('input').onchange = e => { t.bg.on = e.target.checked; commit('mətn'); renderInspector(); renderPreview(); };
  host.appendChild(bgOn);
  if (t.bg.on) {
    const bc = el('input'); bc.type = 'color'; bc.value = t.bg.color || '#000000';
    bc.oninput = () => { t.bg.color = bc.value; renderPreview(); };
    host.appendChild(row('Fon rəngi', bc));
    host.appendChild(row('Şəffaflıq', slider(t.bg.op ?? 0.7, 0, 1, 0.02, v => { t.bg.op = v; renderPreview(); }, () => commit('mətn'))));
    host.appendChild(row('Daxili boşluq', slider(t.bg.pad ?? 0.02, 0, 0.08, 0.002, v => { t.bg.pad = v; renderPreview(); }, () => commit('mətn'))));
    host.appendChild(row('Künc', slider(t.bg.radius ?? 0.01, 0, 0.5, 0.005, v => { t.bg.radius = v; renderPreview(); }, () => commit('mətn'))));
  }

  host.appendChild(el('div', 'group-t', 'Qradiyent'));
  t.gradient = t.gradient || { on: false, from: '#ffd400', to: '#ff2d55', angle: 90 };
  const gOn = el('label', 'chk', `<input type="checkbox" ${t.gradient.on ? 'checked' : ''}> Qradiyent doldurma`);
  gOn.querySelector('input').onchange = e => { t.gradient.on = e.target.checked; commit('mətn'); renderInspector(); renderPreview(); };
  host.appendChild(gOn);
  if (t.gradient.on) {
    const f1 = el('input'); f1.type = 'color'; f1.value = t.gradient.from;
    f1.oninput = () => { t.gradient.from = f1.value; renderPreview(); };
    const f2 = el('input'); f2.type = 'color'; f2.value = t.gradient.to;
    f2.oninput = () => { t.gradient.to = f2.value; renderPreview(); };
    host.appendChild(row('Başlanğıc', f1));
    host.appendChild(row('Son', f2));
    host.appendChild(row('Bucaq', slider(t.gradient.angle || 90, 0, 360, 1, v => { t.gradient.angle = v; renderPreview(); }, () => commit('mətn'))));
  }

  host.appendChild(el('div', 'group-t', 'Animasiya'));
  const an = el('select');
  Object.entries(TEXT_ANIMS).forEach(([id, a]) => { const o = el('option', '', a.label); o.value = id; an.appendChild(o); });
  an.value = t.anim || 'none';
  an.onchange = () => { t.anim = an.value; commit('mətn anim'); renderPreview(); seek(c.start + 0.05); };
  host.appendChild(row('Giriş', an));
  host.appendChild(row('Müddət', slider(t.animDur ?? 0.5, 0.1, 2.5, 0.05, v => { t.animDur = v; renderPreview(); }, () => commit('mətn'))));
  host.appendChild(row('Pillə gecikməsi', slider(t.animStagger ?? 0.035, 0, 0.3, 0.005, v => { t.animStagger = v; renderPreview(); }, () => commit('mətn'))));
  const ao = el('select');
  Object.entries(TEXT_ANIMS).forEach(([id, a]) => { const o = el('option', '', a.label); o.value = id; ao.appendChild(o); });
  ao.value = t.animOut || 'none';
  ao.onchange = () => { t.animOut = ao.value; commit('mətn anim'); renderPreview(); };
  host.appendChild(row('Çıxış', ao));
  host.appendChild(row('Çıxış müddəti', slider(t.animOutDur ?? 0.4, 0.1, 2, 0.05, v => { t.animOutDur = v; renderPreview(); }, () => commit('mətn'))));
  t.highlight = t.highlight || { on: false, color: '#ffe100', mode: 'word' };
  const hOn = el('label', 'chk', `<input type="checkbox" ${t.highlight.on ? 'checked' : ''}> Söz işıqlandırma (karaoke)`);
  hOn.querySelector('input').onchange = e => { t.highlight.on = e.target.checked; commit('mətn'); renderInspector(); renderPreview(); };
  host.appendChild(hOn);
  if (t.highlight.on) {
    const hc = el('input'); hc.type = 'color'; hc.value = t.highlight.color;
    hc.oninput = () => { t.highlight.color = hc.value; renderPreview(); };
    host.appendChild(row('İşıq rəngi', hc));
  }
}

function renderShapeInspector(host, c) {
  const sh = c.shape = c.shape || { kind: 'rect', size: 0.3, color: '#ffe100' };
  const k = el('select');
  Object.entries(SHAPES).forEach(([id, l]) => { const o = el('option', '', l); o.value = id; k.appendChild(o); });
  k.value = sh.kind;
  k.onchange = () => { sh.kind = k.value; commit('forma'); renderPreview(); };
  host.appendChild(row('Forma', k));
  host.appendChild(row('Ölçü', slider(sh.size ?? 0.3, 0.02, 1.4, 0.01, v => { sh.size = v; renderPreview(); }, () => commit('forma'))));
  host.appendChild(row('Nisbət', slider(sh.ratio ?? 1, 0.1, 4, 0.05, v => { sh.ratio = v; renderPreview(); }, () => commit('forma'))));
  host.appendChild(row('X', slider(sh.x ?? 0, -0.6, 0.6, 0.005, v => { sh.x = v; renderPreview(); }, () => commit('forma'))));
  host.appendChild(row('Y', slider(sh.y ?? 0, -0.6, 0.6, 0.005, v => { sh.y = v; renderPreview(); }, () => commit('forma'))));
  host.appendChild(row('Fırlanma', slider(sh.rotate ?? 0, -180, 180, 1, v => { sh.rotate = v; renderPreview(); }, () => commit('forma'))));
  const col = el('input'); col.type = 'color'; col.value = sh.color || '#ffe100';
  col.oninput = () => { sh.color = col.value; renderPreview(); };
  host.appendChild(row('Rəng', col));
  host.appendChild(row('Şəffaflıq', slider(sh.opacity ?? 1, 0, 1, 0.02, v => { sh.opacity = v; renderPreview(); }, () => commit('forma'))));
  host.appendChild(row('Xətt qalınlığı', slider(sh.strokeW ?? 0.012, 0.001, 0.08, 0.001, v => { sh.strokeW = v; renderPreview(); }, () => commit('forma'))));
  host.appendChild(row('Künc radiusu', slider(sh.radius ?? 0, 0, 0.5, 0.01, v => { sh.radius = v; renderPreview(); }, () => commit('forma'))));
  const fl = el('label', 'chk', `<input type="checkbox" ${sh.filled !== false ? 'checked' : ''}> Dolu`);
  fl.querySelector('input').onchange = e => { sh.filled = e.target.checked; commit('forma'); renderPreview(); };
  host.appendChild(fl);
  const anm = el('label', 'chk', `<input type="checkbox" ${sh.animate ? 'checked' : ''}> Zamanla çəkilsin`);
  anm.querySelector('input').onchange = e => { sh.animate = e.target.checked; commit('forma'); renderPreview(); };
  host.appendChild(anm);
}

/* ======================================================= İXRAC */
function openExport() {
  const q = $('#exQuality');
  if (!q.options.length) Object.entries(QUALITY).forEach(([id, v]) => { const o = el('option', '', v.label); o.value = id; q.appendChild(o); });
  q.value = 'high';
  $('#exFps').value = String(app.project.fps || 30);
  const d = projectDuration(app.project);
  $('#exInfo').innerHTML = `Müddət: <b>${d.toFixed(2)}s</b> · Ölçü: <b>${app.project.w}×${app.project.h}</b><br>
    İxrac kadr-kadr dekod edir — real vaxtdan sürətli ola bilər, lakin səhifə açıq qalmalıdır.`;
  $('#exStatus').textContent = 'Hazır';
  $('#exBar').style.width = '0';
  $('#exportModal').classList.remove('hide');
  $('#exCancel').onclick = () => { app.exportAbort?.abort?.(); $('#exportModal').classList.add('hide'); };
  $('#exStart').onclick = runExport;
  $('#exGif').onclick = runGif;
}

async function runExport() {
  const d = projectDuration(app.project);
  if (d < 0.05) return toast('Timeline boşdur', 'err');
  pause();
  const ac = new AbortController();
  app.exportAbort = ac;
  $('#exStart').disabled = true;
  const t0 = performance.now();
  try {
    const res = await exportVideo(app.engine, app.media, app.project, {
      fps: +$('#exFps').value,
      quality: $('#exQuality').value,
      scale: +$('#exScale').value,
      includeAudio: $('#exAudio').checked,
      signal: ac.signal,
      onProgress: (p) => {
        $('#exBar').style.width = p.percent + '%';
        $('#exStatus').textContent = p.text;
      },
    });
    const name = (app.project.name || 'montaj').replace(/[^\wÀ-ɏ -]/g, '_');
    download(res.blob, `${name}.${res.ext}`);
    $('#exStatus').textContent = `Hazır: ${(res.blob.size / 1048576).toFixed(1)} MB · ${res.codec} · ${((performance.now() - t0) / 1000).toFixed(1)}s`;
    toast('İxrac tamamlandı', 'ok');
  } catch (e) {
    console.error(e);
    $('#exStatus').textContent = 'Xəta: ' + (e.message || e);
    toast('İxrac alınmadı: ' + (e.message || e), 'err');
  }
  $('#exStart').disabled = false;
  renderPreview();
}

async function runGif() {
  pause();
  $('#exStart').disabled = true;
  try {
    const blob = await exportGif(app.engine, app.project, {
      fps: 12, scale: 0.5,
      onProgress: p => { $('#exBar').style.width = p.percent + '%'; $('#exStatus').textContent = p.text; },
    });
    download(blob, (app.project.name || 'montaj') + '.gif');
    $('#exStatus').textContent = 'GIF hazır: ' + (blob.size / 1048576).toFixed(1) + ' MB';
  } catch (e) { $('#exStatus').textContent = 'GIF xətası: ' + e.message; }
  $('#exStart').disabled = false;
}

async function saveShot() {
  const b = await exportFrame(app.engine, app.time);
  download(b, `kadr_${app.time.toFixed(2)}s.png`);
  toast('Kadr yazıldı', 'ok');
}

function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}

/* ======================================================= LAYİHƏ FAYLI */
function saveProject() {
  const p = JSON.parse(JSON.stringify(app.project));
  p.__media = app.media.list().map(m => ({ id: m.id, name: m.name, type: m.type, duration: m.duration, w: m.w, h: m.h }));
  download(new Blob([JSON.stringify(p, null, 1)], { type: 'application/json' }),
    (p.name || 'layihe') + '.montaj');
  toast('Layihə yazıldı (media faylları ayrıca saxlanılır)', 'ok');
}

async function loadProject(file) {
  try {
    const p = JSON.parse(await file.text());
    if (!p.tracks) throw new Error('Format uyğun deyil');
    const names = p.__media || [];
    delete p.__media;
    app.project = p; app.engine.setProject(p);
    $('#projName').value = p.name || ''; $('#aspect').value = p.aspect || '9:16';
    app.activeTrack = p.tracks[0]?.id;
    // mövcud mediaları ada görə bağla
    const byName = new Map(app.media.list().map(m => [m.name, m]));
    let miss = 0;
    for (const tr of p.tracks) for (const c of tr.clips) {
      if (!c.mediaId) continue;
      const old = names.find(n => n.id === c.mediaId);
      const found = old && byName.get(old.name);
      if (found) c.mediaId = found.id; else miss++;
    }
    fitCanvas(); app.timeline.draw(); renderInspector(); renderLeftPane(); renderPreview();
    app.history = new History(); app.history.push(p, 'load');
    toast(miss ? `Layihə açıldı — ${miss} klipin medisı yoxdur, faylları əlavə et` : 'Layihə açıldı', miss ? 'err' : 'ok');
  } catch (e) { toast('Layihə açılmadı: ' + e.message, 'err'); }
}

/* ======================================================= UTIL */
function toast(msg, kind = '') {
  const t = el('div', 'toast ' + kind, esc(msg));
  $('#toasts').appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = '.3s'; }, 2200);
  setTimeout(() => t.remove(), 2600);
}
app.toast = toast;

function showInfo(title, html) {
  $('#infoTitle').textContent = title;
  $('#infoBody').innerHTML = html;
  $('#infoModal').classList.remove('hide');
}

init();
