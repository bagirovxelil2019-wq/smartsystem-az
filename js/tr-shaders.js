// Montaj Studio v3 — keçid (transition) shader kitabxanası
// Uniformlar: uTexA (çıxan kadr), uTexB (gələn kadr), uProg 0..1, uRes, uAmt, uP, uP2

export const TR = {};
const def = (id, o) => { TR[id] = o; };

const G = {
  dissolve: 'Əriyən',
  slide: 'Sürüşmə',
  wipe: 'Silinmə',
  zoom: 'Zoom və fırlanma',
  distort: 'Deformasiya',
  flash: 'Flaş və glitch',
  shape: 'Forma',
  threed: '3D',
};

/* --------------------------------------------------------- ƏRİYƏN */

def('fade', {
  label: 'Fade', group: 'dissolve', params: [],
  body: `vec4 trans(vec2 uv){ return mix(A(uv), B(uv), p); }`,
});

def('dipBlack', {
  label: 'Qaradan keçid', group: 'dissolve', params: [],
  body: `vec4 trans(vec2 uv){
    float k = smoothstep(0.0,0.5,p), k2 = smoothstep(0.5,1.0,p);
    vec4 a = mix(A(uv), vec4(0.0,0.0,0.0,1.0), k);
    return mix(a, B(uv), k2); }`,
});

def('dipWhite', {
  label: 'Ağdan keçid', group: 'dissolve', params: [],
  body: `vec4 trans(vec2 uv){
    float k = smoothstep(0.0,0.5,p), k2 = smoothstep(0.5,1.0,p);
    vec4 a = mix(A(uv), vec4(1.0), k);
    return mix(a, B(uv), k2); }`,
});

def('dipColor', {
  label: 'Rəngdən keçid', group: 'dissolve',
  params: [{ id: 'hue', label: 'Rəng', min: 0, max: 1, def: 0.08 }],
  body: `vec4 trans(vec2 uv){
    vec4 f = vec4(hsv2rgb(vec3(uP.x, 0.8, 1.0)), 1.0);
    float k = smoothstep(0.0,0.5,p), k2 = smoothstep(0.5,1.0,p);
    return mix(mix(A(uv), f, k), B(uv), k2); }`,
});

def('noiseDissolve', {
  label: 'Küylü əriyən', group: 'dissolve',
  params: [{ id: 'scale', label: 'Dənə', min: 0.5, max: 8, def: 2 }],
  body: `vec4 trans(vec2 uv){
    float n = noise2(uv*uRes/(40.0/uP.x));
    float k = smoothstep(n-0.25, n+0.25, p*1.5-0.25);
    return mix(A(uv), B(uv), k); }`,
});

def('pixelDissolve', {
  label: 'Piksel əriyən', group: 'dissolve',
  params: [{ id: 'size', label: 'Blok', min: 4, max: 80, def: 24 }],
  body: `vec4 trans(vec2 uv){
    vec2 g = floor(uv*uP.x);
    float r = hash(g);
    return mix(A(uv), B(uv), step(r, p)); }`,
});

def('blurFade', {
  label: 'Blur fade', group: 'dissolve',
  params: [{ id: 'radius', label: 'Blur', min: 2, max: 60, def: 22 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159);
    float r = uP.x*k/uRes.x;
    vec4 a = vec4(0.0), b = vec4(0.0);
    for(int i=0;i<8;i++){
      float ang = float(i)*0.7854; vec2 o = vec2(cos(ang),sin(ang))*r;
      a += A(clamp(uv+o,0.001,0.999)); b += B(clamp(uv+o,0.001,0.999));
    }
    return mix(a/8.0, b/8.0, smoothstep(0.35,0.65,p)); }`,
});

def('pixelize', {
  label: 'Piksel keçid', group: 'dissolve',
  params: [{ id: 'max', label: 'Maks blok', min: 8, max: 120, def: 48 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159);
    float s = max(1.0, uP.x*k);
    vec2 d = s/uRes; vec2 u = (floor(uv/d)+0.5)*d;
    return mix(A(u), B(u), smoothstep(0.4,0.6,p)); }`,
});

/* --------------------------------------------------------- SÜRÜŞMƏ */

const slide = (id, label, dx, dy, mode) => def(id, {
  label, group: 'slide', params: [],
  body: `vec4 trans(vec2 uv){
    vec2 d = vec2(${dx}, ${dy});
    float e = ease(p);
    ${mode === 'push' ? `
    vec4 a = A(clamp(uv + d*e, 0.0001, 0.9999));
    vec4 b = B(clamp(uv + d*(e-1.0), 0.0001, 0.9999));
    vec2 ib = uv + d*(e-1.0);
    return (ib.x>=0.0&&ib.x<=1.0&&ib.y>=0.0&&ib.y<=1.0) ? b : a;`
    : mode === 'cover' ? `
    vec2 ib = uv + d*(e-1.0);
    if(ib.x>=0.0&&ib.x<=1.0&&ib.y>=0.0&&ib.y<=1.0) return B(ib);
    return A(uv);`
    : `
    vec2 ia = uv + d*e;
    if(ia.x>=0.0&&ia.x<=1.0&&ia.y>=0.0&&ia.y<=1.0) return A(ia);
    return B(uv);`}
  }`,
});
slide('pushLeft', 'Sola it', '1.0', '0.0', 'push');
slide('pushRight', 'Sağa it', '-1.0', '0.0', 'push');
slide('pushUp', 'Yuxarı it', '0.0', '1.0', 'push');
slide('pushDown', 'Aşağı it', '0.0', '-1.0', 'push');
slide('coverLeft', 'Soldan örtmə', '1.0', '0.0', 'cover');
slide('coverRight', 'Sağdan örtmə', '-1.0', '0.0', 'cover');
slide('coverUp', 'Aşağıdan örtmə', '0.0', '1.0', 'cover');
slide('coverDown', 'Yuxarıdan örtmə', '0.0', '-1.0', 'cover');
slide('revealLeft', 'Sola açılma', '1.0', '0.0', 'reveal');
slide('revealUp', 'Yuxarı açılma', '0.0', '1.0', 'reveal');

