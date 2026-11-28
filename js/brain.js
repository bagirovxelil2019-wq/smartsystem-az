// Montaj AI — "Beyin": istifadədən öyrənən və özünü düzəldən qat.
// Nə edir: hansı üslubun/hook-un/uzunluğun nəticə verdiyini qeyd edir, çəkiləri yeniləyir,
// növbəti dəfə qalibləri daha tez seçir və qalib mətnlərdən yeni variantlar törədir.
// Nə etmir: öz kodunu dəyişmir, internetə çıxmır — hər şey bu brauzerdə qalır.

const KEY = 'montaj:brain:v1';

const now = () => Date.now();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export const SIGNALS = {
  export: { w: 3.0, label: 'video yükləndi' },
  like: { w: 2.0, label: 'bəyənildi' },
  watched: { w: 1.0, label: 'sona qədər baxıldı' },
  keep: { w: 0.5, label: 'saxlanıldı' },
  variant: { w: -1.0, label: 'başqa variant istəndi' },
  restyle: { w: -1.0, label: 'üslub dəyişdirildi' },
  regenScene: { w: -0.5, label: 'səhnə şəkli dəyişdirildi' },
  dislike: { w: -2.0, label: 'bəyənilmədi' },
  editText: { w: -0.3, label: 'mətn əl ilə düzəldildi' },
};

function blank() {
  return {
    v: 1, created: now(), gens: 0, exports: 0,
    arms: {},        // "dim:key" → {n, s, last}
    hooks: {},       // hook mətni → {n, s, born, parent}
    log: [],         // son 200 hadisə
  };
}

