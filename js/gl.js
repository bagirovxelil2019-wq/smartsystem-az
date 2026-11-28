// Montaj Studio v3 — WebGL2 render motoru
import { FX } from './fx-shaders.js';
import { TR } from './tr-shaders.js';

const PRELUDE = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float hash(float p){ return fract(sin(p*78.233)*43758.5453123); }
float luma(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float noise2(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
}
vec3 rgb2hsv(vec3 c){
  vec4 K = vec4(0.0, -1.0/3.0, 2.0/3.0, -1.0);
  vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  return vec3(abs(q.z + (q.w - q.y) / (6.0*d + 1e-10)), d / (q.x + 1e-10), q.x);
}
vec3 hsv2rgb(vec3 c){
  vec3 p = abs(fract(c.xxx + vec3(1.0, 2.0/3.0, 1.0/3.0))*6.0 - 3.0);
  return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}
float ease(float t){ return t*t*(3.0-2.0*t); }
`;

const VS_QUAD = `#version 300 es
in vec2 aPos; out vec2 vUv;
void main(){ vUv = aPos; gl_Position = vec4(aPos*2.0-1.0, 0.0, 1.0); }`;

const VS_COMPOSITE = `#version 300 es
in vec2 aPos; out vec2 vUv;
uniform mat3 uMat; uniform vec4 uCrop; uniform float uFlipV; out vec2 vScreen;
void main(){
  vec2 a = vec2(aPos.x, uFlipV > 0.5 ? 1.0 - aPos.y : aPos.y);
  vUv = mix(uCrop.xy, uCrop.zw, a);
  vec3 p = uMat * vec3((aPos - 0.5) * 2.0, 1.0);
  vScreen = p.xy*0.5+0.5;
  gl_Position = vec4(p.xy, 0.0, 1.0);
}`;

const FS_COMPOSITE = `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vScreen; out vec4 fragColor;
uniform sampler2D uTex;      // mənbə
uniform sampler2D uDest;     // alt qat (blend üçün)
uniform float uOpacity;
uniform int uBlend;
uniform vec4 uMask;          // x: tip, y: ölçü, z: yumşaqlıq, w: tərs
uniform vec4 uMask2;         // x,y mövqe  z: bucaq  w: aspect
uniform float uRound;
uniform vec4 uBorder;        // x: qalınlıq y,z,w rəng
${PRELUDE}

float maskValue(vec2 uv){
  int t = int(uMask.x + 0.5);
  if(t == 0) return 1.0;
  float ar = uMask2.w;
  vec2 c = (uv - 0.5 - vec2(uMask2.x, uMask2.y)) * vec2(ar, 1.0);
  float a = radians(uMask2.z);
  c = mat2(cos(a), -sin(a), sin(a), cos(a)) * c;
  float s = max(uMask.y, 0.001), soft = max(uMask.z, 0.0005), d;
  if(t == 1) d = length(c)/s;                                       // dairə
  else if(t == 2) d = max(abs(c.x), abs(c.y))/s;                    // kvadrat
  else if(t == 3) d = (c.y + s)/(2.0*s);                            // xətti (aşağıdan)
  else if(t == 4) d = (abs(c.x)+abs(c.y))/(s*1.4);                  // romb
  else if(t == 5){ float an=atan(c.y,c.x); d = length(c)/(s*(0.62+0.3*cos(an*5.0))); } // ulduz
  else if(t == 6){ vec2 q = c/s*2.2; q.y=-q.y; d = (pow(q.x*q.x+q.y*q.y-0.3,3.0) - q.x*q.x*pow(q.y,3.0)*0.9)*1.2+0.55; } // ürək
  else if(t == 7) d = abs(c.y)/s;                                   // zolaq
  else d = 0.0;
  float m = 1.0 - smoothstep(1.0 - soft, 1.0 + soft, d);
  return uMask.w > 0.5 ? 1.0 - m : m;
}

vec3 blendAdv(vec3 b, vec3 s, int m){
  if(m == 6){ // overlay
    return mix(2.0*b*s, 1.0-2.0*(1.0-b)*(1.0-s), step(0.5, b));
  } else if(m == 7){ // soft light
    return mix(2.0*b*s + b*b*(1.0-2.0*s), sqrt(b)*(2.0*s-1.0) + 2.0*b*(1.0-s), step(0.5, s));
  } else if(m == 8){ // hard light
    return mix(2.0*s*b, 1.0-2.0*(1.0-s)*(1.0-b), step(0.5, s));
  } else if(m == 9){ // difference
    return abs(b - s);
  } else if(m == 10){ // exclusion
    return b + s - 2.0*b*s;
  } else if(m == 11){ // color dodge
    return min(vec3(1.0), b/max(1.0-s, 0.004));
  } else if(m == 12){ // color burn
    return 1.0 - min(vec3(1.0), (1.0-b)/max(s, 0.004));
  } else if(m == 13){ // linear burn
    return max(b + s - 1.0, 0.0);
  } else if(m == 14){ // vivid light
    return mix(1.0-min(vec3(1.0),(1.0-b)/max(2.0*s,0.004)), min(vec3(1.0), b/max(2.0*(1.0-s),0.004)), step(0.5,s));
  } else if(m == 15){ // hue
    vec3 hb = rgb2hsv(b), hs = rgb2hsv(s); return hsv2rgb(vec3(hs.x, hb.y, hb.z));
  } else if(m == 16){ // color
    vec3 hb = rgb2hsv(b), hs = rgb2hsv(s); return hsv2rgb(vec3(hs.x, hs.y, hb.z));
  } else if(m == 17){ // luminosity
    vec3 hb = rgb2hsv(b), hs = rgb2hsv(s); return hsv2rgb(vec3(hb.x, hb.y, hs.z));
  }
  return s;
}

void main(){
  vec4 c = texture(uTex, clamp(vUv, 0.0, 1.0));
  float a = c.a * uOpacity * maskValue(vUv);
  if(uRound > 0.0001){
    vec2 q = abs(vUv - 0.5)*2.0;
    vec2 r = max(q - (1.0 - uRound), 0.0)/max(uRound, 0.0001);
    a *= 1.0 - smoothstep(0.92, 1.0, length(r));
  }
  if(uBorder.x > 0.0001){
    vec2 q = abs(vUv - 0.5)*2.0;
    float edge = max(q.x, q.y);
    if(edge > 1.0 - uBorder.x){ c.rgb = uBorder.yzw; a = max(a, uOpacity); }
  }
  if(uBlend >= 6){
    vec4 d = texture(uDest, clamp(vScreen, 0.0, 1.0));
    vec3 res = blendAdv(d.rgb, c.rgb, uBlend);
    fragColor = vec4(mix(d.rgb, res, a), max(d.a, a));
  } else {
    fragColor = vec4(c.rgb * a, a);   // premultiplied
  }
}`;

const FS_BLIT = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 fragColor;
uniform sampler2D uTex; uniform float uFlip; uniform vec4 uBg; uniform float uUnpremul;
void main(){
  vec2 uv = uFlip > 0.5 ? vec2(vUv.x, 1.0 - vUv.y) : vUv;
  vec4 c = texture(uTex, uv);
  if(uUnpremul > 0.5 && c.a > 0.001) c.rgb /= c.a;
  fragColor = vec4(mix(uBg.rgb, c.rgb, c.a), 1.0);
}`;

const FS_COLOR = `#version 300 es
precision highp float;
out vec4 fragColor; uniform vec4 uColor;
void main(){ fragColor = uColor; }`;

export const BLEND_MODES = [
  { id: 'normal', label: 'Normal' }, { id: 'add', label: 'Əlavə (add)' },
  { id: 'screen', label: 'Screen' }, { id: 'multiply', label: 'Multiply' },
  { id: 'lighten', label: 'Lighten' }, { id: 'darken', label: 'Darken' },
  { id: 'overlay', label: 'Overlay' }, { id: 'softlight', label: 'Soft light' },
  { id: 'hardlight', label: 'Hard light' }, { id: 'difference', label: 'Difference' },
  { id: 'exclusion', label: 'Exclusion' }, { id: 'colordodge', label: 'Color dodge' },
  { id: 'colorburn', label: 'Color burn' }, { id: 'linearburn', label: 'Linear burn' },
  { id: 'vividlight', label: 'Vivid light' }, { id: 'hue', label: 'Hue' },
  { id: 'color', label: 'Color' }, { id: 'luminosity', label: 'Luminosity' },
];
const BLEND_INDEX = Object.fromEntries(BLEND_MODES.map((b, i) => [b.id, i]));

export const MASK_TYPES = [
  { id: 'none', label: 'Maska yox' }, { id: 'circle', label: 'Dairə' },
  { id: 'rect', label: 'Düzbucaqlı' }, { id: 'linear', label: 'Xətti' },
  { id: 'diamond', label: 'Romb' }, { id: 'star', label: 'Ulduz' },
  { id: 'heart', label: 'Ürək' }, { id: 'stripe', label: 'Zolaq' },
];
const MASK_INDEX = Object.fromEntries(MASK_TYPES.map((m, i) => [m.id, i]));

class FBO {
  constructor(gl, w, h) {
    this.gl = gl; this.w = w; this.h = h;
    this.tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  dispose() { this.gl.deleteTexture(this.tex); this.gl.deleteFramebuffer(this.fb); }
}

export class Renderer {
  constructor(canvas) {
    const gl = canvas.getContext('webgl2', {
      alpha: false, premultipliedAlpha: false, antialias: false,
      preserveDrawingBuffer: true, desynchronized: false,
    });
    if (!gl) throw new Error('WebGL2 dəstəklənmir');
    this.gl = gl; this.canvas = canvas;
    this.w = canvas.width; this.h = canvas.height;
    this.programs = new Map();
    this.pool = [];
    this.textures = new Map();
    this.quad = this.makeQuad();
    this.blit = this.program('__blit', VS_QUAD, FS_BLIT);
    this.comp = this.program('__comp', VS_COMPOSITE, FS_COMPOSITE);
    this.solid = this.program('__solid', VS_QUAD, FS_COLOR);
    this.frameSeed = 1;
    this.shaderErrors = [];
  }

  makeQuad() {
    const gl = this.gl;
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    return vao;
  }

  compile(type, src) {
    const gl = this.gl;
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s);
      gl.deleteShader(s);
      throw new Error(log);
    }
    return s;
  }

  program(key, vs, fs) {
    if (this.programs.has(key)) return this.programs.get(key);
    const gl = this.gl;
    let prog = null;
    try {
      const v = this.compile(gl.VERTEX_SHADER, vs);
      const f = this.compile(gl.FRAGMENT_SHADER, fs);
      prog = gl.createProgram();
      gl.attachShader(prog, v); gl.attachShader(prog, f);
      gl.bindAttribLocation(prog, 0, 'aPos');
      gl.linkProgram(prog);
      gl.deleteShader(v); gl.deleteShader(f);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      const loc = {};
      const n = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) {
        const info = gl.getActiveUniform(prog, i);
        const nm = info.name.replace(/\[0\]$/, '');
        loc[nm] = gl.getUniformLocation(prog, nm);
      }
      const obj = { prog, loc };
      this.programs.set(key, obj);
      return obj;
    } catch (e) {
      this.shaderErrors.push({ key, error: String(e.message || e) });
      this.programs.set(key, null);
      return null;
    }
  }

  fxProgram(id) {
    const fx = FX[id]; if (!fx) return null;
    return this.program('fx:' + id, VS_QUAD, `#version 300 es
precision highp float;
in vec2 vUv; out vec4 fragColor;
uniform sampler2D uTex; uniform vec2 uRes;
uniform float uTime, uProg, uAmt, uSeed, uPass;
uniform vec4 uP, uP2;
${PRELUDE}
${fx.body}
void main(){ fragColor = effect(vUv); }`);
  }

  trProgram(id) {
    const tr = TR[id]; if (!tr) return null;
    return this.program('tr:' + id, VS_QUAD, `#version 300 es
precision highp float;
in vec2 vUv; out vec4 fragColor;
uniform sampler2D uTexA, uTexB; uniform vec2 uRes;
uniform float p, uTime, uAmt, uSeed;
uniform vec4 uP, uP2;
${PRELUDE}
vec4 A(vec2 uv){ return texture(uTexA, uv); }
vec4 B(vec2 uv){ return texture(uTexB, uv); }
${tr.body}
void main(){ fragColor = trans(vUv); }`);
  }

  /* ---- FBO idarəsi ---- */
  resize(w, h) {
    if (w === this.w && h === this.h) return;
    this.w = w; this.h = h;
    this.pool.forEach(f => f.dispose());
    this.pool = [];
    this.canvas.width = w; this.canvas.height = h;
  }
  acquire() {
    const f = this.pool.find(x => !x.busy);
    if (f) { f.busy = true; return f; }
    const n = new FBO(this.gl, this.w, this.h);
    n.busy = true; this.pool.push(n);
    return n;
  }
  release(...fbos) { fbos.forEach(f => { if (f) f.busy = false; }); }
  bind(fbo) {
    const gl = this.gl;
    if (fbo) { gl.bindFramebuffer(gl.FRAMEBUFFER, fbo.fb); gl.viewport(0, 0, fbo.w, fbo.h); }
    else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.w, this.h); }
  }
  clear(fbo, r = 0, g = 0, b = 0, a = 0) {
    const gl = this.gl; this.bind(fbo);
    gl.disable(gl.BLEND);
    gl.clearColor(r, g, b, a); gl.clear(gl.COLOR_BUFFER_BIT);
  }

  /* ---- Mənbə teksturası ---- */
  texture(key) {
    let t = this.textures.get(key);
    if (!t) {
      const gl = this.gl;
      t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      this.textures.set(key, t);
    }
    return t;
  }
  upload(key, src) {
    const gl = this.gl;
    const t = this.texture(key);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL ?? 0x9240, false);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); }
    catch (e) { return null; }
    return t;
  }
  dropTexture(key) {
    const t = this.textures.get(key);
    if (t) { this.gl.deleteTexture(t); this.textures.delete(key); }
  }

  /* ---- Çəkmə ---- */
  drawQuad() {
    const gl = this.gl;
    gl.bindVertexArray(this.quad);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindVertexArray(null);
  }

  // Mənbə teksturasını FBO-ya "yuxarıdan-aşağı" kopyalayır (flip: video/canvas üçün)
  blitTo(fbo, tex, { flip = false, bg = [0, 0, 0, 0], unpremul = false } = {}) {
    const gl = this.gl; const P = this.blit; if (!P) return;
    this.bind(fbo); gl.disable(gl.BLEND);
    gl.useProgram(P.prog);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(P.loc.uTex, 0);
    gl.uniform1f(P.loc.uFlip, flip ? 1 : 0);
    gl.uniform4f(P.loc.uBg, bg[0], bg[1], bg[2], bg[3]);
    if (P.loc.uUnpremul) gl.uniform1f(P.loc.uUnpremul, unpremul ? 1 : 0);
    this.drawQuad();
  }

  fillColor(fbo, [r, g, b, a]) {
    const gl = this.gl; const P = this.solid; if (!P) return;
    this.bind(fbo); gl.disable(gl.BLEND);
    gl.useProgram(P.prog);
    gl.uniform4f(P.loc.uColor, r, g, b, a);
    this.drawQuad();
  }

  // Effekt tətbiq et: src FBO → yeni FBO (src buraxılır)
  applyEffect(src, fxId, params, ctx) {
    const fx = FX[fxId]; if (!fx) return src;
    const P = this.fxProgram(fxId); if (!P) return src;
    const gl = this.gl;
    const passes = fx.passes || 1;
    let cur = src;
    for (let pass = 0; pass < passes; pass++) {
      const dst = this.acquire();
      this.bind(dst); gl.disable(gl.BLEND);
      gl.useProgram(P.prog);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, cur.tex);
      gl.uniform1i(P.loc.uTex, 0);
      gl.uniform2f(P.loc.uRes, this.w, this.h);
      gl.uniform1f(P.loc.uTime, ctx.time || 0);
      gl.uniform1f(P.loc.uProg, ctx.prog || 0);
      gl.uniform1f(P.loc.uAmt, params.__amount ?? 1);
      gl.uniform1f(P.loc.uSeed, ctx.seed || 1);
      if (P.loc.uPass) gl.uniform1f(P.loc.uPass, pass);
      const mapped = fx.map ? fx.map(params) : [[0, 0, 0, 0], [0, 0, 0, 0]];
      const p1 = mapped[0] || [0, 0, 0, 0], p2 = mapped[1] || [0, 0, 0, 0];
      gl.uniform4f(P.loc.uP, p1[0] || 0, p1[1] || 0, p1[2] || 0, p1[3] || 0);
      if (P.loc.uP2) gl.uniform4f(P.loc.uP2, p2[0] || 0, p2[1] || 0, p2[2] || 0, p2[3] || 0);
      this.drawQuad();
      this.release(cur);
      cur = dst;
    }
    return cur;
  }

  applyTransition(a, b, trId, params, prog, amount, ctx) {
    const P = this.trProgram(trId);
    const dst = this.acquire();
    const gl = this.gl;
    if (!P) { this.blitTo(dst, prog < 0.5 ? a.tex : b.tex, {}); this.release(a, b); return dst; }
    this.bind(dst); gl.disable(gl.BLEND);
    gl.useProgram(P.prog);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.tex); gl.uniform1i(P.loc.uTexA, 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b.tex); gl.uniform1i(P.loc.uTexB, 1);
    gl.uniform2f(P.loc.uRes, this.w, this.h);
    gl.uniform1f(P.loc.p, prog);
    gl.uniform1f(P.loc.uTime, ctx.time || 0);
    gl.uniform1f(P.loc.uAmt, amount ?? 1);
    gl.uniform1f(P.loc.uSeed, ctx.seed || 1);
    const tr = TR[trId];
    const vals = (tr.params || []).map(pp => params?.[pp.id] ?? pp.def);
    gl.uniform4f(P.loc.uP, vals[0] || 0, vals[1] || 0, vals[2] || 0, vals[3] || 0);
    if (P.loc.uP2) gl.uniform4f(P.loc.uP2, vals[4] || 0, vals[5] || 0, vals[6] || 0, vals[7] || 0);
    this.drawQuad();
    gl.activeTexture(gl.TEXTURE0);
    this.release(a, b);
    return dst;
  }

  /* ---- Kompozisiya: tekstura → hədəf FBO ---- */
  // opt: { tex, flipV, mat, crop, opacity, blend, mask, round, border }
  composite(base, srcTex, opt) {
    const gl = this.gl;
    const P = this.comp; if (!P) return base;
    const blend = BLEND_INDEX[opt.blend || 'normal'] ?? 0;
    const adv = blend >= 6;
    let target = base, destTex = null;
    if (adv) { target = this.acquire(); this.blitTo(target, base.tex, {}); destTex = base.tex; }

    this.bind(target);
    gl.useProgram(P.prog);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, srcTex);
    gl.uniform1i(P.loc.uTex, 0);
    if (P.loc.uFlipV) gl.uniform1f(P.loc.uFlipV, opt.flipV ? 1 : 0);
    if (P.loc.uDest) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, destTex || srcTex); gl.uniform1i(P.loc.uDest, 1); }
    gl.uniformMatrix3fv(P.loc.uMat, false, opt.mat);
    gl.uniform4f(P.loc.uCrop, opt.crop[0], opt.crop[1], opt.crop[2], opt.crop[3]);
    gl.uniform1f(P.loc.uOpacity, opt.opacity);
    gl.uniform1i(P.loc.uBlend, blend);
    const mk = opt.mask || {};
    gl.uniform4f(P.loc.uMask, MASK_INDEX[mk.type || 'none'] ?? 0, mk.size ?? 0.5, mk.feather ?? 0.02, mk.invert ? 1 : 0);
    gl.uniform4f(P.loc.uMask2, mk.x ?? 0, mk.y ?? 0, mk.angle ?? 0, this.w / this.h);
    gl.uniform1f(P.loc.uRound, opt.round || 0);
    const bd = opt.border || [0, 1, 1, 1];
    gl.uniform4f(P.loc.uBorder, bd[0], bd[1], bd[2], bd[3]);

    if (adv) {
      gl.disable(gl.BLEND);
    } else {
      gl.enable(gl.BLEND);
      if (blend === 0) gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      else if (blend === 1) gl.blendFunc(gl.ONE, gl.ONE);
      else if (blend === 2) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR);
      else if (blend === 3) gl.blendFuncSeparate(gl.DST_COLOR, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      else if (blend === 4) { gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE); }
      else if (blend === 5) { gl.blendEquation(gl.MIN); gl.blendFunc(gl.ONE, gl.ONE); }
    }
    this.drawQuad();
    gl.blendEquation(gl.FUNC_ADD);
    gl.disable(gl.BLEND);
    gl.activeTexture(gl.TEXTURE0);

    if (adv) { this.release(base); return target; }
    return base;
  }

  present(base, bg = [0, 0, 0, 1]) {
    const gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.w, this.h);
    gl.disable(gl.BLEND);
    const P = this.blit;
    gl.useProgram(P.prog);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, base.tex);
    gl.uniform1i(P.loc.uTex, 0);
    gl.uniform1f(P.loc.uFlip, 0);
    gl.uniform4f(P.loc.uBg, bg[0], bg[1], bg[2], bg[3]);
    if (P.loc.uUnpremul) gl.uniform1f(P.loc.uUnpremul, 1);
    this.drawQuad();
  }
}