def('whipLeft', {
  label: 'Whip pan (sol)', group: 'slide',
  params: [{ id: 'blur', label: 'Blur', min: 0, max: 1, def: 0.6 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p); float k = sin(p*3.14159)*uP.x;
    vec4 s = vec4(0.0);
    for(int i=0;i<10;i++){
      float t = (float(i)/9.0-0.5)*0.22*k;
      vec2 ua = clamp(uv + vec2(e+t,0.0), 0.0001, 0.9999);
      vec2 ub = uv + vec2(e-1.0+t, 0.0);
      s += (ub.x>=0.0&&ub.x<=1.0) ? B(clamp(ub,0.0001,0.9999)) : A(ua);
    }
    return s/10.0; }`,
});

def('whipRight', {
  label: 'Whip pan (sağ)', group: 'slide',
  params: [{ id: 'blur', label: 'Blur', min: 0, max: 1, def: 0.6 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p); float k = sin(p*3.14159)*uP.x;
    vec4 s = vec4(0.0);
    for(int i=0;i<10;i++){
      float t = (float(i)/9.0-0.5)*0.22*k;
      vec2 ua = clamp(uv - vec2(e+t,0.0), 0.0001, 0.9999);
      vec2 ub = uv - vec2(e-1.0+t, 0.0);
      s += (ub.x>=0.0&&ub.x<=1.0) ? B(clamp(ub,0.0001,0.9999)) : A(ua);
    }
    return s/10.0; }`,
});

def('whipUp', {
  label: 'Whip pan (yuxarı)', group: 'slide',
  params: [{ id: 'blur', label: 'Blur', min: 0, max: 1, def: 0.6 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p); float k = sin(p*3.14159)*uP.x;
    vec4 s = vec4(0.0);
    for(int i=0;i<10;i++){
      float t = (float(i)/9.0-0.5)*0.22*k;
      vec2 ua = clamp(uv + vec2(0.0,e+t), 0.0001, 0.9999);
      vec2 ub = uv + vec2(0.0, e-1.0+t);
      s += (ub.y>=0.0&&ub.y<=1.0) ? B(clamp(ub,0.0001,0.9999)) : A(ua);
    }
    return s/10.0; }`,
});

def('stretchSlide', {
  label: 'Dartılan sürüşmə', group: 'slide',
  params: [{ id: 'amount', label: 'Dartılma', min: 0, max: 1, def: 0.5 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p); float k = sin(p*3.14159)*uP.x;
    vec2 ua = vec2((uv.x + e)/(1.0+k), uv.y);
    vec2 ub = vec2((uv.x + e - 1.0)/(1.0+k) + k*0.5, uv.y);
    if(ub.x>=0.0&&ub.x<=1.0) return B(ub);
    return A(clamp(ua,0.0001,0.9999)); }`,
});

def('bounceSlide', {
  label: 'Tullanan sürüşmə', group: 'slide', params: [],
  body: `vec4 trans(vec2 uv){
    float t = p; float e = t<0.72 ? ease(t/0.72)*1.06 : 1.06 - 0.06*ease((t-0.72)/0.28);
    vec2 ub = uv + vec2(0.0, e-1.0);
    if(ub.y>=0.0&&ub.y<=1.0) return B(ub);
    return A(clamp(uv+vec2(0.0,e),0.0001,0.9999)); }`,
});

/* --------------------------------------------------------- SİLİNMƏ */

const wipe = (id, label, expr) => def(id, {
  label, group: 'wipe',
  params: [{ id: 'soft', label: 'Yumşaqlıq', min: 0.001, max: 0.4, def: 0.06 }],
  body: `vec4 trans(vec2 uv){
    float t = ${expr};
    float k = smoothstep(p*(1.0+uP.x)-uP.x, p*(1.0+uP.x), t);
    return mix(B(uv), A(uv), k); }`,
});
wipe('wipeLeft', 'Sağdan sola silinmə', '1.0-uv.x');
wipe('wipeRight', 'Soldan sağa silinmə', 'uv.x');
wipe('wipeUp', 'Aşağıdan yuxarı silinmə', 'uv.y');
wipe('wipeDown', 'Yuxarıdan aşağı silinmə', '1.0-uv.y');
wipe('wipeDiag', 'Diaqonal silinmə', '(uv.x+uv.y)*0.5');
wipe('wipeDiag2', 'Əks diaqonal', '(uv.x+(1.0-uv.y))*0.5');
wipe('barn', 'Qapı (mərkəzdən)', 'abs(uv.x-0.5)*2.0');
wipe('barnV', 'Qapı (şaquli)', 'abs(uv.y-0.5)*2.0');
wipe('circleOpen', 'Dairə açılır', 'length((uv-0.5)*vec2(uRes.x/uRes.y,1.0))*1.42');
wipe('circleClose', 'Dairə yığılır', '1.0-length((uv-0.5)*vec2(uRes.x/uRes.y,1.0))*1.42');
wipe('irisBox', 'Kvadrat açılır', 'max(abs(uv.x-0.5),abs(uv.y-0.5))*2.0');
wipe('clockWipe', 'Saat silinməsi', '(atan(uv.y-0.5, uv.x-0.5)+3.14159)/6.28318');

