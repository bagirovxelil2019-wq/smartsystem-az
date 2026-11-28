// Montaj Studio v3 — effekt shader kitabxanası (WebGL2 / GLSL 300 es)
// Hər effekt: { body: "vec4 effect(vec2 uv){...}", params: [{id,label,min,max,def}] }
// Mövcud uniformlar: uTex, uRes, uTime, uProg, uAmt, uP (vec4), uP2 (vec4), uSeed

export const FX = {};

const def = (id, o) => { FX[id] = o; };

/* ---------------------------------------------------------------- RƏNG */

def('grade', {
  label: 'Rəng korreksiyası',
  group: 'color',
  params: [
    { id: 'exposure', label: 'Ekspozisiya', min: -1, max: 1, def: 0 },
    { id: 'contrast', label: 'Kontrast', min: -1, max: 1, def: 0 },
    { id: 'saturation', label: 'Doyğunluq', min: -1, max: 1, def: 0 },
    { id: 'temp', label: 'İstilik', min: -1, max: 1, def: 0 },
    { id: 'tint', label: 'Çalar', min: -1, max: 1, def: 0 },
    { id: 'highlights', label: 'İşıqlar', min: -1, max: 1, def: 0 },
    { id: 'shadows', label: 'Kölgələr', min: -1, max: 1, def: 0 },
    { id: 'vibrance', label: 'Canlılıq', min: -1, max: 1, def: 0 },
  ],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec3 x = c.rgb;
    x *= pow(2.0, uP.x * 2.0);                               // exposure
    x = (x - 0.5) * (1.0 + uP.y) + 0.5;                      // contrast
    x += vec3(uP.z, 0.0, -uP.z) * 0.18;                      // temp
    x += vec3(-uP.w, uP.w, -uP.w) * 0.10;                    // tint
    float l = luma(x);
    x += uP2.x * 0.35 * smoothstep(0.45, 1.0, l);            // highlights
    x += uP2.y * 0.35 * (1.0 - smoothstep(0.0, 0.55, l));    // shadows
    x = mix(vec3(l), x, 1.0 + uP2.w * 0.9);                  // saturation slot
    float mx = max(x.r, max(x.g, x.b)), mn = min(x.r, min(x.g, x.b));
    x = mix(vec3(luma(x)), x, 1.0 + uP2.z * (1.0 - (mx - mn)) * 1.4); // vibrance
    return vec4(clamp(x, 0.0, 1.0), c.a);
  }`,
  map: (p) => ([
    [p.exposure, p.contrast, p.temp, p.tint],
    [p.highlights, p.shadows, p.vibrance, p.saturation],
  ]),
});

def('look', {
  label: 'Film görünüşü',
  group: 'color',
  params: [
    { id: 'kind', label: 'Növ', min: 0, max: 23, def: 0, step: 1, hidden: true },
    { id: 'fade', label: 'Mat', min: 0, max: 1, def: 0 },
  ],
  body: `
  vec3 lift(vec3 c, vec3 sh, vec3 hi){
    float l = luma(c);
    return c + sh * (1.0 - l) + hi * l;
  }
  vec4 effect(vec2 uv){
    vec4 src = texture(uTex, uv);
    vec3 c = src.rgb; vec3 o = c; int k = int(uP.x + 0.5);
    float l = luma(c);
    if(k==1){ o = lift(c, vec3(-0.02,0.01,0.09), vec3(0.09,0.04,-0.05)); o=(o-0.5)*1.12+0.5; o=mix(vec3(l),o,1.12); }
    else if(k==2){ o = lift(c, vec3(0.04,0.01,-0.02), vec3(0.08,0.05,0.0)); o=mix(vec3(l),o,1.05); o=(o-0.5)*1.05+0.5; }
    else if(k==3){ o = lift(c, vec3(-0.01,0.0,0.06), vec3(-0.02,0.0,0.06)); o=mix(vec3(l),o,0.92); }
    else if(k==4){ o = lift(c, vec3(0.06,0.03,-0.03), vec3(0.05,0.03,-0.04)); o=mix(vec3(l),o,0.78); o=(o-0.5)*0.92+0.52; }
    else if(k==5){ o = pow(c, vec3(0.95,1.0,1.06)); o=mix(vec3(l),o,1.18); o=(o-0.5)*1.1+0.5; }
    else if(k==6){ o = pow(c, vec3(1.03,0.97,1.02)); o=mix(vec3(l),o,1.22); }
    else if(k==7){ o = vec3(l); o=(o-0.5)*1.35+0.48; }
    else if(k==8){ o = mix(vec3(l), c, 0.35); o=(o-0.5)*1.5+0.5; }
    else if(k==9){ o = lift(c, vec3(0.0,0.02,0.16), vec3(0.16,-0.02,0.12)); o=mix(vec3(l),o,1.35); o=(o-0.5)*1.15+0.5; }
    else if(k==10){ o = lift(c, vec3(0.08,0.02,-0.02), vec3(0.18,0.07,-0.06)); o=mix(vec3(l),o,1.15); }
    else if(k==11){ o = lift(c, vec3(-0.02,-0.01,0.05), vec3(-0.04,-0.02,0.02)); o=mix(vec3(l),o,0.85); o=(o-0.5)*1.08+0.46; }
    else if(k==12){ o = c*0.92+0.06; o=mix(vec3(l),o,0.7); }
    else if(k==13){ o = (c-0.5)*1.3+0.5; o=mix(vec3(l),o,1.3); }
    else if(k==14){ o = mix(c, vec3(1.0), 0.12); o=mix(vec3(l),o,0.72); o=(o-0.5)*0.9+0.54; }
    else if(k==15){ o = lift(c, vec3(0.05,0.0,0.07), vec3(0.03,0.06,0.0)); o=mix(vec3(l),o,1.1);
                    o.r += sin(uv.y*uRes.y*0.6)*0.02; o.b += cos(uv.y*uRes.y*0.4)*0.02; }
    else if(k==16){ o = vec3(l); o = o*vec3(1.07,0.93,0.72); o=(o-0.5)*1.05+0.5; }
    else if(k==17){ o = vec3(smoothstep(0.0,1.0,l)); o = o*vec3(1.1,0.35,0.9) + (1.0-o)*vec3(0.0,0.05,0.25); }
    else if(k==18){ o = mix(c, vec3(1.0), 0.18); o=mix(vec3(l),o,0.85); o = pow(o, vec3(0.92)); }
    else if(k==19){ o = lift(c, vec3(0.02,0.02,0.02), vec3(0.06,0.05,0.04)); o=mix(vec3(l),o,1.04); o=(o-0.5)*1.04+0.5; }
    else if(k==20){ o = lift(c, vec3(0.04,0.01,-0.03), vec3(0.12,0.05,-0.04)); o=mix(vec3(l),o,1.2); }
    else if(k==21){ o = c; o=mix(vec3(l),o,1.08); o=(o-0.5)*1.18+0.47; o*=vec3(0.97,0.98,1.03); }
    else if(k==22){ o = lift(c, vec3(0.06,0.02,-0.04), vec3(0.14,0.06,-0.08)); o=mix(vec3(l),o,1.18); }
    else if(k==23){ o = lift(c, vec3(-0.03,0.0,0.07), vec3(0.0,0.03,0.1)); o=mix(vec3(l),o,0.95); o=(o-0.5)*1.1+0.5; }
    o = mix(o, mix(o, vec3(0.5), 0.35), uP.y);
    return vec4(clamp(mix(c, o, uAmt), 0.0, 1.0), src.a);
  }`,
  map: (p) => ([[p.kind, p.fade, 0, 0], [0, 0, 0, 0]]),
});

def('vignette', {
  label: 'Vinyet', group: 'color',
  params: [{ id: 'size', label: 'Ölçü', min: 0.1, max: 1.2, def: 0.72 }, { id: 'soft', label: 'Yumşaqlıq', min: 0.05, max: 1, def: 0.45 }, { id: 'round', label: 'Dairəvi', min: 0, max: 1, def: 0.6 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec2 d = uv - 0.5; d.x *= mix(uRes.x/uRes.y, 1.0, uP.z);
    float r = length(d) * 1.4142;
    float v = 1.0 - smoothstep(uP.x, uP.x + uP.y, r);
    return vec4(c.rgb * mix(1.0, v, uAmt), c.a);
  }`,
  map: (p) => ([[p.size, p.soft, p.round, 0], [0, 0, 0, 0]]),
});