// Transform matrisi: mövqe (kadr payı), ölçü, fırlanma, əyilmə, lövbər
export function buildMatrix({ w, h, fw, fh, x = 0, y = 0, scale = 1, scaleX = 1, scaleY = 1, rot = 0, skewX = 0, skewY = 0, anchorX = 0, anchorY = 0, fit = 'cover' }) {
  // mənbənin kadra uyğunlaşdırılması
  const sa = w / h, da = fw / fh;
  let sx = 1, sy = 1;
  if (fit === 'cover') { if (sa > da) { sx = sa / da; } else { sy = da / sa; } }
  else if (fit === 'contain') { if (sa > da) { sy = da / sa; } else { sx = sa / da; } }
  else if (fit === 'width') { sy = da / sa; }
  else if (fit === 'height') { sx = sa / da; }
  // 'stretch' → 1,1
  sx *= scale * scaleX; sy *= scale * scaleY;

  const r = rot * Math.PI / 180;
  const cos = Math.cos(r), sin = Math.sin(r);
  const kx = Math.tan(Math.max(-1.4, Math.min(1.4, skewX * Math.PI / 180)));
  const ky = Math.tan(Math.max(-1.4, Math.min(1.4, skewY * Math.PI / 180)));
  // S (scale) → K (skew) → R (rot) → T (translate), lövbər nəzərə alınaraq
  // sütun-major mat3
  const a = cos * sx + (-sin) * (ky * sx);
  const b = sin * sx + cos * (ky * sx);
  const c = cos * (kx * sy) + (-sin) * sy;
  const d = sin * (kx * sy) + cos * sy;
  const ax = anchorX, ay = anchorY;
  const tx = (x * 2) - (a * ax + c * ay);
  const ty = (-y * 2) - (b * ax + d * ay);
  return new Float32Array([a, b, 0, c, d, 0, tx, ty, 1]);
}
