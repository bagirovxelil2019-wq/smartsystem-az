// Montaj AI — mətndən video generatoru
import { ASPECTS, newProject, projectDuration } from './store.js';
import { MediaStore, audioCtx, detectBeats } from './media.js';
import { Engine } from './engine.js';
import { generateScript, buildEdit, GOALS, hookTemplates } from './ai.js';
import { Brain, MUTATION_LABELS } from './brain.js';
import { STYLES, styleList } from './styles.js';
import { exportVideo, exportFrame } from './export.js';
import { IMG_PROVIDERS, generateSceneImages, generateImage, imagePrompt } from './aiimg.js';

const $ = s => document.querySelector(s);
const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
const esc = s => String(s ?? '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const S = {
  prompt: '', bullets: '', styleId: 'tiktokPop', aspect: '9:16', seconds: 20,
  goal: 'sell', lang: 'az', variant: 0,
  script: null, project: null, media: new MediaStore(), engine: null,
  playing: false, time: 0, t0: 0, from: 0, audio: [], beats: null, busy: false,
  imgProvider: 'free', imgKey: '', sceneMedia: [], imgPrompts: [],
  brain: new Brain(), auto: true, manualStyle: null, lastDims: {}, rewarded: false,
};
window.S = S;

const LENS = [10, 15, 20, 30, 45, 60];
const ASP = [['9:16', 'TikTok / Reels'], ['4:5', 'Instagram 4:5'], ['1:1', 'Kvadrat'], ['16:9', 'YouTube']];

