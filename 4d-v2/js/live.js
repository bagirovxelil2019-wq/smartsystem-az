/* SmartSystem — canlı villa: tək şəkil üzərində yüngül WebGL effektləri
   (su, külək, buludlar, ulduzlar, ay, təyyarə, böcəklər, TV/kamin, maşın faraları).
   Heç bir 3D model yüklənmir. WebGL olmasa sayt CSS qatları ilə işləməyə davam edir. */
window.VillaLive = (() => {
  'use strict';
  const VS = 'attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 uv;
uniform sampler2D tOn,tOff,tA,tB,tC,tD;
uniform float uT;
uniform vec3 uL1,uL2;
uniform vec4 uP,uSky,uTone;
uniform vec3 uCar;
uniform vec2 uRes;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p*=2.03;a*=.5;}return s;}
vec3 hueRot(vec3 c,float a){vec3 k=vec3(.57735);float co=cos(a);return c*co+cross(k,c)*sin(a)+k*dot(k,c)*(1.-co);}
vec3 toneF(vec3 c){
  float l=dot(c,vec3(.299,.587,.114));
  vec3 n=mix(c,vec3(l),.45)*1.04;
  vec3 cl=mix(c,vec3(l),.62)*vec3(.86,.98,1.2)*1.06;
  vec3 co=hueRot(c,4.3);co=mix(vec3(dot(co,vec3(.299,.587,.114))),co,1.6);
  c=mix(c,n,uTone.x);c=mix(c,cl,uTone.y);c=mix(c,co,uTone.z);return c;
}
vec2 lamp(int i){
  if(i==0)return vec2(.212,.630);if(i==1)return vec2(.205,.667);if(i==2)return vec2(.177,.714);if(i==3)return vec2(.134,.787);
  if(i==4)return vec2(.390,.885);if(i==5)return vec2(.653,.827);if(i==6)return vec2(.822,.806);return vec2(.837,.710);
}
void main(){
  float t=uT;
  vec4 C=texture2D(tC,uv),Dm=texture2D(tD,uv),A=texture2D(tA,uv),B=texture2D(tB,uv);
  vec2 q=uv;
  float gust=.55+.35*sin(t*.37)+.2*sin(t*.91+1.3);
  vec2 w=vec2(n2(vec2(uv.y*5.+t*.8,uv.x*3.))-.5,n2(vec2(uv.x*4.-t*.6,uv.y*6.+3.))-.5);
  w+=.35*vec2(sin(t*2.3+uv.y*40.),cos(t*1.9+uv.x*35.))*.5;
  q+=C.b*w*vec2(.0062,.0026)*gust;
  vec2 rp=vec2(sin(uv.y*260.+t*2.1)+sin((uv.x*.7+uv.y)*190.-t*1.6),sin(uv.x*230.-t*1.8)+sin((uv.x-uv.y)*170.+t*2.4));
  q+=rp*C.r*.0005;
  q.x+=Dm.r*sin(uv.y*520.+t*3.1)*.0009;
  vec3 on=texture2D(tOn,q).rgb,off=texture2D(tOff,q).rgb;
  vec3 c=off;
  c=mix(c,on,A.r*uL1.x);
  c=mix(c,on,A.g*uL1.y);
  float nonSky=1.-C.g;
  c=mix(c,on*vec3(1.03,1.03,1.07),uSky.z*.55*nonSky*(1.-max(A.r*uL1.x,A.g*uL1.y)));
  c=mix(c,c*vec3(.34,.4,.56)+vec3(0.,.008,.025),uSky.w*nonSky);
  vec3 room=toneF(on);
  room*=1.+Dm.g*uTone.w*((n2(vec2(t*3.5,3.))-.5)*.7+.08*sin(t*23.));
  room=mix(room,room*mix(vec3(1.),vec3(.75,.88,1.25),n2(vec2(t*.9,7.))),Dm.g*uTone.w);
  room*=1.+Dm.b*((n2(vec2(t*11.,9.))-.5)*.55+.06);
  c=mix(c,room,A.b*uL1.z);
  c=mix(c,room,B.r*uL2.x);
  c=mix(c,room,B.g*uL2.y);
  c=mix(c,room,B.b*uL2.z);
  vec3 pc=on;
  float ca=abs(sin(q.x*310.+sin(q.y*170.+t)*2.2+t*1.3)*sin(q.y*250.+sin(q.x*200.-t*.8)*2.-t));
  pc+=pow(ca,3.)*.11*vec3(.75,1.,1.);
  float lum=dot(pc,vec3(.299,.587,.114));
  vec3 rb=.5+.5*cos(6.2831*(fract(uv.x*1.1-t*.11)+vec3(0.,.33,.67)));
  pc=mix(pc,rb*lum*1.9,uP.y*.85);
  c=mix(c,pc,C.r*uP.x);
  float sky=C.g;
  if(sky>.004){
    vec2 sp=vec2(uv.x*3.2+t*.012,uv.y*1.6);
    float cl=smoothstep(.48,.86,fbm(sp*1.8));
    vec3 ns=mix(vec3(.012,.02,.065),vec3(.06,.08,.18),clamp(uv.y*1.5,0.,1.));
    vec2 g=floor(uv*uRes*.32);
    float st=step(.9925,h(g))*(.35+.65*h(g+3.1));
    ns+=st*(.5+.5*sin(t*2.6+h(g+1.7)*40.))*.85*smoothstep(.62,.08,uv.y);
    float md=length((uv-vec2(.865,.13))*vec2(1.78,1.));
    ns+=vec3(1.,.95,.84)*smoothstep(.0165,.0135,md)*(.82+.18*n2(uv*90.))+vec3(.32,.38,.58)*.32*exp(-md*14.);
    ns=mix(ns,vec3(.08,.09,.14),cl*.7);
    float ph=fract(t/19.);
    vec2 s0=vec2(.15+h(vec2(floor(t/19.),2.))*.5,.05);
    vec2 s1=s0+vec2(.18,.09)*clamp(ph*14.,0.,1.);
    vec2 pa=uv-s1,ba=s0-s1;float sh=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);
    float d=length((pa-ba*sh)*vec2(1.78,1.));
    ns+=vec3(.9,.95,1.)*smoothstep(.0035,0.,d)*(1.-sh)*step(ph,.075)*(1.-ph*12.);
    vec3 dawnS=mix(vec3(.47,.62,.86),vec3(.98,.8,.67),smoothstep(.08,.55,uv.y));dawnS=mix(dawnS,vec3(1.,.92,.88),cl*.45);
    vec3 dayS=mix(vec3(.3,.55,.92),vec3(.74,.86,.99),smoothstep(0.,.55,uv.y));dayS=mix(dayS,vec3(1.),cl*.75);
    vec3 sk=c+vec3(.34,.26,.32)*cl*.3;
    sk=mix(sk,ns,uSky.x);sk=mix(sk,dawnS,uSky.y);sk=mix(sk,dayS,uSky.z);
    float px=fract(t*.011)*1.3-.15;vec2 pp=vec2(px,.085+px*.025);
    float pd=length((uv-pp)*vec2(1.78,1.));
    float bl=step(.86,fract(t*1.05))+.6*step(.93,fract(t*1.05+.4));
    sk+=vec3(1.,.25,.2)*smoothstep(.0032,0.,pd)*bl*(1.-uSky.z*.8);
    c=mix(c,sk,sky);
  }
  float night=max(uSky.x,uSky.w*.6);
  if(uCar.z>.5){
    float rx=uCar.x;float ry=(905.-(rx*1672.-600.)*.07)/941.+.012;
    vec2 dd=(uv-vec2(rx,ry))*vec2(1.,3.2);
    float pool=exp(-dot(dd,dd)*95.);
    vec2 bd=(uv-vec2(rx+uCar.y*.11,ry+.004))*vec2(1.,4.);
    float beam=exp(-dot(bd,bd)*60.);
    c+=vec3(1.,.93,.8)*(pool*.42+beam*.34)*(.35+night*.9);
    vec2 tl=(uv-vec2(rx-uCar.y*.045,ry-.004))*vec2(1.,2.);
    c+=vec3(1.,.1,.08)*exp(-dot(tl,tl)*9000.)*.7*(.4+night);
  }
  if(night>.02&&uL1.x>.05){
    vec3 mo=vec3(0.);
    for(int i=0;i<8;i++){
      vec2 L=lamp(i);
      for(int j=0;j<3;j++){
        float fj=float(j),fi=float(i);
        vec2 o=vec2(sin(t*(1.7+fj*.6)+fi*2.1+fj*4.)*.012+sin(t*5.1+fi+fj)*.003,cos(t*(1.3+fj*.5)+fi*1.3+fj*2.)*.02-.018);
        float dm=length((uv-L-o)*vec2(1.78,1.));
        mo+=vec3(1.,.9,.65)*smoothstep(.0022,0.,dm)*(.6+.4*sin(t*20.+fi*3.+fj));
      }
    }
    c+=mo*night*uL1.x;
  }
  c+=(h(uv*uRes+fract(t*7.)*91.)-.5)*.022;
  c*=1.-.16*pow(length((uv-.5)*vec2(1.,.9))*1.25,2.5);
  gl_FragColor=vec4(c,1.);
}`;

  let gl = null, prog = null, canvas = null, U = {}, raf = 0, last = 0, t0 = 0, visible = true, alive = false, scale = 1, slow = 0, onLost = null;
  const cur = { L1: [1, 1, .8], L2: [.8, 1, 1], P: [1, 0, 0, 0], Sky: [0, 0, 0, 0], Tone: [0, 0, 0, 1] };
  let tgt = JSON.parse(JSON.stringify(cur));
  const car = { x: 0, dir: 1, on: 0, start: 0, next: 0 };

  function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  function tex(img, unit, data) {
    const tx = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, data ? gl.NONE : gl.BROWSER_DEFAULT_WEBGL);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  function init(cv, on, off, masks, lost) {
    try {
      canvas = cv; onLost = lost;
      gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, preserveDrawingBuffer: false, powerPreference: 'low-power' });
      if (!gl) return false;
      const force = /[?&]gl=1/.test(location.search);
      try { const dbg = gl.getExtension('WEBGL_debug_renderer_info'); const r = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : ''; if (!force && /swiftshader|llvmpipe|software|microsoft basic/i.test(r)) { gl = null; return false; } } catch (_) {}
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.bindAttribLocation(prog, 0, 'p'); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      gl.useProgram(prog);
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      ['tOn', 'tOff', 'tA', 'tB', 'tC', 'tD', 'uT', 'uL1', 'uL2', 'uP', 'uSky', 'uTone', 'uCar', 'uRes'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      tex(on, 0); tex(off, 1); masks.forEach((m, i) => tex(m, 2 + i, true));
      ['tOn', 'tOff', 'tA', 'tB', 'tC', 'tD'].forEach((n, i) => gl.uniform1i(U[n], i));
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); stop(); alive = false; onLost && onLost(); });
      t0 = performance.now(); car.next = t0 + 3500; alive = true;
      resize(); frame(t0);
      return true;
    } catch (e) { console.warn('VillaLive', e); gl = null; return false; }
  }
  function resize() {
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * scale;
    const w = Math.max(2, Math.min(2200, Math.round(r.width * dpr))), h = Math.max(2, Math.round(w * r.height / Math.max(1, r.width)));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }
  function set(s) {
    const L = s.L;
    tgt.L1 = [L.garden, L.facade, L.master]; tgt.L2 = [L.family, L.living, L.kitchen];
    tgt.P = [s.pool, s.pool && s.party ? 1 : 0, s.alarm ? 1 : 0, 0];
    const k = s.sky;
    tgt.Sky = [k === 'night' ? 1 : 0, k === 'dawn' ? 1 : 0, k === 'day' ? 1 : 0, k === 'night' ? 1 : k === 'dawn' ? .3 : 0];
    tgt.Tone = [s.tone === 'neutral' ? 1 : 0, s.tone === 'cool' ? 1 : 0, s.tone === 'color' ? 1 : 0, L.living > .05 ? 1 : 0];
    if (alive && !raf && visible) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }
  const ease = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  function frame(now) {
    raf = 0;
    if (!alive || !visible) return;
    const dt = Math.min(.1, (now - (last || now)) / 1000); last = now;
    // yavaş cihazda həlli azaldır
    if (dt > .034) {
      if (++slow > 45) {
        slow = 0;
        if (scale > .6) { scale = Math.max(.6, scale - .15); resize(); }
        else if (!/[?&]gl=1/.test(location.search)) { alive = false; stop(); onLost && onLost(); return; }
      }
    } else slow = Math.max(0, slow - 1);
    const k = Math.min(1, dt * 3.2);
    Object.keys(cur).forEach(n => cur[n] = ease(cur[n], tgt[n], k));
    if (!car.on && now > car.next) { car.on = 1; car.start = now; car.dir = Math.random() < .5 ? 1 : -1; }
    if (car.on) {
      const p = (now - car.start) / 5200;
      car.x = car.dir > 0 ? -.2 + 1.45 * p : 1.25 - 1.45 * p;
      if (p >= 1) { car.on = 0; car.next = now + 7000 + Math.random() * 9000; }
    }
    const t = ((now - t0) / 1000) % 3600;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(U.uT, t);
    gl.uniform3fv(U.uL1, cur.L1); gl.uniform3fv(U.uL2, cur.L2);
    gl.uniform4fv(U.uP, cur.P); gl.uniform4fv(U.uSky, cur.Sky); gl.uniform4fv(U.uTone, cur.Tone);
    gl.uniform3f(U.uCar, car.x, car.dir, car.on); gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    raf = requestAnimationFrame(frame);
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }
  function setVisible(v) { visible = v; if (v && alive && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } if (!v) stop(); }
  return { init, set, resize, setVisible, get ok() { return alive; } };
})();
