/* SmartSystem — ağıllı villa */
(() => {
  'use strict';
  const D = window.SS;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ic = (id, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const wa = t => `https://wa.me/${D.wa}?text=${encodeURIComponent(t)}`;
  const openWa = t => { const u = wa(t); const w = window.open(u, '_blank', 'noopener'); if (!w) location.href = u; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pct = (v, total) => (v / total * 100).toFixed(3) + '%';
  const isPhone = () => innerWidth <= 700;
  const sceneById = Object.fromEntries(D.scenes.map(s => [s.id, s]));

  /* ---------- header ---------- */
  const top = $('#top');
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const nav = $('#nav'), menuBtn = $('#menuBtn');
  const setMenu = open => {
    nav.classList.toggle('open', open); top.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.innerHTML = ic(open ? 'x' : 'menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  if ('IntersectionObserver' in window) {
    const links = new Map($$('a', nav).map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { links.forEach(a => a.classList.remove('on')); links.get(e.target.id)?.classList.add('on'); }
    }), { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- modal ---------- */
  const modal = $('#modal'), mTitle = $('#modalTitle'), mBody = $('#modalBody');
  let onModalClose = null;
  function openModal(title, html, onClose) {
    if (modal.open && onModalClose) { const f = onModalClose; onModalClose = null; f(); }
    mTitle.textContent = title; mBody.innerHTML = html; onModalClose = onClose || null;
    if (typeof modal.showModal === 'function') { if (!modal.open) modal.showModal(); } else modal.setAttribute('open', '');
    mBody.scrollTop = 0;
  }
  function closeModal() { if (modal.open) { if (modal.close) modal.close(); else { modal.removeAttribute('open'); modal.dispatchEvent(new Event('close')); } } }
  modal.addEventListener('close', () => { const f = onModalClose; onModalClose = null; mBody.innerHTML = ''; f && f(); });
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });

  /* ---------- villa state ---------- */
  const S = {
    L: { living: 1, kitchen: 1, master: .8, family: .8, facade: 1, garden: 1 },
    blinds: { master: 0, family: 0, living: 0, kitchen: 0 },
    pool: 1, party: 0, irr: 0, music: 0, ac: 1, temp: 22, locked: 1, armed: 0, sky: 'dusk', alarm: 0,
    gate: 0, tone: 'warm', clock: '19:15', sound: 0
  };
  const TONES = [['warm', 'İsti'], ['neutral', 'Neytral'], ['cool', 'Soyuq'], ['color', 'Rəngli']];
  const SKY = { dusk: ['sunset', 'Axşam'], night: ['moon', 'Gecə'], dawn: ['sunrise', 'Səhər'], day: ['sun', 'Gündüz'] };
  const LIVE = window.VillaLive;
  const stage = $('#stage'), scene = $('#scene'), viewport = $('#viewport'), base = $('#base');
  const layers = Object.fromEntries($$('.ly', scene).map(el => [el.dataset.ly, el]));
  const blindEls = Object.fromEntries($$('.blind', scene).map(el => [el.dataset.blind, el]));
  const lightLabel = Object.fromEntries(D.lights.map(l => [l.id, l.label]));

  Object.entries(D.blinds).forEach(([k, [x0, y0, x1, y1]]) => {
    const el = blindEls[k]; if (!el) return;
    el.style.left = pct(x0, D.img.w); el.style.top = pct(y0, D.img.h);
    el.style.width = pct(x1 - x0, D.img.w); el.style.height = pct(y1 - y0, D.img.h);
  });

  const hsWrap = $('#hotspots');
  hsWrap.innerHTML = D.hotspots.map(h =>
    `<button class="hs" data-hs="${h.id}" style="left:${pct(h.x, D.img.w)};top:${pct(h.y, D.img.h)}" aria-label="${esc(h.label)}">${ic(h.icon)}<span class="tip">${esc(h.label)}</span></button>`
  ).join('');
  const hsEl = Object.fromEntries($$('.hs', hsWrap).map(b => [b.dataset.hs, b]));

  /* ---------- şəkil qatları ---------- */
  let ready = false;
  const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => res(i)); i.onerror = rej; i.src = src; });
  const initLayers = () => {
    const onSrc = base.currentSrc || base.src;
    const offSrc = onSrc.replace('villa-on-', 'villa-off-');
    const masks = ['garden', 'facade', 'master', 'family', 'living', 'kitchen', 'pool', 'sky'].map(m => `img/m-${m}.png`);
    const glMasks = ['a', 'b', 'c', 'd'].map(m => `img/g-${m}.png`);
    Promise.all([loadImg(offSrc), ...masks.map(loadImg), loadImg(onSrc)]).then(imgs => {
      const offImg = imgs[0], onImg = imgs[imgs.length - 1];
      scene.style.setProperty('--on', `url("${onSrc}")`);
      scene.classList.add('ready');
      requestAnimationFrame(() => requestAnimationFrame(() => {
        base.removeAttribute('srcset'); base.removeAttribute('sizes'); base.src = offSrc;
        ready = true; $('#loading').classList.add('done'); apply();
        // canlı WebGL qatı (uğursuz olsa CSS qatları qalır)
        if (LIVE) Promise.all(glMasks.map(loadImg)).then(ms => {
          const ok = LIVE.init($('#glc'), onImg, offImg, ms, () => scene.classList.remove('gl'));
          if (ok) { LIVE.set(S); requestAnimationFrame(() => scene.classList.add('gl')); LIVE.setVisible(stageVisible && !document.hidden); }
        }).catch(() => {});
      }));
    }).catch(() => { $('#loading').classList.add('done'); });
  };
  if (base.complete && base.naturalWidth) initLayers(); else base.addEventListener('load', initLayers, { once: true });

  /* ---------- enerji ---------- */
  const energy = $('#energy span'), armChip = $('#armChip'), timeBtn = $('#timeBtn');
  const kwParts = () => {
    const p = D.lights.map(l => [l.label, S.L[l.id] * l.kw]);
    p.push(['Hovuz', S.pool ? .45 + (S.party ? .08 : 0) : 0], ['Suvarma', S.irr ? .75 : 0], ['Audio', S.music ? .09 : 0],
      ['Kondisioner', S.ac ? 1.1 + Math.abs(24 - S.temp) * .14 : 0], ['Server və sensorlar', .32]);
    return p;
  };
  const calcKw = () => kwParts().reduce((a, b) => a + b[1], 0);
  let shownKw = 0, kwRaf = 0;
  const tweenKw = to => {
    cancelAnimationFrame(kwRaf);
    const from = shownKw, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 600); shownKw = from + (to - from) * k; energy.textContent = shownKw.toFixed(1) + ' kVt'; if (k < 1) kwRaf = requestAnimationFrame(step); };
    kwRaf = requestAnimationFrame(step);
  };

  /* ---------- render ---------- */
  function apply() {
    D.lights.forEach(l => { if (layers[l.id]) layers[l.id].style.opacity = ready ? S.L[l.id] : 1; });
    layers.pool.style.opacity = ready ? S.pool : 1;
    scene.classList.toggle('party-on', !!(S.pool && S.party));
    Object.keys(S.blinds).forEach(k => {
      blindEls[k].classList.toggle('closed', S.blinds[k] > 0);
      blindEls[k].classList.toggle('lit', S.L[k] > 0.05);
      blindEls[k].style.setProperty('--b', S.L[k] > 0.05 ? (0.45 + 0.55 * S.L[k]).toFixed(2) : 1);
    });
    scene.classList.toggle('is-night', S.sky === 'night');
    scene.classList.toggle('is-dawn', S.sky === 'dawn');
    scene.classList.toggle('is-day', S.sky === 'day');
    scene.classList.toggle('music-on', !!S.music);
    scene.classList.toggle('alarm', !!S.alarm);
    scene.dataset.tone = S.tone;
    D.lights.forEach(l => hsEl[l.id]?.classList.toggle('on', S.L[l.id] > 0.05));
    hsEl.pool.classList.toggle('on', !!S.pool); hsEl.pool.classList.add('blue');
    hsEl.irrigation.classList.toggle('on', !!S.irr); hsEl.irrigation.classList.add('blue');
    hsEl.lock.classList.toggle('on', !S.locked);
    hsEl.lock.innerHTML = ic(S.locked ? 'lock' : 'unlock') + `<span class="tip">Giriş qapısı: ${S.locked ? 'kilidli' : 'açıq'}</span>`;
    hsEl.gate.classList.toggle('warn', !!S.alarm);
    const [skyIc, skyName] = SKY[S.sky];
    timeBtn.setAttribute('aria-pressed', String(S.sky !== 'dusk'));
    timeBtn.innerHTML = ic(skyIc) + `<span>${S.clock} · ${skyName}</span>`;
    armChip.className = 'chip chip-static' + (S.alarm ? ' alert' : S.armed ? ' armed' : '');
    armChip.querySelector('span').textContent = S.alarm ? 'Həyəcan!' : S.armed ? 'Mühafizə aktiv' : 'Mühafizə sönülü';
    tweenKw(calcKw());
    renderTiles();
    S.irr ? fxStart() : fxStop();
    if (LIVE && LIVE.ok) LIVE.set(S);
    Audio.update();
  }

  /* ---------- toast + jurnal ---------- */
  const toastEl = $('#toast'), logCount = $('#logCount'); let toastT = 0;
  const LOG = []; let unread = 0;
  const toast = (msg, bad) => {
    toastEl.textContent = msg; toastEl.classList.toggle('bad', !!bad);
    toastEl.classList.add('show'); clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
    LOG.unshift([S.clock, msg, !!bad]); if (LOG.length > 60) LOG.pop();
    unread++; logCount.hidden = false; logCount.textContent = unread > 99 ? '99+' : unread;
  };

  /* ---------- cihazlar ---------- */
  const tilesEl = $('#tiles');
  const tileDefs = [
    { id: 'all', icon: 'bulb', name: 'Bütün işıqlar', kind: 'all' },
    ...D.lights.map(l => ({ id: l.id, icon: 'bulb', name: l.label, kind: 'light' })),
    { id: 'tone', icon: 'palette', name: 'İşıq tonu', kind: 'tone' },
    { id: 'blinds', icon: 'blinds', name: 'Jalüzlər', kind: 'blinds' },
    { id: 'pool', icon: 'pool', name: 'Hovuz işığı', kind: 'pool' },
    { id: 'climate', icon: 'thermo', name: 'İqlim', kind: 'climate' },
    { id: 'music', icon: 'music', name: 'Multiroom audio', kind: 'music' },
    { id: 'irr', icon: 'drop', name: 'Bağ suvarma', kind: 'irr' },
    { id: 'lock', icon: 'lock', name: 'Giriş qapısı', kind: 'lock' },
    { id: 'gate', icon: 'gate', name: 'Darvaza', kind: 'gate' },
    { id: 'armed', icon: 'shield', name: 'Mühafizə', kind: 'armed' },
    { id: 'cams', icon: 'cctv', name: 'Kameralar', kind: 'cams' },
    { id: 'energy', icon: 'zap', name: 'Enerji', kind: 'energy' }
  ];
  tilesEl.innerHTML = tileDefs.map(t => {
    let extra = '';
    if (t.kind === 'light') extra = `<div class="tile-x"><input type="range" min="0" max="100" step="5" data-dim="${t.id}" aria-label="${esc(t.name)} — parlaqlıq"></div>`;
    if (t.kind === 'pool') extra = `<div class="tile-x"><button class="mini" data-party aria-pressed="false">Rəngli rejim</button></div>`;
    if (t.kind === 'climate') extra = `<div class="tile-x"><button class="sq" data-temp="-1" aria-label="Temperaturu azalt">${ic('minus')}</button><span class="val" data-tval>22°</span><button class="sq" data-temp="1" aria-label="Temperaturu artır">${ic('plus')}</button></div>`;
    return `<div class="tile" data-tile="${t.id}"><button class="tile-main" data-toggle="${t.id}" aria-pressed="false"><span class="ic">${ic(t.icon)}</span><span class="t-name">${esc(t.name)}</span><span class="t-state"></span></button>${extra}</div>`;
  }).join('');
  const tileEl = Object.fromEntries($$('.tile', tilesEl).map(t => [t.dataset.tile, t]));

  function renderTiles() {
    const set = (id, on, state, cls = '') => {
      const t = tileEl[id]; if (!t) return;
      t.className = 'tile' + (on ? ' on' : '') + (cls ? ' ' + cls : '');
      t.querySelector('.t-state').textContent = state;
      t.querySelector('.tile-main').setAttribute('aria-pressed', String(!!on));
    };
    let onCount = 0;
    D.lights.forEach(l => {
      const v = Math.round(S.L[l.id] * 100); if (v > 0) onCount++;
      set(l.id, v > 0, v > 0 ? `Açıq · ${v}%` : 'Sönülü');
      const r = tileEl[l.id].querySelector('input');
      if (document.activeElement !== r) r.value = v;
      r.style.setProperty('--p', v + '%');
    });
    set('all', onCount > 0, onCount ? `${onCount} / ${D.lights.length} zona yanır` : 'Hamısı sönülü');
    set('tone', S.tone !== 'warm', TONES.find(t => t[0] === S.tone)[1], 'blue');
    const closed = Object.values(S.blinds).filter(Boolean).length;
    set('blinds', closed > 0, closed === 0 ? 'Açıq' : closed === 4 ? 'Bağlı' : `${closed} otaqda bağlı`, 'blue');
    set('pool', !!S.pool, S.pool ? (S.party ? 'Rəngli rejim' : 'Açıq') : 'Sönülü', 'blue');
    const pb = tileEl.pool.querySelector('[data-party]'); pb.classList.toggle('on', !!S.party); pb.setAttribute('aria-pressed', String(!!S.party));
    set('climate', !!S.ac, S.ac ? `Kondisioner · ${S.temp}°C` : 'Sönülü', 'blue');
    tileEl.climate.querySelector('[data-tval]').textContent = S.temp + '°';
    set('music', !!S.music, S.music ? 'Qonaq otağı, mətbəx' : 'Sönülü');
    set('irr', !!S.irr, S.irr ? 'İşləyir' : 'Cədvəl: 06:30', 'blue');
    set('lock', !S.locked, S.locked ? 'Kilidli' : 'Açıq');
    tileEl.lock.querySelector('.ic').innerHTML = ic(S.locked ? 'lock' : 'unlock');
    set('gate', !!S.gate, S.gate ? 'Açıq' : 'Bağlı');
    set('armed', !!S.armed, S.alarm ? 'Həyəcan!' : S.armed ? 'Aktiv' : 'Sönülü', 'green');
    set('cams', false, '4 kamera · canlı');
    set('energy', false, calcKw().toFixed(1) + ' kVt indi');
  }

  let irrT = 0, gateT = 0;
  function toggle(id, fromUser = true) {
    if (fromUser) clearScene();
    if (id in S.L) {
      S.L[id] = S.L[id] > 0.05 ? 0 : 1;
      toast(`${lightLabel[id]}: ${S.L[id] ? 'yandı' : 'söndü'}`);
    } else if (id === 'all') {
      const any = Object.values(S.L).some(v => v > 0.05);
      Object.keys(S.L).forEach(k => S.L[k] = any ? 0 : 1); toast(any ? 'Bütün işıqlar söndü' : 'Bütün işıqlar yandı');
    } else if (id === 'tone') {
      const i = TONES.findIndex(t => t[0] === S.tone); S.tone = TONES[(i + 1) % TONES.length][0];
      toast('İşıq tonu: ' + TONES.find(t => t[0] === S.tone)[1]);
    } else if (id === 'blinds') {
      const anyOpen = Object.values(S.blinds).some(v => !v);
      Object.keys(S.blinds).forEach(k => S.blinds[k] = anyOpen ? 1 : 0);
      toast(anyOpen ? 'Jalüzlər bağlanır' : 'Jalüzlər açılır');
    } else if (id === 'pool') { S.pool = S.pool ? 0 : 1; if (!S.pool) S.party = 0; toast(`Hovuz işığı: ${S.pool ? 'yandı' : 'söndü'}`); }
    else if (id === 'climate') { S.ac = S.ac ? 0 : 1; toast(S.ac ? `Kondisioner işə düşdü · ${S.temp}°C` : 'Kondisioner söndü'); }
    else if (id === 'music') { S.music = S.music ? 0 : 1; toast(S.music ? 'Musiqi: qonaq otağı və mətbəx' : 'Musiqi dayandı'); }
    else if (id === 'irr' || id === 'irrigation') setIrr(!S.irr);
    else if (id === 'lock') { S.locked = S.locked ? 0 : 1; toast(S.locked ? 'Giriş qapısı kilidləndi' : 'Giriş qapısı açıldı'); }
    else if (id === 'gate') setGate(!S.gate);
    else if (id === 'armed') { S.armed = S.armed ? 0 : 1; if (!S.armed) S.alarm = 0; toast(S.armed ? 'Mühafizə aktivləşdi' : 'Mühafizə söndürüldü'); }
    else if (id === 'cams') { openCams(); return; }
    else if (id === 'energy') { openEnergy(); return; }
    apply();
  }
  function setIrr(on) {
    S.irr = on ? 1 : 0; clearTimeout(irrT);
    if (on) { toast('Suvarma başladı · 45 san.'); irrT = setTimeout(() => { S.irr = 0; apply(); toast('Suvarma başa çatdı'); }, 45000); }
    else toast('Suvarma dayandı');
  }
  function setGate(open) {
    S.gate = open ? 1 : 0; clearTimeout(gateT);
    if (open) { toast('Darvaza açılır · 60 san. sonra bağlanacaq'); showRec(3000); gateT = setTimeout(() => { S.gate = 0; apply(); toast('Darvaza avtomatik bağlandı'); }, 60000); }
    else toast('Darvaza bağlandı');
  }
  let recT = 0;
  const showRec = ms => { scene.classList.add('rec-on'); clearTimeout(recT); if (ms) recT = setTimeout(() => scene.classList.remove('rec-on'), ms); };

  tilesEl.addEventListener('click', e => {
    const tg = e.target.closest('[data-toggle]');
    if (tg) { toggle(tg.dataset.toggle); return; }
    if (e.target.closest('[data-party]')) {
      clearScene(); S.party = S.party ? 0 : 1; if (S.party) S.pool = 1;
      toast(S.party ? 'Hovuz: rəngli rejim' : 'Hovuz: ağ işıq'); apply(); return;
    }
    const tb = e.target.closest('[data-temp]');
    if (tb) { clearScene(); S.temp = Math.max(16, Math.min(30, S.temp + +tb.dataset.temp)); S.ac = 1; toast(`Temperatur: ${S.temp}°C`); apply(); }
  });
  tilesEl.addEventListener('input', e => {
    const r = e.target.closest('[data-dim]'); if (!r) return;
    clearScene(); S.L[r.dataset.dim] = +r.value / 100; apply();
  });
  timeBtn.addEventListener('click', () => {
    const order = ['dusk', 'night', 'dawn', 'day'];
    S.sky = order[(order.indexOf(S.sky) + 1) % 4]; S.liveClock = false;
    S.clock = { dusk: '19:15', night: '23:30', dawn: '07:00', day: '13:00' }[S.sky];
    toast(SKY[S.sky][1] + ' görünüşü'); apply();
  });

  /* ---------- ssenarilər ---------- */
  const scenesEl = $('#scenes');
  scenesEl.innerHTML = D.scenes.map(s => `<button class="scene-btn" data-s="${s.id}" aria-pressed="false"><span class="ic">${ic(s.icon)}</span><b>${esc(s.label)}</b><small>${esc(s.sub)}</small></button>`).join('');
  let timers = [];
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));
  function markScene(id) {
    $$('.scene-btn', scenesEl).forEach(b => { const on = b.dataset.s === id; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
  }
  function clearScene() {
    timers.forEach(clearTimeout); timers = [];
    if (S.alarm) { S.alarm = 0; scene.classList.remove('rec-on'); }
    markScene(null); stopDay(true);
  }
  const setAll = (v, ids = Object.keys(S.L)) => ids.forEach(k => S.L[k] = v);
  const setBlinds = v => Object.keys(S.blinds).forEach(k => S.blinds[k] = v);
  const SC = {
    arrive() {
      S.armed = 0; S.locked = 0; S.gate = 1; S.L.facade = 1; S.L.garden = 1; apply(); toast('Darvaza və qapı açıldı, mühafizə söndü');
      later(900, () => { S.L.living = 1; S.L.kitchen = .9; apply(); toast('Qonaq otağı və mətbəx işıqları yandı'); });
      later(1900, () => { setBlinds(0); S.ac = 1; S.temp = 22; apply(); toast('Jalüzlər açılır · iqlim 22°C'); });
      later(3100, () => { S.music = 1; S.L.family = .6; apply(); toast('Musiqi başladı. Xoş gəldiniz!'); });
      later(5200, () => { S.locked = 1; S.gate = 0; apply(); toast('Qapı və darvaza avtomatik bağlandı'); });
    },
    guests() {
      setAll(1); setBlinds(0); S.pool = 1; S.party = 1; S.music = 1; S.ac = 1; S.temp = 21; S.armed = 0; S.tone = 'warm'; apply();
      toast('Qonaq rejimi: bütün işıqlar, rəngli hovuz, musiqi');
    },
    cinema() {
      setAll(0, ['kitchen', 'master', 'family']); S.L.living = .25; S.L.facade = .4; S.L.garden = .3;
      S.blinds.living = 1; S.music = 0; S.party = 0; apply(); toast('Kino: işıq 25%, jalüz bağlı');
    },
    night() {
      setAll(0); S.L.master = .12; S.L.garden = .3; setBlinds(1); S.pool = 0; S.party = 0; S.music = 0;
      S.locked = 1; S.gate = 0; S.ac = 1; S.temp = 21; apply(); toast('Gecə rejimi: yataq işığı 12%, jalüzlər bağlı');
      later(2200, () => { S.armed = 1; apply(); toast('Qapılar kilidli, perimetr mühafizədədir'); });
    },
    dawn() {
      setAll(0); S.L.master = .15; setBlinds(1); S.pool = 0; S.party = 0; S.armed = 0; apply(); toast('Səhər ssenarisi başladı');
      later(900, () => { S.blinds.master = 0; S.blinds.family = 0; S.L.master = .4; apply(); toast('Yataq otağında jalüzlər açılır, işıq 40%'); });
      later(2200, () => { S.L.kitchen = .7; S.blinds.kitchen = 0; S.blinds.living = 0; S.ac = 1; S.temp = 23; apply(); toast('Mətbəx hazırdır · iqlim 23°C'); });
      later(3600, () => { S.music = 1; apply(); toast('Səhər musiqisi'); });
    },
    away() {
      setAll(0); setBlinds(1); S.pool = 0; S.party = 0; S.music = 0; S.ac = 0; S.locked = 1; apply(); toast('Bütün işıqlar və kondisioner söndü');
      later(1800, () => { S.armed = 1; apply(); toast('Mühafizə aktivdir. Bildirişlər telefonunuzda.'); });
    },
    water() {
      setAll(0); S.L.garden = .3; S.music = 0; S.party = 0; apply();
      setIrr(true);
    },
    leisure() {
      setAll(0); S.L.living = .35; S.L.kitchen = .3; setBlinds(0); S.pool = 1; S.party = 0; S.music = 1; S.ac = 1; S.temp = 23; S.armed = 0; S.locked = 1; apply();
      toast('Evdə istirahət: musiqi, yumşaq işıq, hovuz');
    },
    alarm() {
      S.armed = 1; S.locked = 1; S.gate = 0; setAll(0, ['living', 'kitchen', 'family', 'facade']); S.L.garden = .3; S.L.master = .1; S.music = 0; S.party = 0;
      apply(); toast('Ev mühafizə rejimindədir');
      later(1500, () => { showRec(); hsEl.gate.classList.add('warn'); toast('Darvazada hərəkət aşkarlandı', true); });
      later(3200, () => { S.alarm = 1; setAll(1, ['facade', 'garden']); apply(); toast('Siqnalizasiya: həyət işıqları yandı, sirena', true); });
      later(5200, () => toast('Sahibə bildiriş və kamera görüntüsü göndərildi'));
      later(7200, () => toast('Mühafizə qrupu çağırıldı'));
      later(10500, () => { S.alarm = 0; scene.classList.remove('rec-on'); apply(); toast('Hadisə bağlandı. Sistem mühafizə rejimindədir.'); });
      later(10600, () => markScene(null));
    }
  };
  function runScene(id, { scroll = false, keepDay = false } = {}) {
    if (!SC[id]) return;
    if (keepDay) { timers.forEach(clearTimeout); timers = []; if (S.alarm) { S.alarm = 0; scene.classList.remove('rec-on'); } }
    else clearScene();
    const sc = sceneById[id]; S.clock = sc.clock; S.sky = sc.sky; S.liveClock = false;
    markScene(id); SC[id]();
    if (scroll) stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: isPhone() ? 'start' : 'center' });
  }
  scenesEl.addEventListener('click', e => {
    const b = e.target.closest('[data-s]'); if (!b) return;
    runScene(b.dataset.s, { scroll: isPhone() });
  });

  let dragged = false;
  hsWrap.addEventListener('click', e => {
    const b = e.target.closest('[data-hs]'); if (!b || dragged) return;
    toggle(b.dataset.hs);
  });

  /* ---------- səs (WebAudio, yalnız istifadəçi açanda) ---------- */
  const Audio = (() => {
    let ac = null, master, musicG, irrG, sirenG, nextT = 0, step = 0, tick = 0;
    const chords = [[57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 65], [52, 55, 59, 62]];
    const hz = n => 440 * 2 ** ((n - 69) / 12);
    function init() {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
      ac = new C(); master = ac.createGain(); master.gain.value = .8; master.connect(ac.destination);
      musicG = ac.createGain(); musicG.gain.value = 0; musicG.connect(master);
      const len = ac.sampleRate * 2, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const noise = ac.createBufferSource(); noise.buffer = buf; noise.loop = true;
      const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 3200; bp.Q.value = .6;
      irrG = ac.createGain(); irrG.gain.value = 0; noise.connect(bp).connect(irrG).connect(master); noise.start();
      const siren = ac.createOscillator(); siren.type = 'sawtooth'; siren.frequency.value = 760;
      const lfo = ac.createOscillator(); lfo.frequency.value = .9; const lg = ac.createGain(); lg.gain.value = 230;
      lfo.connect(lg).connect(siren.frequency);
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
      sirenG = ac.createGain(); sirenG.gain.value = 0; siren.connect(lp).connect(sirenG).connect(master); siren.start(); lfo.start();
      return true;
    }
    function note(f, t, dur, vol, type = 'sine') {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .05); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g).connect(musicG); o.start(t); o.stop(t + dur + .05);
    }
    function sched() {
      if (!ac || !S.sound || !S.music || ac.state !== 'running') return;
      const now = ac.currentTime; if (nextT < now) nextT = now + .05;
      while (nextT < now + .6) {
        const ch = chords[Math.floor(step / 8) % 4];
        if (step % 8 === 0) ch.forEach((n, i) => note(hz(n), nextT + i * .03, 3.2, .05));
        const ar = [0, 2, 1, 3, 2, 1, 3, 0][step % 8]; note(hz(ch[ar] + 12), nextT, .9, .035, 'triangle');
        nextT += .42; step++;
      }
    }
    function update() {
      if (!ac) return;
      const t = ac.currentTime, on = S.sound ? 1 : 0;
      musicG.gain.setTargetAtTime(on && S.music ? 1 : 0, t, .25);
      irrG.gain.setTargetAtTime(on && S.irr ? .05 : 0, t, .3);
      sirenG.gain.setTargetAtTime(on && S.alarm ? .045 : 0, t, .08);
      clearInterval(tick); if (on && S.music) { sched(); tick = setInterval(sched, 200); }
    }
    return {
      toggle() {
        if (!ac && !init()) { toast('Bu brauzer səsi dəstəkləmir'); return; }
        S.sound = S.sound ? 0 : 1; if (ac.state === 'suspended') ac.resume();
        if (S.sound && !S.music) S.music = 1;
        apply(); toast(S.sound ? 'Səs açıldı' : 'Səs bağlandı');
      },
      update,
      pause() { if (ac && ac.state === 'running') ac.suspend(); },
      resume() { if (ac && S.sound) ac.resume(); }
    };
  })();
  document.addEventListener('visibilitychange', () => {
    document.hidden ? Audio.pause() : Audio.resume();
    if (LIVE && LIVE.ok) LIVE.setVisible(stageVisible && !document.hidden);
  });

  /* ---------- alətlər ---------- */
  const soundBtn = $('#soundBtn');
  $('.tools').addEventListener('click', e => {
    const b = e.target.closest('[data-tool]'); if (!b) return;
    const t = b.dataset.tool;
    if (t === 'sound') { Audio.toggle(); soundBtn.setAttribute('aria-pressed', String(!!S.sound)); soundBtn.querySelector('svg').outerHTML = ic(S.sound ? 'volume' : 'mute'); }
    if (t === 'cams') openCams();
    if (t === 'views') openViews();
    if (t === 'log') openLog();
    if (t === 'voice') openVoice();
  });

  let camTick = 0;
  function openCams() {
    const nightCam = S.sky === 'night';
    const html = `<div class="cams">${D.cameras.map(([k, n]) => `<div class="cam${nightCam ? ' night' : ''}"><img src="img/v/${k}.webp" alt="${esc(n)}" loading="lazy" decoding="async"><span class="lbl">${esc(n)}</span><span class="rec">REC</span><span class="ts" data-ts></span></div>`).join('')}</div>
      <div class="cam-acts"><button class="btn btn-ghost btn-sm" data-cam="gate">${ic('gate')}${S.gate ? 'Darvazanı bağla' : 'Darvazanı aç'}</button><button class="btn btn-ghost btn-sm" data-cam="lock">${ic(S.locked ? 'unlock' : 'lock')}${S.locked ? 'Qapını aç' : 'Qapını kilidlə'}</button><button class="btn btn-ghost btn-sm" data-cam="arm">${ic('shield')}${S.armed ? 'Mühafizəni söndür' : 'Mühafizəyə al'}</button></div>
      <p class="fine">${nightCam ? 'Gecə görüntüsü (İQ rejimi). ' : ''}Görüntülər 3D modeldəndir — real sistemdə canlı video telefona gəlir.</p>`;
    openModal('Kameralar · canlı', html, () => clearInterval(camTick));
    const upd = () => { const d = new Date(); const p = n => String(n).padStart(2, '0'); const s = `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`; $$('[data-ts]', mBody).forEach(e => e.textContent = s); };
    upd(); clearInterval(camTick); camTick = setInterval(upd, 1000);
  }
  mBody.addEventListener('click', e => {
    const c = e.target.closest('[data-cam]');
    if (c) {
      const k = c.dataset.cam; clearScene();
      if (k === 'gate') setGate(!S.gate);
      if (k === 'lock') { S.locked = S.locked ? 0 : 1; toast(S.locked ? 'Giriş qapısı kilidləndi' : 'Giriş qapısı açıldı'); }
      if (k === 'arm') { S.armed = S.armed ? 0 : 1; toast(S.armed ? 'Mühafizə aktivləşdi' : 'Mühafizə söndürüldü'); }
      apply(); openCams(); return;
    }
    const v = e.target.closest('[data-view]'); if (v) { showView(+v.dataset.view); return; }
    const vb = e.target.closest('[data-vnav]'); if (vb) { showView((curView + +vb.dataset.vnav + D.views.length) % D.views.length); return; }
    if (e.target.closest('[data-vback]')) { openViews(); return; }
    const vc = e.target.closest('[data-voice]'); if (vc) { doVoice(+vc.dataset.voice); return; }
    if (e.target.closest('[data-eco]')) { clearScene(); Object.keys(S.L).forEach(k => S.L[k] = Math.min(S.L[k], .5)); S.temp = 25; S.party = 0; toast('Qənaət rejimi: işıq ≤50%, iqlim 25°C'); apply(); openEnergy(); }
  });

  let curView = 0;
  function openViews() {
    const html = `<a class="v3d" href="model/" target="_blank" rel="noopener"><span class="ic">${ic('cube')}</span><div><b>Tam 3D model</b><small>Kompüter üçün · ~12 MB · siçanla 360° fırladın</small></div>${ic('arrow')}</a>
      <div class="views">${D.views.map(([k, n], i) => `<button class="vthumb" data-view="${i}"><img src="img/vt/${k}.webp" alt="" loading="lazy" decoding="async" width="320" height="180"><span>${esc(n)}</span></button>`).join('')}</div>`;
    openModal('3D görünüşlər', html);
  }
  function showView(i) {
    curView = i; const [k, n] = D.views[i];
    mTitle.textContent = n;
    mBody.innerHTML = `<div class="viewer"><img src="img/v/${k}.webp" alt="${esc(n)}" decoding="async"><button class="round vp" data-vnav="-1" aria-label="Əvvəlki">${ic('prev')}</button><button class="round vn" data-vnav="1" aria-label="Növbəti">${ic('next')}</button></div>
      <div class="viewer-cap"><button class="link" data-vback>← Bütün görünüşlər</button><span class="fine" style="margin:0">${i + 1} / ${D.views.length}</span></div>`;
    const nx = D.views[(i + 1) % D.views.length][0]; new Image().src = `img/v/${nx}.webp`;
  }
  let swX = null;
  mBody.addEventListener('touchstart', e => { swX = e.target.closest('.viewer') ? e.touches[0].clientX : null; }, { passive: true });
  mBody.addEventListener('touchend', e => { if (swX === null) return; const dx = e.changedTouches[0].clientX - swX; swX = null; if (Math.abs(dx) > 40) showView((curView + (dx < 0 ? 1 : -1) + D.views.length) % D.views.length); });

  function openLog() {
    unread = 0; logCount.hidden = true;
    openModal('Bildirişlər', LOG.length ? `<ul class="log">${LOG.map(([t, m, b]) => `<li class="${b ? 'bad' : ''}"><time>${t}</time><span>${esc(m)}</span></li>`).join('')}</ul>` : '<p class="sec-sub">Hələ bildiriş yoxdur. Ssenari seçin və ya cihazı yandırın.</p>');
  }
  function openEnergy() {
    const parts = kwParts(), tot = calcKw(), mx = Math.max(...parts.map(p => p[1]), .5);
    openModal('Enerji istehlakı', `<div class="e-total"><strong>${tot.toFixed(2)}</strong><span class="sec-sub">kVt indi · təxmini ${(tot * 24 * .1).toFixed(2)} AZN/gün</span></div>
      <div class="bars">${parts.map(([n, v]) => `<div class="bar"><span>${esc(n)}</span><span class="t"><i style="width:${(v / mx * 100).toFixed(1)}%"></i></span><b>${v.toFixed(2)}</b></div>`).join('')}</div>
      <div class="cam-acts"><button class="btn btn-primary btn-sm" data-eco>${ic('eco')}Qənaət rejimi</button></div><p class="fine">Simulyasiya. Real sistemdə sayğac məlumatı istifadə olunur (tarif 0,10 AZN/kVt·saat götürülüb).</p>`);
  }
  const VOICE = {
    allOn: () => { setAll(1); toast('Bütün işıqlar yandı'); }, allOff: () => { setAll(0); toast('Bütün işıqlar söndü'); },
    cinema: () => runScene('cinema'), party: () => { S.pool = 1; S.party = 1; toast('Hovuz: rəngli rejim'); },
    blindsClose: () => { setBlinds(1); toast('Jalüzlər bağlanır'); }, blindsOpen: () => { setBlinds(0); toast('Jalüzlər açılır'); },
    temp22: () => { S.ac = 1; S.temp = 22; toast('İqlim: 22°C'); }, water: () => setIrr(true),
    arm: () => { S.armed = 1; S.locked = 1; toast('Mühafizə aktivləşdi, qapı kilidləndi'); }, musicOn: () => { S.music = 1; toast('Musiqi başladı'); },
    night: () => runScene('night'), gateOpen: () => setGate(true)
  };
  function openVoice() {
    openModal('Səslə idarə', `<div class="mic"><span class="ic">${ic('mic')}</span><p>Lux paketdə evi səslə idarə edə bilərsiniz. Əmri seçin — villada icra olunacaq.</p></div>
      <div class="chips">${D.voice.map(([t], i) => `<button data-voice="${i}">"${esc(t)}"</button>`).join('')}</div>`);
  }
  function doVoice(i) {
    const [t, k] = D.voice[i]; closeModal();
    if (!['cinema', 'night'].includes(k)) clearScene();
    toast(`🎙 "${t}"`);
    setTimeout(() => { VOICE[k](); apply(); }, 900);
    if (isPhone()) stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---------- telefonda üfüqi sürüşdürmə ---------- */
  let panX = 0, minX = 0, canPan = false;
  const hint = $('#swipeHint');
  const layout = () => {
    const vw = viewport.clientWidth, sw = scene.offsetWidth;
    canPan = sw > vw + 2; minX = Math.min(0, vw - sw);
    if (!canPan) { panX = 0; scene.style.transform = ''; hint.classList.add('gone'); }
    else { if (!layout.done) panX = (vw - sw) * 0.5; panX = Math.max(minX, Math.min(0, panX)); scene.style.transform = `translate3d(${panX}px,0,0)`; layout.done = true; }
    fxResize();
    if (LIVE && LIVE.ok) LIVE.resize();
  };
  let px0 = 0, py0 = 0, pan0 = 0, active = false, horiz = null, vx = 0, lastX = 0, lastT = 0, inertia = 0;
  viewport.addEventListener('pointerdown', e => {
    if (!canPan || e.pointerType === 'mouse' && e.button !== 0) return;
    cancelAnimationFrame(inertia);
    active = true; horiz = null; dragged = false; px0 = lastX = e.clientX; py0 = e.clientY; pan0 = panX; lastT = performance.now(); vx = 0;
  });
  viewport.addEventListener('pointermove', e => {
    if (!active) return;
    const dx = e.clientX - px0, dy = e.clientY - py0;
    if (horiz === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      horiz = Math.abs(dx) > Math.abs(dy);
      if (horiz) { dragged = true; try { viewport.setPointerCapture(e.pointerId); } catch (_) {} hint.classList.add('gone'); }
    }
    if (!horiz) return;
    const now = performance.now(); vx = (e.clientX - lastX) / Math.max(1, now - lastT); lastX = e.clientX; lastT = now;
    panX = Math.max(minX, Math.min(0, pan0 + dx));
    scene.style.transform = `translate3d(${panX}px,0,0)`;
  });
  const end = () => {
    if (!active) return; active = false;
    if (horiz && !reduce) {
      let v = vx * 16;
      const stepI = () => { v *= .92; panX = Math.max(minX, Math.min(0, panX + v)); scene.style.transform = `translate3d(${panX}px,0,0)`; if (Math.abs(v) > .3) inertia = requestAnimationFrame(stepI); };
      inertia = requestAnimationFrame(stepI);
    }
    setTimeout(() => { dragged = false; }, 60);
  };
  viewport.addEventListener('pointerup', end);
  viewport.addEventListener('pointercancel', () => { active = false; dragged = false; });
  setTimeout(() => hint.classList.add('gone'), 5000);

  /* ---------- suvarma effekti ---------- */
  const fx = $('#fx'), ctx = fx.getContext('2d');
  let fxRun = false, fxRaf = 0, parts = [], fxScale = 1, stageVisible = true, tPrev = 0;
  function fxResize() {
    const r = scene.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    fx.width = Math.max(1, Math.round(r.width * dpr)); fx.height = Math.max(1, Math.round(r.height * dpr));
    fxScale = fx.width / D.img.w;
  }
  function fxStart() { if (fxRun) return; fxRun = true; tPrev = performance.now(); if (stageVisible) fxRaf = requestAnimationFrame(fxLoop); }
  function fxStop() { if (!fxRun) return; fxRun = false; cancelAnimationFrame(fxRaf); parts = []; ctx.clearRect(0, 0, fx.width, fx.height); }
  function fxLoop(t) {
    if (!fxRun || !stageVisible) return;
    const dt = Math.min(0.05, (t - tPrev) / 1000); tPrev = t;
    const s = fxScale, g = 520;
    D.sprinklers.forEach(([x, y], i) => {
      const sweep = Math.sin(t / 900 + i * 1.7);
      for (let k = 0; k < 4; k++) {
        if (parts.length > 700) break;
        const ang = -Math.PI / 2 + sweep * 0.9 + (Math.random() - .5) * .35;
        const sp = 150 + Math.random() * 70;
        parts.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp * .78, life: 0, max: .75 + Math.random() * .35 });
      }
    });
    ctx.clearRect(0, 0, fx.width, fx.height);
    ctx.globalCompositeOperation = 'lighter';
    const alive = [];
    for (const p of parts) {
      p.life += dt; if (p.life > p.max) continue;
      p.vy += g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      const a = Math.sin(Math.PI * p.life / p.max) * .55;
      ctx.fillStyle = `rgba(200,235,255,${a.toFixed(3)})`;
      ctx.fillRect(p.x * s, p.y * s, 2.2 * s + .6, 2.2 * s + .6);
      alive.push(p);
    }
    parts = alive;
    D.sprinklers.forEach(([x, y]) => {
      const gr = ctx.createRadialGradient(x * s, (y - 18) * s, 0, x * s, (y - 18) * s, 46 * s);
      gr.addColorStop(0, 'rgba(190,230,255,.18)'); gr.addColorStop(1, 'rgba(190,230,255,0)');
      ctx.fillStyle = gr; ctx.fillRect((x - 46) * s, (y - 64) * s, 92 * s, 92 * s);
    });
    ctx.globalCompositeOperation = 'source-over';
    fxRaf = requestAnimationFrame(fxLoop);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => {
      stageVisible = es[0].isIntersecting;
      if (LIVE && LIVE.ok) LIVE.setVisible(stageVisible && !document.hidden);
      if (stageVisible && fxRun) { tPrev = performance.now(); cancelAnimationFrame(fxRaf); fxRaf = requestAnimationFrame(fxLoop); }
    }).observe(stage);
  }
  let rzT = 0;
  addEventListener('resize', () => { clearTimeout(rzT); rzT = setTimeout(layout, 120); });

  /* ---------- 4D ssenarilər ---------- */
  const tabs = $('#storyTabs'), player = $('#player'), plA = $('#plA'), plB = $('#plB'), bars = $('#plBars');
  const plText = $('#plText'), plTime = $('#plTime'), plPlay = $('#plPlay');
  const keys = Object.keys(D.stories);
  tabs.innerHTML = keys.map((k, i) => {
    const s = D.stories[k];
    return `<button class="st-tab" role="tab" aria-selected="${i === 0}" data-story="${k}"><img src="${s.cover}" alt="" loading="lazy" decoding="async" width="76" height="52"><span><b>${esc(s.title)}</b><small>${esc(s.sub)} · ${s.frames.length} kadr</small></span></button>`;
  }).join('');
  let cur = keys[0], idx = 0, playing = true, userPaused = false, inView = false, front = plA, plT = 0, seq = 0, storyInit = false;
  const DUR = 4200;
  const frameSrc = (k, n) => `img/s/${k}-${n}.webp`;
  const preload = (k, i) => { const f = D.stories[k].frames[i]; if (f) { const im = new Image(); im.src = frameSrc(k, f[0]); } };
  let remain = DUR, started = 0;
  const chaptersEl = $('#chapters');
  function chapterMark() {
    $$('[data-ch]', chaptersEl).forEach((b, j) => {
      const f = +b.dataset.ch, nx = D.chapters[j + 1] ? D.chapters[j + 1][2] : 99;
      b.classList.toggle('on', cur === 'security' && idx >= f && idx < nx);
    });
  }
  function showFrame(i) {
    const st = D.stories[cur], f = st.frames[i]; if (!f) return;
    idx = i; const my = ++seq;
    const back = front === plA ? plB : plA;
    back.alt = f[2];
    const go = () => {
      if (my !== seq) return;
      back.classList.add('on'); front.classList.remove('on'); front = back;
      plTime.textContent = f[1]; plText.textContent = f[2];
      [...bars.children].forEach((b, j) => { b.className = j < i ? 'done' : j === i ? 'cur' : ''; const inner = b.firstChild; inner.style.animation = 'none'; void inner.offsetWidth; inner.style.animation = ''; });
      chapterMark();
      schedule();
      preload(cur, i + 1); preload(cur, i + 2);
    };
    back.src = frameSrc(cur, f[0]);
    (back.decode ? back.decode() : Promise.resolve()).then(go, go);
  }
  function schedule() { clearTimeout(plT); remain = DUR; started = performance.now(); if (playing && inView) plT = setTimeout(next, remain); }
  function next() { const n = D.stories[cur].frames.length; showFrame((idx + 1) % n); }
  function prev() { const n = D.stories[cur].frames.length; showFrame((idx - 1 + n) % n); }
  function setPlaying(p) {
    playing = p; player.classList.toggle('paused', !p || !inView);
    plPlay.innerHTML = ic(p ? 'pause' : 'play'); plPlay.setAttribute('aria-label', p ? 'Fasilə' : 'Oynat');
    clearTimeout(plT);
    if (p && inView) { started = performance.now(); plT = setTimeout(next, remain); }
  }
  const pauseNow = () => { if (playing && inView) remain = Math.max(300, remain - (performance.now() - started)); };
  function selectStory(k, at = 0) {
    cur = k; storyInit = true;
    $$('.st-tab', tabs).forEach(b => b.setAttribute('aria-selected', String(b.dataset.story === k)));
    bars.innerHTML = D.stories[k].frames.map(() => '<span><i></i></span>').join('');
    bars.style.setProperty('--dur', DUR + 'ms');
    showFrame(at);
    const t = $(`[data-story="${k}"]`, tabs); if (t && tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: t.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' });
  }
  tabs.addEventListener('click', e => { const b = e.target.closest('[data-story]'); if (b) { userPaused = false; setPlaying(true); selectStory(b.dataset.story); } });
  $('#plNext').addEventListener('click', next); $('#plFwd').addEventListener('click', next);
  $('#plPrev').addEventListener('click', prev); $('#plBack').addEventListener('click', prev);
  plPlay.addEventListener('click', () => { if (playing) { pauseNow(); userPaused = true; setPlaying(false); } else { userPaused = false; setPlaying(true); } });
  const startStories = () => { if (!storyInit) selectStory(cur); };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => {
      const vis = es[0].isIntersecting;
      if (vis) startStories();
      if (vis === inView) return;
      if (!vis) pauseNow();
      inView = vis; setPlaying(!userPaused);
    }, { rootMargin: '200px 0px', threshold: 0 }).observe(player);
  } else { inView = true; startStories(); }
  document.addEventListener('visibilitychange', () => { if (document.hidden) { pauseNow(); inView = false; setPlaying(playing); } });

  chaptersEl.innerHTML = D.chapters.map(([i, t, f]) => `<button data-ch="${f}">${ic(i)}${esc(t)}</button>`).join('');
  chaptersEl.addEventListener('click', e => {
    const b = e.target.closest('[data-ch]'); if (!b) return;
    userPaused = false; setPlaying(true);
    if (cur !== 'security') selectStory('security', +b.dataset.ch); else showFrame(+b.dataset.ch);
    player.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  });
  const instantIds = ['dawn', 'away', 'water', 'arrive', 'leisure', 'cinema', 'guests', 'night'];
  $('#instant').innerHTML = instantIds.map(id => `<button data-inst="${id}">${ic(sceneById[id].icon)}${esc(sceneById[id].label)}</button>`).join('');
  $('#instant').addEventListener('click', e => { const b = e.target.closest('[data-inst]'); if (b) runScene(b.dataset.inst, { scroll: true }); });

  /* ---------- həftəlik plan ---------- */
  const KEY = 'ss-weekly-plan-v2';
  const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const defaults = () => D.days.map((_, d) => D.planDefault(d).map(([t, id]) => ({ t, id })));
  const valid = p => Array.isArray(p) && p.length === 7 && p.every(day => Array.isArray(day) && day.every(e => e && /^\d\d:\d\d$/.test(e.t) && sceneById[e.id] && e.id !== 'alarm'));
  let plan = defaults();
  try { const sv = JSON.parse(localStorage.getItem(KEY)); if (valid(sv)) plan = sv; } catch (_) {}
  const savePlan = () => { plan.forEach(d => d.sort((a, b) => toMin(a.t) - toMin(b.t))); try { localStorage.setItem(KEY, JSON.stringify(plan)); return true; } catch (_) { return false; } };
  const today = (new Date().getDay() + 6) % 7;
  let day = today, playingIdx = -1;
  const daysEl = $('#days'), eventsEl = $('#events'), planMsg = $('#planMsg');
  function renderDays() {
    daysEl.innerHTML = D.days.map((n, i) => `<button role="tab" aria-selected="${i === day}" data-day="${i}">${esc(n)}${i === today ? '<small>bu gün</small>' : ''}</button>`).join('');
  }
  function renderEvents() {
    const list = plan[day];
    eventsEl.innerHTML = list.length ? list.map((e, i) => {
      const sc = sceneById[e.id];
      return `<div class="ev${i === playingIdx ? ' now' : ''}"><time>${e.t}</time><span class="ic">${ic(sc.icon)}</span><div><b>${esc(sc.label)}</b><small>${esc(sc.desc)}</small></div>
        <div class="ev-acts"><button data-ev-play="${i}" aria-label="${esc(sc.label)} — villada göstər">${ic('play')}</button><button data-ev-edit="${i}" aria-label="Redaktə et">${ic('pen')}</button><button data-ev-del="${i}" aria-label="Sil">${ic('trash')}</button></div></div>`;
    }).join('') : '<div class="ev-empty">Bu gün üçün hadisə yoxdur. "Hadisə əlavə et" düyməsini basın.</div>';
  }
  const playDayBtn = $('#playDay'); let dayTimers = [], dayRunning = false;
  function stopDay(silent) {
    if (!dayRunning) return;
    dayTimers.forEach(clearTimeout); dayTimers = []; dayRunning = false; playingIdx = -1;
    playDayBtn.innerHTML = ic('play') + 'Günü villada oynat'; renderEvents();
    if (!silent) toast('Gün simulyasiyası dayandı');
  }
  daysEl.addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (!b) return; stopDay(true); day = +b.dataset.day; renderDays(); renderEvents(); });
  eventsEl.addEventListener('click', e => {
    const p = e.target.closest('[data-ev-play]'), ed = e.target.closest('[data-ev-edit]'), del = e.target.closest('[data-ev-del]');
    if (p) { const ev = plan[day][+p.dataset.evPlay]; runScene(ev.id, { scroll: true }); S.clock = ev.t; apply(); }
    if (ed) eventForm(+ed.dataset.evEdit);
    if (del) { stopDay(true); const ev = plan[day].splice(+del.dataset.evDel, 1)[0]; savePlan(); renderEvents(); planMsg.textContent = `${ev.t} · ${sceneById[ev.id].label} silindi.`; }
  });
  function eventForm(i = -1) {
    stopDay(true);
    const ev = i >= 0 ? plan[day][i] : { t: '20:00', id: 'arrive' };
    const opts = D.scenes.filter(s => s.id !== 'alarm').map(s => `<option value="${s.id}"${s.id === ev.id ? ' selected' : ''}>${esc(s.label)}</option>`).join('');
    openModal(i >= 0 ? 'Hadisəni redaktə et' : 'Hadisə əlavə et', `<form class="fgrid" id="evForm">
      <label>Vaxt<input type="time" name="t" value="${ev.t}" required></label>
      <label>Ssenari<select name="id">${opts}</select></label>
      <label>Gün<select name="scope"><option value="day">${esc(D.days[day])}</option><option value="work">İş günləri (B.e – Cümə)</option><option value="weekend">Həftə sonu</option><option value="all">Hər gün</option></select></label>
      <div class="f-acts"><button type="button" class="btn btn-ghost btn-sm" data-close>Ləğv et</button><button class="btn btn-primary btn-sm" type="submit">Yadda saxla</button></div></form>`);
    $('#evForm').addEventListener('submit', e => {
      e.preventDefault();
      const f = new FormData(e.target), t = String(f.get('t') || '').slice(0, 5), id = String(f.get('id')), scope = f.get('scope');
      if (!/^\d\d:\d\d$/.test(t) || !sceneById[id]) return;
      if (i >= 0) plan[day].splice(i, 1);
      const targets = scope === 'work' ? [0, 1, 2, 3, 4] : scope === 'weekend' ? [5, 6] : scope === 'all' ? [0, 1, 2, 3, 4, 5, 6] : [day];
      targets.forEach(d => { plan[d] = plan[d].filter(x => x.t !== t); plan[d].push({ t, id }); });
      const ok = savePlan(); closeModal(); renderEvents();
      planMsg.textContent = ok ? `${t} · ${sceneById[id].label} yadda saxlanıldı.` : 'Brauzer yaddaşı bağlıdır — dəyişiklik yalnız bu səhifədə qalacaq.';
    });
  }
  $('#addEvent').addEventListener('click', () => eventForm(-1));
  $('#planRestore').addEventListener('click', () => {
    openModal('İlkin plana qayıt', `<p class="sec-sub" style="max-width:none">Yeddi gün üçün fərdi vaxtlar ilkin cədvəllə əvəzlənəcək.</p>
      <div class="f-acts"><button class="btn btn-ghost btn-sm" data-close>Geri</button><button class="btn btn-danger btn-sm" id="doRestore">İlkin planı bərpa et</button></div>`);
    $('#doRestore').addEventListener('click', () => { stopDay(true); plan = defaults(); savePlan(); closeModal(); renderEvents(); planMsg.textContent = 'İlkin plan bərpa olundu.'; });
  });
  playDayBtn.addEventListener('click', () => {
    if (dayRunning) { stopDay(); return; }
    const list = plan[day].slice(); if (!list.length) return;
    clearScene(); dayRunning = true;
    playDayBtn.innerHTML = ic('pause') + 'Dayandır';
    stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: isPhone() ? 'start' : 'center' });
    list.forEach((ev, i) => dayTimers.push(setTimeout(() => {
      playingIdx = i; renderEvents();
      runScene(ev.id, { keepDay: true }); S.clock = ev.t; apply();
      toast(`${D.daysShort[day]} ${ev.t} · ${sceneById[ev.id].label}`);
    }, 600 + i * 6500)));
    dayTimers.push(setTimeout(() => { stopDay(true); toast('Gün başa çatdı'); }, 600 + list.length * 6500));
  });
  renderDays(); renderEvents();

  // real Bakı vaxtı: canlı nişan və səma
  const bakuFmt = (() => { try { return new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Baku', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); } catch (_) { return null; } })();
  const bakuNow = () => { if (bakuFmt) return bakuFmt.format(new Date()).replace(/^24/, '00'); const d = new Date(Date.now() + (4 * 60 + new Date().getTimezoneOffset()) * 60000); const p = n => String(n).padStart(2, '0'); return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`; };
  const skyFor = hr => hr < 6 ? 'night' : hr < 9 ? 'dawn' : hr < 17 ? 'day' : hr < 20 ? 'dusk' : 'night';
  const liveClockEl = $('#liveClock');
  S.liveClock = true;
  { const now = bakuNow(); S.clock = now.slice(0, 5); S.sky = skyFor(+now.slice(0, 2)); if (S.sky === 'day') { S.L.garden = 0; S.L.facade = 0; } }
  let lastMin = '';
  const tickLive = () => {
    const now = bakuNow(); liveClockEl.textContent = now;
    const m = now.slice(0, 5);
    if (S.liveClock && m !== lastMin) { lastMin = m; const sk = skyFor(+m.slice(0, 2)); const changed = sk !== S.sky; S.clock = m; S.sky = sk; if (changed || ready) apply(); }
  };
  tickLive(); setInterval(tickLive, 1000);
  layout(); apply(); unread = 0; LOG.length = 0; logCount.hidden = true;

  /* ---------- mərtəbə planı ---------- */
  const planImg = $('#planImg'), planHs = $('#planHs'), planInfo = $('#planInfo');
  let floor = 'ground', sel = 0;
  function renderPlan() {
    const pts = D.plan[floor];
    planHs.innerHTML = pts.map((p, i) => `<button class="phs${i === sel ? ' sel' : ''}" data-p="${i}" style="left:${pct(p.x, 1056)};top:${pct(p.y, 594)}" aria-label="${esc(p.t)}">${i + 1}</button>`).join('');
    const p = pts[sel];
    planInfo.innerHTML = `<span class="num">${sel + 1}</span><h3>${esc(p.t)}</h3><ul class="plan-list">${p.d.map(x => `<li>${ic('check')}<span>${esc(x)}</span></li>`).join('')}</ul>
      <div class="plan-nav">${pts.map((q, i) => `<button data-p="${i}" class="${i === sel ? 'sel' : ''}">${esc(q.t)}</button>`).join('')}</div>`;
  }
  const pickPlan = e => { const b = e.target.closest('[data-p]'); if (b) { sel = +b.dataset.p; renderPlan(); } };
  planHs.addEventListener('click', pickPlan); planInfo.addEventListener('click', pickPlan);
  $$('[data-floor]').forEach(b => b.addEventListener('click', () => {
    if (floor === b.dataset.floor) return;
    floor = b.dataset.floor; sel = 0;
    $$('[data-floor]').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    planImg.style.opacity = .3;
    planImg.onload = () => { planImg.style.opacity = 1; };
    planImg.src = `img/plan-${floor}.webp`;
    planImg.alt = `Villanın ${floor === 'ground' ? '1-ci' : '2-ci'} mərtəbəsinin 3D planı`;
    renderPlan();
  }));
  renderPlan();

  /* ---------- xidmətlər, paketlər, layihələr ---------- */
  $('#systems').innerHTML = D.systems.map(([i, t, d]) => `<div class="sys">${ic(i)}<b>${esc(t)}</b><small>${esc(d)}</small></div>`).join('');
  $('#services').innerHTML = D.services.map(([i, t, d]) => `<article class="svc"><span class="ic">${ic(i)}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('');
  $('#packs').innerHTML = D.packs.map(p => `<article class="pk${p.hot ? ' hot' : ''}"><span class="tag">${esc(p.tag)}</span><span class="ic">${ic(p.icon)}</span><h3>${esc(p.id)}</h3>
    <ul class="pk-list">${p.items.map(x => `<li>${ic('check')}<span>${esc(x)}</span></li>`).join('')}</ul>
    <a class="btn ${p.hot ? 'btn-primary' : 'btn-ghost'} btn-block" href="${wa(`Salam! "${p.id}" paketi üzrə qiymət almaq istəyirəm.`)}" target="_blank" rel="noopener">Qiymət al</a></article>`).join('');
  $('#projects').innerHTML = D.projects.map(([n, c]) => `<div class="prj"><small>${esc(c)}</small><b>${esc(n)}</b></div>`).join('');
  $('#steps').innerHTML = D.steps.map(([t, d]) => `<li><b>${esc(t)}</b><p>${esc(d)}</p></li>`).join('');
  $('#faq').innerHTML = D.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');

  /* ---------- paket testi ---------- */
  const qMain = $('#quizMain'), qSteps = $('#quizSteps');
  let qi = 0; const ans = { need: [] };
  qSteps.innerHTML = D.quiz.map(() => '<span></span>').join('') + '<span></span>';
  const qLabel = (key, v) => D.quiz.find(q => q.key === key).opts.find(o => o[0] === v)?.[1] || '';
  function renderQuiz() {
    [...qSteps.children].forEach((s, i) => s.classList.toggle('on', i <= qi));
    if (qi >= D.quiz.length) return renderResult();
    const q = D.quiz[qi];
    qMain.innerHTML = `<p class="q-title">${qi + 1}/${D.quiz.length} · ${esc(q.q)}${q.multi ? ' <small style="color:var(--dim);font-weight:500">(bir neçəsini seçə bilərsiniz)</small>' : ''}</p>
      <div class="q-opts">${q.opts.map(([v, t, i]) => {
        const on = q.multi ? ans.need.includes(v) : ans[q.key] === v;
        return `<button class="q-opt" data-v="${v}" aria-pressed="${on}">${i ? ic(i) : ''}<span>${esc(t)}</span></button>`;
      }).join('')}</div>
      <div class="q-foot">${qi > 0 ? '<button class="q-back" data-back>← Geri</button>' : '<span></span>'}${q.multi ? `<button class="btn btn-primary" data-done ${ans.need.length ? '' : 'disabled style="opacity:.5"'}>Nəticəni gör</button>` : ''}</div>`;
  }
  function recommend() {
    const n = ans.need, t = ans.type, a = ans.area;
    if (t === 'farm') return { name: 'Ağıllı ferma', why: 'Suvarma, istixana iqlimi, torpaq sensorları və uzaqdan idarəetmə.', pack: null };
    if (t === 'biz') return { name: 'Bina idarəetmə (BMS)', why: 'Mərkəzi monitorinq, enerji nəzarəti və avtomatlaşdırma.' + (n.includes('security') ? ' Üstəlik: Təhlükəsizlik paketi.' : ''), pack: null };
    let p;
    if (n.length === 1 && n[0] === 'security') p = 'Təhlükəsizlik';
    else if (n.includes('audio') || n.includes('outdoor') || a === 'xl' || (t === 'villa' && a === 'l')) p = 'Lux';
    else if (n.includes('climate') || a === 'l') p = 'Premium';
    else p = 'Standart';
    const pk = D.packs.find(x => x.id === p);
    const extra = n.includes('security') && p !== 'Təhlükəsizlik' ? ' + Təhlükəsizlik' : '';
    return { name: p + extra, why: pk.items.slice(p === 'Standart' || p === 'Təhlükəsizlik' ? 0 : 1, 4).join(' · '), pack: p };
  }
  function renderResult() {
    const r = recommend();
    const needs = ans.need.map(v => qLabel('need', v)).join(', ');
    const msg = `Salam! Sayt üzərindən test etdim.\nObyekt: ${qLabel('type', ans.type)}\nSahə: ${qLabel('area', ans.area)}\nVacib olanlar: ${needs}\nTövsiyə: ${r.name}\nTexniki təklif almaq istəyirəm.`;
    qMain.innerHTML = `<div class="q-res"><span class="badge">Tövsiyəmiz</span><h3>${esc(r.name)}</h3><p class="why">${esc(r.why)}</p>
      <p class="fine" style="margin:0">${esc(qLabel('type', ans.type))} · ${esc(qLabel('area', ans.area))} · ${esc(needs)}</p>
      <div class="acts"><a class="btn btn-primary" href="${wa(msg)}" target="_blank" rel="noopener">${ic('wa')}WhatsApp-da təklif al</a>
      ${r.pack ? '<a class="btn btn-ghost" href="#paket">Paketə bax</a>' : ''}<button class="btn btn-ghost" data-restart>Yenidən</button></div></div>`;
  }
  qMain.addEventListener('click', e => {
    const q = D.quiz[qi];
    if (e.target.closest('[data-back]')) { qi = Math.max(0, qi - 1); return renderQuiz(); }
    if (e.target.closest('[data-restart]')) { qi = 0; ans.need = []; delete ans.type; delete ans.area; return renderQuiz(); }
    if (e.target.closest('[data-done]')) { if (ans.need.length) { qi++; renderQuiz(); } return; }
    const o = e.target.closest('[data-v]'); if (!o || !q) return;
    if (q.multi) { const v = o.dataset.v; ans.need = ans.need.includes(v) ? ans.need.filter(x => x !== v) : [...ans.need, v]; renderQuiz(); }
    else { ans[q.key] = o.dataset.v; o.setAttribute('aria-pressed', 'true'); qi++; setTimeout(renderQuiz, 120); }
  });
  renderQuiz();

  /* ---------- əlaqə forması ---------- */
  const form = $('#form'), err = $('#formErr'), fld = n => form.elements.namedItem(n);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const name = (f.get('name') || '').toString().trim(), phone = (f.get('phone') || '').toString().trim();
    const okN = name.length >= 2, okP = phone.replace(/\D/g, '').length >= 9;
    fld('name').classList.toggle('bad', !okN); fld('phone').classList.toggle('bad', !okP);
    if (!okN || !okP) { err.textContent = !okN ? 'Adınızı yazın.' : 'Telefon nömrəsini tam yazın.'; fld(!okN ? 'name' : 'phone').focus(); return; }
    err.textContent = '';
    const msg = `Salam! Pulsuz konsultasiya istəyirəm.\nAd: ${name}\nTelefon: ${phone}\nObyekt: ${f.get('type')}${f.get('msg') ? `\nQeyd: ${f.get('msg')}` : ''}`;
    openWa(msg);
  });
  ['name', 'phone'].forEach(n => fld(n).addEventListener('input', () => fld(n).classList.remove('bad')));
})();