/* ================================================== QURAŞDIRMA */
function init() {
  try {
    S.engine = new Engine($('#view'), S.media);
  } catch (e) {
    document.body.innerHTML = `<div style="padding:40px;font:15px system-ui;color:#eee">
      <h2>WebGL2 işləmir</h2><p>${esc(e.message)}</p><p>Chrome, Edge və ya Safari 16+ ilə açın.</p></div>`;
    return;
  }
  S.project = newProject(S.aspect);
  S.engine.setProject(S.project);

  // format
  const sa = $('#segAspect');
  ASP.forEach(([id, label]) => {
    const b = el('button', id === S.aspect ? 'on' : '', id);
    b.title = label;
    b.onclick = () => { S.aspect = id; [...sa.children].forEach(x => x.classList.toggle('on', x === b)); if (S.script) rebuild(); };
    sa.appendChild(b);
  });
  // uzunluq
  const sl = $('#segLen');
  LENS.forEach(n => {
    const b = el('button', n === S.seconds ? 'on' : '', n + 's');
    b.onclick = () => { S.seconds = n; [...sl.children].forEach(x => x.classList.toggle('on', x === b)); if (S.script) generate(true); };
    sl.appendChild(b);
  });
  // məqsəd + dil
  const sg = $('#selGoal');
  Object.entries(GOALS).forEach(([id, label]) => { const o = el('option', '', label); o.value = id; sg.appendChild(o); });
  sg.value = S.goal;
  sg.onchange = () => { S.goal = sg.value; if (S.script) generate(true); };
  const sln = $('#selLang');
  [['az', 'Azərbaycan'], ['tr', 'Türkçe'], ['en', 'English'], ['ru', 'Русский']].forEach(([v, l]) => {
    const o = el('option', '', l); o.value = v; sln.appendChild(o);
  });
  sln.value = S.lang;
  sln.onchange = () => { S.lang = sln.value; if (S.script) generate(true); };

  // AI görüntü
  const si = $('#selImg');
  Object.entries(IMG_PROVIDERS).forEach(([id, v]) => { const o = el('option', '', v.label); o.value = id; si.appendChild(o); });
  si.value = S.imgProvider;
  const syncImgUI = () => {
    const p = IMG_PROVIDERS[S.imgProvider];
    $('#keyWrap').classList.toggle('hide', !p?.key);
    $('#imgNote').textContent = p?.note ? '· ' + p.note : '';
  };
  si.onchange = () => { S.imgProvider = si.value; syncImgUI(); persist(); };
  $('#imgKey').oninput = e => { S.imgKey = e.target.value.trim(); persist(); };
  syncImgUI();

  renderStyles();
  $('#styleCount').textContent = `· ${styleList().length} üslub`;
  $('#styleSearch').oninput = () => renderStyles($('#styleSearch').value.toLowerCase());

  // mətn — yazıb/atan kimi işləsin
  const pr = $('#prompt');
  pr.value = S.prompt;
  pr.addEventListener('input', () => { S.prompt = pr.value; });
  pr.addEventListener('paste', () => setTimeout(() => { S.prompt = pr.value; if (S.prompt.trim().length > 6) generate(); }, 60));
  pr.addEventListener('keydown', e => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey || !e.shiftKey)) { e.preventDefault(); S.prompt = pr.value; generate(); }
  });
  $('#bullets').addEventListener('input', e => { S.bullets = e.target.value; });

  $('#go').onclick = () => generate();
  $('#dropBtn').onclick = () => $('#filePick').click();
  $('#musicBtn').onclick = () => $('#musicPick').click();
  $('#filePick').onchange = e => addMedia([...e.target.files]);
  $('#musicPick').onchange = e => addMusic(e.target.files[0]);

  $('#play').onclick = () => S.playing ? pause() : play();
  $('#scrub').oninput = e => seek((+e.target.value / 1000) * dur());
  $('#dl').onclick = download;
  $('#shot').onclick = async () => {
    const b = await exportFrame(S.engine, S.time);
    save(b, 'kadr.png'); toast('Kadr yazıldı', 'ok');
  };
  $('#variant').onclick = () => { S.brain.reward(S.lastDims, 'variant'); S.variant++; generate(true); };
  $('#aiimg').onclick = () => makeImages();
  $('#autoBrain').onclick = () => {
    S.auto = !S.auto;
    $('#autoBrain').classList.toggle('on', S.auto);
    toast(S.auto ? 'Beyin özü seçəcək' : 'Seçim sənin əlindədir');
  };
  $('#like').onclick = () => { S.brain.reward(S.lastDims, 'like'); S.rewarded = true; renderBrain(); toast('Yadda saxladı 👍', 'ok'); };
  $('#dislike').onclick = () => { S.brain.reward(S.lastDims, 'dislike'); renderBrain(); toast('Bir daha belə seçməyəcək 👎'); };
  $('#brainReset').onclick = () => {
    if (!confirm('Beyin öyrəndiyi hər şeyi silsin?')) return;
    S.brain.reset(); renderBrain(); toast('Beyin sıfırlandı');
  };
  renderBrain();
  $('#restyle').onclick = () => { $('#hero').scrollIntoView({ behavior: 'smooth' }); setTimeout(() => $('#styles').scrollIntoView({ behavior: 'smooth', block: 'center' }), 250); };
  $('#back').onclick = () => { pause(); $('#result').classList.add('hide'); $('#hero').classList.remove('hide'); };
  $('#openStudio').onclick = openStudio;

  // drag & drop
  let dragN = 0;
  document.addEventListener('dragenter', e => { e.preventDefault(); if (++dragN === 1) $('#dropzone').classList.add('on'); });
  document.addEventListener('dragleave', e => { e.preventDefault(); if (--dragN <= 0) { dragN = 0; $('#dropzone').classList.remove('on'); } });
  document.addEventListener('dragover', e => e.preventDefault());
  document.addEventListener('drop', e => {
    e.preventDefault(); dragN = 0; $('#dropzone').classList.remove('on');
    const f = [...(e.dataTransfer?.files || [])];
    const au = f.filter(x => x.type.startsWith('audio'));
    const vi = f.filter(x => !x.type.startsWith('audio'));
    if (vi.length) addMedia(vi);
    if (au.length) addMusic(au[0]);
  });

  window.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (e.key === ' ') { e.preventDefault(); S.playing ? pause() : play(); }
  });

  requestAnimationFrame(loop);
  // yadda qalan seçimlər
  try {
    const saved = JSON.parse(localStorage.getItem('montajai') || '{}');
    if (saved.imgProvider && IMG_PROVIDERS[saved.imgProvider]) { S.imgProvider = saved.imgProvider; si.value = saved.imgProvider; }
    if (saved.imgKey) { S.imgKey = saved.imgKey; $('#imgKey').value = saved.imgKey; }
    syncImgUI();
    if (saved.styleId && STYLES[saved.styleId]) { S.styleId = saved.styleId; renderStyles(); }
    if (saved.aspect) { S.aspect = saved.aspect; [...sa.children].forEach(x => x.classList.toggle('on', x.textContent === S.aspect)); }
  } catch (e) { }
}
const persist = () => {
  try {
    localStorage.setItem('montajai', JSON.stringify({
      styleId: S.styleId, aspect: S.aspect, imgProvider: S.imgProvider, imgKey: S.imgKey,
    }));
  } catch (e) { }
};