def('blinds', {
  label: 'Jalüz', group: 'wipe',
  params: [{ id: 'count', label: 'Zolaq', min: 2, max: 40, def: 10, step: 1 }, { id: 'dir', label: 'Şaquli', min: 0, max: 1, def: 0, step: 1 }],
  body: `vec4 trans(vec2 uv){
    float t = fract((uP.y>0.5?uv.x:uv.y)*uP.x);
    float k = step(p, t);
    return mix(B(uv), A(uv), k); }`,
});

def('checker', {
  label: 'Şahmat', group: 'wipe',
  params: [{ id: 'size', label: 'Hüceyrə', min: 2, max: 24, def: 8, step: 1 }],
  body: `vec4 trans(vec2 uv){
    vec2 g = floor(uv*uP.x);
    float o = mod(g.x+g.y, 2.0)*0.35;
    float k = smoothstep(0.0,0.6, p*1.35 - o);
    return mix(A(uv), B(uv), k); }`,
});

def('randomSquares', {
  label: 'Təsadüfi kvadratlar', group: 'wipe',
  params: [{ id: 'size', label: 'Hüceyrə', min: 4, max: 40, def: 16, step: 1 }, { id: 'soft', label: 'Yumşaqlıq', min: 0, max: 0.5, def: 0.12 }],
  body: `vec4 trans(vec2 uv){
    vec2 g = floor(uv*uP.x);
    float r = hash(g);
    float k = smoothstep(r-uP.y, r+uP.y+0.001, p*(1.0+uP.y*2.0));
    return mix(A(uv), B(uv), k); }`,
});

def('shutters', {
  label: 'Açılan panellər', group: 'wipe',
  params: [{ id: 'count', label: 'Panel', min: 2, max: 20, def: 6, step: 1 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p);
    float n = uP.x; float band = floor(uv.x*n); float f = fract(uv.x*n);
    float dir = mod(band,2.0)<0.5 ? 1.0 : -1.0;
    vec2 ub = vec2(uv.x, uv.y + dir*(e-1.0));
    if(ub.y>=0.0&&ub.y<=1.0) return B(ub);
    return A(clamp(vec2(uv.x, uv.y+dir*e),0.0001,0.9999)); }`,
});

/* ----------------------------------------------------------- ZOOM */

def('zoomIn', {
  label: 'Zoom in', group: 'zoom',
  params: [{ id: 'scale', label: 'Güc', min: 1.1, max: 4, def: 2 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p);
    vec2 ua = (uv-0.5)/mix(1.0, uP.x, e)+0.5;
    vec2 ub = (uv-0.5)*mix(uP.x, 1.0, e)+0.5;
    return mix(A(clamp(ua,0.0001,0.9999)), B(clamp(ub,0.0001,0.9999)), smoothstep(0.2,0.8,p)); }`,
});

def('zoomOut', {
  label: 'Zoom out', group: 'zoom',
  params: [{ id: 'scale', label: 'Güc', min: 1.1, max: 4, def: 2 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p);
    vec2 ua = (uv-0.5)*mix(1.0, uP.x, e)+0.5;
    vec2 ub = (uv-0.5)/mix(uP.x, 1.0, e)+0.5;
    return mix(A(clamp(ua,0.0001,0.9999)), B(clamp(ub,0.0001,0.9999)), smoothstep(0.2,0.8,p)); }`,
});

def('crossZoom', {
  label: 'Zoom blur keçid', group: 'zoom',
  params: [{ id: 'strength', label: 'Güc', min: 0.1, max: 1.5, def: 0.6 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159)*uP.x;
    vec4 a = vec4(0.0), b = vec4(0.0);
    for(int i=0;i<12;i++){
      float t = float(i)/11.0;
      a += A(clamp((uv-0.5)*(1.0 - t*k*0.5)+0.5, 0.0001,0.9999));
      b += B(clamp((uv-0.5)*(1.0 + t*k*0.5)+0.5, 0.0001,0.9999));
    }
    return mix(a/12.0, b/12.0, smoothstep(0.3,0.7,p)); }`,
});

def('warpZoom', {
  label: 'Warp zoom', group: 'zoom',
  params: [{ id: 'amount', label: 'Güc', min: 0.2, max: 2, def: 0.8 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159)*uP.x;
    vec2 d = uv-0.5; float r = length(d);
    vec2 ua = uv + normalize(d+0.0001)*r*r*k;
    vec2 ub = uv - normalize(d+0.0001)*r*r*k;
    return mix(A(clamp(ua,0.0001,0.9999)), B(clamp(ub,0.0001,0.9999)), smoothstep(0.35,0.65,p)); }`,
});

def('spinBlurT', {
  label: 'Fırlanan blur', group: 'zoom',
  params: [{ id: 'turns', label: 'Dövr', min: 0.2, max: 3, def: 1 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159)*uP.x;
    vec2 d = uv-0.5; float r = length(d); float a0 = atan(d.y,d.x);
    vec4 a = vec4(0.0), b = vec4(0.0);
    for(int i=0;i<10;i++){
      float t = float(i)/9.0;
      float aa = a0 + t*k*2.0, ab = a0 - (1.0-t)*k*2.0;
      a += A(clamp(0.5+vec2(cos(aa),sin(aa))*r,0.0001,0.9999));
      b += B(clamp(0.5+vec2(cos(ab),sin(ab))*r,0.0001,0.9999));
    }
    return mix(a/10.0, b/10.0, smoothstep(0.3,0.7,p)); }`,
});