export class Brain {
  constructor() {
    this.d = this.load();
    this.epsilon = 0.25;   // kəşfiyyat payı
  }
  load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return blank();
      const d = JSON.parse(raw);
      return (d && d.arms) ? d : blank();
    } catch { return blank(); }
  }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch { } }
  reset() { this.d = blank(); this.save(); }

  arm(dim, key) {
    const k = dim + ':' + key;
    return this.d.arms[k] || (this.d.arms[k] = { n: 0, s: 0, last: 0 });
  }
  mean(dim, key) {
    const a = this.arm(dim, key);
    return a.n ? a.s / a.n : 0;
  }
  confidence(dim, key) {
    const a = this.arm(dim, key);
    return a.n >= 5 ? 'yüksək' : a.n >= 2 ? 'orta' : 'aşağı';
  }

  /* ---- seçim: çox istifadə olunan qalib + bir az kəşfiyyat ---- */
  pick(dim, candidates, { force = null } = {}) {
    if (force && candidates.includes(force)) return force;
    if (!candidates.length) return null;
    const fresh = candidates.filter(c => this.arm(dim, c).n === 0);
    if (fresh.length && Math.random() < 0.5) return fresh[Math.floor(Math.random() * fresh.length)];
    if (Math.random() < this.epsilon) return candidates[Math.floor(Math.random() * candidates.length)];
    // softmax
    const T = 1.1;
    const w = candidates.map(c => Math.exp(this.mean(dim, c) / T));
    const sum = w.reduce((a, b) => a + b, 0) || 1;
    let r = Math.random() * sum;
    for (let i = 0; i < candidates.length; i++) { r -= w[i]; if (r <= 0) return candidates[i]; }
    return candidates[candidates.length - 1];
  }

  /* ---- mükafat ---- */
  reward(dims, signal, mult = 1) {
    const w = (SIGNALS[signal]?.w ?? 0) * mult;
    if (!w) return;
    for (const [dim, key] of Object.entries(dims)) {
      if (key == null || key === '') continue;
      const a = this.arm(dim, key);
      a.n += 1; a.s += w; a.last = now();
    }
    if (dims.hook && this.d.hooks[dims.hook]) {
      const h = this.d.hooks[dims.hook];
      h.n += 1; h.s += w;
    }
    this.d.log.unshift({ t: now(), signal, dims });
    this.d.log = this.d.log.slice(0, 200);
    if (signal === 'export') this.d.exports++;
    this.save();
  }
  noteGeneration(dims) {
    this.d.gens++;
    if (dims.hook) {
      this.d.hooks[dims.hook] = this.d.hooks[dims.hook] || { n: 0, s: 0, born: now(), parent: null };
    }
    this.save();
  }

  /* ---- özünü inkişaf: qalib hook-lardan yeni variant törət ---- */
  evolveHooks(lang = 'az', limit = 3) {
    const entries = Object.entries(this.d.hooks)
      .filter(([, h]) => h.n >= 2 && h.s / h.n > 0.6)
      .sort((a, b) => (b[1].s / b[1].n) - (a[1].s / a[1].n))
      .slice(0, limit);
    const made = [];
    for (const [text, h] of entries) {
      for (const mut of MUTATIONS) {
        const nt = mut.fn(text, lang);
        if (!nt || nt === text || this.d.hooks[nt]) continue;
        this.d.hooks[nt] = { n: 0, s: 0, born: now(), parent: text, via: mut.id };
        made.push({ from: text, to: nt, via: mut.id });
        break;
      }
    }
    if (made.length) this.save();
    return made;
  }

  // Öyrənilmiş hook hovuzundan namizədlər (yalnız yaxşı və ya sınanmamışlar)
  hookCandidates(limit = 6) {
    return Object.entries(this.d.hooks)
      .filter(([, h]) => h.n === 0 || h.s / h.n >= 0)
      .sort((a, b) => {
        const ma = a[1].n ? a[1].s / a[1].n : 0.4;
        const mb = b[1].n ? b[1].s / b[1].n : 0.4;
        return mb - ma;
      })
      .slice(0, limit)
      .map(([text]) => text);
  }
  addHook(text, parent = null) {
    if (!text) return;
    if (!this.d.hooks[text]) { this.d.hooks[text] = { n: 0, s: 0, born: now(), parent }; this.save(); }
  }

  /* ---- hesabat ---- */
  stats() {
    const top = (dim, k = 3) => Object.entries(this.d.arms)
      .filter(([key, a]) => key.startsWith(dim + ':') && a.n > 0)
      .map(([key, a]) => ({ key: key.slice(dim.length + 1), mean: a.s / a.n, n: a.n }))
      .sort((x, y) => y.mean - x.mean)
      .slice(0, k);
    const hooks = Object.entries(this.d.hooks)
      .map(([text, h]) => ({ text, mean: h.n ? h.s / h.n : null, n: h.n, parent: h.parent }))
      .sort((a, b) => (b.mean ?? -9) - (a.mean ?? -9));
    return {
      gens: this.d.gens, exports: this.d.exports,
      styles: top('style'), goals: top('goal'), lens: top('len'), layouts: top('layout'),
      hooks: hooks.slice(0, 6),
      bred: hooks.filter(h => h.parent).length,
      events: this.d.log.length,
      learned: Object.values(this.d.arms).reduce((a, x) => a + x.n, 0),
    };
  }
  exportJSON() { return JSON.stringify(this.d, null, 1); }
  importJSON(txt) {
    const d = JSON.parse(txt);
    if (!d?.arms) throw new Error('uyğun deyil');
    this.d = d; this.save();
  }
}

/* ---------------- mutasiyalar: qalib mətndən yeni variant ---------------- */
const MUTATIONS = [
  { id: 'sual', fn: t => t.endsWith('?') ? null : t.replace(/[.!]*$/, '?') },
  { id: 'ox', fn: t => t.includes('→') ? null : t.replace(/[?.!]*$/, '') + ' →' },
  { id: 'qisalt', fn: t => { const w = t.split(/\s+/); return w.length > 3 ? w.slice(0, Math.max(2, w.length - 2)).join(' ') : null; } },
  { id: 'emr', fn: (t, l) => l === 'az' ? (t.startsWith('Dayan') ? null : 'Dayan — ' + t.charAt(0).toLowerCase() + t.slice(1)) : null },
  { id: 'reqem', fn: (t, l) => /\d/.test(t) ? null : (l === 'az' ? '3 saniyə: ' + t : '3 seconds: ' + t) },
  { id: 'tecili', fn: (t, l) => l === 'az' ? (t.includes('bu gün') ? null : t.replace(/[?.!]*$/, '') + ' — bu gün') : null },
  { id: 'bold', fn: t => t === t.toUpperCase() ? null : t.toUpperCase() },
];

export const MUTATION_LABELS = {
  sual: 'sual formasına saldı', ox: 'ox əlavə etdi', qisalt: 'qısaltdı',
  emr: 'əmr formasına saldı', reqem: 'rəqəm əlavə etdi',
  tecili: 'təcililik əlavə etdi', bold: 'böyük hərflərə saldı',
};