/* ================================================== ÜSLUB QALEREYASI */
function styleCard(st, mini) {
  const [a, b, c] = st.palette;
  const card = el('div', 'scard' + (S.styleId === st.id ? ' on' : ''));
  card.innerHTML = `
    <div class="bgp" style="background:linear-gradient(145deg,${a},${b} 70%,${c})"></div>
    <div class="tex" style="background:${st.texture === 'grid'
      ? `repeating-linear-gradient(0deg,${c}22 0 1px,transparent 1px 12px),repeating-linear-gradient(90deg,${c}22 0 1px,transparent 1px 12px)`
      : st.texture === 'dots' ? `radial-gradient(${c}33 1px, transparent 1px) 0 0/10px 10px` : 'none'}"></div>
    <div class="em">${st.emoji}</div>
    ${mini ? '' : `<div class="md">${esc(st.mood)}</div>`}
    <div class="lab" style="color:${c}">${esc(st.label)}</div>`;
  card.onclick = () => {
    if (S.script && S.styleId !== st.id) S.brain.reward({ style: S.styleId }, 'restyle');
    S.styleId = st.id; S.manualStyle = st.id; persist();
    renderStyles($('#styleSearch').value.toLowerCase());
    if (S.script) rebuild(); else toast(st.label + ' seçildi');
  };
  return card;
}
function renderStyles(q = '') {
  const host = $('#styles'); host.innerHTML = '';
  const list = styleList().filter(s => !q || (s.label + s.mood + s.id).toLowerCase().includes(q));
  list.forEach(s => host.appendChild(styleCard(s)));
  const mini = $('#stylesMini');
  if (mini) { mini.innerHTML = ''; styleList().forEach(s => mini.appendChild(styleCard(s, true))); }
}

/* ================================================== MEDIA */
async function addMedia(files) {
  if (!files?.length) return;
  busy('Media oxunur…');
  for (const f of files) {
    const m = await S.media.add(f);
    if (m.error) toast(m.name + ': ' + m.error, 'err');
    else if (m.type === 'video') S.media.ensureAudio(m);
  }
  updMediaInfo(); unbusy();
  if (S.script) rebuild(); else if (S.prompt.trim().length > 6) generate();
  else toast('Media əlavə edildi — mövzunu yaz və "Videonu yarat"a bas', 'ok');
}
async function addMusic(f) {
  if (!f) return;
  busy('Musiqi analiz edilir…');
  const m = await S.media.add(f);
  if (m.error) { toast(m.error, 'err'); return unbusy(); }
  S.music = m;
  try {
    const { beats, bpm } = detectBeats(m.audioBuffer);
    S.beats = beats; S.bpm = bpm;
    toast(`Musiqi: ${bpm || '?'} BPM, ${beats.length} vuruş`, 'ok');
  } catch (e) { S.beats = null; }
  updMediaInfo(); unbusy();
  if (S.script) rebuild();
}
function updMediaInfo() {
  const v = S.media.list().filter(m => m.type === 'video' || m.type === 'image').length;
  const parts = [];
  if (v) parts.push(`${v} klip`);
  if (S.music) parts.push(`musiqi${S.bpm ? ' ' + S.bpm + ' BPM' : ''}`);
  $('#mediaInfo').textContent = parts.length ? '✓ ' + parts.join(' · ') : '';
}