def('rotateZoom', {
  label: 'Fırlanan zoom', group: 'zoom',
  params: [{ id: 'turns', label: 'Dövr', min: 0.1, max: 2, def: 0.5 }, { id: 'scale', label: 'Zoom', min: 1, max: 3, def: 1.8 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p); float ar = uRes.x/uRes.y;
    vec2 d = (uv-0.5)*vec2(ar,1.0);
    float ang = e*6.28318*uP.x;
    mat2 R = mat2(cos(ang),-sin(ang),sin(ang),cos(ang));
    vec2 ua = (R*d)/mix(1.0,uP.y,e)/vec2(ar,1.0)+0.5;
    mat2 R2 = mat2(cos(ang-6.28318*uP.x),-sin(ang-6.28318*uP.x),sin(ang-6.28318*uP.x),cos(ang-6.28318*uP.x));
    vec2 ub = (R2*d)*mix(uP.y,1.0,e)/vec2(ar,1.0)+0.5;
    return mix(A(clamp(ua,0.0001,0.9999)), B(clamp(ub,0.0001,0.9999)), smoothstep(0.25,0.75,p)); }`,
});

def('pinwheel', {
  label: 'Pərli silinmə', group: 'zoom',
  params: [{ id: 'blades', label: 'Pər', min: 2, max: 16, def: 6, step: 1 }],
  body: `vec4 trans(vec2 uv){
    vec2 d = uv-0.5; float a = atan(d.y,d.x);
    float seg = 6.28318/uP.x;
    float t = fract((a+3.14159)/seg);
    return mix(B(uv), A(uv), step(p, t)); }`,
});

/* ------------------------------------------------------ DEFORMASİYA */

def('rippleT', {
  label: 'Dalğa keçidi', group: 'distort',
  params: [{ id: 'amp', label: 'Amplituda', min: 0, max: 0.15, def: 0.04 }, { id: 'freq', label: 'Tezlik', min: 4, max: 60, def: 22 }],
  body: `vec4 trans(vec2 uv){
    float ar = uRes.x/uRes.y; vec2 d = (uv-0.5)*vec2(ar,1.0); float r = length(d);
    float w = sin(r*uP.y - p*18.0)*uP.x*sin(p*3.14159);
    vec2 u = uv + normalize(d+0.0001)*w;
    float k = smoothstep(p*1.6-0.3, p*1.6, 1.0-r*1.2);
    return mix(A(clamp(u,0.0001,0.9999)), B(clamp(u,0.0001,0.9999)), clamp(k,0.0,1.0)); }`,
});

def('liquid', {
  label: 'Maye', group: 'distort',
  params: [{ id: 'amount', label: 'Güc', min: 0, max: 0.3, def: 0.1 }, { id: 'scale', label: 'Ölçü', min: 1, max: 12, def: 4 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159);
    float n1 = noise2(uv*uP.y + vec2(p*2.0,0.0));
    float n2 = noise2(uv*uP.y*1.7 + vec2(0.0,p*2.0)+5.3);
    vec2 o = (vec2(n1,n2)-0.5)*uP.x*k*2.0;
    return mix(A(clamp(uv+o,0.0001,0.9999)), B(clamp(uv-o,0.0001,0.9999)), smoothstep(0.3,0.7,p)); }`,
});

def('inkBleed', {
  label: 'Mürəkkəb', group: 'distort',
  params: [{ id: 'scale', label: 'Ölçü', min: 1, max: 10, def: 3.5 }],
  body: `vec4 trans(vec2 uv){
    float n = 0.0, a=0.5, f=1.0;
    for(int i=0;i<4;i++){ n += a*noise2(uv*uP.x*f); a*=0.5; f*=2.1; }
    float k = smoothstep(n-0.12, n+0.12, p*1.3-0.1);
    vec4 b = B(uv);
    float edge = (1.0-abs(k-0.5)*2.0);
    return mix(A(uv), b, k) * (1.0 - edge*0.25); }`,
});

def('morphWarp', {
  label: 'Morph warp', group: 'distort',
  params: [{ id: 'amount', label: 'Güc', min: 0, max: 0.4, def: 0.15 }],
  body: `vec4 trans(vec2 uv){
    vec4 a = A(uv), b = B(uv);
    float la = luma(a.rgb), lb = luma(b.rgb);
    vec2 g = vec2(lb-la) * uP.x * sin(p*3.14159);
    vec4 aa = A(clamp(uv+g,0.0001,0.9999));
    vec4 bb = B(clamp(uv-g,0.0001,0.9999));
    return mix(aa, bb, smoothstep(0.2,0.8,p)); }`,
});

def('directionalWarp', {
  label: 'İstiqamətli warp', group: 'distort',
  params: [{ id: 'angle', label: 'Bucaq', min: 0, max: 360, def: 45 }, { id: 'amount', label: 'Güc', min: 0, max: 0.5, def: 0.2 }],
  body: `vec4 trans(vec2 uv){
    float a = radians(uP.x); vec2 dir = vec2(cos(a), sin(a));
    float t = dot(uv-0.5, dir)+0.5;
    float k = smoothstep(p*1.4-0.4, p*1.4, t);
    vec2 o = dir*uP.y*sin(p*3.14159)*(1.0-k);
    return mix(A(clamp(uv+o,0.0001,0.9999)), B(clamp(uv+o*0.4,0.0001,0.9999)), k); }`,
});