def('grain', {
  label: 'Dənəvərlik', group: 'color',
  params: [{ id: 'size', label: 'Dənə ölçüsü', min: 0.5, max: 4, def: 1.2 }, { id: 'color', label: 'Rəngli', min: 0, max: 1, def: 0 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec2 g = floor(uv * uRes / max(uP.x, 0.4));
    float n = hash(g + vec2(uSeed, uTime * 24.0));
    vec3 nz = uP.y > 0.5 ? vec3(hash(g+1.3+uTime*17.0), hash(g+7.7+uTime*13.0), n) : vec3(n);
    return vec4(clamp(c.rgb + (nz - 0.5) * uAmt * 0.45, 0.0, 1.0), c.a);
  }`,
  map: (p) => ([[p.size, p.color, 0, 0], [0, 0, 0, 0]]),
});

def('sharpen', {
  label: 'Kəskinlik', group: 'color',
  params: [{ id: 'radius', label: 'Radius', min: 0.5, max: 3, def: 1 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 t = uP.x / uRes;
    vec4 c = texture(uTex, uv);
    vec3 s = texture(uTex, uv + vec2(t.x,0)).rgb + texture(uTex, uv - vec2(t.x,0)).rgb
           + texture(uTex, uv + vec2(0,t.y)).rgb + texture(uTex, uv - vec2(0,t.y)).rgb;
    vec3 o = c.rgb + (c.rgb * 4.0 - s) * uAmt * 0.7;
    return vec4(clamp(o, 0.0, 1.0), c.a);
  }`,
  map: (p) => ([[p.radius, 0, 0, 0], [0, 0, 0, 0]]),
});

def('bw', {
  label: 'Ağ-qara', group: 'color',
  params: [{ id: 'contrast', label: 'Kontrast', min: 0, max: 1, def: 0.3 }],
  body: `
  vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); float l=luma(c.rgb); l=(l-0.5)*(1.0+uP.x)+0.5;
    return vec4(mix(c.rgb, vec3(clamp(l,0.0,1.0)), uAmt), c.a); }`,
  map: (p) => ([[p.contrast, 0, 0, 0], [0, 0, 0, 0]]),
});

def('duotone', {
  label: 'Duotone', group: 'color',
  params: [{ id: 'h1', label: 'Kölgə rəngi', min: 0, max: 1, def: 0.62 }, { id: 'h2', label: 'İşıq rəngi', min: 0, max: 1, def: 0.08 }],
  body: `
  vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); float l=luma(c.rgb);
    vec3 a=hsv2rgb(vec3(uP.x,0.85,0.25)), b=hsv2rgb(vec3(uP.y,0.65,1.0));
    return vec4(mix(c.rgb, mix(a,b,smoothstep(0.0,1.0,l)), uAmt), c.a); }`,
  map: (p) => ([[p.h1, p.h2, 0, 0], [0, 0, 0, 0]]),
});

def('gradientMap', {
  label: 'Qradiyent xəritə', group: 'color',
  params: [{ id: 'shift', label: 'Sürüşmə', min: 0, max: 1, def: 0 }],
  body: `
  vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); float l=luma(c.rgb);
    vec3 g = hsv2rgb(vec3(fract(uP.x + l*0.75), 0.7 - l*0.25, 0.15 + l*0.9));
    return vec4(mix(c.rgb, g, uAmt), c.a); }`,
  map: (p) => ([[p.shift, 0, 0, 0], [0, 0, 0, 0]]),
});

def('colorIsolate', {
  label: 'Rəng izolyasiyası', group: 'color',
  params: [{ id: 'hue', label: 'Saxlanan rəng', min: 0, max: 1, def: 0 }, { id: 'range', label: 'Diapazon', min: 0.02, max: 0.5, def: 0.09 }],
  body: `
  vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); vec3 h=rgb2hsv(c.rgb);
    float d = abs(h.x - uP.x); d = min(d, 1.0 - d);
    float keep = 1.0 - smoothstep(uP.y, uP.y*1.8, d);
    keep *= smoothstep(0.12, 0.3, h.y);
    return vec4(mix(mix(vec3(luma(c.rgb)), c.rgb, keep), c.rgb, 1.0-uAmt), c.a); }`,
  map: (p) => ([[p.hue, p.range, 0, 0], [0, 0, 0, 0]]),
});

def('hueCycle', {
  label: 'Rəng dövrü', group: 'color',
  params: [{ id: 'speed', label: 'Sürət', min: 0, max: 3, def: 0.6 }],
  body: `
  vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); vec3 h=rgb2hsv(c.rgb);
    h.x = fract(h.x + uTime*uP.x*0.3 + uAmt*0.0); return vec4(mix(c.rgb, hsv2rgb(h), uAmt), c.a); }`,
  map: (p) => ([[p.speed, 0, 0, 0], [0, 0, 0, 0]]),
});

def('posterize', {
  label: 'Posterizasiya', group: 'color',
  params: [{ id: 'steps', label: 'Pillə', min: 2, max: 16, def: 6, step: 1 }],
  body: `
  vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); float n=max(uP.x,2.0);
    return vec4(mix(c.rgb, floor(c.rgb*n+0.5)/n, uAmt), c.a); }`,
  map: (p) => ([[p.steps, 0, 0, 0], [0, 0, 0, 0]]),
});

def('threshold', {
  label: 'Hədd', group: 'color',
  params: [{ id: 'level', label: 'Səviyyə', min: 0, max: 1, def: 0.5 }, { id: 'soft', label: 'Yumşaqlıq', min: 0, max: 0.4, def: 0.04 }],
  body: `
  vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); float l=luma(c.rgb);
    float t=smoothstep(uP.x-uP.y, uP.x+uP.y, l); return vec4(mix(c.rgb, vec3(t), uAmt), c.a); }`,
  map: (p) => ([[p.level, p.soft, 0, 0], [0, 0, 0, 0]]),
});

def('invert', {
  label: 'İnversiya', group: 'color', params: [],
  body: `vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); return vec4(mix(c.rgb, 1.0-c.rgb, uAmt), c.a); }`,
  map: () => ([[0, 0, 0, 0], [0, 0, 0, 0]]),
});

def('sepia', {
  label: 'Sepiya', group: 'color', params: [],
  body: `vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); float l=luma(c.rgb);
    return vec4(mix(c.rgb, vec3(l*1.07, l*0.92, l*0.71), uAmt), c.a); }`,
  map: () => ([[0, 0, 0, 0], [0, 0, 0, 0]]),
});

def('thermal', {
  label: 'Termal', group: 'color', params: [],
  body: `vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); float l=luma(c.rgb);
    vec3 t = l<0.25 ? mix(vec3(0,0,0.4), vec3(0.4,0,0.7), l*4.0)
           : l<0.5 ? mix(vec3(0.4,0,0.7), vec3(1.0,0.2,0.0), (l-0.25)*4.0)
           : l<0.75 ? mix(vec3(1.0,0.2,0.0), vec3(1.0,0.9,0.0), (l-0.5)*4.0)
                    : mix(vec3(1.0,0.9,0.0), vec3(1.0), (l-0.75)*4.0);
    return vec4(mix(c.rgb, t, uAmt), c.a); }`,
  map: () => ([[0, 0, 0, 0], [0, 0, 0, 0]]),
});

def('nightVision', {
  label: 'Gecə görmə', group: 'color', params: [],
  body: `vec4 effect(vec2 uv){ vec4 c=texture(uTex,uv); float l=luma(c.rgb);
    float n=hash(floor(uv*uRes*0.7)+uTime*30.0);
    vec3 o=vec3(0.1,1.0,0.25)*(l*1.5+n*0.12);
    float s=0.9+0.1*sin(uv.y*uRes.y*1.5);
    float v=1.0-smoothstep(0.45,0.95,length(uv-0.5)*1.4);
    return vec4(mix(c.rgb, o*s*v, uAmt), c.a); }`,
  map: () => ([[0, 0, 0, 0], [0, 0, 0, 0]]),
});

/* ------------------------------------------------------------- BLUR/IŞIQ */

def('blur', {
  label: 'Blur', group: 'blur', passes: 2,
  params: [{ id: 'radius', label: 'Radius', min: 0, max: 40, def: 8 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 dir = uPass < 0.5 ? vec2(1.0,0.0) : vec2(0.0,1.0);
    float r = uP.x * uAmt;
    if(r < 0.2) return texture(uTex, uv);
    vec2 st = dir * r / uRes;
    vec4 s = texture(uTex, uv) * 0.2270270;
    s += (texture(uTex, uv + st*1.3846) + texture(uTex, uv - st*1.3846)) * 0.3162162;
    s += (texture(uTex, uv + st*3.2307) + texture(uTex, uv - st*3.2307)) * 0.0702702;
    return s;
  }`,
  map: (p) => ([[p.radius, 0, 0, 0], [0, 0, 0, 0]]),
});

def('zoomBlur', {
  label: 'Zoom blur', group: 'blur',
  params: [{ id: 'strength', label: 'Güc', min: 0, max: 1, def: 0.35 }, { id: 'cx', label: 'Mərkəz X', min: 0, max: 1, def: 0.5 }, { id: 'cy', label: 'Mərkəz Y', min: 0, max: 1, def: 0.5 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 c = vec2(uP.y, uP.z); vec4 s = vec4(0.0); float w = 0.0;
    for(int i=0;i<16;i++){
      float t = float(i)/15.0;
      float k = 1.0 - t * uP.x * uAmt * 0.35;
      s += texture(uTex, c + (uv - c) * k) * (1.0 - t*0.5); w += (1.0 - t*0.5);
    }
    return s / w;
  }`,
  map: (p) => ([[p.strength, p.cx, p.cy, 0], [0, 0, 0, 0]]),
});

def('spinBlur', {
  label: 'Fırlanma blur', group: 'blur',
  params: [{ id: 'strength', label: 'Güc', min: 0, max: 1, def: 0.3 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 d = uv - 0.5; float r = length(d), a = atan(d.y, d.x);
    vec4 s = vec4(0.0);
    for(int i=0;i<13;i++){
      float t = (float(i)/12.0 - 0.5) * uP.x * uAmt * 0.6 * (0.3 + r);
      s += texture(uTex, 0.5 + vec2(cos(a+t), sin(a+t)) * r);
    }
    return s / 13.0;
  }`,
  map: (p) => ([[p.strength, 0, 0, 0], [0, 0, 0, 0]]),
});

def('motionBlur', {
  label: 'Hərəkət blur', group: 'blur',
  params: [{ id: 'len', label: 'Uzunluq', min: 0, max: 60, def: 16 }, { id: 'angle', label: 'Bucaq', min: 0, max: 360, def: 0 }],
  body: `
  vec4 effect(vec2 uv){
    float a = radians(uP.y); vec2 dir = vec2(cos(a), sin(a)) * uP.x * uAmt / uRes;
    vec4 s = vec4(0.0);
    for(int i=0;i<15;i++){ float t = float(i)/14.0 - 0.5; s += texture(uTex, uv + dir*t); }
    return s/15.0;
  }`,
  map: (p) => ([[p.len, p.angle, 0, 0], [0, 0, 0, 0]]),
});

def('tiltShift', {
  label: 'Tilt-shift', group: 'blur',
  params: [{ id: 'pos', label: 'Fokus Y', min: 0, max: 1, def: 0.5 }, { id: 'width', label: 'Fokus zolağı', min: 0.02, max: 0.8, def: 0.25 }, { id: 'radius', label: 'Blur', min: 1, max: 24, def: 10 }],
  body: `
  vec4 effect(vec2 uv){
    float d = abs(uv.y - uP.x);
    float k = smoothstep(uP.y*0.5, uP.y*0.5 + 0.18, d) * uAmt;
    if(k < 0.01) return texture(uTex, uv);
    float r = uP.z * k;
    vec4 s = vec4(0.0); float w=0.0;
    for(int i=0;i<9;i++){
      float t = float(i)/8.0*2.0-1.0;
      s += texture(uTex, uv + vec2(t*r,0.0)/uRes) + texture(uTex, uv + vec2(0.0,t*r)/uRes); w+=2.0;
    }
    return s/w;
  }`,
  map: (p) => ([[p.pos, p.width, p.radius, 0], [0, 0, 0, 0]]),
});

def('bloom', {
  label: 'Bloom / parıltı', group: 'blur',
  params: [{ id: 'threshold', label: 'Hədd', min: 0, max: 1, def: 0.65 }, { id: 'radius', label: 'Radius', min: 1, max: 30, def: 12 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv); vec3 b = vec3(0.0); float w = 0.0;
    for(int i=0;i<12;i++){
      float a = float(i)*0.5236; vec2 o = vec2(cos(a), sin(a)) * uP.y / uRes;
      vec3 s = texture(uTex, uv + o).rgb;
      b += max(s - uP.x, 0.0); w += 1.0;
    }
    return vec4(c.rgb + b/w * uAmt * 2.4, c.a);
  }`,
  map: (p) => ([[p.threshold, p.radius, 0, 0], [0, 0, 0, 0]]),
});

def('glow', {
  label: 'Yumşaq işıq', group: 'blur',
  params: [{ id: 'radius', label: 'Radius', min: 1, max: 40, def: 16 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv); vec3 b = vec3(0.0);
    for(int i=0;i<10;i++){ float a=float(i)*0.6283; b += texture(uTex, uv + vec2(cos(a),sin(a))*uP.x/uRes).rgb; }
    b /= 10.0;
    vec3 screen = 1.0 - (1.0-c.rgb)*(1.0-b);
    return vec4(mix(c.rgb, screen, uAmt*0.85), c.a);
  }`,
  map: (p) => ([[p.radius, 0, 0, 0], [0, 0, 0, 0]]),
});

def('neonGlow', {
  label: 'Neon kənarlar', group: 'blur',
  params: [{ id: 'hue', label: 'Rəng', min: 0, max: 1, def: 0.55 }, { id: 'thick', label: 'Qalınlıq', min: 0.5, max: 4, def: 1.5 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 t = uP.y / uRes; vec4 c = texture(uTex, uv);
    float gx = luma(texture(uTex, uv+vec2(t.x,0)).rgb) - luma(texture(uTex, uv-vec2(t.x,0)).rgb);
    float gy = luma(texture(uTex, uv+vec2(0,t.y)).rgb) - luma(texture(uTex, uv-vec2(0,t.y)).rgb);
    float e = clamp(length(vec2(gx,gy))*3.0, 0.0, 1.0);
    vec3 n = hsv2rgb(vec3(uP.x, 0.85, 1.0)) * e;
    return vec4(c.rgb + n * uAmt * 1.6, c.a);
  }`,
  map: (p) => ([[p.hue, p.thick, 0, 0], [0, 0, 0, 0]]),
});

def('lightLeak', {
  label: 'İşıq sızması', group: 'blur',
  params: [{ id: 'hue', label: 'Rəng', min: 0, max: 1, def: 0.06 }, { id: 'angle', label: 'Bucaq', min: 0, max: 360, def: 35 }, { id: 'speed', label: 'Hərəkət', min: 0, max: 2, def: 0.3 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float a = radians(uP.y); vec2 d = vec2(cos(a), sin(a));
    float t = dot(uv - 0.5, d) + uTime * uP.z * 0.15;
    float band = exp(-pow((t - 0.25)*3.0, 2.0)) + 0.6*exp(-pow((t+0.1)*5.0, 2.0));
    vec3 leak = hsv2rgb(vec3(uP.x, 0.55, 1.0)) * band;
    vec3 o = 1.0 - (1.0-c.rgb)*(1.0-leak*0.9);
    return vec4(mix(c.rgb, o, uAmt), c.a);
  }`,
  map: (p) => ([[p.hue, p.angle, p.speed, 0], [0, 0, 0, 0]]),
});

def('lensFlare', {
  label: 'Lens flare', group: 'blur',
  params: [{ id: 'x', label: 'Mövqe X', min: 0, max: 1, def: 0.72 }, { id: 'y', label: 'Mövqe Y', min: 0, max: 1, def: 0.28 }, { id: 'size', label: 'Ölçü', min: 0.2, max: 3, def: 1 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec2 p = vec2(uP.x, uP.y); float ar = uRes.x/uRes.y;
    vec2 d = (uv - p) * vec2(ar, 1.0);
    float core = exp(-length(d)*14.0/uP.z);
    float halo = exp(-abs(length(d)-0.22*uP.z)*18.0) * 0.45;
    float streak = exp(-abs(d.y)*220.0) * exp(-abs(d.x)*3.0) * 0.8;
    float ghost = 0.0;
    for(int i=1;i<4;i++){ vec2 g = -d * (float(i)*0.45); ghost += exp(-length(g-d*0.0)*24.0)*0.18; }
    vec3 f = vec3(1.0,0.92,0.78)*core + vec3(0.5,0.75,1.0)*halo + vec3(1.0,0.95,0.9)*streak + vec3(0.8,1.0,0.7)*ghost;
    return vec4(c.rgb + f * uAmt * 1.3, c.a);
  }`,
  map: (p) => ([[p.x, p.y, p.size, 0], [0, 0, 0, 0]]),
});

def('sparkle', {
  label: 'Parıldayan işıqlar', group: 'blur',
  params: [{ id: 'density', label: 'Sıxlıq', min: 1, max: 40, def: 14 }, { id: 'speed', label: 'Sürət', min: 0, max: 3, def: 1 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float ar = uRes.x/uRes.y; vec2 g = uv*vec2(ar,1.0)*uP.x;
    vec2 id = floor(g), f = fract(g) - 0.5;
    float r = hash(id + uSeed);
    float tw = 0.5 + 0.5*sin(uTime*uP.y*3.0 + r*6.28);
    float bright = smoothstep(0.75, 1.0, luma(c.rgb));
    float star = (exp(-abs(f.x)*40.0)*exp(-abs(f.y)*8.0) + exp(-abs(f.y)*40.0)*exp(-abs(f.x)*8.0));
    return vec4(c.rgb + vec3(1.0,0.98,0.9)*star*tw*bright*step(0.72,r)*uAmt*2.0, c.a);
  }`,
  map: (p) => ([[p.density, p.speed, 0, 0], [0, 0, 0, 0]]),
});

/* ------------------------------------------------------------- STİLİZƏ */

def('pixelate', {
  label: 'Pikselləşdirmə', group: 'style',
  params: [{ id: 'size', label: 'Piksel ölçüsü', min: 2, max: 80, def: 14 }],
  body: `
  vec4 effect(vec2 uv){ float s = max(uP.x*uAmt, 1.0); vec2 d = s/uRes;
    return texture(uTex, (floor(uv/d)+0.5)*d); }`,
  map: (p) => ([[p.size, 0, 0, 0], [0, 0, 0, 0]]),
});

def('halftone', {
  label: 'Halftone', group: 'style',
  params: [{ id: 'size', label: 'Nöqtə ölçüsü', min: 2, max: 30, def: 7 }, { id: 'angle', label: 'Bucaq', min: 0, max: 90, def: 30 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float a = radians(uP.y); mat2 R = mat2(cos(a),-sin(a),sin(a),cos(a));
    vec2 p = R * (uv * uRes) / uP.x;
    vec2 f = fract(p) - 0.5;
    float l = luma(texture(uTex, uv).rgb);
    float d = length(f)*2.0;
    float dot_ = smoothstep(l+0.08, l-0.08, d*0.72);
    return vec4(mix(c.rgb, vec3(1.0-dot_), uAmt), c.a);
  }`,
  map: (p) => ([[p.size, p.angle, 0, 0], [0, 0, 0, 0]]),
});

def('dither', {
  label: 'Dither (retro)', group: 'style',
  params: [{ id: 'levels', label: 'Pillə', min: 2, max: 8, def: 3, step: 1 }, { id: 'scale', label: 'Ölçü', min: 1, max: 6, def: 2 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec2 p = floor(uv*uRes/uP.y);
    float b[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
    int ix = int(mod(p.x,4.0)) + int(mod(p.y,4.0))*4;
    float th = (b[ix]+0.5)/16.0 - 0.5;
    float n = max(uP.x,2.0);
    vec3 o = floor(c.rgb*n + th + 0.5)/n;
    return vec4(mix(c.rgb, o, uAmt), c.a);
  }`,
  map: (p) => ([[p.levels, p.scale, 0, 0], [0, 0, 0, 0]]),
});

def('crossHatch', {
  label: 'Ştrix', group: 'style',
  params: [{ id: 'density', label: 'Sıxlıq', min: 20, max: 300, def: 110 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv); float l = luma(c.rgb);
    float ar = uRes.x/uRes.y; vec2 p = uv*vec2(ar,1.0)*uP.x;
    float h = 1.0;
    if(l < 0.85) h = min(h, abs(sin((p.x+p.y)*1.0)));
    if(l < 0.65) h = min(h, abs(sin((p.x-p.y)*1.0)));
    if(l < 0.45) h = min(h, abs(sin((p.x*1.7+p.y*0.3))));
    if(l < 0.25) h = min(h, abs(sin((p.x*0.3-p.y*1.7))));
    float ink = smoothstep(0.0, 0.35, h);
    return vec4(mix(c.rgb, vec3(ink), uAmt), c.a);
  }`,
  map: (p) => ([[p.density, 0, 0, 0], [0, 0, 0, 0]]),
});

def('sketch', {
  label: 'Karandaş eskiz', group: 'style',
  params: [{ id: 'strength', label: 'Güc', min: 0.2, max: 3, def: 1.2 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 t = 1.0/uRes; vec4 c = texture(uTex, uv);
    float gx=0.0, gy=0.0;
    for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){
      float l = luma(texture(uTex, uv + vec2(float(i),float(j))*t).rgb);
      float kx = float(i)*(j==0?2.0:1.0), ky = float(j)*(i==0?2.0:1.0);
      gx += l*kx; gy += l*ky;
    }
    float e = 1.0 - clamp(length(vec2(gx,gy))*uP.x, 0.0, 1.0);
    float paper = 0.93 + 0.07*hash(floor(uv*uRes*0.5));
    return vec4(mix(c.rgb, vec3(e*paper), uAmt), c.a);
  }`,
  map: (p) => ([[p.strength, 0, 0, 0], [0, 0, 0, 0]]),
});

def('edge', {
  label: 'Kənar aşkarlama', group: 'style',
  params: [{ id: 'strength', label: 'Güc', min: 0.5, max: 5, def: 2 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 t = 1.0/uRes; vec4 c = texture(uTex,uv);
    float gx=0.0, gy=0.0;
    for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){
      float l = luma(texture(uTex, uv + vec2(float(i),float(j))*t).rgb);
      gx += l*float(i)*(j==0?2.0:1.0); gy += l*float(j)*(i==0?2.0:1.0);
    }
    float e = clamp(length(vec2(gx,gy))*uP.x,0.0,1.0);
    return vec4(mix(c.rgb, vec3(e), uAmt), c.a);
  }`,
  map: (p) => ([[p.strength, 0, 0, 0], [0, 0, 0, 0]]),
});

def('toon', {
  label: 'Cizgi film', group: 'style',
  params: [{ id: 'steps', label: 'Rəng pilləsi', min: 2, max: 10, def: 5, step: 1 }, { id: 'edge', label: 'Kontur', min: 0, max: 3, def: 1.4 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv); vec2 t = 1.0/uRes;
    vec3 q = floor(c.rgb*uP.x+0.5)/uP.x;
    float gx=0.0, gy=0.0;
    for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){
      float l = luma(texture(uTex, uv+vec2(float(i),float(j))*t).rgb);
      gx += l*float(i)*(j==0?2.0:1.0); gy += l*float(j)*(i==0?2.0:1.0);
    }
    float e = 1.0 - clamp(length(vec2(gx,gy))*uP.y, 0.0, 1.0);
    return vec4(mix(c.rgb, q*e, uAmt), c.a);
  }`,
  map: (p) => ([[p.steps, p.edge, 0, 0], [0, 0, 0, 0]]),
});

def('oilPaint', {
  label: 'Yağlı boya', group: 'style',
  params: [{ id: 'radius', label: 'Radius', min: 1, max: 6, def: 3 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv); vec2 t = uP.x/uRes;
    vec3 best = c.rgb; float bestN = 1e9;
    for(int q=0;q<4;q++){
      vec2 sgn = vec2(q==0||q==3?1.0:-1.0, q<2?1.0:-1.0);
      vec3 sum = vec3(0.0), sum2 = vec3(0.0);
      for(int i=0;i<=2;i++) for(int j=0;j<=2;j++){
        vec3 s = texture(uTex, uv + sgn*vec2(float(i),float(j))*t*0.5).rgb;
        sum += s; sum2 += s*s;
      }
      vec3 m = sum/9.0; vec3 v = abs(sum2/9.0 - m*m);
      float n = v.r+v.g+v.b;
      if(n < bestN){ bestN = n; best = m; }
    }
    return vec4(mix(c.rgb, best, uAmt), c.a);
  }`,
  map: (p) => ([[p.radius, 0, 0, 0], [0, 0, 0, 0]]),
});

def('emboss', {
  label: 'Relyef', group: 'style',
  params: [{ id: 'strength', label: 'Güc', min: 0.2, max: 3, def: 1 }],
  body: `
  vec4 effect(vec2 uv){ vec2 t=1.0/uRes; vec4 c=texture(uTex,uv);
    vec3 o = (texture(uTex,uv-t).rgb - texture(uTex,uv+t).rgb)*uP.x + 0.5;
    return vec4(mix(c.rgb, o, uAmt), c.a); }`,
  map: (p) => ([[p.strength, 0, 0, 0], [0, 0, 0, 0]]),
});

def('ascii', {
  label: 'ASCII mozaika', group: 'style',
  params: [{ id: 'size', label: 'Hüceyrə', min: 6, max: 30, def: 12 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 cell = uP.x/uRes; vec2 id = floor(uv/cell); vec2 f = fract(uv/cell);
    vec3 avg = texture(uTex, (id+0.5)*cell).rgb; float l = luma(avg);
    float lvl = floor(l*5.0);
    vec2 g = floor(f*vec2(3.0,5.0));
    float on = 0.0;
    if(lvl<1.0) on = (g.x==1.0&&g.y==4.0)?1.0:0.0;
    else if(lvl<2.0) on = (g.x==1.0)?((g.y>2.0)?1.0:0.0):0.0;
    else if(lvl<3.0) on = (g.x==1.0||g.y==2.0)?1.0:0.0;
    else if(lvl<4.0) on = (g.y==1.0||g.y==3.0||g.x==1.0)?1.0:0.0;
    else on = (mod(g.x+g.y,2.0)<0.5)?1.0:0.0;
    vec3 o = avg*(0.25+0.9*on);
    return vec4(mix(texture(uTex,uv).rgb, o, uAmt), texture(uTex,uv).a);
  }`,
  map: (p) => ([[p.size, 0, 0, 0], [0, 0, 0, 0]]),
});

/* ------------------------------------------------------------- GLITCH */

def('rgbSplit', {
  label: 'RGB ayrılması', group: 'glitch',
  params: [{ id: 'amount', label: 'Məsafə', min: 0, max: 40, def: 8 }, { id: 'angle', label: 'Bucaq', min: 0, max: 360, def: 0 }],
  body: `
  vec4 effect(vec2 uv){
    float a = radians(uP.y); vec2 d = vec2(cos(a), sin(a)) * uP.x * uAmt / uRes;
    return vec4(texture(uTex, uv+d).r, texture(uTex, uv).g, texture(uTex, uv-d).b, texture(uTex,uv).a);
  }`,
  map: (p) => ([[p.amount, p.angle, 0, 0], [0, 0, 0, 0]]),
});

def('chromAb', {
  label: 'Xromatik aberrasiya', group: 'glitch',
  params: [{ id: 'amount', label: 'Güc', min: 0, max: 1, def: 0.3 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 d = (uv - 0.5) * uP.x * uAmt * 0.06;
    return vec4(texture(uTex, uv + d).r, texture(uTex, uv).g, texture(uTex, uv - d).b, texture(uTex,uv).a);
  }`,
  map: (p) => ([[p.amount, 0, 0, 0], [0, 0, 0, 0]]),
});

def('glitch', {
  label: 'Glitch', group: 'glitch',
  params: [{ id: 'speed', label: 'Tezlik', min: 0.2, max: 6, def: 2 }, { id: 'shift', label: 'Sürüşmə', min: 0, max: 0.3, def: 0.08 }, { id: 'rgb', label: 'RGB', min: 0, max: 1, def: 0.5 }],
  body: `
  vec4 effect(vec2 uv){
    float t = floor(uTime * uP.x * 8.0);
    float band = floor(uv.y * 24.0);
    float r = hash(vec2(band, t + uSeed));
    float hit = step(0.72, r) * uAmt;
    float off = (hash(vec2(band*3.1, t)) - 0.5) * uP.y * hit;
    vec2 u2 = vec2(fract(uv.x + off), uv.y);
    vec3 c;
    float cs = uP.z * hit * 0.02;
    c.r = texture(uTex, u2 + vec2(cs,0)).r;
    c.g = texture(uTex, u2).g;
    c.b = texture(uTex, u2 - vec2(cs,0)).b;
    if(hash(vec2(t, band+9.0)) > 0.96 && hit > 0.0) c = 1.0 - c;
    return vec4(c, texture(uTex,uv).a);
  }`,
  map: (p) => ([[p.speed, p.shift, p.rgb, 0], [0, 0, 0, 0]]),
});

def('blockGlitch', {
  label: 'Blok glitch', group: 'glitch',
  params: [{ id: 'size', label: 'Blok', min: 4, max: 40, def: 14 }, { id: 'speed', label: 'Tezlik', min: 0.2, max: 8, def: 3 }],
  body: `
  vec4 effect(vec2 uv){
    float t = floor(uTime*uP.y*6.0);
    vec2 g = floor(uv*uP.x);
    float r = hash(g + t + uSeed);
    vec2 off = (vec2(hash(g+t*1.7), hash(g+t*3.3)) - 0.5) * 0.12 * step(0.86, r) * uAmt;
    vec4 c = texture(uTex, fract(uv + off));
    if(step(0.97, r)*uAmt > 0.0) c.rgb = c.gbr;
    return c;
  }`,
  map: (p) => ([[p.size, p.speed, 0, 0], [0, 0, 0, 0]]),
});

def('scanlines', {
  label: 'Skan xətləri / CRT', group: 'glitch',
  params: [{ id: 'count', label: 'Xətt sayı', min: 80, max: 1200, def: 420 }, { id: 'curve', label: 'Ekran əyriliyi', min: 0, max: 1, def: 0.25 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 u = uv;
    if(uP.y > 0.001){
      vec2 c = u*2.0-1.0; c *= 1.0 + uP.y*0.12*dot(c,c); u = c*0.5+0.5;
      if(u.x<0.0||u.x>1.0||u.y<0.0||u.y>1.0) return vec4(0.0,0.0,0.0,1.0);
    }
    vec4 c = texture(uTex, u);
    float s = 0.86 + 0.14*sin(u.y*uP.x*3.14159);
    float m = 0.94 + 0.06*sin(u.x*uRes.x*2.0);
    float v = 1.0 - smoothstep(0.6, 1.05, length(u-0.5)*1.42);
    return vec4(mix(c.rgb, c.rgb*s*m*v, uAmt), c.a);
  }`,
  map: (p) => ([[p.count, p.curve, 0, 0], [0, 0, 0, 0]]),
});

def('vhs', {
  label: 'VHS', group: 'glitch',
  params: [{ id: 'noise', label: 'Küy', min: 0, max: 1, def: 0.4 }, { id: 'wobble', label: 'Titrəmə', min: 0, max: 1, def: 0.35 }],
  body: `
  vec4 effect(vec2 uv){
    float w = sin(uv.y*140.0 + uTime*6.0)*0.0014*uP.y + sin(uv.y*17.0 - uTime*2.0)*0.003*uP.y;
    vec2 u = vec2(uv.x + w, uv.y);
    float tape = step(0.995, hash(vec2(floor(uv.y*180.0), floor(uTime*8.0))));
    u.x += tape*0.03*uP.y;
    vec3 c;
    c.r = texture(uTex, u + vec2(0.0035,0.0)).r;
    c.g = texture(uTex, u).g;
    c.b = texture(uTex, u - vec2(0.0035,0.0)).b;
    float n = hash(floor(u*uRes*0.8) + uTime*40.0);
    c += (n-0.5)*0.16*uP.x;
    c *= 0.9 + 0.1*sin(u.y*uRes.y*1.2);
    c = mix(c, c*vec3(1.03,0.99,0.96), 0.6);
    return vec4(mix(texture(uTex,uv).rgb, clamp(c,0.0,1.0), uAmt), texture(uTex,uv).a);
  }`,
  map: (p) => ([[p.noise, p.wobble, 0, 0], [0, 0, 0, 0]]),
});

def('oldFilm', {
  label: 'Köhnə kino', group: 'glitch',
  params: [{ id: 'dust', label: 'Toz', min: 0, max: 1, def: 0.5 }, { id: 'flicker', label: 'Titrəyiş', min: 0, max: 1, def: 0.4 }, { id: 'scratch', label: 'Cızıq', min: 0, max: 1, def: 0.4 }],
  body: `
  vec4 effect(vec2 uv){
    float jx = (hash(vec2(floor(uTime*18.0), 3.0))-0.5)*0.004;
    float jy = (hash(vec2(floor(uTime*18.0), 9.0))-0.5)*0.004;
    vec4 src = texture(uTex, uv + vec2(jx,jy));
    float l = luma(src.rgb);
    vec3 c = vec3(l) * vec3(1.06,0.98,0.84);
    c *= 1.0 - uP.y*0.18*hash(vec2(floor(uTime*20.0), 1.0));
    float sc = step(0.9975, hash(vec2(floor(uv.x*220.0), floor(uTime*10.0))));
    c += sc*uP.z*0.35;
    float d = step(0.9988, hash(floor(uv*uRes*0.35)+floor(uTime*14.0)));
    c -= d*uP.x*0.5;
    float v = 1.0-smoothstep(0.55,1.1,length(uv-0.5)*1.42);
    c *= mix(1.0, v, 0.6);
    return vec4(mix(src.rgb, clamp(c,0.0,1.0), uAmt), src.a);
  }`,
  map: (p) => ([[p.dust, p.flicker, p.scratch, 0], [0, 0, 0, 0]]),
});

def('filmBurn', {
  label: 'Film yanması', group: 'glitch',
  params: [{ id: 'speed', label: 'Sürət', min: 0.1, max: 3, def: 1 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float t = fract(uTime*uP.x*0.35);
    float n = noise2(uv*4.0 + vec2(uTime*0.4, 0.0));
    float edge = smoothstep(t-0.12, t+0.02, n);
    vec3 fire = mix(vec3(1.0,0.35,0.0), vec3(1.0,0.95,0.6), smoothstep(t-0.05, t+0.05, n));
    vec3 o = mix(fire, c.rgb, edge);
    return vec4(mix(c.rgb, o, uAmt), c.a);
  }`,
  map: (p) => ([[p.speed, 0, 0, 0], [0, 0, 0, 0]]),
});

def('strobe', {
  label: 'Strob / flaş', group: 'glitch',
  params: [{ id: 'rate', label: 'Tezlik', min: 0.5, max: 20, def: 6 }, { id: 'hue', label: 'Rəng', min: 0, max: 1, def: 0 }, { id: 'sat', label: 'Doyğunluq', min: 0, max: 1, def: 0 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float f = step(0.5, fract(uTime*uP.x));
    vec3 fl = hsv2rgb(vec3(uP.y, uP.z, 1.0));
    return vec4(mix(c.rgb, fl, f*uAmt*0.85), c.a);
  }`,
  map: (p) => ([[p.rate, p.hue, p.sat, 0], [0, 0, 0, 0]]),
});

def('heatHaze', {
  label: 'İstilik dalğası', group: 'glitch',
  params: [{ id: 'amount', label: 'Güc', min: 0, max: 1, def: 0.4 }, { id: 'speed', label: 'Sürət', min: 0.1, max: 4, def: 1.4 }],
  body: `
  vec4 effect(vec2 uv){
    float n = noise2(vec2(uv.x*14.0, uv.y*6.0 - uTime*uP.y));
    vec2 o = vec2(0.0, (n-0.5)*0.03*uP.x*uAmt);
    return texture(uTex, uv + o);
  }`,
  map: (p) => ([[p.amount, p.speed, 0, 0], [0, 0, 0, 0]]),
});

/* ------------------------------------------------------- DEFORMASİYA */

def('mirror', {
  label: 'Güzgü', group: 'warp',
  params: [{ id: 'mode', label: 'Rejim', min: 0, max: 3, def: 0, step: 1 }],
  body: `
  vec4 effect(vec2 uv){
    int m = int(uP.x+0.5); vec2 u = uv;
    if(m==0) u.x = uv.x < 0.5 ? uv.x : 1.0-uv.x;
    else if(m==1) u.x = uv.x < 0.5 ? 1.0-uv.x : uv.x;
    else if(m==2) u.y = uv.y < 0.5 ? uv.y : 1.0-uv.y;
    else { u.x = uv.x<0.5?uv.x:1.0-uv.x; u.y = uv.y<0.5?uv.y:1.0-uv.y; }
    return mix(texture(uTex,uv), texture(uTex, u*vec2(m<2?2.0:1.0, m>=2?2.0:1.0)*0.5+ (m<2?vec2(0.25,0.0):vec2(0.0,0.25))), uAmt);
  }`,
  map: (p) => ([[p.mode, 0, 0, 0], [0, 0, 0, 0]]),
});

def('kaleido', {
  label: 'Kaleydoskop', group: 'warp',
  params: [{ id: 'sides', label: 'Üz sayı', min: 2, max: 16, def: 6, step: 1 }, { id: 'spin', label: 'Fırlanma', min: -2, max: 2, def: 0.2 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 d = uv - 0.5; float r = length(d);
    float a = atan(d.y, d.x) + uTime*uP.y;
    float seg = 6.28318/max(uP.x,2.0);
    a = abs(mod(a, seg) - seg*0.5);
    vec2 u = 0.5 + vec2(cos(a), sin(a))*r;
    return mix(texture(uTex,uv), texture(uTex, clamp(u,0.001,0.999)), uAmt);
  }`,
  map: (p) => ([[p.sides, p.spin, 0, 0], [0, 0, 0, 0]]),
});

def('fisheye', {
  label: 'Balıq gözü', group: 'warp',
  params: [{ id: 'amount', label: 'Güc', min: -1, max: 1, def: 0.5 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 c = uv*2.0-1.0; float r = length(c);
    float k = 1.0 + uP.x*uAmt*0.6*r*r;
    vec2 u = c/k*0.5+0.5;
    if(u.x<0.0||u.x>1.0||u.y<0.0||u.y>1.0) return vec4(0.0,0.0,0.0,texture(uTex,uv).a);
    return texture(uTex, u);
  }`,
  map: (p) => ([[p.amount, 0, 0, 0], [0, 0, 0, 0]]),
});

def('swirl', {
  label: 'Burulma', group: 'warp',
  params: [{ id: 'amount', label: 'Güc', min: -4, max: 4, def: 1.5 }, { id: 'radius', label: 'Radius', min: 0.1, max: 1, def: 0.5 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 d = uv-0.5; float r = length(d);
    float k = smoothstep(uP.y, 0.0, r) * uP.x * uAmt;
    float a = atan(d.y,d.x) + k;
    return texture(uTex, clamp(0.5 + vec2(cos(a),sin(a))*r, 0.001, 0.999));
  }`,
  map: (p) => ([[p.amount, p.radius, 0, 0], [0, 0, 0, 0]]),
});

def('ripple', {
  label: 'Dalğa', group: 'warp',
  params: [{ id: 'freq', label: 'Tezlik', min: 2, max: 60, def: 18 }, { id: 'amp', label: 'Amplituda', min: 0, max: 0.1, def: 0.012 }, { id: 'speed', label: 'Sürət', min: 0, max: 6, def: 2 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 d = uv-0.5; float r = length(d);
    float w = sin(r*uP.x - uTime*uP.z) * uP.y * uAmt;
    return texture(uTex, clamp(uv + normalize(d+0.0001)*w, 0.001, 0.999));
  }`,
  map: (p) => ([[p.freq, p.amp, p.speed, 0], [0, 0, 0, 0]]),
});

def('wave', {
  label: 'Titrəmə (wave)', group: 'warp',
  params: [{ id: 'freq', label: 'Tezlik', min: 1, max: 40, def: 8 }, { id: 'amp', label: 'Amplituda', min: 0, max: 0.08, def: 0.012 }, { id: 'speed', label: 'Sürət', min: 0, max: 8, def: 2.5 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 o = vec2(sin(uv.y*uP.x + uTime*uP.z), cos(uv.x*uP.x*0.8 - uTime*uP.z*0.9)) * uP.y * uAmt;
    return texture(uTex, clamp(uv+o, 0.001, 0.999));
  }`,
  map: (p) => ([[p.freq, p.amp, p.speed, 0], [0, 0, 0, 0]]),
});

def('shockwave', {
  label: 'Zərbə dalğası', group: 'warp',
  params: [{ id: 'time', label: 'Faza', min: 0, max: 1, def: 0.4 }, { id: 'width', label: 'Qalınlıq', min: 0.02, max: 0.4, def: 0.1 }, { id: 'amp', label: 'Güc', min: 0, max: 0.2, def: 0.05 }],
  body: `
  vec4 effect(vec2 uv){
    float ar = uRes.x/uRes.y;
    vec2 d = (uv-0.5)*vec2(ar,1.0); float r = length(d);
    float t = uP.x > 0.0 ? uP.x : uProg;
    float ring = smoothstep(t-uP.y, t, r) * (1.0 - smoothstep(t, t+uP.y, r));
    vec2 u = uv + normalize(d+0.0001)*ring*uP.z*uAmt;
    vec4 c = texture(uTex, clamp(u,0.001,0.999));
    return vec4(c.rgb + ring*0.12*uAmt, c.a);
  }`,
  map: (p) => ([[p.time, p.width, p.amp, 0], [0, 0, 0, 0]]),
});

def('tunnel', {
  label: 'Tunel', group: 'warp',
  params: [{ id: 'speed', label: 'Sürət', min: 0, max: 3, def: 0.6 }, { id: 'reps', label: 'Təkrar', min: 1, max: 8, def: 3 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 d = uv-0.5; float r = length(d)*2.0;
    float a = atan(d.y,d.x)/6.28318+0.5;
    vec2 u = vec2(a*uP.y, fract(1.0/max(r,0.04)*0.3 + uTime*uP.x*0.3));
    return mix(texture(uTex,uv), texture(uTex, fract(u)), uAmt);
  }`,
  map: (p) => ([[p.speed, p.reps, 0, 0], [0, 0, 0, 0]]),
});

def('prism', {
  label: 'Prizma', group: 'warp',
  params: [{ id: 'amount', label: 'Güc', min: 0, max: 1, def: 0.35 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 d = (uv-0.5)*uP.x*uAmt*0.1;
    vec3 c;
    c.r = texture(uTex, uv + d*1.0).r;
    c.g = texture(uTex, uv + d*0.5).g;
    c.b = texture(uTex, uv + d*0.0).b;
    float l = luma(c)*0.12*uAmt;
    return vec4(c + hsv2rgb(vec3(fract(length(uv-0.5)*2.0), 0.7, 1.0))*l, texture(uTex,uv).a);
  }`,
  map: (p) => ([[p.amount, 0, 0, 0], [0, 0, 0, 0]]),
});

def('barrel', {
  label: 'Lens əyriliyi', group: 'warp',
  params: [{ id: 'k1', label: 'Əyrilik', min: -0.6, max: 0.6, def: 0.2 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 c = uv*2.0-1.0; float r2 = dot(c,c);
    vec2 u = (c*(1.0 + uP.x*uAmt*r2))*0.5+0.5;
    if(u.x<0.0||u.x>1.0||u.y<0.0||u.y>1.0) return vec4(0.0,0.0,0.0,1.0);
    return texture(uTex,u);
  }`,
  map: (p) => ([[p.k1, 0, 0, 0], [0, 0, 0, 0]]),
});

/* -------------------------------------------------------------- KEY/ALFA */

def('chromaKey', {
  label: 'Yaşıl ekran', group: 'key',
  params: [
    { id: 'hue', label: 'Açar rəngi', min: 0, max: 1, def: 0.33 },
    { id: 'similarity', label: 'Oxşarlıq', min: 0.01, max: 0.8, def: 0.3 },
    { id: 'smooth', label: 'Yumşaqlıq', min: 0, max: 0.5, def: 0.08 },
    { id: 'spill', label: 'Spill təmizliyi', min: 0, max: 1, def: 0.5 },
  ],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec3 h = rgb2hsv(c.rgb);
    float dh = abs(h.x - uP.x); dh = min(dh, 1.0-dh);
    float m = smoothstep(uP.y, uP.y+uP.z+0.001, dh/ max(h.y,0.001) * 0.6 + (1.0-h.y)*0.5);
    float a = clamp(m, 0.0, 1.0);
    vec3 o = c.rgb;
    float l = luma(o);
    o = mix(o, vec3(l), (1.0-a)*uP.w);
    return vec4(o, c.a * mix(1.0, a, uAmt));
  }`,
  map: (p) => ([[p.hue, p.similarity, p.smooth, p.spill], [0, 0, 0, 0]]),
});

def('lumaKey', {
  label: 'Luma açarı', group: 'key',
  params: [{ id: 'level', label: 'Səviyyə', min: 0, max: 1, def: 0.12 }, { id: 'soft', label: 'Yumşaqlıq', min: 0, max: 0.5, def: 0.08 }, { id: 'invert', label: 'Tərs', min: 0, max: 1, def: 0, step: 1 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv); float l = luma(c.rgb);
    float a = smoothstep(uP.x, uP.x+uP.y+0.001, l);
    if(uP.z > 0.5) a = 1.0-a;
    return vec4(c.rgb, c.a * mix(1.0, a, uAmt));
  }`,
  map: (p) => ([[p.level, p.soft, p.invert, 0], [0, 0, 0, 0]]),
});

/* ------------------------------------------------------------- ATMOSFER */

def('snow', {
  label: 'Qar', group: 'atmo',
  params: [{ id: 'density', label: 'Sıxlıq', min: 1, max: 12, def: 5 }, { id: 'speed', label: 'Sürət', min: 0.1, max: 3, def: 1 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv); float ar = uRes.x/uRes.y; float acc = 0.0;
    for(int L=0; L<3; L++){
      float s = 1.0 + float(L)*0.9;
      float sp = uP.y*(0.25 + float(L)*0.18);
      vec2 g = vec2(uv.x*ar, uv.y) * uP.x * s * 6.0;
      g.y += uTime*sp*3.0; g.x += sin(uTime*sp + float(L))*0.6;
      vec2 id = floor(g), f = fract(g)-0.5;
      float r = hash(id + float(L)*37.0 + uSeed);
      float on = step(0.93 - 0.01*float(L), r);
      acc += on * exp(-dot(f,f)*(40.0 - float(L)*10.0)) * (0.5+0.5*r);
    }
    return vec4(c.rgb + vec3(1.0)*clamp(acc,0.0,1.0)*uAmt, c.a);
  }`,
  map: (p) => ([[p.density, p.speed, 0, 0], [0, 0, 0, 0]]),
});

def('rain', {
  label: 'Yağış', group: 'atmo',
  params: [{ id: 'density', label: 'Sıxlıq', min: 1, max: 14, def: 6 }, { id: 'speed', label: 'Sürət', min: 0.2, max: 4, def: 1.6 }, { id: 'tilt', label: 'Maillik', min: -0.5, max: 0.5, def: 0.12 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv); float ar = uRes.x/uRes.y; float acc=0.0;
    for(int L=0;L<2;L++){
      float s = 1.0+float(L)*1.2;
      vec2 p = vec2(uv.x*ar + uv.y*uP.z, uv.y);
      vec2 g = p * vec2(uP.x*12.0*s, uP.x*2.2*s);
      g.y += uTime*uP.y*(14.0+float(L)*10.0);
      vec2 id = floor(g), f = fract(g)-0.5;
      float r = hash(id + float(L)*13.0 + uSeed);
      acc += step(0.88, r) * exp(-abs(f.x)*34.0) * exp(-abs(f.y)*2.0) * 0.8;
    }
    vec3 o = c.rgb + vec3(0.75,0.82,1.0)*clamp(acc,0.0,1.0)*uAmt*0.8;
    return vec4(mix(c.rgb, o*0.97, uAmt*0.9 + 0.1), c.a);
  }`,
  map: (p) => ([[p.density, p.speed, p.tilt, 0], [0, 0, 0, 0]]),
});

def('dust', {
  label: 'Toz zərrəcikləri', group: 'atmo',
  params: [{ id: 'density', label: 'Sıxlıq', min: 1, max: 12, def: 4 }, { id: 'speed', label: 'Sürət', min: 0, max: 2, def: 0.4 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv); float ar = uRes.x/uRes.y; float acc = 0.0;
    for(int L=0;L<3;L++){
      float s = 1.0+float(L)*0.7;
      vec2 g = vec2(uv.x*ar, uv.y)*uP.x*5.0*s;
      g += vec2(sin(uTime*uP.y*0.6+float(L)*2.0), cos(uTime*uP.y*0.4+float(L)))*0.8;
      vec2 id = floor(g), f = fract(g)-0.5;
      float r = hash(id+float(L)*51.0+uSeed);
      acc += step(0.9, r)*exp(-dot(f,f)*60.0)*(0.4+0.6*sin(uTime*2.0+r*6.28));
    }
    return vec4(c.rgb + vec3(1.0,0.97,0.9)*clamp(acc,0.0,1.0)*uAmt*0.9, c.a);
  }`,
  map: (p) => ([[p.density, p.speed, 0, 0], [0, 0, 0, 0]]),
});

def('fog', {
  label: 'Duman', group: 'atmo',
  params: [{ id: 'amount', label: 'Sıxlıq', min: 0, max: 1, def: 0.4 }, { id: 'speed', label: 'Hərəkət', min: 0, max: 2, def: 0.3 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float n = 0.0, a = 0.5, f = 1.0;
    for(int i=0;i<4;i++){ n += a*noise2(uv*f*3.0 + vec2(uTime*uP.y*0.2*f, uTime*uP.y*0.1)); a*=0.5; f*=2.0; }
    vec3 o = mix(c.rgb, vec3(0.78,0.82,0.86), clamp(n*uP.x*1.3,0.0,0.85)*uAmt);
    return vec4(o, c.a);
  }`,
  map: (p) => ([[p.amount, p.speed, 0, 0], [0, 0, 0, 0]]),
});

def('bokehLights', {
  label: 'Bokeh işıqları', group: 'atmo',
  params: [{ id: 'density', label: 'Sıxlıq', min: 1, max: 10, def: 3 }, { id: 'size', label: 'Ölçü', min: 0.2, max: 3, def: 1 }, { id: 'hue', label: 'Rəng', min: 0, max: 1, def: 0.1 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv); float ar = uRes.x/uRes.y; vec3 acc = vec3(0.0);
    for(int L=0;L<3;L++){
      vec2 g = vec2(uv.x*ar, uv.y)*uP.x*3.0*(1.0+float(L)*0.5);
      g += vec2(uTime*0.05*float(L+1), -uTime*0.03*float(L+1));
      vec2 id = floor(g), f = fract(g)-0.5;
      float r = hash(id+float(L)*23.0+uSeed);
      float on = step(0.82, r);
      float d = length(f)/ (0.42*uP.y);
      float disc = smoothstep(1.0, 0.72, d) * (0.65 + 0.35*smoothstep(0.95,1.0,d));
      acc += hsv2rgb(vec3(fract(uP.z + r*0.25), 0.45, 1.0)) * disc * on * (0.4+0.6*r);
    }
    return vec4(1.0-(1.0-c.rgb)*(1.0-clamp(acc,0.0,1.0)*uAmt*0.8), c.a);
  }`,
  map: (p) => ([[p.density, p.size, p.hue, 0], [0, 0, 0, 0]]),
});

/* ---------------------------------------------------------- KADR/ÇƏRÇİVƏ */

def('frame', {
  label: 'Çərçivə', group: 'frame',
  params: [{ id: 'width', label: 'Qalınlıq', min: 0, max: 0.2, def: 0.03 }, { id: 'radius', label: 'Künc radiusu', min: 0, max: 0.3, def: 0.0 }, { id: 'hue', label: 'Rəng', min: 0, max: 1, def: 0 }, { id: 'light', label: 'Parlaqlıq', min: 0, max: 1, def: 1 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float ar = uRes.x/uRes.y;
    vec2 p = abs(uv-0.5)*2.0; p.x *= 1.0;
    vec2 b = vec2(1.0) - uP.x*2.0*vec2(1.0/max(ar,0.001)*ar, 1.0);
    vec2 q = max(p - b + uP.y, 0.0);
    float d = length(q) - uP.y;
    float inside = 1.0 - smoothstep(0.0, 0.004, d);
    vec3 col = hsv2rgb(vec3(uP.z, uP.z<0.002?0.0:0.6, uP.w));
    return vec4(mix(col, c.rgb, inside), max(c.a, 1.0-inside));
  }`,
  map: (p) => ([[p.width, p.radius, p.hue, p.light]]),
});

def('splitScreen', {
  label: 'Təkrar kadr', group: 'frame',
  params: [{ id: 'cols', label: 'Sütun', min: 1, max: 5, def: 2, step: 1 }, { id: 'rows', label: 'Sətir', min: 1, max: 5, def: 2, step: 1 }, { id: 'flip', label: 'Güzgülü', min: 0, max: 1, def: 1, step: 1 }],
  body: `
  vec4 effect(vec2 uv){
    vec2 n = vec2(max(uP.x,1.0), max(uP.y,1.0));
    vec2 g = uv*n; vec2 id = floor(g); vec2 f = fract(g);
    if(uP.z > 0.5){ if(mod(id.x,2.0)>0.5) f.x = 1.0-f.x; if(mod(id.y,2.0)>0.5) f.y = 1.0-f.y; }
    return mix(texture(uTex,uv), texture(uTex, f), uAmt);
  }`,
  map: (p) => ([[p.cols, p.rows, p.flip, 0], [0, 0, 0, 0]]),
});

export const FX_GROUPS = {
  color: 'Rəng və korreksiya',
  blur: 'Blur və işıq',
  style: 'Stilizə',
  glitch: 'Glitch və retro',
  warp: 'Deformasiya',
  key: 'Açar (key)',
  atmo: 'Atmosfer',
  frame: 'Kadr',
};

/* ============================================ ƏLAVƏ EFFEKTLƏR (v3.1) */

def('cinemaBars', {
  label: 'Sinema zolaqları', group: 'frame',
  params: [{ id: 'ratio', label: 'Nisbət', min: 1.5, max: 2.76, def: 2.39 }, { id: 'soft', label: 'Kənar', min: 0, max: 0.02, def: 0.001 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float frameAR = uRes.x/uRes.y;
    float want = uP.x;
    float keep = frameAR/want;
    float hh = clamp(keep*0.5, 0.02, 0.5);
    float d = abs(uv.y-0.5);
    float m = 1.0 - smoothstep(hh, hh+uP.y+0.0005, d);
    return vec4(c.rgb*mix(1.0, m, uAmt), c.a);
  }`,
  map: (p) => ([[p.ratio, p.soft, 0, 0], [0, 0, 0, 0]]),
});

def('lightRays', {
  label: 'İşıq şüaları', group: 'blur',
  params: [{ id: 'x', label: 'Mənbə X', min: 0, max: 1, def: 0.5 }, { id: 'y', label: 'Mənbə Y', min: 0, max: 1, def: 0.1 }, { id: 'density', label: 'Uzunluq', min: 0.2, max: 1.5, def: 0.7 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec2 src = vec2(uP.x, uP.y);
    vec3 acc = vec3(0.0); float w = 0.0;
    for(int i=0;i<18;i++){
      float t = float(i)/17.0;
      vec2 p = mix(uv, src, t*uP.z);
      vec3 s = texture(uTex, clamp(p,0.001,0.999)).rgb;
      float br = max(0.0, luma(s)-0.62);
      acc += s*br*(1.0-t); w += 1.0;
    }
    acc /= w;
    return vec4(c.rgb + acc*uAmt*4.0, c.a);
  }`,
  map: (p) => ([[p.x, p.y, p.density, 0], [0, 0, 0, 0]]),
});

def('starFilter', {
  label: 'Ulduz filtri', group: 'blur',
  params: [{ id: 'points', label: 'Şüa sayı', min: 2, max: 8, def: 4, step: 1 }, { id: 'len', label: 'Uzunluq', min: 0.02, max: 0.3, def: 0.1 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec3 acc = vec3(0.0);
    int n = int(uP.x+0.5);
    for(int k=0;k<8;k++){
      if(k>=n) break;
      float a = 3.14159*float(k)/float(n);
      vec2 d = vec2(cos(a), sin(a));
      for(int i=1;i<10;i++){
        float t = float(i)/9.0;
        vec2 o = d*t*uP.y;
        vec3 s1 = texture(uTex, clamp(uv+o,0.001,0.999)).rgb;
        vec3 s2 = texture(uTex, clamp(uv-o,0.001,0.999)).rgb;
        acc += (max(s1-0.72,0.0)+max(s2-0.72,0.0))*(1.0-t);
      }
    }
    return vec4(c.rgb + acc*uAmt*0.5, c.a);
  }`,
  map: (p) => ([[p.points, p.len, 0, 0], [0, 0, 0, 0]]),
});

def('hologram', {
  label: 'Holoqram', group: 'glitch',
  params: [{ id: 'lines', label: 'Xətt sıxlığı', min: 100, max: 1200, def: 420 }, { id: 'hue', label: 'Rəng', min: 0, max: 1, def: 0.52 }],
  body: `
  vec4 effect(vec2 uv){
    float off = sin(uv.y*40.0 + uTime*3.0)*0.002;
    vec3 c = texture(uTex, clamp(uv+vec2(off,0.0),0.001,0.999)).rgb;
    float l = luma(c);
    vec3 tint = hsv2rgb(vec3(uP.y, 0.75, 1.0));
    vec3 o = tint*(0.25+l*1.15);
    float scan = 0.65 + 0.35*sin(uv.y*uP.x*3.14159 + uTime*6.0);
    float band = smoothstep(0.0,0.08, fract(uv.y*2.0 - uTime*0.35));
    o *= scan*(0.85+0.15*band);
    o += tint*0.12*step(0.995, hash(vec2(floor(uv.y*120.0), floor(uTime*10.0))));
    return vec4(mix(texture(uTex,uv).rgb, o, uAmt), texture(uTex,uv).a);
  }`,
  map: (p) => ([[p.lines, p.hue, 0, 0], [0, 0, 0, 0]]),
});

def('matrixRain', {
  label: 'Rəqəm yağışı', group: 'atmo',
  params: [{ id: 'cols', label: 'Sütun', min: 10, max: 90, def: 34 }, { id: 'speed', label: 'Sürət', min: 0.2, max: 4, def: 1.4 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float cols = uP.x;
    float cx = floor(uv.x*cols);
    float sp = 0.4 + hash(vec2(cx, 3.0))*1.4;
    float head = fract(hash(vec2(cx,7.0)) + uTime*uP.y*sp*0.25);
    float y = 1.0 - uv.y;
    float d = fract(y - head + 1.0);
    float glow = exp(-d*7.0);
    float cell = step(0.35, hash(vec2(cx, floor(y*34.0) + floor(uTime*8.0*sp))));
    vec3 g = vec3(0.25,1.0,0.45)*glow*cell;
    g += vec3(0.8,1.0,0.9)*exp(-d*55.0)*cell;
    return vec4(c.rgb + g*uAmt, c.a);
  }`,
  map: (p) => ([[p.cols, p.speed, 0, 0], [0, 0, 0, 0]]),
});

def('speedLines', {
  label: 'Sürət xətləri', group: 'atmo',
  params: [{ id: 'count', label: 'Sıxlıq', min: 10, max: 180, def: 70 }, { id: 'speed', label: 'Sürət', min: 0.2, max: 6, def: 2.5 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec2 d = uv-0.5;
    float a = atan(d.y,d.x), r = length(d);
    float id = floor((a+3.14159)/6.28318*uP.x);
    float rnd = hash(vec2(id, 1.0));
    float ph = fract(rnd + uTime*uP.y*(0.4+rnd*0.8));
    float band = exp(-abs(r - ph*0.85)*34.0);
    float thin = exp(-abs(fract((a+3.14159)/6.28318*uP.x)-0.5)*22.0);
    float m = band*thin*smoothstep(0.1,0.45,r);
    return vec4(c.rgb + vec3(1.0)*m*uAmt*1.4, c.a);
  }`,
  map: (p) => ([[p.count, p.speed, 0, 0], [0, 0, 0, 0]]),
});

def('frost', {
  label: 'Buz / şaxta', group: 'warp',
  params: [{ id: 'amount', label: 'Güc', min: 0, max: 1, def: 0.5 }, { id: 'scale', label: 'Ölçü', min: 2, max: 40, def: 14 }],
  body: `
  vec4 effect(vec2 uv){
    float n1 = noise2(uv*uP.y), n2 = noise2(uv*uP.y*2.3+9.1);
    vec2 o = (vec2(n1,n2)-0.5)*0.03*uP.x*uAmt;
    vec4 c = texture(uTex, clamp(uv+o,0.001,0.999));
    float ice = smoothstep(0.55,0.95,n1*0.6+n2*0.6);
    vec3 col = mix(c.rgb, mix(c.rgb, vec3(0.78,0.9,1.0), 0.55), ice*uAmt);
    return vec4(col, c.a);
  }`,
  map: (p) => ([[p.amount, p.scale, 0, 0], [0, 0, 0, 0]]),
});

def('fireGlow', {
  label: 'Alov işığı', group: 'atmo',
  params: [{ id: 'height', label: 'Hündürlük', min: 0.05, max: 0.8, def: 0.3 }, { id: 'speed', label: 'Sürət', min: 0.2, max: 4, def: 1.6 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float y = 1.0-uv.y;
    float n = 0.0, amp = 0.5, f = 3.0;
    for(int i=0;i<3;i++){ n += amp*noise2(vec2(uv.x*f, y*f*0.6 - uTime*uP.y)); amp*=0.5; f*=2.2; }
    float m = smoothstep(uP.x, 0.0, y - n*uP.x*0.55);
    vec3 fire = mix(vec3(1.0,0.25,0.0), vec3(1.0,0.92,0.45), smoothstep(0.0,uP.x,y*0.8));
    return vec4(1.0-(1.0-c.rgb)*(1.0-fire*m*uAmt*0.9), c.a);
  }`,
  map: (p) => ([[p.height, p.speed, 0, 0], [0, 0, 0, 0]]),
});

def('waterReflect', {
  label: 'Su əksi', group: 'warp',
  params: [{ id: 'line', label: 'Üfüq', min: 0.3, max: 0.95, def: 0.68 }, { id: 'amount', label: 'Dalğa', min: 0, max: 0.06, def: 0.014 }],
  body: `
  vec4 effect(vec2 uv){
    if(uv.y < uP.x) return texture(uTex, uv);
    float d = uv.y - uP.x;
    float w = sin(d*70.0 - uTime*3.0)*uP.y*(0.3+d*2.0);
    vec2 u2 = vec2(uv.x + w, uP.x - d*0.95);
    vec4 r = texture(uTex, clamp(u2,0.001,0.999));
    vec3 col = mix(r.rgb*vec3(0.75,0.85,1.0), vec3(0.08,0.14,0.22), clamp(d*1.6,0.0,0.65));
    return vec4(mix(texture(uTex,uv).rgb, col, uAmt), r.a);
  }`,
  map: (p) => ([[p.line, p.amount, 0, 0], [0, 0, 0, 0]]),
});

def('tvOff', {
  label: 'Televizor sönür', group: 'glitch',
  params: [{ id: 'phase', label: 'Faza', min: 0, max: 1, def: 0 }],
  body: `
  vec4 effect(vec2 uv){
    float t = uP.x > 0.001 ? uP.x : uProg;
    float k = clamp(t*uAmt, 0.0, 1.0);
    float h = max(0.002, 1.0-pow(k,0.6));
    float w = max(0.002, 1.0-pow(max(0.0,k-0.6)/0.4, 2.0));
    vec2 c = (uv-0.5)/vec2(w,h)+0.5;
    if(c.x<0.0||c.x>1.0||c.y<0.0||c.y>1.0) return vec4(0.0,0.0,0.0,1.0);
    vec4 col = texture(uTex, c);
    float flash = smoothstep(0.55,0.75,k)*(1.0-smoothstep(0.75,0.95,k));
    return vec4(col.rgb + flash*1.6, col.a);
  }`,
  map: (p) => ([[p.phase, 0, 0, 0], [0, 0, 0, 0]]),
});

def('softFocus', {
  label: 'Yumşaq fokus (gözəllik)', group: 'blur',
  params: [{ id: 'radius', label: 'Radius', min: 1, max: 30, def: 10 }, { id: 'keep', label: 'Detal saxla', min: 0, max: 1, def: 0.55 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec3 b = vec3(0.0);
    for(int i=0;i<10;i++){ float a=float(i)*0.6283; b += texture(uTex, clamp(uv+vec2(cos(a),sin(a))*uP.x/uRes,0.001,0.999)).rgb; }
    b /= 10.0;
    vec3 soft = mix(b, c.rgb, uP.y);
    vec3 o = 1.0-(1.0-soft)*(1.0-b*0.25);
    return vec4(mix(c.rgb, o, uAmt), c.a);
  }`,
  map: (p) => ([[p.radius, p.keep, 0, 0], [0, 0, 0, 0]]),
});

def('paper', {
  label: 'Kağız teksturası', group: 'style',
  params: [{ id: 'scale', label: 'Ölçü', min: 1, max: 20, def: 6 }, { id: 'warm', label: 'İstilik', min: 0, max: 1, def: 0.5 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float n = noise2(uv*uRes/(60.0/uP.x))*0.6 + noise2(uv*uRes/(18.0/uP.x))*0.4;
    vec3 pap = vec3(1.0, 0.97-0.03*uP.y, 0.92-0.08*uP.y);
    vec3 o = c.rgb*pap*(0.88+0.24*n);
    float fib = smoothstep(0.75,1.0,noise2(vec2(uv.x*uRes.x*0.25, uv.y*uRes.y*0.02)));
    o -= fib*0.05;
    return vec4(mix(c.rgb, clamp(o,0.0,1.0), uAmt), c.a);
  }`,
  map: (p) => ([[p.scale, p.warm, 0, 0], [0, 0, 0, 0]]),
});

def('spotlight', {
  label: 'Projektor', group: 'frame',
  params: [{ id: 'x', label: 'Mərkəz X', min: 0, max: 1, def: 0.5 }, { id: 'y', label: 'Mərkəz Y', min: 0, max: 1, def: 0.5 }, { id: 'size', label: 'Ölçü', min: 0.05, max: 1.2, def: 0.4 }, { id: 'soft', label: 'Yumşaqlıq', min: 0.01, max: 0.8, def: 0.3 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    float ar = uRes.x/uRes.y;
    vec2 d = (uv - vec2(uP.x, uP.y))*vec2(ar,1.0);
    float m = 1.0 - smoothstep(uP.z, uP.z+uP.w, length(d));
    return vec4(c.rgb*mix(1.0, mix(0.12, 1.0, m), uAmt), c.a);
  }`,
  map: (p) => ([[p.x, p.y, p.size, p.soft], [0, 0, 0, 0]]),
});

def('dreamBlur', {
  label: 'Yuxu (dream)', group: 'blur',
  params: [{ id: 'radius', label: 'Radius', min: 2, max: 40, def: 18 }, { id: 'hue', label: 'Çalar', min: 0, max: 1, def: 0.75 }],
  body: `
  vec4 effect(vec2 uv){
    vec4 c = texture(uTex, uv);
    vec3 b = vec3(0.0);
    for(int i=0;i<12;i++){
      float a=float(i)*0.5236;
      b += texture(uTex, clamp(uv+vec2(cos(a),sin(a))*uP.x/uRes*(0.6+0.4*hash(vec2(float(i),1.0))),0.001,0.999)).rgb;
    }
    b/=12.0;
    vec3 tint = hsv2rgb(vec3(uP.y,0.35,1.0));
    vec3 o = 1.0-(1.0-c.rgb)*(1.0-b*tint*0.75);
    o = mix(o, o*tint, 0.18);
    return vec4(mix(c.rgb, o, uAmt), c.a);
  }`,
  map: (p) => ([[p.radius, p.hue, 0, 0], [0, 0, 0, 0]]),
});