/* ================================================== GENERASİYA */
async function generate(keepScroll) {
  const pr = $('#prompt').value.trim();
  S.prompt = pr;
  if (!pr) { toast('Əvvəlcə mövzunu yaz', 'err'); $('#prompt').focus(); return; }
  // ---- beyin seçimi
  if (S.auto) {
    const ids = styleList().map(x => x.id);
    S.styleId = S.brain.pick('style', ids, { force: S.manualStyle }) || S.styleId;
  }
  const hookPool = [...hookTemplates(S.lang, S.goal), ...S.brain.hookCandidates(6)];
  hookPool.forEach(h => S.brain.addHook(h));
  const hook = S.auto ? S.brain.pick('hook', hookPool) : null;

  S.script = generateScript({
    prompt: pr, bullets: S.bullets, seconds: S.seconds, goal: S.goal,
    tone: 'energetic', lang: S.lang, platform: 'tiktok', variant: S.variant,
    hookTemplate: hook,
  });
  S.lastDims = { style: S.styleId, goal: S.goal, len: String(S.seconds), hook: S.script.hookTemplate };
  S.brain.noteGeneration(S.lastDims);
  S.rewarded = false;
  renderStyles($('#styleSearch')?.value?.toLowerCase() || '');
  renderBrain();
  S.sceneMedia = [];
  rebuild();
  $('#hero').classList.add('hide');
  $('#result').classList.remove('hide');
  if (!keepScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  if (S.imgProvider !== 'none') await makeImages();
}

/* ---- AI şəkilləri ---- */
async function makeImages() {
  if (!S.script || S.imgProvider === 'none') return;
  const prov = IMG_PROVIDERS[S.imgProvider];
  if (prov?.key && !S.imgKey) { toast('Bu provayder üçün API açarı lazımdır', 'err'); return; }
  pause();
  busy(`AI şəkillər çəkilir… 0/${S.script.scenes.length}`);
  const P = S.project;
  const w = P.w >= P.h ? 1024 : 768, h = P.w >= P.h ? 576 : 1344;
  let okCount = 0;
  try {
    const res = await generateSceneImages({
      script: S.script, styleId: S.styleId, topic: S.prompt,
      provider: S.imgProvider, key: S.imgKey, w, h,
      extra: S.bullets.split('\n')[0] || '',
      onProgress: p => busy(`AI şəkillər çəkilir… ${p.done}/${p.total}`),
    });
    S.imgPrompts = res.map(r => r.prompt);
    for (const r of res) {
      if (!r.blob) continue;
      const f = new File([r.blob], `ai_${r.index + 1}.png`, { type: r.blob.type || 'image/png' });
      const m = await S.media.add(f);
      if (!m.error) { S.sceneMedia[r.index] = m.id; okCount++; }
    }
    const failed = res.filter(r => !r.blob);
    if (failed.length) {
      const why = failed[0].error || '';
      toast(okCount
        ? `${okCount} şəkil hazır, ${failed.length} alınmadı`
        : `AI şəkil alınmadı: ${why.slice(0, 70)}`, okCount ? '' : 'err');
      if (!okCount && S.imgProvider === 'free') {
        toast('Pulsuz servis açar istəyə bilər — "AI görüntü"də başqa provayder seç', 'err');
      }
    } else toast(`${okCount} AI şəkil hazır`, 'ok');
  } catch (e) {
    toast('AI şəkil xətası: ' + (e.message || e), 'err');
  }
  unbusy();
  if (okCount) { rebuild(); }
}

async function regenScene(i) {
  if (S.imgProvider === 'none') return toast('AI görüntü söndürülüb', 'err');
  const sc = S.script.scenes[i];
  busy(`${i + 1}-ci səhnənin şəkli çəkilir…`);
  try {
    const P = S.project;
    const w = P.w >= P.h ? 1024 : 768, h = P.w >= P.h ? 576 : 1344;
    const blob = await generateImage({
      provider: S.imgProvider, key: S.imgKey,
      prompt: imagePrompt(sc, S.styleId, S.prompt, S.bullets.split('\n')[0] || ''),
      w, h, seed: Math.floor(Math.random() * 1e6),
    });
    const f = new File([blob], `ai_${i + 1}_${Date.now()}.png`, { type: blob.type || 'image/png' });
    const m = await S.media.add(f);
    if (m.error) throw new Error(m.error);
    S.sceneMedia[i] = m.id;
    S.brain.reward(S.lastDims, 'regenScene');
    unbusy(); rebuild();
    toast('Şəkil yeniləndi', 'ok');
  } catch (e) { unbusy(); toast('Alınmadı: ' + (e.message || e), 'err'); }
}

function rebuild() {
  const st = STYLES[S.styleId] || styleList()[0];
  const a = ASPECTS.find(x => x.id === S.aspect) || ASPECTS[0];
  S.project = newProject(a.id);
  S.project.name = (S.prompt || 'video').slice(0, 40);
  S.engine.setProject(S.project);

  // musiqi treki
  if (S.music) {
    const at = S.project.tracks.find(t => t.kind === 'audio');
    at.clips.push({
      id: 'music', type: 'audio', mediaId: S.music.id, name: 'musiqi',
      start: 0, dur: Math.min(S.music.duration, S.seconds + 2), inPoint: 0,
      speed: 1, volume: 0.75, fadeIn: 0.1, fadeOut: 1.2, ducking: false,
      x: 0, y: 0, scale: 1, scaleX: 1, scaleY: 1, rot: 0, opacity: 1, fx: [], kf: {},
      crop: { l: 0, t: 0, r: 0, b: 0 }, mask: { type: 'none' }, blend: 'normal',
    });
  }

  const userMedia = S.media.list().filter(m =>
    (m.type === 'video' || m.type === 'image') && !S.sceneMedia.includes(m.id));
  buildEdit(S.project, S.media, S.script, {
    style: st,
    useMedia: userMedia.length > 0,
    mediaIds: userMedia.length ? userMedia.map(m => m.id) : null,
    sceneMedia: S.sceneMedia,
    beats: S.beats,
    paletteIndex: 0,
  });
  renderSceneList();
  fitPlayer();
  seek(0);
  play();
}

function renderSceneList() {
  const host = $('#sceneList'); host.innerHTML = '';
  S.script.scenes.forEach((sc, i) => {
    const box = el('div', 'scene');
    box.appendChild(el('div', 'sh', `<span class="role">${esc(sc.role)}</span><span class="dur">${(+sc.dur).toFixed(1)}s</span>`));
    const inp = el('input'); inp.type = 'text'; inp.value = sc.onScreen;
    let tmr;
    inp.oninput = () => { sc.onScreen = inp.value; clearTimeout(tmr); tmr = setTimeout(() => { S.brain.reward(S.lastDims, 'editText'); rebuild(); }, 450); };
    box.appendChild(inp);
    const nar = el('textarea', 'nar'); nar.rows = 2; nar.value = sc.narration; nar.placeholder = 'səsləndirmə mətni';
    nar.oninput = () => { sc.narration = nar.value; };
    box.appendChild(nar);
    const rowb = el('div');
    rowb.style.cssText = 'display:flex;gap:6px;margin-top:6px;flex-wrap:wrap';
    const jump = el('button', 'chip sm', '▶ bu səhnə');
    jump.onclick = () => {
      let t = 0;
      for (let k = 0; k < i; k++) t += S.script.scenes[k].dur;
      seek(t + 0.05); play();
    };
    rowb.appendChild(jump);
    if (S.imgProvider !== 'none') {
      const rg = el('button', 'chip sm', S.sceneMedia[i] ? '🔄 şəkli dəyiş' : '🖼 şəkil çək');
      rg.onclick = () => regenScene(i);
      rowb.appendChild(rg);
    }
    box.appendChild(rowb);
    host.appendChild(box);
  });
}

/* ================================================== PLAYER */
const dur = () => Math.max(0.1, projectDuration(S.project));
function fitPlayer() {
  const p = $('#player'), P = S.project;
  const maxH = Math.min(window.innerHeight * 0.68, 760);
  const maxW = Math.min(p.parentElement.clientWidth, 720);
  const s = Math.min(maxW / P.w, maxH / P.h);
  p.style.width = Math.round(P.w * s) + 'px';
  p.style.height = Math.round(P.h * s) + 'px';
  $('#view').style.width = '100%'; $('#view').style.height = '100%';
}
window.addEventListener('resize', () => { if (S.project) fitPlayer(); });

let rendering = false, pending = false;
async function draw(sync) {
  if (rendering) { pending = true; return; }
  rendering = true;
  try { await S.engine.renderFrame(S.time, { playing: S.playing, sync: sync && !S.playing }); }
  catch (e) { console.error(e); }
  rendering = false;
  if (pending) { pending = false; draw(false); }
}
function loop(ts) {
  if (S.playing) {
    S.time = S.from + (audioCtx().currentTime - S.t0);
    if (S.time >= dur()) {
      if (!S.rewarded) { S.brain.reward(S.lastDims, 'watched'); S.rewarded = true; renderBrain(); }
      S.time = 0; S.from = 0; S.t0 = audioCtx().currentTime; startAudio(0);
    }
    draw(false);
    $('#scrub').value = Math.round((S.time / dur()) * 1000);
    $('#time').textContent = `${S.time.toFixed(1)} / ${dur().toFixed(1)}`;
  }
  requestAnimationFrame(loop);
}
function play() {
  if (S.playing) return;
  S.playing = true; $('#play').textContent = '⏸';
  const c = audioCtx(); c.resume?.();
  S.t0 = c.currentTime; S.from = S.time;
  startAudio(S.time);
}
function pause() {
  S.playing = false; $('#play').textContent = '▶';
  S.engine.pauseAll(); stopAudio(); draw(true);
}
function seek(t) {
  S.time = clamp(t, 0, dur());
  $('#scrub').value = Math.round((S.time / dur()) * 1000);
  $('#time').textContent = `${S.time.toFixed(1)} / ${dur().toFixed(1)}`;
  if (S.playing) { S.t0 = audioCtx().currentTime; S.from = S.time; stopAudio(); startAudio(S.time); }
  else draw(true);
}
function startAudio(from) {
  stopAudio();
  if (!S.music?.audioBuffer) return;
  const c = audioCtx();
  const src = c.createBufferSource(); src.buffer = S.music.audioBuffer;
  const g = c.createGain(); g.gain.value = 0.75;
  src.connect(g); g.connect(c.destination);
  try { src.start(c.currentTime, Math.min(from, S.music.duration - 0.05)); S.audio.push(src); } catch (e) { }
}
function stopAudio() { S.audio.forEach(n => { try { n.stop(); } catch (e) { } }); S.audio = []; }

/* ================================================== İXRAC */
async function download() {
  if (S.busy) return;
  pause();
  const bar = $('#prog'); bar.classList.remove('hide');
  const fill = bar.querySelector('i'), lbl = bar.querySelector('span');
  $('#dl').disabled = true; S.busy = true;
  try {
    const res = await exportVideo(S.engine, S.media, S.project, {
      fps: 30, quality: 'high', scale: 1, includeAudio: !!S.music,
      onProgress: p => { fill.style.width = p.percent + '%'; lbl.textContent = p.text; },
    });
    save(res.blob, (S.project.name || 'video').replace(/[^\wÀ-ɏ -]/g, '_') + '.' + res.ext);
    lbl.textContent = `Hazır · ${(res.blob.size / 1048576).toFixed(1)} MB`;
    toast('Video yükləndi', 'ok');
  } catch (e) {
    lbl.textContent = 'Xəta: ' + (e.message || e);
    toast('İxrac alınmadı: ' + (e.message || e), 'err');
  }
  $('#dl').disabled = false; S.busy = false;
  setTimeout(() => bar.classList.add('hide'), 4000);
}
function save(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}

function openStudio() {
  try {
    localStorage.setItem('montaj:auto', JSON.stringify({ at: Date.now(), p: S.project }));
    toast('Peşəkar rejimdə "Bərpa et" düyməsinə bas', 'ok');
    setTimeout(() => { location.href = 'studio.html'; }, 900);
  } catch (e) { location.href = 'studio.html'; }
}

/* ================================================== BEYİN PANELİ */
function renderBrain() {
  const host = $('#brainBox'); if (!host) return;
  const st = S.brain.stats();
  if (!st.gens) {
    host.innerHTML = `<div class="empty2">Hələ öyrənməyə başlamayıb.<br>
      Video yarat, yüklə və ya 👍/👎 bas — hansı üslubun və hansı hook-un işlədiyini yadda saxlayacaq,
      sonrakı videolarda onları daha tez seçəcək.</div>`;
    return;
  }
  const bar = (label, mean, n, max) => {
    const w = Math.max(3, Math.round((Math.max(mean, 0) / (max || 1)) * 92));
    return `<div class="bar"><i style="width:${w}px"></i><em title="${esc(label)}">${esc(label)}</em><s>${n}×</s></div>`;
  };
  const mx = Math.max(0.6, ...st.styles.map(x => x.mean), ...st.hooks.map(x => x.mean || 0));
  const nameOf = id => STYLES[id]?.label || id;
  let html = `<div class="kpi">
      <div><b>${st.gens}</b><span>video</span></div>
      <div><b>${st.exports}</b><span>yükləmə</span></div>
      <div><b>${st.learned}</b><span>siqnal</span></div>
      <div><b>${st.bred}</b><span>törəmə hook</span></div>
    </div>`;
  if (st.styles.length) {
    html += `<h5>Ən yaxşı üslublar</h5>` + st.styles.map(x => bar(nameOf(x.key), x.mean, x.n, mx)).join('');
  }
  const hk = st.hooks.filter(h => h.n > 0);
  if (hk.length) {
    html += `<h5>Ən yaxşı hook-lar</h5>` + hk.slice(0, 4).map(x => bar(x.text, x.mean || 0, x.n, mx)).join('');
  }
  const babies = Object.entries(S.brain.d.hooks).filter(([, h]) => h.parent).slice(-2);
  if (babies.length) {
    html += `<div class="evo">🧬 Özü törətdi: ` + babies.map(([t, h]) =>
      `“${esc(t)}” <s style="color:var(--tx3)">(${MUTATION_LABELS[h.via] || 'dəyişdirdi'})</s>`).join(', ') + `</div>`;
  }
  host.innerHTML = html;
}

/* ================================================== UI köməkçi */
function busy(t) { $('#ovl').classList.remove('hide'); $('#ovlText').textContent = t; }
function unbusy() { $('#ovl').classList.add('hide'); }
function toast(msg, kind = '') {
  const t = el('div', 'toast ' + kind, esc(msg));
  $('#toasts').appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = '.3s'; }, 2300);
  setTimeout(() => t.remove(), 2700);
}

init();
unbusy();