def('squeeze', {
  label: 'Sıxılma', group: 'distort',
  params: [{ id: 'dir', label: 'Şaquli', min: 0, max: 1, def: 0, step: 1 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p);
    if(uP.x < 0.5){
      vec2 ua = vec2((uv.x-0.5)/max(1.0-e,0.001)+0.5, uv.y);
      vec2 ub = vec2((uv.x-0.5)/max(e,0.001)+0.5, uv.y);
      if(abs(ub.x-0.5)<0.5) return B(ub);
      if(abs(ua.x-0.5)<0.5) return A(ua);
      return vec4(0.0,0.0,0.0,1.0);
    }
    vec2 ua = vec2(uv.x, (uv.y-0.5)/max(1.0-e,0.001)+0.5);
    vec2 ub = vec2(uv.x, (uv.y-0.5)/max(e,0.001)+0.5);
    if(abs(ub.y-0.5)<0.5) return B(ub);
    if(abs(ua.y-0.5)<0.5) return A(ua);
    return vec4(0.0,0.0,0.0,1.0); }`,
});

def('swirlT', {
  label: 'Burulan keçid', group: 'distort',
  params: [{ id: 'amount', label: 'Güc', min: 1, max: 12, def: 5 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159)*uP.x;
    vec2 d = uv-0.5; float r = length(d);
    float a = atan(d.y,d.x) + k*smoothstep(0.6,0.0,r);
    vec2 u = clamp(0.5+vec2(cos(a),sin(a))*r, 0.0001,0.9999);
    return mix(A(u), B(u), smoothstep(0.35,0.65,p)); }`,
});

/* ----------------------------------------------------- FLAŞ / GLITCH */

def('flashWhite', {
  label: 'Ağ flaş', group: 'flash',
  params: [{ id: 'power', label: 'Güc', min: 0.3, max: 1, def: 1 }],
  body: `vec4 trans(vec2 uv){
    float f = sin(p*3.14159);
    vec4 c = mix(A(uv), B(uv), step(0.5,p));
    return vec4(mix(c.rgb, vec3(1.0), f*uP.x), c.a); }`,
});

def('flashColor', {
  label: 'Rəngli flaş', group: 'flash',
  params: [{ id: 'hue', label: 'Rəng', min: 0, max: 1, def: 0.55 }, { id: 'power', label: 'Güc', min: 0.3, max: 1, def: 0.9 }],
  body: `vec4 trans(vec2 uv){
    float f = sin(p*3.14159);
    vec4 c = mix(A(uv), B(uv), step(0.5,p));
    return vec4(mix(c.rgb, hsv2rgb(vec3(uP.x,0.75,1.0)), f*uP.y), c.a); }`,
});

def('glitchCut', {
  label: 'Glitch kəsim', group: 'flash',
  params: [{ id: 'shift', label: 'Sürüşmə', min: 0, max: 0.4, def: 0.12 }, { id: 'bands', label: 'Zolaq', min: 4, max: 60, def: 20, step: 1 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159);
    float band = floor(uv.y*uP.y);
    float r = hash(vec2(band, floor(p*24.0)));
    float off = (r-0.5)*uP.x*k;
    vec2 u = vec2(fract(uv.x+off), uv.y);
    vec4 a = A(u), b = B(u);
    vec4 c = mix(a, b, step(hash(vec2(band,7.0)), p));
    float cs = k*0.02;
    c.r = mix(A(u+vec2(cs,0.0)).r, B(u+vec2(cs,0.0)).r, step(hash(vec2(band,7.0)), p));
    c.b = mix(A(u-vec2(cs,0.0)).b, B(u-vec2(cs,0.0)).b, step(hash(vec2(band,7.0)), p));
    return c; }`,
});

def('rgbSplitCut', {
  label: 'RGB kəsim', group: 'flash',
  params: [{ id: 'amount', label: 'Güc', min: 0, max: 0.1, def: 0.03 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159)*uP.x;
    float s = step(0.5, p);
    vec3 c;
    c.r = mix(A(clamp(uv+vec2(k,0.0),0.0001,0.9999)).r, B(clamp(uv+vec2(k,0.0),0.0001,0.9999)).r, s);
    c.g = mix(A(uv).g, B(uv).g, s);
    c.b = mix(A(clamp(uv-vec2(k,0.0),0.0001,0.9999)).b, B(clamp(uv-vec2(k,0.0),0.0001,0.9999)).b, s);
    return vec4(c, 1.0); }`,
});

def('lightLeakT', {
  label: 'İşıq sızması keçidi', group: 'flash',
  params: [{ id: 'hue', label: 'Rəng', min: 0, max: 1, def: 0.07 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p);
    float t = uv.x*0.6 + uv.y*0.4;
    float band = exp(-pow((t-(e*1.6-0.3))*4.0,2.0));
    vec4 c = mix(A(uv), B(uv), smoothstep(0.35,0.65,p));
    vec3 leak = hsv2rgb(vec3(uP.x,0.5,1.0))*band*1.4;
    return vec4(1.0-(1.0-c.rgb)*(1.0-leak), c.a); }`,
});

def('burnT', {
  label: 'Yanma', group: 'flash',
  params: [{ id: 'scale', label: 'Ölçü', min: 1, max: 10, def: 4 }],
  body: `vec4 trans(vec2 uv){
    float n = 0.0, a=0.5, f=1.0;
    for(int i=0;i<4;i++){ n += a*noise2(uv*uP.x*f+vec2(3.1,7.7)); a*=0.5; f*=2.0; }
    float t = p*1.25-0.12;
    float k = smoothstep(n-0.06, n+0.06, t);
    vec3 fire = mix(vec3(1.0,0.3,0.0), vec3(1.0,0.95,0.5), smoothstep(n-0.03,n+0.03,t));
    float edge = exp(-pow((n-t)*16.0,2.0));
    vec4 c = mix(A(uv), B(uv), k);
    return vec4(mix(c.rgb, fire, clamp(edge,0.0,1.0)), c.a); }`,
});

def('shake', {
  label: 'Sarsıntı kəsimi', group: 'flash',
  params: [{ id: 'amount', label: 'Güc', min: 0, max: 0.1, def: 0.03 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159)*uP.x;
    vec2 o = vec2(hash(vec2(floor(p*40.0),1.0))-0.5, hash(vec2(floor(p*40.0),9.0))-0.5)*k*2.0;
    vec2 u = clamp(uv+o, 0.0001,0.9999);
    return mix(A(u), B(u), step(0.5,p)); }`,
});

/* ----------------------------------------------------------- FORMA */

def('starWipe', {
  label: 'Ulduz', group: 'shape',
  params: [{ id: 'points', label: 'Uc sayı', min: 3, max: 12, def: 5, step: 1 }],
  body: `vec4 trans(vec2 uv){
    float ar = uRes.x/uRes.y; vec2 d = (uv-0.5)*vec2(ar,1.0);
    float a = atan(d.y,d.x); float r = length(d);
    float star = r / (0.5 + 0.22*cos(a*uP.x));
    return mix(B(uv), A(uv), smoothstep(p*2.0-0.1, p*2.0, star)); }`,
});

def('heartWipe', {
  label: 'Ürək', group: 'shape', params: [],
  body: `vec4 trans(vec2 uv){
    float ar = uRes.x/uRes.y; vec2 q = (uv-vec2(0.5,0.45))*vec2(ar,1.0)*2.6;
    q.y = -q.y;
    float h = pow(q.x*q.x + q.y*q.y - 0.3, 3.0) - q.x*q.x*pow(q.y,3.0)*0.9;
    float t = clamp(h*1.6+0.5, 0.0, 1.5);
    return mix(B(uv), A(uv), smoothstep(p*2.2-0.15, p*2.2, t)); }`,
});

def('diamondWipe', {
  label: 'Romb', group: 'shape',
  params: [{ id: 'soft', label: 'Yumşaqlıq', min: 0.001, max: 0.3, def: 0.05 }],
  body: `vec4 trans(vec2 uv){
    float ar = uRes.x/uRes.y; vec2 d = abs(uv-0.5)*vec2(ar,1.0);
    float t = (d.x+d.y)*1.6;
    return mix(B(uv), A(uv), smoothstep(p*(1.0+uP.x)-uP.x, p*(1.0+uP.x), t)); }`,
});

def('maskReveal', {
  label: 'Maska açılması', group: 'shape',
  params: [{ id: 'angle', label: 'Bucaq', min: 0, max: 360, def: 90 }, { id: 'soft', label: 'Yumşaqlıq', min: 0.001, max: 0.4, def: 0.12 }],
  body: `vec4 trans(vec2 uv){
    float a = radians(uP.x); vec2 dir = vec2(cos(a),sin(a));
    float t = dot(uv-0.5, dir)+0.5;
    float e = ease(p);
    return mix(B(uv), A(uv), smoothstep(e*(1.0+uP.y)-uP.y, e*(1.0+uP.y), t)); }`,
});

def('splitReveal', {
  label: 'Ortadan ayrılma', group: 'shape',
  params: [{ id: 'dir', label: 'Şaquli', min: 0, max: 1, def: 0, step: 1 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p);
    if(uP.x<0.5){
      float s = uv.y<0.5 ? 1.0 : -1.0;
      vec2 ua = clamp(uv+vec2(s*e,0.0),0.0001,0.9999);
      return (abs((uv+vec2(s*e,0.0)).x-0.5)<0.5) ? A(ua) : B(uv);
    }
    float s = uv.x<0.5 ? 1.0 : -1.0;
    vec2 ua = clamp(uv+vec2(0.0,s*e),0.0001,0.9999);
    return (abs((uv+vec2(0.0,s*e)).y-0.5)<0.5) ? A(ua) : B(uv); }`,
});

/* ------------------------------------------------------------- 3D */

def('flip3D', {
  label: '3D çevrilmə', group: 'threed',
  params: [{ id: 'persp', label: 'Perspektiv', min: 0, max: 1, def: 0.5 }, { id: 'axis', label: 'Şaquli ox', min: 0, max: 1, def: 0, step: 1 }],
  body: `vec4 trans(vec2 uv){
    bool vert = uP.y > 0.5;
    float e = ease(p);
    float ang = e*3.14159;
    float ca = cos(ang);
    bool front = ca > 0.0;
    float s = abs(ca);
    vec2 c = uv-0.5;
    float ax = vert ? c.y : c.x, other = vert ? c.x : c.y;
    float persp = 1.0 + uP.x*0.9*ax*sin(ang);
    float nax = ax/max(s,0.02)*persp;
    float noth = other*persp;
    if(abs(nax) > 0.5) return vec4(0.0,0.0,0.0,1.0);
    vec2 u = vert ? vec2(noth+0.5, nax+0.5) : vec2(nax+0.5, noth+0.5);
    u = clamp(u, 0.0001, 0.9999);
    vec4 col = front ? A(u) : B(vert ? vec2(u.x, 1.0-u.y) : vec2(1.0-u.x, u.y));
    return vec4(col.rgb*(0.55+0.45*s), col.a); }`,
});

def('cube3D', {
  label: '3D kub', group: 'threed',
  params: [{ id: 'persp', label: 'Perspektiv', min: 0, max: 1, def: 0.4 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p);
    float t = uv.x + e - 1.0;
    if(t >= 0.0){
      float k = 1.0 + uP.x*0.5*(1.0-t/max(e,0.001));
      vec2 u = clamp(vec2(t/max(e,0.001), (uv.y-0.5)*k+0.5), 0.0001,0.9999);
      return B(u)*vec4(vec3(0.7+0.3*(t/max(e,0.001))),1.0);
    }
    float q = (uv.x+e)/max(1.0-e,0.001);
    float k = 1.0 + uP.x*0.5*(q);
    vec2 u = clamp(vec2(q, (uv.y-0.5)*k+0.5), 0.0001,0.9999);
    return A(u)*vec4(vec3(1.0-0.3*q),1.0); }`,
});

def('doorway', {
  label: 'Qapı', group: 'threed',
  params: [{ id: 'persp', label: 'Perspektiv', min: 0.1, max: 1.5, def: 0.6 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p);
    vec2 c = uv-0.5;
    float s = 1.0 + e*uP.x*2.0;
    vec2 ua = c/s+0.5;
    float side = step(0.5, uv.x);
    float off = (side>0.5? 1.0 : -1.0)*e;
    vec2 ub = vec2(uv.x - off, uv.y);
    bool inB = (side>0.5 ? ub.x > 0.5 : ub.x < 0.5) && ub.x>=0.0 && ub.x<=1.0;
    vec4 a = A(clamp(ua,0.0001,0.9999));
    if(inB) return B(clamp(ub,0.0001,0.9999));
    return vec4(a.rgb*(1.0-e*0.35), a.a); }`,
});

def('rollT', {
  label: 'Yuvarlanma', group: 'threed',
  params: [{ id: 'turns', label: 'Dövr', min: 0.25, max: 2, def: 1 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p); float ar = uRes.x/uRes.y;
    vec2 pivot = vec2(0.0,1.0);
    float ang = -e*6.28318*uP.x;
    vec2 d = (uv - pivot)*vec2(ar,1.0);
    mat2 R = mat2(cos(ang),-sin(ang),sin(ang),cos(ang));
    vec2 u = (R*d)/vec2(ar,1.0)+pivot + vec2(e*1.2, 0.0);
    vec4 b = B(uv);
    if(u.x<0.0||u.x>1.0||u.y<0.0||u.y>1.0) return b;
    vec4 a = A(u);
    return mix(b, a, a.a*(1.0-smoothstep(0.85,1.0,p))); }`,
});

export const TR_GROUPS = G;

/* ======================================= ƏLAVƏ KEÇİDLƏR (v3.1) */

def('colorSweep', {
  label: 'Rəngli süpürmə', group: 'wipe',
  params: [{ id: 'hue', label: 'Rəng', min: 0, max: 1, def: 0.58 }, { id: 'width', label: 'Zolaq', min: 0.02, max: 0.4, def: 0.14 }],
  body: `vec4 trans(vec2 uv){
    float t = uv.x;
    float e = p*(1.0+uP.y*2.0)-uP.y;
    float k = smoothstep(e, e+uP.y, t);
    vec4 c = mix(B(uv), A(uv), k);
    float band = exp(-pow((t-e)/max(uP.y,0.001),2.0)*2.5);
    return vec4(mix(c.rgb, hsv2rgb(vec3(uP.x,0.8,1.0)), band*0.9), c.a); }`,
});

def('tvSwitch', {
  label: 'TV söndü-yandı', group: 'flash', params: [],
  body: `vec4 trans(vec2 uv){
    float k = p<0.5 ? p*2.0 : (1.0-p)*2.0;
    float h = max(0.004, 1.0-pow(k,0.55));
    vec2 c = (uv-0.5)/vec2(1.0,h)+0.5;
    if(c.y<0.0||c.y>1.0) return vec4(0.0,0.0,0.0,1.0);
    vec4 col = p<0.5 ? A(c) : B(c);
    float flash = exp(-pow((p-0.5)*14.0,2.0));
    return vec4(col.rgb + flash*1.4, 1.0); }`,
});

def('dropBlocks', {
  label: 'Düşən bloklar', group: 'wipe',
  params: [{ id: 'cols', label: 'Sütun', min: 3, max: 30, def: 10, step: 1 }],
  body: `vec4 trans(vec2 uv){
    float cx = floor(uv.x*uP.x);
    float d = hash(vec2(cx,2.0))*0.45;
    float e = ease(clamp((p-d)/max(0.55,0.001),0.0,1.0));
    vec2 ub = vec2(uv.x, uv.y + e - 1.0);
    if(ub.y>=0.0&&ub.y<=1.0) return B(ub);
    return A(uv); }`,
});

def('spinSquares', {
  label: 'Fırlanan kvadratlar', group: 'wipe',
  params: [{ id: 'size', label: 'Hüceyrə', min: 3, max: 24, def: 8, step: 1 }],
  body: `vec4 trans(vec2 uv){
    vec2 g = uv*uP.x; vec2 id = floor(g); vec2 f = fract(g)-0.5;
    float d = (id.x+id.y)/(uP.x*2.0);
    float k = ease(clamp((p-d*0.55)/0.55,0.0,1.0));
    float ang = (1.0-k)*1.5708;
    mat2 R = mat2(cos(ang),-sin(ang),sin(ang),cos(ang));
    vec2 q = R*f/max(k,0.02);
    if(max(abs(q.x),abs(q.y))<0.5) return B(clamp((id+q+0.5)/uP.x,0.001,0.999));
    return A(uv); }`,
});

def('waterDrop', {
  label: 'Su damcısı', group: 'distort',
  params: [{ id: 'amp', label: 'Amplituda', min: 0, max: 0.15, def: 0.05 }],
  body: `vec4 trans(vec2 uv){
    float ar = uRes.x/uRes.y;
    vec2 d = (uv-0.5)*vec2(ar,1.0); float r = length(d);
    float ring = p*0.9;
    float w = exp(-pow((r-ring)*9.0,2.0))*uP.x*(1.0-p);
    vec2 u = uv + normalize(d+0.0001)*w;
    float k = smoothstep(ring-0.06, ring+0.02, r);
    return mix(B(clamp(u,0.001,0.999)), A(clamp(u,0.001,0.999)), k); }`,
});

def('pageCurl', {
  label: 'Səhifə çevrilməsi', group: 'threed',
  params: [{ id: 'radius', label: 'Bükülmə', min: 0.02, max: 0.3, def: 0.1 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p);
    float edge = 1.0-e;
    float d = uv.x - edge;
    if(d < -uP.x) return A(uv);
    if(d > uP.x) return B(uv);
    float t = (d+uP.x)/(2.0*uP.x);
    float curl = sin(t*3.14159);
    vec2 ua = vec2(edge - (d+uP.x)*0.6, uv.y + curl*0.02);
    vec4 a = A(clamp(ua,0.001,0.999));
    return vec4(a.rgb*(0.55+0.45*(1.0-curl)), 1.0); }`,
});

def('triangleWipe', {
  label: 'Üçbucaq', group: 'shape',
  params: [{ id: 'soft', label: 'Yumşaqlıq', min: 0.001, max: 0.2, def: 0.03 }],
  body: `vec4 trans(vec2 uv){
    float ar = uRes.x/uRes.y;
    vec2 q = (uv-vec2(0.5,0.42))*vec2(ar,1.0)*2.0;
    float t = max(abs(q.x)*0.86 + q.y*0.5, -q.y*0.9);
    return mix(B(uv), A(uv), smoothstep(p*2.2-uP.x, p*2.2, t)); }`,
});

def('filmRoll', {
  label: 'Lent sürüşməsi', group: 'threed',
  params: [{ id: 'blur', label: 'Blur', min: 0, max: 1, def: 0.5 }],
  body: `vec4 trans(vec2 uv){
    float e = ease(p);
    float jitter = sin(p*48.0)*0.004*(1.0-p);
    vec4 s = vec4(0.0);
    for(int i=0;i<6;i++){
      float o = (float(i)/5.0-0.5)*0.05*uP.x*sin(p*3.14159);
      vec2 ua = vec2(uv.x+jitter, uv.y + e + o);
      vec2 ub = vec2(uv.x+jitter, uv.y + e - 1.0 + o);
      s += (ub.y>=0.0&&ub.y<=1.0) ? B(clamp(ub,0.001,0.999)) : A(clamp(ua,0.001,0.999));
    }
    vec4 c = s/6.0;
    float gap = exp(-pow((uv.y+e-1.0)*40.0,2.0));
    return vec4(c.rgb*(1.0-gap*0.8), c.a); }`,
});

def('slideMask', {
  label: 'Maskalı sürüşmə', group: 'shape',
  params: [{ id: 'angle', label: 'Bucaq', min: 0, max: 360, def: 45 }, { id: 'soft', label: 'Yumşaqlıq', min: 0.01, max: 0.4, def: 0.15 }],
  body: `vec4 trans(vec2 uv){
    float a = radians(uP.x); vec2 dir = vec2(cos(a),sin(a));
    float t = dot(uv-0.5, dir)+0.5;
    float e = ease(p);
    float k = smoothstep(e*(1.0+uP.y)-uP.y, e*(1.0+uP.y), t);
    vec2 ub = uv - dir*(1.0-e)*0.25;
    return mix(B(clamp(ub,0.001,0.999)), A(uv), k); }`,
});

def('clockReverse', {
  label: 'Əks saat', group: 'wipe',
  params: [{ id: 'soft', label: 'Yumşaqlıq', min: 0.001, max: 0.2, def: 0.02 }],
  body: `vec4 trans(vec2 uv){
    float a = (atan(uv.y-0.5, uv.x-0.5)+3.14159)/6.28318;
    float t = 1.0-a;
    return mix(A(uv), B(uv), smoothstep(t-uP.x, t+uP.x, p)); }`,
});

def('zoomPunch', {
  label: 'Zərbəli zoom', group: 'zoom',
  params: [{ id: 'power', label: 'Güc', min: 0.1, max: 1.5, def: 0.6 }],
  body: `vec4 trans(vec2 uv){
    float k = sin(p*3.14159);
    float sA = 1.0 + k*uP.x;
    float sB = 1.0 + (1.0-p)*uP.x*1.4;
    vec4 a = A(clamp((uv-0.5)/sA+0.5,0.001,0.999));
    vec4 b = B(clamp((uv-0.5)*sB+0.5,0.001,0.999));
    vec4 c = mix(a,b,smoothstep(0.42,0.58,p));
    return vec4(c.rgb*(1.0+k*0.25), c.a); }`,
});

def('blindsV', {
  label: 'Şaquli jalüz', group: 'wipe',
  params: [{ id: 'count', label: 'Zolaq', min: 2, max: 40, def: 12, step: 1 }],
  body: `vec4 trans(vec2 uv){
    float f = fract(uv.x*uP.x);
    float e = ease(p);
    return mix(B(uv), A(uv), step(e, abs(f-0.5)*2.0)); }`,
});
