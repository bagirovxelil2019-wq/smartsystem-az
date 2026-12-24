/* Smart System — 3D villa (Three.js) */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {Sky} from 'three/addons/objects/Sky.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';

const $=id=>document.getElementById(id),Q=(s,r=document)=>[...r.querySelectorAll(s)];
const R=Math.random,rnd=(a,b)=>a+R()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,SS=THREE.MathUtils.smoothstep,PI=Math.PI;
const ico=i=>`<svg class="ico"><use href="#${i}"/></svg>`;
const LQ=!!window.__LQ||location.search.includes('lite');
const MOB=LQ||matchMedia('(max-width:820px),(pointer:coarse)').matches;
const wrap=$('v3d'),cv=$('gl');
function fail(){window.__v3dFail=1;wrap.classList.add('nogl');$('load').innerHTML='<div>Bu cihaz 3D qrafikanı dəstəkləmir.<br><a href="./">2D versiya açılır →</a></div>';setTimeout(()=>location.replace('2d'),2500)}

const mkR=o=>{try{return new THREE.WebGLRenderer(Object.assign({canvas:cv},o))}catch(e){console.warn('webgl',e);return null}};
const renderer=mkR({antialias:false,powerPreference:'high-performance'})||mkR({antialias:false})||mkR({antialias:false,precision:'mediump',powerPreference:'low-power'});
if(!renderer){fail();throw new Error('no webgl')}
if(renderer.debug)renderer.debug.onShaderError=()=>{window.__shErr=1;console.error('shader compile error')};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();const l=$('load');l.classList.remove('done');l.innerHTML='<div><i></i>3D bərpa olunur…</div>'},false);
cv.addEventListener('webglcontextrestored',()=>location.reload(),false);
let DPR=Math.min(devicePixelRatio||1,MOB?1.35:1.75);
renderer.setPixelRatio(DPR);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.6;
const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0x0b1220,80,430);
const camera=new THREE.PerspectiveCamera(36,2,.1,2600);
const EX=renderer.extensions,POST=!LQ&&renderer.capabilities.isWebGL2!==false&&(EX.has('EXT_color_buffer_half_float')||EX.has('EXT_color_buffer_float'));
let composer=null,bloom={strength:0};
if(POST){try{composer=new EffectComposer(renderer,new THREE.WebGLRenderTarget(2,2,{type:THREE.HalfFloatType,samples:MOB?0:4}));composer.addPass(new RenderPass(scene,camera));bloom=new UnrealBloomPass(new THREE.Vector2(512,256),.5,.5,1.35);composer.addPass(bloom);composer.addPass(new OutputPass())}catch(e){console.warn('post off',e);composer=null;bloom={strength:0}}}

/* ---------- procedural textures ---------- */
const ANI=Math.min(8,renderer.capabilities.getMaxAnisotropy());
function CT(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=ANI;return t}
const tx=(t,rx,ry=rx)=>{const c=t.clone();c.repeat.set(rx,ry);c.needsUpdate=true;return c};
const hsl=(h,s,l,a=1)=>`hsla(${h},${s}%,${l}%,${a})`;
const grassT=CT(512,512,(g,w,h)=>{g.fillStyle='#4d6f37';g.fillRect(0,0,w,h);for(let i=0;i<14000;i++){g.fillStyle=hsl(rnd(78,108),rnd(24,44),rnd(20,38));g.fillRect(R()*w,R()*h,rnd(1,2.4),rnd(2,6))}});grassT.repeat.set(.28,.28);
const paveT=CT(512,512,(g,w,h)=>{g.fillStyle='#a89f90';g.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let c=-1;c<3;c++){const x=c*w/2+(r%2)*w/4,y=r*h/4;g.fillStyle=hsl(rnd(34,42),rnd(12,20),rnd(74,83));g.fillRect(x+2,y+2,w/2-4,h/4-4);for(let i=0;i<50;i++){g.fillStyle=`rgba(110,90,70,${rnd(.03,.08)})`;g.fillRect(x+R()*w/2,y+R()*h/4,rnd(4,28),rnd(1,2))}}});
const woodT=CT(256,256,(g,w,h)=>{const n=7,sw=w/n;for(let i=0;i<n;i++){g.fillStyle=hsl(rnd(21,27),rnd(40,50),rnd(30,40));g.fillRect(i*sw,0,sw,h);for(let k=0;k<16;k++){g.strokeStyle=`rgba(40,18,8,${rnd(.08,.22)})`;g.lineWidth=rnd(.5,1.4);const x=i*sw+R()*(sw-4);g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+rnd(-3,3),h*.3,x+rnd(-3,3),h*.6,x+rnd(-2,2),h);g.stroke()}g.fillStyle='#1a0f08';g.fillRect(i*sw+sw-3,0,3,h)}});
const oakT=CT(256,256,(g,w,h)=>{const n=5,ph=h/n;for(let i=0;i<n;i++){g.fillStyle=hsl(rnd(29,34),rnd(34,44),rnd(56,64));g.fillRect(0,i*ph,w,ph);for(let k=0;k<12;k++){g.fillStyle=`rgba(90,55,25,${rnd(.05,.12)})`;g.fillRect(0,i*ph+R()*ph,w,rnd(.5,1.5))}g.fillStyle='rgba(70,45,20,.45)';g.fillRect(R()*w,i*ph,1.5,ph);g.fillRect(0,i*ph+ph-1.2,w,1.2)}});
const concT=CT(256,256,(g,w,h)=>{g.fillStyle='#eceae5';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle=R()<.5?`rgba(0,0,0,${rnd(.015,.05)})`:`rgba(255,255,255,${rnd(.03,.08)})`;g.fillRect(R()*w,R()*h,rnd(1,3),rnd(1,3))}});
const driveT=CT(256,256,(g,w,h)=>{g.fillStyle='#2e3034';g.fillRect(0,0,w,h);const bw=w/4,bh=h/8;for(let r=0;r<8;r++)for(let c=-1;c<5;c++){g.fillStyle=hsl(220,4,rnd(34,45));g.fillRect(c*bw+(r%2)*bw/2+1.5,r*bh+1.5,bw-3,bh-3)}});
const poolTex=CT(256,256,(g,w,h)=>{g.fillStyle='#dff1f4';g.fillRect(0,0,w,h);const n=16,s=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=hsl(rnd(185,197),rnd(55,75),rnd(44,60));g.fillRect(i*s+1,j*s+1,s-2,s-2)}});
const gdoorT=CT(64,256,(g,w,h)=>{g.fillStyle='#c9cdd3';g.fillRect(0,0,w,h);for(let i=0;i<4;i++){g.fillStyle='#8e949c';g.fillRect(0,i*64+59,w,3);g.fillStyle='#eef0f3';g.fillRect(0,i*64+62,w,2)}});
const blindT=CT(64,64,(g,w,h)=>{for(let i=0;i<4;i++){const y=i*16,gr=g.createLinearGradient(0,y,0,y+16);gr.addColorStop(0,'#f3eee5');gr.addColorStop(.75,'#e3dccf');gr.addColorStop(1,'#a9a191');g.fillStyle=gr;g.fillRect(0,y,w,16)}});
const solarT=CT(256,448,(g,w,h)=>{g.fillStyle='#c5cad3';g.fillRect(0,0,w,h);const cx=6,cy=10,sw=w/cx,sh=h/cy;for(let i=0;i<cx;i++)for(let j=0;j<cy;j++){const gr=g.createLinearGradient(0,j*sh,sw,(j+1)*sh);gr.addColorStop(0,'#22377a');gr.addColorStop(1,'#0b1433');g.fillStyle=gr;g.fillRect(i*sw+2,j*sh+2,sw-4,sh-4)}});
const artT=CT(256,128,(g,w,h)=>{g.fillStyle='#efe9df';g.fillRect(0,0,w,h);[['#c4673f',70,70,48],['#1f3b57',150,60,38],['#d9a441',200,85,26],['#2e2e2e',110,95,14]].forEach(([c,x,y,r])=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()})});
const tvT=CT(256,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#1e5bff');gr.addColorStop(.45,'#8a4dff');gr.addColorStop(.75,'#ff5fa8');gr.addColorStop(1,'#35e0d8');g.fillStyle=gr;g.fillRect(0,0,w,h);for(let i=0;i<9;i++){g.fillStyle=`rgba(255,255,255,${rnd(.05,.25)})`;g.beginPath();g.arc(R()*w,R()*h,rnd(8,40),0,7);g.fill()}});
const dotT=CT(64,64,(g)=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.3,'rgba(255,255,255,.6)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)});
const beamT=CT(8,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.25,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
const nightT=CT(4,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#000000');gr.addColorStop(.42,'#04081a');gr.addColorStop(.5,'#1a1840');gr.addColorStop(.53,'#2a2050');gr.addColorStop(1,'#05070e');g.fillStyle=gr;g.fillRect(0,0,w,h)});
const waterN=(()=>{const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),img=g.createImageData(N,N),T2=2*PI/N;
 const H=(x,y)=>{const u=x*T2,v=y*T2;return Math.sin(u*3+Math.sin(v*2)*1.3)*.5+Math.sin(v*5+u*2)*.32+Math.sin((u+v)*7)*.14+Math.sin(u*11-v*4)*.07};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const dx=H(x+1,y)-H(x-1,y),dy=H(x,y+1)-H(x,y-1),nx=-dx*7,ny=-dy*7,l=Math.hypot(nx,ny,1),i=(y*N+x)*4;img.data[i]=(nx/l*.5+.5)*255;img.data[i+1]=(ny/l*.5+.5)*255;img.data[i+2]=(1/l*.5+.5)*255;img.data[i+3]=255}
 g.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1.6,.9);return t})();

const causT=(()=>{const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),img=g.createImageData(N,N),P=[...Array(24)].map(()=>[R()*N,R()*N]);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){let d1=1e9,d2=1e9;for(const[px,py]of P){let dx=Math.abs(x-px),dy=Math.abs(y-py);dx=Math.min(dx,N-dx);dy=Math.min(dy,N-dy);const d=dx*dx+dy*dy;if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}
  const e=Math.sqrt(d2)-Math.sqrt(d1),v=Math.pow(Math.max(0,1-e/10),3)*255,i=(y*N+x)*4;img.data[i]=img.data[i+1]=img.data[i+2]=v;img.data[i+3]=255}
 g.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;return t})();
const rainT=CT(256,128,(g,w,h)=>{const cx=w/2,cy=h*1.02;['#ff3030','#ff9a2a','#ffe93a','#3ddc5a','#3aa0ff','#6a4dff','#b04dff'].forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=4.4;g.beginPath();g.arc(cx,cy,h*.95-i*4.2,PI,2*PI);g.stroke()});g.globalCompositeOperation='destination-in';const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.3,'rgba(0,0,0,1)');gr.addColorStop(.7,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
const cedarT=CT(128,256,(g,w,h)=>{g.fillStyle='#c9a77c';g.fillRect(0,0,w,h);for(let i=0;i<70;i++){g.strokeStyle=`rgba(${R()<.5?'120,84,50':'235,214,180'},${rnd(.08,.25)})`;g.lineWidth=rnd(.6,2.2);const x=R()*w;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+rnd(-4,4),h*.3,x+rnd(-4,4),h*.7,x+rnd(-3,3),h);g.stroke()}});
/* ---------- materials ---------- */
const std=o=>new THREE.MeshStandardMaterial(o);
const emi=(c,base=0x000000)=>std({color:base,emissive:c,emissiveIntensity:0,roughness:.5});
const glow=(c,k=1)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)});
const GT=!MOB;
const M={
 render:std({color:0xf1eee8,map:tx(concT,.5),roughness:.92}),slab:std({color:0xf6f4f0,map:tx(concT,.35),roughness:.82}),
 stone:std({map:tx(paveT,1/2.4),roughness:.72}),coping:std({color:0xe9e2d4,roughness:.65}),stoneDark:std({color:0x4a4845,roughness:.8,map:tx(concT,.5)}),
 wood:std({map:tx(woodT,1),roughness:.72}),dark:std({color:0x18191d,metalness:.6,roughness:.38}),black:std({color:0x060607,roughness:.9}),
 glass:GT?new THREE.MeshPhysicalMaterial({color:0xeef6fb,metalness:0,roughness:0,transmission:1,thickness:0,ior:1.5,envMapIntensity:1.6}):std({color:0x9fbccc,roughness:.04,metalness:.2,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide}),
 rail:std({color:0xbcd8e6,roughness:.05,metalness:.1,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide}),
 inWall:std({color:0xece5d9,roughness:.95}),oak:std({map:tx(oakT,1),roughness:.55,emissive:0xff6a2a,emissiveIntensity:0}),
 drive:std({map:tx(driveT,1/2.4),roughness:.82}),grass:std({map:grassT,roughness:.96}),asphalt:std({color:0x26282c,roughness:.92,map:tx(concT,.15)}),
 walk:std({color:0xb7b2a9,map:tx(paveT,1/2.4),roughness:.85}),line:std({color:0xe8e8e8,roughness:.6}),
 basin:std({map:tx(poolTex,1),roughness:.35,emissive:0xffffff,emissiveIntensity:0,emissiveMap:tx(causT,.42),side:THREE.BackSide}),
 water:std({color:0x0f7896,roughness:.2,metalness:.15,transparent:true,opacity:.74,normalMap:waterN,normalScale:new THREE.Vector2(.28,.28),emissive:0x0b6070,emissiveIntensity:0,envMapIntensity:1.6}),
 leafA:std({color:0x46693a,roughness:.88}),leafB:std({color:0x34552c,roughness:.9}),olive:std({color:0x7a8f68,roughness:.9}),
 cypress:std({color:0x2b4a2a,roughness:.95,flatShading:true}),trunk:std({color:0x56412f,roughness:.95}),hedge:std({color:0x3a5e2f,roughness:.95,map:tx(grassT,.6)}),
 fabric:std({color:0xd8cfbf,roughness:.95}),fabric2:std({color:0x6f6a64,roughness:.95}),cushion:std({color:0xf4f1ea,roughness:.9}),rug:std({color:0x3c3d42,roughness:1}),
 marble:std({color:0xf2f0ec,roughness:.25}),walnut:std({color:0x4a3122,roughness:.6}),white:std({color:0xf4f4f2,roughness:.45}),
 gdoor:std({map:tx(gdoorT,.5),roughness:.45,metalness:.35}),gfloor:std({color:0x8d8f93,roughness:.6}),
 panel:std({map:solarT,roughness:.18,metalness:.55,envMapIntensity:1.4}),blind:std({map:tx(blindT,3.3),roughness:.9,side:THREE.DoubleSide,emissive:0xffb46a,emissiveIntensity:0,emissiveMap:tx(blindT,3.3)}),
 doorWood:std({map:tx(woodT,1.4),roughness:.6,color:0x8a7a6a}),brass:std({color:0xc9a35a,metalness:1,roughness:.3}),art:std({map:artT,roughness:.8}),
 mountain:std({color:0x34433f,roughness:1}),
};
M.frost=GT?new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.55,transmission:1,thickness:.05,emissive:0xffd9a6,emissiveIntensity:0,side:THREE.DoubleSide}):std({color:0xe9eef2,roughness:.4,transparent:true,opacity:.85,emissive:0xffd9a6,emissiveIntensity:0});

/* ---------- geometry helpers ---------- */
function wuv(g,w,h,d){const uv=g.attributes.uv,D=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(let f=0;f<6;f++)for(let i=0;i<4;i++){const k=f*4+i;uv.setXY(k,uv.getX(k)*D[f][0],uv.getY(k)*D[f][1])}return g}
const ST=new THREE.Group();scene.add(ST);
function B(x0,x1,y0,y1,z0,z1,m,p=ST,cs=true,rs=true){const w=x1-x0,h=y1-y0,d=z1-z0,me=new THREE.Mesh(wuv(new THREE.BoxGeometry(w,h,d),w,h,d),m);me.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);me.castShadow=cs;me.receiveShadow=rs;p.add(me);return me}
function RB(w,h,d,r,m,x,y,z,p=ST){const me=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,r),m);me.position.set(x,y,z);me.castShadow=me.receiveShadow=true;p.add(me);return me}
function CY(rt,rb,h,m,x,y,z,p=ST,seg=20){const me=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m);me.position.set(x,y+h/2,z);me.castShadow=me.receiveShadow=true;p.add(me);return me}
function disc(r,m,x,y,z,down=true,p=ST){const me=new THREE.Mesh(new THREE.CircleGeometry(r,20),m);me.rotation.x=down?PI/2:-PI/2;me.position.set(x,y,z);p.add(me);return me}

/* ---------- sky / lights ---------- */
const sky=new Sky();sky.scale.setScalar(1800);scene.add(sky);
const su=sky.material.uniforms;su.turbidity.value=3.2;su.rayleigh.value=2.3;su.mieCoefficient.value=.0035;su.mieDirectionalG.value=.82;
const envScene=new THREE.Scene(),sky2=new Sky();sky2.material=sky.material;sky2.scale.setScalar(1800);envScene.add(sky2);
const pmrem=new THREE.PMREMGenerator(renderer);let envRT=null,envKey=-999,envAt=0;
function updEnv(){const rt=pmrem.fromScene(envScene,0,.1,3000);if(envRT)envRT.dispose();envRT=rt;scene.environment=rt.texture}
const nightDome=new THREE.Mesh(new THREE.SphereGeometry(850,32,16),new THREE.MeshBasicMaterial({map:nightT,side:THREE.BackSide,transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));scene.add(nightDome);
const stars=(()=>{const n=1600,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=R()*2*PI,y=Math.pow(R(),.6),r=Math.sqrt(1-y*y);p.set([Math.cos(a)*r*800,y*800+20,Math.sin(a)*r*800],i*3)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));
 const s=new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:1.7,sizeAttenuation:false,transparent:true,opacity:0,fog:false,depthWrite:false}));scene.add(s);return s})();
const sun=new THREE.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(MOB?1024:2048,MOB?1024:2048);
Object.assign(sun.shadow.camera,{left:-34,right:34,top:30,bottom:-30,near:1,far:170});sun.shadow.bias=-.0003;sun.shadow.normalBias=.035;
const TGT=new THREE.Vector3(-2,0,5);sun.target.position.copy(TGT);scene.add(sun,sun.target);
const moon=new THREE.DirectionalLight(0x9db4ff,0);moon.target.position.copy(TGT);scene.add(moon,moon.target);
const hemi=new THREE.HemisphereLight(0xcfe0ff,0x3d4a2e,.5);scene.add(hemi);

/* ---------- ground & site ---------- */
const Y0=.45,Y1=3.75,Y2=4.1,Y3=7.15,Y4=7.5;
{const sh=new THREE.Shape();sh.moveTo(-260,-260);sh.lineTo(260,-260);sh.lineTo(260,260);sh.lineTo(-260,260);sh.closePath();
 const ho=new THREE.Path();ho.moveTo(-14,-9.8);ho.lineTo(-14,-5.2);ho.lineTo(-5,-5.2);ho.lineTo(-5,-9.8);ho.closePath();sh.holes.push(ho);
 const g=new THREE.ShapeGeometry(sh);g.rotateX(-PI/2);const m=new THREE.Mesh(g,M.grass);m.receiveShadow=true;ST.add(m)}
// platform + steps + pool
B(-16,6.2,0,Y0,-6,5.2,M.stone);B(-5,6.2,0,Y0,5.2,9.8,M.stone);B(-16,-14,0,Y0,5.2,9.8,M.stone);B(-16,6.2,0,Y0,9.8,11.6,M.stone);
B(-3,1,0,.15,11.6,12.5,M.stone);B(-3,1,.15,.3,11.6,12.15,M.stone);B(-3,1,.3,Y0-.002,11.6,11.85,M.stone);
B(-14.25,-4.75,Y0,Y0+.04,4.95,5.21,M.coping);B(-14.25,-4.75,Y0,Y0+.04,9.79,10.05,M.coping);B(-14.25,-13.99,Y0,Y0+.04,5.21,9.79,M.coping);B(-5.01,-4.75,Y0,Y0+.04,5.21,9.79,M.coping);
B(-13.99,-5.01,-1.3,Y0-.003,5.21,9.79,M.basin,ST,false,true);
const water=new THREE.Mesh(new THREE.PlaneGeometry(8.98,4.58),M.water);water.rotation.x=-PI/2;water.position.set(-9.5,.36,7.5);water.receiveShadow=true;scene.add(water);
const poolLamp=emi(0x9ffcff,0x222222);[-12,-9.5,-7].forEach(x=>disc(.13,poolLamp,x,-.4,5.23,false).rotation.set(0,0,0));
// driveway, sidewalk, road
B(6.4,12.2,0,.014,3.5,16,M.drive,ST,false,true);B(6.4,12.2,0,.034,16,19,M.drive,ST,false,true);
B(-220,6.4,0,.03,16.2,18.9,M.walk,ST,false,true);B(12.2,220,0,.03,16.2,18.9,M.walk,ST,false,true);
B(-220,220,0,.13,18.9,19.1,M.coping,ST,false,true);B(-220,220,0,.012,19.1,27,M.asphalt,ST,false,true);
for(let x=-200;x<200;x+=5)B(x,x+2.4,.012,.016,22.98,23.12,M.line,ST,false,true);
B(-220,220,0,.13,27,27.2,M.coping,ST,false,true);B(-220,220,0,.03,27.2,30,M.walk,ST,false,true);B(-220,220,0,1.6,30,30.6,M.hedge,ST,false,true);

/* ---------- villa ---------- */
// ground floor shell
B(-10,6.2,Y0,Y1,-5,-4.8,M.render);B(-10,-9.8,Y0,Y1,-4.8,3.5,M.render);B(6,6.2,Y0,Y1,-4.8,3.5,M.render);
B(-9.8,3.4,Y0,Y1,-2.2,-2,M.inWall);B(-9.8,3.4,Y0,Y0+.012,-2,3.4,M.oak,ST,false,true);B(3.4,3.6,Y0,Y1,-2,.4,M.inWall);B(3.4,3.6,Y0,Y1,1.6,3.4,M.inWall);B(3.4,3.6,Y0+2.25,Y1,.4,1.6,M.inWall);
B(3.4,4.3,Y0,Y1,3.3,3.5,M.wood);B(5.5,6.2,Y0,Y1,3.3,3.5,M.wood);B(4.3,5.5,3.3,Y1,3.3,3.5,M.wood);B(3.6,6,Y0,Y0+.01,-2,3.3,M.oak,ST,false,true);
B(-9.8,3.4,Y0,Y1,3.425,3.455,M.glass,ST,false,false);
[-9.8,-7.6,-5.4,-3.2,-1.1,1.15,3.4].forEach(x=>B(x-.035,x+.035,Y0,Y1,3.38,3.5,M.dark));B(-9.8,3.4,Y1-.07,Y1,3.38,3.5,M.dark);B(-9.8,3.4,Y0,Y0+.05,3.38,3.5,M.dark);
// slab 1 (with canopy)
B(-10.4,6.6,Y1,Y2,-5.3,5.8,M.slab);
// upper floor
B(-8,5.6,Y2,Y3,-4,-3.8,M.wood);B(-8,-7.8,Y2,Y3,-3.8,5.5,M.wood);B(5.4,5.6,Y2,Y3,-3.8,5.5,M.wood);
B(-7.8,5.4,Y2,Y3,.3,.5,M.inWall);B(-7.8,5.4,Y2,Y2+.012,.5,5.4,M.oak,ST,false,true);B(-2.5,-2.3,Y2,Y3,1.5,5.4,M.inWall);B(-2.5,-2.3,Y2+2.2,Y3,.5,1.5,M.inWall);B(.9,1.1,Y2,Y3,1.5,5.4,M.inWall);B(.9,1.1,Y2+2.2,Y3,.5,1.5,M.inWall);
B(-7.8,-2.4,Y2,Y3,5.425,5.455,M.glass,ST,false,false);B(1,5.4,Y2,Y3,5.425,5.455,M.glass,ST,false,false);
const frost=B(-2.4,1,Y2,Y3,5.41,5.47,M.frost,ST,false,false);
[-7.8,-5.1,-2.4,1,3.2,5.4].forEach(x=>B(x-.035,x+.035,Y2,Y3,5.38,5.5,M.dark));B(-7.8,5.4,Y3-.06,Y3,5.38,5.5,M.dark);B(-7.8,5.4,Y2,Y2+.05,5.38,5.5,M.dark);
for(let x=1.3;x<5.25;x+=.38)B(x,x+.07,Y2,Y3,5.5,5.86,M.wood);
// roof + solar
B(-8.5,6.1,Y3,Y4,-4.4,6.1,M.slab);
for(let r=0;r<4;r++)for(let c=0;c<12;c++){const g=new THREE.Group();g.position.set(-7.4+c*1.1,Y4+.32,-3.3+r*2.15);g.rotation.x=.32;ST.add(g);
 B(-.5,.5,-.03,.02,-.86,.86,M.dark,g);const p=new THREE.Mesh(new THREE.PlaneGeometry(.96,1.68),M.panel);p.rotation.x=-PI/2;p.position.y=.025;p.receiveShadow=true;g.add(p);B(-.03,.03,-.32,0,-.1,.1,M.dark,g)}
// garage
B(6.2,6.6,0,3.4,-4,3.5,M.render);B(12,12.2,0,3.4,-4,3.5,M.render);B(6.6,12,0,3.4,-4,-3.8,M.render);
B(6.6,7,0,3.4,3.3,3.5,M.render);B(11.6,12,0,3.4,3.3,3.5,M.render);B(7,11.6,2.6,3.4,3.3,3.5,M.wood);
B(6.6,12,0,.016,-3.8,3.3,M.gfloor,ST,false,true);B(6.1,12.5,3.4,3.7,-4.2,3.9,M.slab);
B(6.3,12.4,3.7,4.7,3.78,3.82,M.rail,ST,false,false);B(6.3,12.4,4.7,4.75,3.75,3.85,M.dark);
B(6.6,6.72,.95,1.55,-1.25,-.8,M.white);
// living interior
B(-9.3,-6,Y0,2.75,-2,-1.72,M.stoneDark);B(-8.3,-6.9,.82,1.45,-1.73,-1.71,M.black);
B(-4.75,-2.05,1.5,3.0,-2,-1.94,M.dark);B(-5,-1.8,Y0,Y0+.42,-2,-1.5,M.walnut);
B(-7.3,-3.4,Y0+.012,Y0+.025,-.9,2.3,M.rug,ST,false,true);
RB(3.1,.42,1.0,.12,M.fabric,-5.35,Y0+.27,1.35);RB(3.1,.78,.26,.1,M.fabric,-5.35,Y0+.55,1.82);RB(.26,.62,1.05,.1,M.fabric,-6.9,Y0+.35,1.38);RB(.26,.62,1.05,.1,M.fabric,-3.8,Y0+.35,1.38);
RB(.5,.3,.18,.08,M.fabric2,-6.2,Y0+.62,1.66);RB(.5,.3,.18,.08,M.fabric2,-4.5,Y0+.62,1.66);
CY(.6,.6,.06,M.marble,-5.35,Y0+.3,.0);CY(.12,.18,.3,M.walnut,-5.35,Y0,.0);
CY(.22,.18,.45,M.stoneDark,-9.3,Y0,2.55);{const f=new THREE.Mesh(new THREE.IcosahedronGeometry(.5,1),M.leafA);f.position.set(-9.3,Y0+1.1,2.55);f.scale.y=1.4;f.castShadow=true;ST.add(f)}
B(-5.37,-5.33,2.95,Y1,.38,.42,M.dark);
// kitchen interior
B(-1,3.35,Y0,Y0+.88,-2,-1.38,M.walnut);B(-1,3.35,Y0+.88,Y0+.93,-2,-1.34,M.marble);B(-1,3.35,2.05,3.3,-2,-1.62,M.walnut);B(1.02,1.42,Y0+.93,Y0+1.32,-1.95,-1.6,M.dark);
B(-.1,2.6,Y0,Y0+.88,.25,1.15,M.walnut);B(-.18,2.68,Y0+.88,Y0+.94,.18,1.22,M.marble);
[.4,1.25,2.1].forEach(x=>{CY(.16,.16,.66,M.dark,x,Y0,1.75,ST,12);B(x-.005,x+.005,2.65,Y1,.69,.71,M.dark)});
// bedroom
B(-6.7,-3.5,Y2,Y2+1.35,.5,.62,M.walnut);B(-6.45,-3.75,Y2,Y2+.32,.62,2.8,M.dark);
RB(2.6,.26,2.12,.1,M.cushion,-5.1,Y2+.45,1.72);RB(2.66,.08,1.3,.04,std({color:0xd9cfbf,roughness:.95}),-5.1,Y2+.6,2.1);RB(2.7,.06,.55,.03,std({color:0x7a573a,roughness:.95}),-5.1,Y2+.64,2.55);
RB(.8,.22,.4,.1,M.white,-5.65,Y2+.68,.92);RB(.8,.22,.4,.1,M.white,-4.55,Y2+.68,.92);
B(-7.3,-6.75,Y2,Y2+.5,.6,1.15,M.walnut);B(-3.45,-2.9,Y2,Y2+.5,.6,1.15,M.walnut);
{const a=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.85),M.art);a.position.set(-5.1,Y2+2.05,.52);ST.add(a)}
// bath
RB(1.6,.55,.78,.2,M.white,-.65,Y2+.28,2.9);CY(.18,.14,.4,M.stoneDark,.45,Y2,4.8);
// office
B(1.7,4.7,Y2+.72,Y2+.77,1.1,1.85,M.walnut);B(1.75,1.8,Y2,Y2+.72,1.15,1.8,M.dark);B(4.6,4.65,Y2,Y2+.72,1.15,1.8,M.dark);
B(2.75,3.65,Y2+1.0,Y2+1.52,1.25,1.3,M.dark);B(3.17,3.23,Y2+.77,Y2+1.0,1.3,1.36,M.dark);
B(4.75,5.35,Y2,Y3-.4,.5,.9,M.walnut);
for(let s=0;s<4;s++){B(4.75,5.35,Y2+.5+s*.6,Y2+.53+s*.6,.5,.9,M.white);for(let b=0;b<5;b++){const h=rnd(.25,.42);B(4.8+b*.1,4.87+b*.1,Y2+.53+s*.6,Y2+.53+s*.6+h,.55,.85,std({color:new THREE.Color().setHSL(R(),.35,.4),roughness:.8}))}}
RB(.55,.1,.55,.04,M.fabric2,3.2,Y2+.48,2.35);RB(.55,.6,.1,.04,M.fabric2,3.2,Y2+.8,2.62);
// terrace furniture
for(const x of[-3.7,-2.25]){B(x-.33,x+.33,Y0+.14,Y0+.2,6.8,8.7,M.dark);RB(.64,.1,1.6,.04,M.cushion,x,Y0+.25,7.95);const bk=RB(.64,.08,.72,.04,M.cushion,x,Y0+.48,6.98);bk.rotation.x=.62}
RB(2.6,.4,.9,.12,M.fabric2,2.4,Y0+.22,9.55);RB(2.6,.45,.2,.08,M.fabric2,2.4,Y0+.55,9.95);B(1.6,3.2,Y0,Y0+.32,7.9,8.7,M.walnut);
B(4.7,5.9,Y0,Y0+.6,8,9.2,M.stoneDark);
// back facade windows
{const bg=std({color:0x0e1620,metalness:.55,roughness:.07,envMapIntensity:1.5});[[-9,-6.4],[-5.4,-2.8],[-1.2,1.6]].forEach(([a,b])=>{B(a,b,1.0,3.2,-5.03,-5,bg);B(a-.05,b+.05,.95,1.0,-5.07,-5,M.dark)});[[-7.2,-4.2],[-1.5,.5],[2,4.8]].forEach(([a,b])=>B(a,b,4.8,6.6,-4.03,-4,bg));B(8,10.6,1.2,2.4,-4.03,-4,bg)}
// American wooden picket fence, front walk, mailbox
const cedar=std({color:0xffffff,map:tx(cedarT,1.5),roughness:.85}),cedarS=std({color:0xe8dccb,map:tx(cedarT,1.5),roughness:.85});
const FENCE=[[-20,-2.1],[.1,6.7],[12.45,22]],picketG=hgt=>{const sh=new THREE.Shape(),w=.085;sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(w/2,hgt);sh.lineTo(0,hgt+.1);sh.lineTo(-w/2,hgt);sh.closePath();return new THREE.ExtrudeGeometry(sh,{depth:.022,bevelEnabled:false})};
{const pg=picketG(1.02),xs=[];FENCE.forEach(([a,b])=>{for(let x=a+.08;x<b-.06;x+=.15)xs.push(x)});
 const im=new THREE.InstancedMesh(pg,cedar,xs.length),m=new THREE.Matrix4(),c=new THREE.Color();xs.forEach((x,i)=>{m.makeTranslation(x,.04,16.07);im.setMatrixAt(i,m);c.setHex(0xffffff).offsetHSL(rnd(-.01,.01),rnd(-.05,.05),rnd(-.05,.04));im.setColorAt(i,c)});im.castShadow=im.receiveShadow=true;scene.add(im);
 FENCE.forEach(([a,b])=>{B(a,b,.28,.37,15.99,16.06,cedarS);B(a,b,.8,.89,15.99,16.06,cedarS);const n=Math.max(1,Math.ceil((b-a)/2.4));for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;B(x-.05,x+.05,0,1.2,15.94,16.05,cedarS);B(x-.075,x+.075,1.2,1.26,15.92,16.07,cedarS)}})}
B(6.7,6.95,0,1.45,15.9,16.15,cedarS);B(6.66,6.99,1.45,1.52,15.86,16.19,cedarS);B(12.2,12.45,0,1.45,15.9,16.15,cedarS);B(12.16,12.49,1.45,1.52,15.86,16.19,cedarS);
B(-2.1,.1,0,.025,12.5,16.2,M.walk,ST,false,true);
B(13.05,13.15,0,1.05,16.45,16.55,cedarS);RB(.26,.26,.5,.1,std({color:0x1b2a44,roughness:.5,metalness:.3}),13.1,1.18,16.5);B(13.24,13.26,1.15,1.42,16.62,16.66,std({color:0xc0392b}));B(13.24,13.26,1.32,1.42,16.66,16.78,std({color:0xc0392b}));
B(-20.7,-19.7,0,1.7,-13,15.8,M.hedge);B(21.7,22.7,0,1.7,-13,15.8,M.hedge);B(-20.7,22.7,0,1.7,-14,-13,M.hedge);

/* ---------- vegetation ---------- */
const leafT=CT(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);for(let i=0;i<54;i++){const l=rnd(28,46);g.save();g.translate(rnd(26,w-26),rnd(26,h-26));g.rotate(R()*7);g.fillStyle=hsl(rnd(82,108),rnd(26,42),rnd(30,52));g.beginPath();g.moveTo(-l/2,0);g.quadraticCurveTo(0,-l*.34,l/2,0);g.quadraticCurveTo(0,l*.34,-l/2,0);g.fill();g.restore()}});
const leafMat=c=>{const m=std({color:c,map:leafT,alphaTest:.34,side:THREE.DoubleSide,roughness:.92});m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'))};return m};
M.leaf=leafMat(0xe4f2cf);M.leafD=leafMat(0xb6cf9f);M.leafO=leafMat(0xdfe3cc);
function foliageG(list,dens,size){const P=[],N=[],U=[],q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),c=new THREE.Vector3();list.forEach(b=>c.add(v.set(b[0],b[1],b[2])));c.divideScalar(list.length);c.y-=.5;
 const Cn=[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,-.5,0,0],[.5,.5,1,1],[-.5,.5,0,1]];
 list.forEach(([x,y,z,r])=>{const n=Math.max(6,Math.round(dens*r*r*(MOB?.5:1)));for(let i=0;i<n;i++){const u=1-2*(i+.5)/n,a=i*2.39996+R(),k=Math.sqrt(1-u*u),rr=r*rnd(.72,1.06),px=x+Math.cos(a)*k*rr,py=y+u*rr*.92,pz=z+Math.sin(a)*k*rr,sz=size*rnd(.75,1.25)*(MOB?1.3:1);
  q.setFromEuler(e.set(R()*6.3,R()*6.3,R()*6.3));const nx=px-c.x,ny=py-c.y+.35,nz=pz-c.z,l=Math.hypot(nx,ny,nz)||1;
  Cn.forEach(([cx,cy,cu,cv_])=>{v.set(cx*sz,cy*sz,0).applyQuaternion(q);P.push(px+v.x,py+v.y,pz+v.z);N.push(nx/l,ny/l,nz/l);U.push(cu,cv_)})}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));return g}
function foliage(list,dens,size,m,cast=true){const me=new THREE.Mesh(foliageG(list,dens,size),m);me.castShadow=cast;me.receiveShadow=true;ST.add(me);return me}
function blob(m,r,x,y,z,sx=1,sy=1,sz=1,p=ST){let g=new THREE.IcosahedronGeometry(r,3);g.deleteAttribute('normal');g.deleteAttribute('uv');g=mergeVertices(g);g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));const pa=g.attributes.position;for(let i=0;i<pa.count;i++){const k=1+rnd(-.07,.07);pa.setXYZ(i,pa.getX(i)*k,pa.getY(i)*k,pa.getZ(i)*k)}g.computeVertexNormals();const me=new THREE.Mesh(g,m);me.position.set(x,y,z);me.scale.set(sx,sy,sz);me.castShadow=true;me.receiveShadow=true;p.add(me);return me}
function tree(x,z,s=1,y=0,m=M.leafA){CY(.13*s,.2*s,2.6*s,M.trunk,x,y,z);const L=[[x,y+3.75*s,z,1.45*s]];for(let i=0;i<7;i++){const a=i/7*2*PI;L.push([x+Math.cos(a)*1.05*s,y+(2.9+rnd(-.2,.7))*s,z+Math.sin(a)*1.05*s,rnd(.9,1.25)*s])}L.forEach(b=>blob(M.leafB,b[3]*.74,b[0],b[1],b[2]));for(let i=0;i<3;i++){const a=i*2.1;const me=CY(.04*s,.08*s,1.5*s,M.trunk,x+Math.cos(a)*.35*s,y+1.9*s,z+Math.sin(a)*.35*s,ST,8);me.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5)}foliage(L,46/s,.62*s,s>1.15?M.leafD:M.leaf)}
function cypress(x,z,h){CY(.1,.14,.6,M.trunk,x,0,z);const g=new THREE.CylinderGeometry(.08,.85,h,9,6),pa=g.attributes.position;for(let i=0;i<pa.count;i++){const yy=pa.getY(i)/h+.5,k=(1+rnd(-.12,.12))*(yy<.15?.6+yy*2.6:1);pa.setX(i,pa.getX(i)*k);pa.setZ(i,pa.getZ(i)*k)}g.computeVertexNormals();const me=new THREE.Mesh(g,M.cypress);me.position.set(x,h/2+.4,z);me.castShadow=me.receiveShadow=true;ST.add(me)}
tree(-17.3,12.9,1.2);tree(16.9,9.6,1.1);tree(-16.6,-8.6,1.3);tree(17.5,-7.5,1.2);
{CY(.08,.12,1.3,M.trunk,5.3,Y0+.6,8.6);const L=[];for(let i=0;i<5;i++)L.push([5.3+rnd(-.5,.5),Y0+2.1+rnd(-.2,.3),8.6+rnd(-.5,.5),rnd(.45,.6)]);L.forEach(b=>blob(M.olive,b[3]*.7,b[0],b[1],b[2]));foliage(L,150,.3,M.leafO)}
[[-18.8,-4],[-18.8,.6],[-18.8,5.2],[-18.8,9.6],[-11,-9.4],[-6,-9.8],[-1,-9.4],[4,-9.8],[9,-8.6],[20.6,-3],[20.6,2],[20.6,7]].forEach(([x,z])=>cypress(x,z,rnd(5.5,7.5)));
// qonşu evlər: üfüq boş qalmasın
const NBW=emi(0xffd39a,0x20262e),NB=[[-40,1,.15,0],[45,-1,-.2,1],[-26,-38,.1,2],[14,-42,-.1,0],[52,-34,.3,1],[-62,-22,.4,2],[-30,43,3.0,1],[4,45,3.14,2],[36,43,3.3,0]],NBC=[0xe9e4da,0xcfc6b8,0xdedfe0].map(c=>std({color:c,map:tx(concT,.35),roughness:.95})),NBR=std({color:0x6b4436,roughness:.95}),NBF=std({color:0x3a3f47,roughness:.7});
NB.forEach(([x,z,ry,k])=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;ST.add(g);const w=11+k*1.5,d=8.5,h=k===1?3.6:6.4;B(-w/2,w/2,0,h,-d/2,d/2,NBC[k],g);
 if(k===2){B(-w/2-.5,w/2+.5,h,h+.35,-d/2-.5,d/2+.5,NBF,g);B(-w/2+1,w/2-4,h+.35,h+2.6,-d/2+1,d/2-2,NBC[0],g);B(-w/2+.7,w/2-3.7,h+2.6,h+2.85,-d/2+.7,d/2-1.7,NBF,g)}
 else{const sh=new THREE.Shape();sh.moveTo(-d/2-.7,0);sh.lineTo(d/2+.7,0);sh.lineTo(0,2.7);sh.closePath();const r=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:w+1.2,bevelEnabled:false}).rotateY(PI/2).translate(-w/2-.6,h,0),NBR);r.castShadow=true;g.add(r)}
 for(let f=0;f<(h>5?2:1);f++)for(let i=0;i<3;i++){const wx=-w/2+1.6+i*(w-3.2)/2,wy=1.1+f*3.1;if(f===0&&i===1){B(wx-.55,wx+.55,0,2.2,d/2,d/2+.05,M.walnut,g);continue}B(wx-.85,wx+.85,wy-.08,wy+1.48,d/2,d/2+.04,M.white,g);B(wx-.75,wx+.75,wy,wy+1.4,d/2+.04,d/2+.06,(i+f+k)%3?NBW:M.black,g,false,false)}
 [[-w/2-2.4,d/2+1.5,1.5],[w/2+2.2,d/2-1,1.8]].forEach(([a,b,r])=>{const L=[[a,r*.8+.4,b,r*.8]];const me=new THREE.Mesh(foliageG(L,40,.6),M.leafD);g.add(me);blob(M.leafB,r*.58,a,r*.8+.4,b,1,1,1,g)})});
// distant mountains & tree belt (instanced)
{const hg=new THREE.SphereGeometry(1,28,12,0,2*PI,0,PI/2);for(let i=0;i<22;i++){const a=i/22*2*PI+rnd(-.08,.08),r=rnd(300,380),me=new THREE.Mesh(hg,M.mountain);me.position.set(Math.cos(a)*r,-4,Math.sin(a)*r);me.scale.set(rnd(110,170),rnd(18,40),rnd(70,110));me.rotation.y=-a;scene.add(me)}}
{const pts=[];for(let i=0;i<600&&pts.length<110;i++){const x=rnd(-110,110),z=rnd(-95,80);if(z>12&&z<56||Math.hypot(x,z)<36||NB.some(h=>Math.hypot(x-h[0],z-h[1])<12))continue;pts.push([x,z])}
 const ig=foliageG([[0,0,0,1]],MOB?60:86,.62),cg=new THREE.ConeGeometry(.9,1,8),im=new THREE.InstancedMesh(ig,M.leafD,pts.length),ic=new THREE.InstancedMesh(cg,M.cypress,pts.length),mt=new THREE.Matrix4(),q=new THREE.Quaternion();
 pts.forEach(([x,z],i)=>{const s=rnd(2,3.6);mt.compose(new THREE.Vector3(x,s*1.3,z),q,new THREE.Vector3(s,s*1.15,s));im.setMatrixAt(i,mt);const h=rnd(6,10);mt.compose(new THREE.Vector3(x+rnd(2,5),h/2,z+rnd(-3,3)),q,new THREE.Vector3(1.2,h,1.2));ic.setMatrixAt(i,mt)});scene.add(im,ic)}


/* ---------- bağ: güllər, kollar, ot, ocaq guşəsi ---------- */
const soilM=std({color:0x3a2a1e,roughness:1}),BEDS=[[-19.2,-2.6],[.6,6.2],[13.6,20.9]];
BEDS.forEach(([a,b])=>{B(a,b,0,.07,14.95,15.75,soilM,ST,false,true);B(a,b,0,.12,14.86,14.95,M.stoneDark,ST,false,true);const L=[];for(let x=a+.35;x<b-.2;x+=rnd(.62,.9))L.push([x,rnd(.24,.36),15.36+rnd(-.12,.12),rnd(.24,.36)]);foliage(L,170,.22,M.leaf)});
{const n=MOB?150:330,im=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.055,1),std({color:0xffffff,roughness:.7}),n),m=new THREE.Matrix4(),q=new THREE.Quaternion(),c=new THREE.Color(),FCL=[0xff5d8f,0xffd34d,0xffffff,0xb884ff,0xff7a45];for(let i=0;i<n;i++){const b=BEDS[i%3],x=rnd(b[0]+.2,b[1]-.2),k=rnd(.8,1.6);m.compose(new THREE.Vector3(x,rnd(.42,.72),15.36+rnd(-.32,.32)),q,new THREE.Vector3(k,k*.7,k));im.setMatrixAt(i,m);c.setHex(FCL[Math.floor(x*1.3+90)%5]);im.setColorAt(i,c)}scene.add(im)}
// platformanın kənarındakı kollar və saksı bitkiləri
{const L=[];for(let z=-5;z<11.5;z+=.85)L.push([-16.55,.42,z,rnd(.4,.55)]);for(let x=-15.6;x<-3.4;x+=.72)L.push([x,.34,12.05,rnd(.32,.44)]);for(let x=1.6;x<6;x+=.72)L.push([x,.34,12.05,rnd(.32,.42)]);for(let z=-3;z<3.4;z+=.8)L.push([12.75,.42,z,rnd(.38,.5)]);L.forEach(b=>blob(M.leafB,b[3]*.72,b[0],b[1],b[2]));foliage(L,120,.28,M.leaf)}
const pot=(x,y,z,r=.28,h=.5)=>{CY(r,r*.72,h,M.stoneDark,x,y,z,ST,18);blob(M.leafB,r*1.0,x,y+h+r*.7,z,1,1.25,1);foliage([[x,y+h+r*.8,z,r*1.35]],260,.2,M.leaf)};
pot(3.0,Y0,4.35);pot(5.95,Y0,4.25,.24,.44);pot(-10,Y0,4.6,.32,.55);pot(-15.4,Y0,-5.3,.34,.6);pot(6.05,4.1,5.0,.2,.32);
// ot: kiçik tiyələr
{const n=MOB?1700:5600,g=new THREE.BufferGeometry(),p=[],no=[];for(let i=0;i<5;i++){const a=i*1.257,x=Math.cos(a)*.05,z=Math.sin(a)*.05,l=.13+.03*(i%3),tx_=x*2.6,tz=z*2.6,w=.014;p.push(x-w*Math.sin(a),0,z+w*Math.cos(a),x+w*Math.sin(a),0,z-w*Math.cos(a),tx_,l,tz);for(let k=0;k<3;k++)no.push(0,1,0)}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(no,3));
 const im=new THREE.InstancedMesh(g,std({color:0xffffff,side:THREE.DoubleSide,roughness:1}),n),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),c=new THREE.Color();let k=0,gd=0;while(k<n&&gd++<n*6){const x=rnd(-19.6,21.6),z=rnd(-12.8,14.8);if(x>-16.3&&x<6.4&&z>-6.2&&z<12.4||x>6.1&&x<12.6&&z>-4.3||x>-2.2&&x<.2&&z>12||Math.hypot(x-17,z-1.6)<2.7)continue;const s=rnd(.7,1.5);m.compose(new THREE.Vector3(x,0,z),q.setFromEuler(e.set(0,R()*6,0)),new THREE.Vector3(s,s*rnd(.8,1.3),s));im.setMatrixAt(k,m);c.setHSL(rnd(.23,.29),rnd(.3,.45),rnd(.2,.34));im.setColorAt(k,c);k++}im.count=k;im.receiveShadow=true;scene.add(im)}
// daş cığır və ocaq guşəsi
[[13.1,4.6],[13.7,3.9],[14.3,3.2],[14.7,2.4]].forEach(([x,z])=>CY(.3,.32,.05,M.walk,x,0,z,ST,9));
CY(2.35,2.4,.06,M.stone,17,0,1.6,ST,40);CY(.62,.68,.42,M.stoneDark,17,.06,1.6,ST,24);CY(.5,.5,.03,M.black,17,.46,1.6,ST,24);
for(let i=0;i<4;i++){const a=i*PI/2+.6,g=new THREE.Group();g.position.set(17+Math.cos(a)*1.62,.06,1.6+Math.sin(a)*1.62);g.rotation.y=-a-PI/2;ST.add(g);RB(.72,.16,.68,.05,M.fabric,0,.36,0,g);RB(.72,.55,.14,.05,M.fabric,0,.62,-.3,g);B(-.32,-.27,0,.3,-.28,.28,M.walnut,g);B(.27,.32,0,.3,-.28,.28,M.walnut,g)}
// dam bağı, arxa həyət: yellənçək və batut
CY(1.5,1.5,.08,M.black,13.5,.62,-9,ST,32);CY(1.58,1.58,.05,std({color:0x2e6fd6,roughness:.7}),13.5,.6,-9,ST,32);for(let i=0;i<6;i++){const a=i*PI/3;CY(.03,.03,.62,M.dark,13.5+Math.cos(a)*1.5,0,-9+Math.sin(a)*1.5,ST,8)}
/* ---------- otaqlar: boş künclər ---------- */
const frm=(x,y,z,w,h,c)=>{B(x-w/2-.03,x+w/2+.03,y-h/2-.03,y+h/2+.03,z,z+.03,M.dark);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),c||M.art);m.position.set(x,y,z+.035);ST.add(m)};
frm(-1.55,2.1,-1.98,.7,.95,std({color:0x2f5d73,roughness:.8}));frm(-9.35,2.1,-1.98,.6,.8,std({color:0xc4673f,roughness:.8}));
const curt=(x,y0,y1,z,c=M.cushion)=>{for(let i=0;i<9;i++)CY(.03,.034,y1-y0,c,x+i*.045,y0,z+(i%2)*.022,ST,8)};
curt(-9.7,Y0+.02,Y1-.1,3.16);curt(-1.45,Y0+.02,Y1-.1,3.16);curt(-7.72,Y2+.02,Y3-.1,5.12);curt(-2.95,Y2+.02,Y3-.1,5.12);curt(1.15,Y2+.02,Y3-.1,5.12);
B(3.75,4.25,Y0+.7,Y0+.76,-1.6,-.2,M.walnut);B(3.78,3.82,Y0,Y0+.7,-1.55,-.25,M.dark);B(3.63,3.65,1.5,2.7,-1.4,-.4,std({color:0xbfd4e2,metalness:.95,roughness:.08}));pot(5.6,Y0,-1.5,.22,.42);
RB(1.2,.2,.42,.05,M.fabric2,-8.55,Y0+.35,2.75);
B(-7.72,-7.2,Y2,Y3-.35,2.6,5.0,M.walnut);B(-7.2,-7.18,Y2+.1,Y3-.5,3.78,3.82,M.brass);B(-6.6,-3.4,Y2+.012,Y2+.03,2.9,4.6,M.rug,ST,false,true);
frm(-.7,Y2+1.75,.5,1.3,.9,std({color:0xc9dbe6,metalness:.95,roughness:.06}));B(-1.4,0,Y2+.78,Y2+.86,.5,1.0,M.marble);B(-1.4,0,Y2+.3,Y2+.78,.52,.95,M.walnut);B(-2.28,-2.25,Y2+.9,Y2+1.5,2,2.5,M.white);
B(1.5,4.5,Y2+.012,Y2+.03,2.0,4.4,M.rug,ST,false,true);pot(1.5,Y2,4.7,.2,.36);RB(.85,.36,.8,.1,M.fabric,2.0,Y2+.24,3.7);RB(.85,.5,.18,.07,M.fabric,2.0,Y2+.5,4.05);
// mətbəx stulları və masanın üstü
[.4,1.25,2.1].forEach(x=>CY(.19,.19,.05,M.fabric2,x,Y0+.66,1.75,ST,16));CY(.17,.1,.09,M.white,1.9,Y0+.94,.7,ST,16);[[-.05,.02],[.06,.05],[0,-.07]].forEach(([a,b],i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),std({color:[0xe0533d,0xf2b134,0x8fb544][i],roughness:.6}));m.position.set(1.9+a,Y0+1.06,.7+b);ST.add(m)});

/* contact shadows (soft AO) */
const aoT=CT(256,256,(g,w,h)=>{g.shadowColor='#000';g.shadowBlur=38;g.shadowOffsetX=2000;g.fillStyle='#000';g.fillRect(44-2000,44,w-88,h-88)});aoT.colorSpace=THREE.NoColorSpace;
function ao(x0,x1,z0,z1,y,o=.5,tex=aoT){const pad=1.2,m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0+pad*2,z1-z0+pad*2),new THREE.MeshBasicMaterial({map:tex,color:0x000000,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-PI/2;m.position.set((x0+x1)/2,y,(z0+z1)/2);m.renderOrder=1;scene.add(m);return m}
ao(-10.2,6.4,-5.2,3.7,Y0+.006,.55);ao(6.2,12.3,-4.2,3.7,.02,.5);ao(-16.2,6.4,-6.2,11.8,.004,.35);
[[-17.3,12.9,2.6],[16.9,9.6,2.4],[-16.6,-8.6,2.8],[17.5,-7.5,2.6]].forEach(([x,z,r])=>ao(x-r,x+r,z-r,z+r,.008,.42,dotT));

/* ---------- interactive / dynamic ---------- */
const PK=[];function pick(x0,x1,y0,y1,z0,z1,act){const m=B(x0,x1,y0,y1,z0,z1,M.black,scene,false,false);m.visible=false;m.userData.act=act;PK.push(m);return m}
// room lights
const ROOM={living:{p:[-5.4,3.15,1.2],I:55,d:12},kitchen:{p:[1.2,3.1,1],I:40,d:9},entry:{p:[4.9,3.4,4.7],I:16,d:7},bedroom:{p:[-5.1,6.75,3],I:34,d:9},bath:{p:[-.7,6.75,3.2],I:20,d:6},office:{p:[3.2,6.75,3],I:30,d:8},garage:{p:[9.3,3.05,0],I:36,d:10}};
for(const k in ROOM){const r=ROOM[k];r.l=new THREE.PointLight(0xffc68a,0,r.d,1.6);r.l.position.set(...r.p);scene.add(r.l);r.m=emi(0xffd6a0,0x1a1a1a)}
{const L=ROOM.living.m,K=ROOM.kitchen.m,E=ROOM.entry.m,BD=ROOM.bedroom.m,BT=ROOM.bath.m,O=ROOM.office.m,G=ROOM.garage.m;
 const pend=new THREE.Mesh(new THREE.SphereGeometry(.26,24,16),L);pend.position.set(-5.35,2.75,.4);ST.add(pend);
 [-8.3,-2.6,.2,2.4].forEach(x=>disc(.07,x<0?L:K,x,Y1-.004,2.4));
 [.4,1.25,2.1].forEach(x=>{const s=new THREE.Mesh(new THREE.CylinderGeometry(.1,.16,.22,16),K);s.position.set(x,2.55,.7);ST.add(s)});
 B(-1,3.35,2.0,2.04,-1.95,-1.64,K,ST,false,false);
 B(4.0,4.1,2.0,2.6,3.5,3.56,E,ST,false,false);B(5.7,5.8,2.0,2.6,3.5,3.56,E,ST,false,false);
 [-7.05,-3.17].forEach(x=>{CY(.12,.12,.25,BD,x,Y2+.5,.85,ST,14)});B(-6,-4.2,Y3-.03,Y3-.005,2.6,2.7,BD,ST,false,false);
 B(-2,.6,Y3-.03,Y3-.005,2.9,3.0,BT,ST,false,false);B(1.6,5.0,Y3-.03,Y3-.005,2.9,3.0,O,ST,false,false);
 B(8.4,10.2,3.37,3.39,-1.6,.4,G,ST,false,false)}
const monitor=emi(0x6fa8ff,0x05070c);B(2.79,3.61,Y2+1.03,Y2+1.49,1.305,1.31,monitor,ST,false,false);
// canopy downlights & garden
const GL=emi(0xffe0b0,0x222222);for(let x=-9.4;x<6;x+=1.55)disc(.09,GL,x,Y1-.004,4.75);
const bollards=[[6.05,6],[6.05,9.5],[12.55,6],[12.55,9.5],[12.55,13],[-15.6,11.2],[-4.2,11.2]];
bollards.forEach(([x,z])=>{CY(.07,.07,.62,M.dark,x,x<0&&z<12?Y0:0,z,ST,12);CY(.075,.075,.08,GL,x,(x<0&&z<12?Y0:0)+.5,z,ST,12)});
const decalMat=c=>new THREE.MeshBasicMaterial({map:dotT,color:c,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
const DEC=[];function decal(x,y,z,r,c,grp){const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),decalMat(c));m.rotation.x=-PI/2;m.position.set(x,y,z);m.renderOrder=2;scene.add(m);DEC.push([m,grp]);return m}
for(let x=-9.4;x<6;x+=1.55)decal(x,Y0+.02,4.75,1.3,0xffb870,'garden');
bollards.forEach(([x,z])=>decal(x,(x<0&&z<12?Y0:0)+.03,z,1.4,0xffc27a,'garden'));
const streetM=emi(0xffe2b8,0x222222);const streetM2=emi(0xffe2b8,0x222222),STREET=[-44,-29,-15,24,38];STREET.forEach(x=>{const sm=x===24?streetM2:streetM;CY(.07,.1,6,M.dark,x,0,19.55,ST,12);B(x-.12,x+.12,0,.5,19.43,19.67,M.dark);B(x-.04,x+.04,5.88,5.96,19.55,21.15,M.dark);RB(.32,.07,.62,.03,M.dark,x,5.86,21.1);B(x-.13,x+.13,5.81,5.83,20.85,21.35,sm,ST,false,false);decal(x,.05,21.1,4.4,0xffd29a,x===24?'street2':'street')});
decal(14.4,.04,18.6,3.4,0xfff0d8,'street2');
const sL=new THREE.SpotLight(0xffe9cc,0,24,.62,.55,1);sL.position.set(24,5.8,21.1);sL.target.position.set(15.5,0,18.8);if(!MOB){scene.add(sL,sL.target);if(!LQ){sL.castShadow=true;sL.shadow.mapSize.set(512,512);sL.shadow.bias=-.0005}}
const treeUp=[new THREE.PointLight(0xffd7a0,0,8,1.7),new THREE.PointLight(0xffd7a0,0,8,1.7)];treeUp[0].position.set(-16.5,.3,12.2);treeUp[1].position.set(16.2,.3,9);if(!MOB)scene.add(...treeUp);
decal(-17.3,.02,12.9,2.4,0xffcf8a,'garden');decal(16.9,.02,9.6,2.2,0xffcf8a,'garden');
// entry door
const door=new THREE.Group();door.position.set(4.3,Y0,3.4);scene.add(door);
{const d=new THREE.Mesh(wuv(new THREE.BoxGeometry(1.2,2.85,.07),1.2,2.85,.07).translate(.6,1.425,0),M.doorWood);d.castShadow=true;door.add(d);B(1.02,1.06,.9,1.9,.04,.08,M.brass,door)}
const lockLed=new THREE.Mesh(new THREE.SphereGeometry(.03,8,8),glow(0xff4d5e,3));lockLed.position.set(5.62,1.55,3.53);scene.add(lockLed);
// blinds
const slatT=CT(4,32,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#fbf8f2');gr.addColorStop(.55,'#e2dcd0');gr.addColorStop(1,'#9d968a');g.fillStyle=gr;g.fillRect(0,0,w,h)});
const BL=[],slatG=new THREE.BoxGeometry(1,.008,.075),slatM=std({color:0xffffff,map:slatT,roughness:.45,metalness:.25,emissive:0xffb46a,emissiveIntensity:0}),eu=new THREE.Euler(),qq=new THREE.Quaternion(),vv=new THREE.Vector3(),ss=new THREE.Vector3(),mm=new THREE.Matrix4();
function blind(x0,x1,yt,h,z,room,delay){const n=Math.round(h/.06),mat=slatM.clone(),im=new THREE.InstancedMesh(slatG,mat,n);im.castShadow=true;im.frustumCulled=false;scene.add(im);
 B(x0-.03,x1+.03,yt,yt+.07,z-.05,z+.05,M.white,scene,true,false);const bar=B(x0,x1,-.018,.018,z-.045,z+.045,M.white,scene,true,false);BL.push({im,mat,n,w:x1-x0,x:(x0+x1)/2,yt,h,z,room,delay,bar,last:-1})}
{let d=0;const G=[-9.8,-7.6,-5.4,-3.2,-1.1,1.15,3.4];for(let i=0;i<6;i++){blind(G[i]+.04,G[i+1]-.04,Y1-.08,Y1-Y0-.12,3.3,G[i]<-1.2?'living':'kitchen',d);d+=.13}[[-7.8,-5.1,'bedroom'],[-5.1,-2.4,'bedroom'],[1,3.2,'office'],[3.2,5.4,'office']].forEach(([a,b,r])=>{blind(a+.03,b-.03,Y3-.08,Y3-Y2-.12,5.3,r,d);d+=.13})}
let blT0=0,blPrev=false;
// TV, fire, disco, notes
const tvCv=document.createElement('canvas');tvCv.width=256;tvCv.height=144;const tvG=tvCv.getContext('2d'),tvC=new THREE.CanvasTexture(tvCv);tvC.colorSpace=THREE.SRGBColorSpace;
const TVCOL=[0xff8a4a,0x4a6cff,0x8a7dff,0x7fb8d8],tvCol=new THREE.Color();let tvLast=-1,tvScene=0;
const hsh=n=>{const x=Math.sin(n*127.1)*43758.5;return x-Math.floor(x)};
function drawTV(t){const g=tvG,W=256,H=144,sc=Math.floor(t/7)%4,k=t%7;tvScene=sc;g.globalAlpha=1;
 if(sc===0){let gr=g.createLinearGradient(0,0,0,90);gr.addColorStop(0,'#2a1b4d');gr.addColorStop(.6,'#e0643a');gr.addColorStop(1,'#ffc46b');g.fillStyle=gr;g.fillRect(0,0,W,90);
  g.fillStyle='#fff0c0';g.beginPath();g.arc(128,84-k*2,22,0,7);g.fill();gr=g.createLinearGradient(0,90,0,H);gr.addColorStop(0,'#b5503a');gr.addColorStop(1,'#1d1838');g.fillStyle=gr;g.fillRect(0,88,W,H);
  for(let i=0;i<14;i++){g.fillStyle=`rgba(255,210,150,${.5-i*.03})`;const y=92+i*4,o=Math.sin(t*2+i)*6;g.fillRect(108-i*3+o,y,40+i*6,1.5)}
  const bx=(k*28)%300-40;g.fillStyle='#120d1c';g.beginPath();g.moveTo(bx,96);g.lineTo(bx+34,96);g.lineTo(bx+28,103);g.lineTo(bx+5,103);g.fill();g.beginPath();g.moveTo(bx+17,94);g.lineTo(bx+17,62);g.lineTo(bx+33,92);g.fill();
  for(let i=0;i<3;i++){const x=(k*34+i*40)%300-20,y=40+i*9+Math.sin(t*3+i)*3;g.strokeStyle='#1a1020';g.lineWidth=1.4;g.beginPath();g.moveTo(x-5,y-2);g.lineTo(x,y+Math.sin(t*12+i)*2);g.lineTo(x+5,y-2);g.stroke()}}
 else if(sc===1){g.fillStyle='#0b1030';g.fillRect(0,0,W,H);for(let l=0;l<2;l++){const sp=l?60:25,col=l?'#141a3a':'#1c2550';for(let i=0;i<14;i++){const w=22+hsh(i+l*30)*26,hh=30+hsh(i*3+l)*60+(l?20:0),x=((i*34-t*sp)%(W+60)+W+60)%(W+60)-40;g.fillStyle=col;g.fillRect(x,108-hh,w,hh);
    for(let wy=108-hh+5;wy<104;wy+=7)for(let wx=x+3;wx<x+w-3;wx+=6)if(hsh(wx*.37+wy*1.7+i)>.55){g.fillStyle=hsh(wx+wy)>.5?'#ffd27a':'#7fd1ff';g.fillRect(wx,wy,2.5,3)}}}
  g.fillStyle='#15151d';g.fillRect(0,108,W,H);g.fillStyle='#e8e2c8';for(let i=0;i<8;i++){const x=((i*40-t*160)%320+320)%320-30;g.fillRect(x,124,18,2.5)}
  g.fillStyle='#ff3040';g.fillRect(150+Math.sin(t)*6,114,5,3);g.fillRect(172+Math.sin(t)*6,114,5,3);g.fillStyle='rgba(255,60,70,.25)';g.fillRect(140+Math.sin(t)*6,110,46,12)}
 else if(sc===2){g.fillStyle='#03040b';g.fillRect(0,0,W,H);for(let i=0;i<70;i++){const a=hsh(i)*6.283,r0=((hsh(i+9)+k*.35)%1),r=r0*r0*170;g.strokeStyle=`rgba(220,230,255,${r0})`;g.lineWidth=r0*1.8;g.beginPath();g.moveTo(128+Math.cos(a)*r,72+Math.sin(a)*r);g.lineTo(128+Math.cos(a)*r*1.12,72+Math.sin(a)*r*1.12);g.stroke()}
  const px=60+k*10;let gr=g.createRadialGradient(px-8,60,4,px,68,34);gr.addColorStop(0,'#ffcf9a');gr.addColorStop(.6,'#b0603a');gr.addColorStop(1,'#2a1410');g.fillStyle=gr;g.beginPath();g.arc(px,68,30,0,7);g.fill();
  g.strokeStyle='rgba(230,200,160,.7)';g.lineWidth=3;g.beginPath();g.ellipse(px,68,52,11,-.25,0,7);g.stroke()}
 else{let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#8fc3e8');gr.addColorStop(1,'#e8f2f8');g.fillStyle=gr;g.fillRect(0,0,W,H);
  [['#6f8fae',.15,40],['#4d6b85',.35,62],['#2f4a5e',.7,84],['#1d3040',1.2,104]].forEach(([c,sp,b],l)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=8){const u=x+t*sp*30;g.lineTo(x,b-18*Math.abs(Math.sin(u*.021+l))-10*Math.abs(Math.sin(u*.053+l*2)))}g.lineTo(W,H);g.fill()});
  const ex=(k*40)%320-30,ey=34+Math.sin(t*1.5)*5;g.strokeStyle='#1a2430';g.lineWidth=2;g.beginPath();g.moveTo(ex-9,ey-3);g.lineTo(ex,ey+Math.sin(t*6)*3);g.lineTo(ex+9,ey-3);g.stroke()}
 if(k<.35){g.fillStyle=`rgba(0,0,0,${1-k/.35})`;g.fillRect(0,0,W,H)}g.fillStyle='#000';g.fillRect(0,0,W,12);g.fillRect(0,H-12,W,12);
 if(k>1.5&&k<4.5){g.font='bold 9px sans-serif';g.textAlign='center';g.fillStyle='rgba(255,255,255,.9)';g.fillText(['— Bu gecə hər şey dəyişəcək...','— Sürətini artır, onlar arxamızdadır!','— Ulduzlara az qaldı.','— Zirvə artıq görünür.'][sc],128,H-16)}
 tvC.needsUpdate=true}
drawTV(0);
const tvMat=new THREE.MeshBasicMaterial({map:tvC,color:0x000000});const tv=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.42),tvMat);tv.position.set(-3.4,2.25,-1.935);scene.add(tv);
const tvL=new THREE.PointLight(0x6f7dff,0,7,1.6);tvL.position.set(-3.4,2.1,-.8);if(!MOB)scene.add(tvL);
const fireG=new THREE.Group();fireG.position.set(-7.6,.84,-1.64);scene.add(fireG);const FL=[];
for(let i=0;i<7;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(.07+R()*.05,.3+R()*.2,8).translate(0,.18,0),glow(i%2?0xffb347:0xff7a22,4));f.position.x=-.55+i*.18;fireG.add(f);FL.push(f)}
fireG.scale.setScalar(.001);
const fireL=new THREE.PointLight(0xff8a3a,0,8,1.5);fireL.position.set(-7.6,1.2,-1);scene.add(fireL);
const dball=new THREE.Mesh(new THREE.IcosahedronGeometry(.22,2),std({color:0xdfe6f2,metalness:1,roughness:.12,flatShading:true,emissive:0x5544ff,emissiveIntensity:0}));dball.position.set(-7.4,3.2,1.3);dball.scale.setScalar(.001);scene.add(dball);
const partyIn=new THREE.PointLight(0xff3da5,0,10,1.4);partyIn.position.set(-5.5,2.4,1);if(!MOB)scene.add(partyIn);

// garage door + EV
const gdoor=new THREE.Group();gdoor.position.set(9.3,2.6,3.24);scene.add(gdoor);
{const d=new THREE.Mesh(wuv(new THREE.BoxGeometry(4.6,2.6,.06),4.6,2.6,.06).translate(0,-1.3,0),M.gdoor);d.castShadow=d.receiveShadow=true;gdoor.add(d)}
const evLed=glow(0x3a4256,1);B(6.72,6.73,1.35,1.42,-1.18,-.87,evLed,scene,false,false);
const cable=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(6.73,1.05,-1),new THREE.Vector3(7.3,.22,-.6),new THREE.Vector3(8.0,.35,.1),new THREE.Vector3(8.36,.85,.3)]),24,.025,6),glow(0x36d399,1.5));cable.visible=false;scene.add(cable);
// gate
const gate=new THREE.Group();scene.add(gate);
{const pg=picketG(1.18);for(let x=7.08;x<12.2;x+=.15){const p=new THREE.Mesh(pg,cedarS);p.position.set(x,.06,15.86);p.castShadow=true;gate.add(p)}B(6.98,12.22,.3,.39,15.79,15.86,cedarS,gate);B(6.98,12.22,.92,1.01,15.79,15.86,cedarS,gate);B(6.98,7.06,.1,1.1,15.79,15.86,cedarS,gate);B(12.14,12.22,.1,1.1,15.79,15.86,cedarS,gate)}
// car
const car=new THREE.Group();car.position.set(9.3,0,40);scene.add(car);
const paint=new THREE.MeshPhysicalMaterial({color:0xf1f3f6,metalness:.45,roughness:.3,clearcoat:1,clearcoatRoughness:.06});
const cglass=std({color:0x0b0f18,metalness:.6,roughness:.08});
{const b=new THREE.Mesh(new RoundedBoxGeometry(1.92,.62,4.62,4,.24),paint);b.position.y=.68;b.castShadow=b.receiveShadow=true;car.add(b);
 const c=new THREE.Mesh(new RoundedBoxGeometry(1.68,.6,2.5,4,.28),cglass);c.position.set(0,1.18,.3);c.castShadow=true;car.add(c);
 const roof=new THREE.Mesh(new RoundedBoxGeometry(1.5,.08,1.9,2,.04),paint);roof.position.set(0,1.47,.35);car.add(roof)}
const headM=glow(0xfff3d6,1),tailM=glow(0xff2438,1.2);
B(-.88,-.42,.74,.82,-2.33,-2.28,headM,car,false,false);B(.42,.88,.74,.82,-2.33,-2.28,headM,car,false,false);B(-.9,.9,.78,.85,2.28,2.33,tailM,car,false,false);
const WH=[];[[-.88,-1.48],[.88,-1.48],[-.88,1.5],[.88,1.5]].forEach(([x,z])=>{const w=new THREE.Group();w.position.set(x,.37,z);car.add(w);const t=new THREE.Mesh(new THREE.CylinderGeometry(.37,.37,.27,24).rotateZ(PI/2),std({color:0x0b0b0d,roughness:.85}));t.castShadow=true;w.add(t);const rim=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.28,6).rotateZ(PI/2),std({color:0xb9bec7,metalness:1,roughness:.25}));w.add(rim);WH.push(w)});
{const sh=new THREE.Mesh(new THREE.PlaneGeometry(2.6,5.4),new THREE.MeshBasicMaterial({map:aoT,color:0,transparent:true,opacity:.6,depthWrite:false}));sh.rotation.x=-PI/2;sh.position.y=.03;sh.renderOrder=1;car.add(sh)}
const carSpot=new THREE.SpotLight(0xfff1d6,0,32,.5,.6,1.4);carSpot.position.set(0,.8,-2.3);carSpot.target.position.set(0,0,-14);if(!MOB)car.add(carSpot,carSpot.target);
const evPort=new THREE.Mesh(new THREE.SphereGeometry(.05,8,8),glow(0x36d399,4));evPort.position.set(-.97,.85,1.6);car.add(evPort);
// security: cameras, lasers, siren, intruder
const CAMS=[];function cctv(x,y,z,tx_,tz,flip){const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);B(-.1,.1,-.08,.08,-.18,.12,M.white,g,false,false);const led=new THREE.Mesh(new THREE.SphereGeometry(.025,8,8),glow(0xff4d5e,4));led.position.set(.07,.05,.12);g.add(led);
 const piv=new THREE.Group();piv.position.copy(g.position);piv.lookAt(tx_,0,tz);scene.add(piv);const sw=new THREE.Group();piv.add(sw);
 const cg=new THREE.ConeGeometry(2.8,11,28,1,true).translate(0,-5.5,0).rotateX(-PI/2);const cm=new THREE.MeshBasicMaterial({map:beamT,color:0x35e0d8,transparent:true,opacity:.11,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});const cone=new THREE.Mesh(cg,cm);sw.add(cone);CAMS.push({led,sw,cm,ph:flip});return g}
cctv(12.1,3.15,3.62,9.5,15,0);cctv(-10.15,3.5,3.62,-14,13,2);
const laserM=new THREE.MeshBasicMaterial({color:new THREE.Color(0xff2d45).multiplyScalar(3),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
[[-19.6,6.7,1.35,16.25],[-19.6,6.7,.85,16.25],[-19.6,6.7,.35,16.25],[12.45,21.5,1.35,16.25],[12.45,21.5,.85,16.25],[12.45,21.5,.35,16.25],[6.7,12.45,.45,16.4],[6.7,12.45,.95,16.4],[6.7,12.45,1.45,16.4]].forEach(([a,b,y,z])=>B(a,b,y-.02,y+.02,z-.02,z+.02,laserM,scene,false,false));[-19.55,21.5].forEach(x=>[.5,1.05,1.6].forEach(y=>B(x-.02,x+.02,y-.02,y+.02,-12.9,16.25,laserM,scene,false,false)));[.6,1.2].forEach(y=>B(-19.55,21.5,y-.02,y+.02,-12.8,-12.76,laserM,scene,false,false));
const sirenM=glow(0x3a1015,1);B(11.62,11.98,3.0,3.16,3.5,3.58,sirenM,scene,false,false);
const strobe=new THREE.PointLight(0xff2d45,0,22,1.3);strobe.position.set(11.8,3.2,4.4);if(!MOB)scene.add(strobe);
// leak / gas overlays
const leakM=new THREE.MeshBasicMaterial({color:new THREE.Color(0xff3b4b).multiplyScalar(2),transparent:true,opacity:0,depthWrite:false});B(-2.3,.9,Y2+.05,Y3-.05,5.3,5.31,leakM,scene,false,false);
const gasM=new THREE.MeshBasicMaterial({color:new THREE.Color(0x9cff5a).multiplyScalar(1.5),transparent:true,opacity:0,depthWrite:false});B(-1.1,3.4,Y0+.1,Y1-.1,3.28,3.29,gasM,scene,false,false);
// irrigation (pop-up rotor sprinklers)
const SPR=[[-15,13.8],[-9.5,13.8],[-5,13.8],[3.4,13.8],[15.5,6.2],[17.8,12.3]],NP=MOB?150:280;
const HEADS=SPR.map(([x,z])=>{const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);CY(.055,.065,.05,M.dark,0,0,0,g,12);const n=CY(.028,.032,.14,std({color:0x2d3138,roughness:.5}),0,-.1,0,g,10);return n});
const stPos=new Float32Array(SPR.length*NP*3),spPos=new Float32Array(SPR.length*NP*3);
function mkPts(pos,size){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));const m=new THREE.PointsMaterial({map:dotT,size,color:0xdff1ff,transparent:true,opacity:0,depthWrite:false});const pt=new THREE.Points(g,m);pt.frustumCulled=false;scene.add(pt);return[g,m]}
const[stGeo,stM]=mkPts(stPos,.13),[spGeo,spM]=mkPts(spPos,.24),dSeed=Float32Array.from({length:SPR.length*NP*4},()=>R());
const jetAng=(s,t)=>t*.5*(s%2?1:-1)+s*1.3;
function updDrops(t){let k=0;for(let s=0;s<SPR.length;s++){const[sx,sz]=SPR[s];for(let i=0;i<NP;i++,k++){const a0=dSeed[k*4],a1=dSeed[k*4+1],a2=dSeed[k*4+2],a3=dSeed[k*4+3],j=i&1;
  let p=(t*.8+a0)%1,ang=jetAng(s,t-p*1.25)+j*PI+(a1-.5)*.05,d=p*4.4*(.9+.1*a2),br=Math.max(0,p-.55)*1.2;
  stPos[k*3]=sx+Math.cos(ang)*d+(a1-.5)*br;stPos[k*3+1]=.22+2.2*4*p*(1-p);stPos[k*3+2]=sz+Math.sin(ang)*d+(a2-.5)*br;
  p=(t*.55+a3)%1;ang=jetAng(s,t-p*1.8)+j*PI+(a2-.5)*.45;d=(.3+p*.7)*4.6*(.75+.25*a1);const sc=p*1.4;
  spPos[k*3]=sx+Math.cos(ang)*d+(a0-.5)*sc;spPos[k*3+1]=Math.max(.03,.2+2*4*p*(1-p)*(.7+.3*a1)-p*p*.6);spPos[k*3+2]=sz+Math.sin(ang)*d+(a3-.5)*sc}}
 stGeo.attributes.position.needsUpdate=spGeo.attributes.position.needsUpdate=true}
const MIST=[];SPR.forEach(()=>{for(let i=0;i<5;i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:0xeaf6ff,transparent:true,opacity:0,depthWrite:false}));scene.add(m);MIST.push(m)}});
const rainbow=new THREE.Mesh(new THREE.PlaneGeometry(10,5),new THREE.MeshBasicMaterial({map:rainT,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));rainbow.position.set(-9,1.4,14.4);scene.add(rainbow);
// pool steam
const STEAM=[...Array(10)].map((_,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:0xffffff,transparent:true,opacity:0,depthWrite:false}));s.userData={x:rnd(-13.4,-5.6),z:rnd(5.6,9.4),p:i/10};scene.add(s);return s});
// pool light
const poolL=new THREE.PointLight(0x5ff4ff,0,15,1.4);poolL.position.set(-9.5,.1,7.5);scene.add(poolL);const poolD=[decal(-9.5,.49,7.5,8.2,0x2fd8ee,'poold')];
// party: fairy lights, beams, spots
const FC=[0xffd34d,0xff6fb5,0x35e0d8,0xffffff,0x9b7bff].map(c=>new THREE.Color(c));const FP=[],fairyG=new THREE.Group();fairyG.visible=false;scene.add(fairyG);
function fstr(a,b,sag,n){const pts=[];for(let i=0;i<=n;i++){const t=i/n,p=new THREE.Vector3().lerpVectors(a,b,t);p.y-=Math.sin(PI*t)*sag;pts.push(p);FP.push(p)}fairyG.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x2a2d36})))}
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
for(let i=0;i<4;i++){const x0=-10.3+i*4.2;fstr(V(x0,Y1-.02,5.82),V(x0+4.2,Y1-.02,5.82),.32,10)}
fstr(V(6.3,4.75,3.86),V(9.35,4.75,3.86),.25,8);fstr(V(9.35,4.75,3.86),V(12.4,4.75,3.86),.25,8);
for(let i=0;i<3;i++){const x0=-8.5+i*4.87;fstr(V(x0,Y4,6.14),V(x0+4.87,Y4,6.14),.3,11)}
for(let i=0;i<6;i++){const x0=-20+i*4.45;fstr(V(x0,1.2,16.12),V(x0+4.45,1.2,16.12),.2,9)}
const fairy=new THREE.InstancedMesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({color:0xffffff}),FP.length);
{const m=new THREE.Matrix4();FP.forEach((p,i)=>{m.makeTranslation(p.x,p.y-.04,p.z);fairy.setMatrixAt(i,m);fairy.setColorAt(i,FC[i%5])})}fairyG.add(fairy);
const BEAMS=[[-15.4,.5,11.2,0xff3da5],[-9.5,.5,10.6,0x35e0d8],[5.6,.5,11.2,0x9b7bff]].map(([x,y,z,c],i)=>{const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
 const geo=new THREE.ConeGeometry(2.4,42,24,1,true).translate(0,-21,0).rotateX(PI);const m=new THREE.MeshBasicMaterial({map:beamT,color:c,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
 g.add(new THREE.Mesh(geo,m));g.visible=false;return {g,m,i}});
const SPOTS=[[-15.4,.6,11.3],[5.8,.6,11.3]].map(([x,y,z],i)=>{const s=new THREE.SpotLight(i?0x35e0d8:0xff3da5,0,45,.38,.65,1.2);s.position.set(x,y,z);s.target.position.set(-2,5,4);if(!MOB)scene.add(s,s.target);return s});
// pick proxies
pick(-9.8,-1.1,Y0,Y1,3.2,3.6,'light:living');pick(-1.1,3.4,Y0,Y1,3.2,3.6,'light:kitchen');pick(-7.8,-2.4,Y2,Y3,5.3,5.9,'light:bedroom');pick(-2.4,1,Y2,Y3,5.3,5.9,'light:bath');pick(1,5.4,Y2,Y3,5.3,5.95,'light:office');
pick(4.25,5.55,Y0,3.3,3.45,3.7,'lock');pick(3.4,4.25,Y0,Y1,3.45,3.7,'light:entry');pick(5.55,6.2,Y0,Y1,3.45,3.7,'light:entry');
pick(7,11.6,0,2.6,3.3,3.7,'garage');pick(6.6,12,2.6,3.7,3.45,3.9,'light:garage');pick(6.9,12.3,0,2,15.6,16.5,'gate');pick(-14,-5,0,.6,5.2,9.8,'pool');
SPR.forEach(([x,z])=>pick(x-.6,x+.6,0,.6,z-.6,z+.6,'irrig'));pick(-19,-15.5,0,6,11,15,'garden');pick(15,19,0,6,7.5,11.5,'garden');
pick(11.5,12.1,2.9,3.3,3.5,3.8,'alarm');pick(11.8,12.4,2.9,3.5,3.4,3.9,'cam');pick(-10.4,-9.9,3.2,3.8,3.4,3.9,'cam');
const carPick=new THREE.Mesh(new THREE.BoxGeometry(2,1.6,4.7),M.black);carPick.position.y=.8;carPick.visible=false;carPick.userData.act='ev';car.add(carPick);PK.push(carPick);

/* ---------- humans ---------- */
function human(o={}){const g=new THREE.Group(),root=new THREE.Group();g.add(root);scene.add(g);
 const mt=c=>std({color:c,roughness:.82}),shirt=mt(o.shirt??0x2e4a7a),pants=mt(o.pants??0x262a33),skin=mt(o.skin??0xd8a47f),hair=mt(o.hair??0x24170f),shoe=mt(o.shoe??0x161616);
 const cap=(r,l,m,y)=>{const me=new THREE.Mesh(new THREE.CapsuleGeometry(r,l,4,10),m);me.position.y=y;me.castShadow=true;return me};
 const hips=new THREE.Group();hips.position.y=.95;root.add(hips);
 const chest=cap(.16,.34,shirt,.33);chest.scale.set(1.18,1,.7);hips.add(chest);const pel=cap(.135,.06,pants,.02);pel.scale.set(1.15,1,.78);hips.add(pel);hips.add(cap(.045,.06,skin,.6));
 const head=new THREE.Group();head.position.y=.75;hips.add(head);const hd=new THREE.Mesh(new THREE.SphereGeometry(.105,18,14),skin);hd.scale.set(.9,1.08,.98);hd.castShadow=true;head.add(hd);
 const hr=new THREE.Mesh(new THREE.SphereGeometry(.113,18,10,0,2*PI,0,PI*.5),hair);hr.position.set(0,.025,-.012);hr.rotation.x=-.3;head.add(hr);
 const limb=(px,py,ru,lu,rl,ll,mu,ml)=>{const a=new THREE.Group();a.position.set(px,py,0);a.add(cap(ru,lu,mu,-(lu/2+ru*.5)));const j=new THREE.Group();j.position.y=-(lu+ru);a.add(j);j.add(cap(rl,ll,ml,-(ll/2+rl*.5)));return[a,j]};
 const arms=[],legs=[];for(const s of[-1,1]){const[sh,el]=limb(s*.23,.52,.052,.22,.045,.2,shirt,skin);hips.add(sh);arms.push([sh,el,s]);
  const[hp,kn]=limb(s*.09,-.03,.072,.36,.058,.36,pants,pants);const ft=new THREE.Mesh(new THREE.BoxGeometry(.1,.07,.24),shoe);ft.position.set(0,-.44,.05);ft.castShadow=true;kn.add(ft);hips.add(hp);legs.push([hp,kn,s])}
 return{g,root,hips,head,chest,arms,legs,mode:'idle',ph:R()*6,face:0,seed:R()*9}}
function poseH(h,dt,t){const m=h.mode,Lg=h.legs,Ar=h.arms;let hy=.95,tw=0;h.chest.scale.y=1;h.head.rotation.set(0,0,0);
 if(m==='walk'){h.ph+=dt*8*(h===RES.h&&RES.spd?1.45:1);const p=h.ph;hy=.95+Math.abs(Math.cos(p))*.03;tw=.07*Math.sin(p);
  Lg.forEach(([hp,kn,s])=>{const q=p+(s>0?PI:0);hp.rotation.set(-.46*Math.sin(q),0,0);kn.rotation.x=.08+Math.max(0,.95*Math.sin(q-1.4))});
  Ar.forEach(([sh,el,s])=>{const q=p+(s>0?PI:0);sh.rotation.set(.4*Math.sin(q),0,s*.06);el.rotation.x=-.22-.25*Math.max(0,-Math.sin(q))})}
 else if(m==='sit'){hy=.53;Lg.forEach(([hp,kn,s])=>{hp.rotation.set(-1.5,0,s*.06);kn.rotation.x=1.45});h.chest.scale.y=1+.012*Math.sin(t*2+h.seed);h.head.rotation.x=.08;const act=h.act;
  if(act==='pop'){const c=(t+h.seed)%5.5/5.5,reach=SS(c,0,.15)-SS(c,.2,.35),eat=SS(c,.25,.42)-SS(c,.6,.78);Ar.forEach(([sh,el,s])=>{if(s>0){sh.rotation.set(-.35-.25*reach-1.05*eat,0,.12-.25*eat);el.rotation.x=-.75-.3*reach-1.25*eat}else{sh.rotation.set(-.55,0,-.1);el.rotation.x=-.95}});
   const lf=Math.max(0,Math.sin(t*.9+h.seed)-.93)*14;h.chest.scale.y+=lf*.04*Math.abs(Math.sin(t*18));h.head.rotation.x=.04-eat*.12-lf*.15}
  else if(act==='phone'){Ar.forEach(([sh,el,s])=>{sh.rotation.set(-.42,0,s*.32);el.rotation.x=-1.35-(s>0?.06*Math.max(0,Math.sin(t*2.7)):0)});h.head.rotation.x=.42;h.head.rotation.y=.05*Math.sin(t*.6)}
  else if(act==='type'){Ar.forEach(([sh,el,s])=>{sh.rotation.set(-.62,0,s*.18);el.rotation.x=-.95+.07*Math.sin(t*(s>0?11:9)+s)});h.head.rotation.x=.12+.03*Math.sin(t*.7);h.head.rotation.y=.12*Math.sin(t*.35)}
  else Ar.forEach(([sh,el,s])=>{sh.rotation.set(-.35,0,s*.1);el.rotation.x=-.75})}
 else if(m==='lie'){Lg.forEach(([hp,kn])=>{hp.rotation.set(0,0,0);kn.rotation.x=.05});Ar.forEach(([sh,el,s])=>{sh.rotation.set(0,0,s*.12);el.rotation.x=-.1});h.chest.scale.y=1+.025*Math.sin(t*1.3)}
 else if(m==='dance'){const b=t*124/60*PI+h.seed,a=Math.abs(Math.sin(b));hy=.93-a*.07;tw=.35*Math.sin(b*.5);
  Lg.forEach(([hp,kn,s])=>{hp.rotation.set(-.15-a*.25,0,s*.08);kn.rotation.x=.15+a*.45});
  Ar.forEach(([sh,el,s])=>{sh.rotation.set(-2.2+.55*Math.sin(b+s*1.3+h.seed),0,s*(.35+.2*Math.sin(b*.5)));el.rotation.x=-.5-.3*Math.sin(b+s)});h.head.rotation.x=.15*Math.sin(b*2)}
 else if(m==='dj'){const b=t*124/60*PI,a=Math.abs(Math.sin(b));hy=.95-a*.03;Lg.forEach(([hp,kn,s])=>{hp.rotation.set(0,0,s*.05);kn.rotation.x=.05+a*.12});Ar.forEach(([sh,el,s])=>{sh.rotation.set(-.85+(s>0?.15*Math.sin(b*2):0),0,s*.15);el.rotation.x=-.7});h.head.rotation.x=.2*a}
 else{Lg.forEach(([hp,kn,s])=>{hp.rotation.set(0,0,s*.03);kn.rotation.x=.03});Ar.forEach(([sh,el,s])=>{sh.rotation.set(.04+.03*Math.sin(t*1.1+h.seed),0,s*.07);el.rotation.x=-.18});h.chest.scale.y=1+.012*Math.sin(t*2+h.seed);h.head.rotation.y=.25*Math.sin(t*.4+h.seed)}
 h.hips.position.y=hy;h.hips.rotation.y=tw}
// resident
const RES={h:human({shirt:0xf1f1ee,pants:0x1f2a44,skin:0xd9a47e,hair:0x2a1a10}),at:'out',q:[],cur:null,room:null,autoL:{}};RES.h.g.visible=false;
const phoneM=new THREE.Mesh(new THREE.BoxGeometry(.075,.15,.012),new THREE.MeshStandardMaterial({color:0x111111,emissive:0x8fb8ff,emissiveIntensity:1.2}));phoneM.position.set(-.1,-.24,.05);phoneM.rotation.set(.9,0,.3);RES.h.arms.find(a=>a[2]>0)[1].add(phoneM);
const bowl=new THREE.Mesh(new THREE.CylinderGeometry(.13,.08,.09,16),std({color:0xd23b3b,roughness:.5}));bowl.position.set(.05,.08,.3);RES.h.hips.add(bowl);
{const pc=new THREE.Mesh(new THREE.SphereGeometry(.12,10,6,0,2*PI,0,PI/2),std({color:0xfff1c8,roughness:.9}));pc.scale.y=.5;pc.position.y=.04;bowl.add(pc)}
const NODES={car:[7.9,0,-.6],gIn:[7.9,0,2.8],gOut:[7.9,0,5.4],door0:[4.9,Y0,4.6],door1:[4.9,Y0,2.6],hall:[4.8,Y0,.9],kdoor:[3.5,Y0,1],kmid:[1.6,Y0,2.6],kside:[3,Y0,-.45],kitchen:[1.3,Y0,-.75],living:[-3,Y0,2.6],sofaA:[-3.3,Y0,.55],sofa:[-5,Y0,.55],lout:[-2,Y0,4.6],terrace:[-1.2,Y0,7],
 stairTop:[4.45,Y2,.8],oSide:[5,Y2,1.6],officeA:[4,Y2,2.6],office:[3.2,Y2,2.6],odoor:[1,Y2,.85],bath:[-.6,Y2,1.8],bdoor:[-2.4,Y2,.9],bedside:[-3.3,Y2,2.05],bed:[-3.3,Y2,2.05]};
const ADJ={};'car-gIn gIn-gOut gOut-door0 door0-door1 door1-hall hall-kdoor kdoor-kmid kdoor-kside kside-kitchen kmid-living kmid-lout living-sofaA sofaA-sofa living-lout lout-terrace hall-stairTop stairTop-oSide oSide-officeA officeA-office stairTop-odoor odoor-bath bath-bdoor bdoor-bedside bedside-bed'.split(' ').forEach(e=>{const[a,b]=e.split('-');(ADJ[a]=ADJ[a]||[]).push(b);(ADJ[b]=ADJ[b]||[]).push(a)});
function pathTo(a,b){if(a===b||!ADJ[a])return[];const pv={[a]:null},q=[a];while(q.length){const n=q.shift();if(n===b)break;for(const m of ADJ[n])if(!(m in pv)){pv[m]=n;q.push(m)}}if(!(b in pv))return[];const out=[];for(let n=b;n!==a;n=pv[n])out.unshift(n);return out}
const POSE={sofa:{mode:'sit',face:PI,at:[-5,Y0,1.45]},office:{mode:'sit',face:PI,at:[3.2,Y2,2.5]},bed:{mode:'lie',face:0,at:[-5.1,Y2+.72,2.72]},kitchen:{face:PI},bath:{face:PI},terrace:{face:PI},car:{face:PI}};
const rq=(...a)=>RES.q.push(...a),home_=()=>RES.at!=='out';
function rset(n){RES.h.g.position.set(...NODES[n]);RES.at=n}
function arrive_(n){const P=POSE[n],h=RES.h;h.root.rotation.x=0;if(RES.room)RES.autoL[RES.room]=0;if(!P){h.mode='idle';return}if(P.face!=null)h.face=P.face;if(P.at)h.g.position.set(...P.at);
 if(P.mode==='lie'){h.root.rotation.x=-PI/2;h.g.rotation.y=0;h.face=0;h.mode='lie'}else h.mode=P.mode||'idle';if(n==='terrace'&&S.party)h.mode='dance'}
function roomOf(p){if(p.y>2){if(p.z>5.45||p.x<-7.8||p.x>5.4)return null;return p.x<-2.4?'bedroom':p.x<1?'bath':'office'}
 if(p.x>6.4&&p.x<12&&p.z<3.4)return 'garage';if(p.z>3.4||p.x<-9.8||p.x>6.2)return null;if(p.x>3.5)return 'entry';if(p.x>-1.1)return 'kitchen';return 'living'}
function onRoom(n,o){RES.room=n;if(n&&S.L[n]<.5&&nightK>.3){S.L[n]=1;RES.autoL[n]=1;render()}
 if(o&&RES.autoL[o])setTimeout(()=>{if(RES.room!==o&&RES.autoL[o]){S.L[o]=0;RES.autoL[o]=0;render()}},2200)}
function resUpd(dt,t){const h=RES.h,g=h.g;
 if(!RES.cur&&RES.q.length){const a=RES.q.shift();RES.cur={a,t:0};
  if(a[0]==='go'){if(h.mode==='lie'){h.root.rotation.x=0;rset('bedside')}if(h.mode==='sit')h.mode='idle';RES.cur.path=pathTo(RES.at,a[1]);RES.cur.i=0}
  else if(a[0]==='show'){rset(a[1]);g.visible=true;h.mode='idle';arrive_(a[1]);RES.cur=null}
  else if(a[0]==='hide'){g.visible=false;RES.at='out';RES.room=null;RES.cur=null}
  else if(a[0]==='do'){a[1]();render();RES.cur=null}}
 const c=RES.cur;if(c){c.t+=dt;const a=c.a;
  if(a[0]==='wait'){if(h.mode==='walk')h.mode='idle';if(c.t*1000>=a[1])RES.cur=null}
  else if(a[0]==='go'){if(c.i>=c.path.length){arrive_(a[1]);RES.cur=null}else{const nx=c.path[c.i],tp=(RES.at==='hall'&&nx==='stairTop')||(RES.at==='stairTop'&&nx==='hall');
   if(tp){if(!c.tp){c.tp=t;g.visible=false}if(t-c.tp>1.3){rset(nx);g.visible=true;c.tp=0;c.i++}}
   else{const P=NODES[nx],dx=P[0]-g.position.x,dz=P[2]-g.position.z,d=Math.hypot(dx,dz),st=(RES.spd||1.35)*dt;h.mode='walk';if(d>.02)h.face=Math.atan2(dx,dz);
    if(d<=st){g.position.set(...P);RES.at=nx;c.i++}else{g.position.x+=dx/d*st;g.position.z+=dz/d*st;g.position.y+=(P[1]-g.position.y)*Math.min(1,st/d)}}}}}
 if(h.mode!=='lie'){let df=h.face-g.rotation.y;df=Math.atan2(Math.sin(df),Math.cos(df));g.rotation.y+=df*Math.min(1,dt*9)}
 h.act=h.mode==='sit'?(RES.at==='office'?'type':S.tv?'pop':'phone'):null;phoneM.visible=h.act==='phone';bowl.visible=h.act==='pop';
 if(g.visible){poseH(h,dt,t);const r=roomOf(g.position);if(r!==RES.room)onRoom(r,RES.room)}}
// intruder + party guests + DJ
const INTR=human({shirt:0x15171c,pants:0x101115,skin:0xc89a78,hair:0x0c0c0c});INTR.g.visible=false;
const GPOS=[[-3.3,Y0,9.4],[.1,Y0,7.3],[1.3,Y0,6.1],[-.9,Y0,9.3],[4.2,Y0,6.6],[-15,Y0,8.1],[-2.9,Y0,5.7],[-6.4,Y0,10.6]].slice(0,MOB?4:8);
const GC=[[0xd94c6b,0x2b2b33,0xe0b089,0x2a1a10],[0x2f9ec4,0xd9d2c4,0x8d5a3b,0x111111],[0xf2c14e,0x1f2a44,0xc68e64,0x3b2414],[0x7a5cff,0x22252c,0xf1c7a3,0x8a5a2b],[0x36d399,0x2a2c33,0xd9a47e,0x1a1a1a],[0xffffff,0x3a3f4c,0x6b4027,0x0d0d0d],[0xff7a45,0x2b2f3a,0xe8c09a,0x5a3a20],[0x1c1c22,0xbfa77a,0xc68e64,0x222222]];
const GUESTS=GPOS.map((p,i)=>{const h=human({shirt:GC[i][0],pants:GC[i][1],skin:GC[i][2],hair:GC[i][3]});h.bp=p;h.g.position.set(...p);h.g.rotation.y=Math.atan2(.5-p[0],8-p[2]);h.base=h.g.rotation.y;h.mode='dance';h.g.visible=false;return h});
const DJ=human({shirt:0x111114,pants:0x1b1b20,skin:0xc68e64,hair:0x0b0b0b});DJ.g.position.set(2.4,Y0,11.25);DJ.g.rotation.y=PI;DJ.mode='dj';DJ.g.visible=false;
const booth=new THREE.Group();booth.position.set(2.4,Y0,10.7);booth.rotation.y=PI;booth.visible=false;scene.add(booth);
const boothLed=new THREE.MeshBasicMaterial({color:0xffffff});B(-.9,.9,0,.95,-.3,.3,M.dark,booth);B(-.88,.88,.3,.42,.3,.31,boothLed,booth,false,false);B(-.7,-.15,.95,.99,-.2,.2,M.black,booth);B(.15,.7,.95,.99,-.2,.2,M.black,booth);
const SPK=[-1.55,1.55].map(x=>{const s=new THREE.Group();s.position.x=x;booth.add(s);B(-.3,.3,0,1.35,-.28,.28,M.dark,s);const cone=new THREE.Mesh(new THREE.CircleGeometry(.19,24),std({color:0x2a2a2e,metalness:.4,roughness:.45}));cone.position.set(0,.5,.285);s.add(cone);const tw=new THREE.Mesh(new THREE.CircleGeometry(.07,16),std({color:0x2a2a2e,metalness:.4,roughness:.45}));tw.position.set(0,1.05,.285);s.add(tw);return cone});
const laserFanM=new THREE.MeshBasicMaterial({color:new THREE.Color(0x3dff7a).multiplyScalar(3),transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
const laserFan=new THREE.Group();laserFan.position.set(2.4,Y0+1.15,10.35);laserFan.visible=false;scene.add(laserFan);
{const lg=new THREE.BoxGeometry(.014,.014,26).translate(0,0,-13);for(let i=0;i<9;i++){const m=new THREE.Mesh(lg,laserFanM);m.rotation.set(.12+(i%3)*.07,(i-4)*.13,0);laserFan.add(m)}}
const FLOATS=[[-11.6,6.5,0xff5fa8],[-7.1,8.5,0xffd34d]].map(([x,z,c])=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.42,.14,12,28),std({color:c,roughness:.35}));m.rotation.x=-PI/2;m.position.set(x,.38,z);m.castShadow=true;m.visible=false;scene.add(m);return m});
const FWN=MOB?90:150,FWB=4,fwPos=new Float32Array(FWN*FWB*3),fwCol=new Float32Array(FWN*FWB*3),fwGeo=new THREE.BufferGeometry();fwGeo.setAttribute('position',new THREE.BufferAttribute(fwPos,3));fwGeo.setAttribute('color',new THREE.BufferAttribute(fwCol,3));
const fw=new THREE.Points(fwGeo,new THREE.PointsMaterial({size:.6,map:dotT,vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));fw.frustumCulled=false;fw.visible=false;scene.add(fw);
const FWS=[...Array(FWB)].map(()=>({t0:-99,c:new THREE.Vector3(),col:new THREE.Color(),v:new Float32Array(FWN*3)}));let fwNext=0;
function fwUpd(t){if(t>fwNext){fwNext=t+rnd(.8,2);const b=FWS.reduce((a,b)=>a.t0<b.t0?a:b);b.t0=t;b.c.set(rnd(-26,22),rnd(24,40),rnd(-42,-14));SND.boom(.25+R()*.3);b.col.setHSL(R(),1,.6);for(let i=0;i<FWN;i++){const u=R()*2-1,a=R()*2*PI,r=Math.sqrt(1-u*u),sp=rnd(6.5,9.5);b.v[i*3]=Math.cos(a)*r*sp;b.v[i*3+1]=u*sp;b.v[i*3+2]=Math.sin(a)*r*sp}}
 FWS.forEach((b,bi)=>{const e=t-b.t0,f=e<2.4?Math.pow(1-e/2.4,1.6):0,dr=(1-Math.exp(-e*1.6))/1.6;for(let i=0;i<FWN;i++){const k=(bi*FWN+i)*3;fwPos[k]=b.c.x+b.v[i*3]*dr;fwPos[k+1]=b.c.y+b.v[i*3+1]*dr-1.7*e*e;fwPos[k+2]=b.c.z+b.v[i*3+2]*dr;const tw=f*((i*7.3+e*30)%1>.5?1.3:.5);fwCol[k]=b.col.r*tw*3;fwCol[k+1]=b.col.g*tw*3;fwCol[k+2]=b.col.b*tw*3}});
 fwGeo.attributes.position.needsUpdate=fwGeo.attributes.color.needsUpdate=true}
const COF=[0,1,2].map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:0xffffff,transparent:true,opacity:0,depthWrite:false}));scene.add(s);return s});

/* ---------- kondisionerlər ---------- */
const acLed=glow(0x35e0d8,3),ACS=[[-5.9,3.4,-1.86],[-7.0,6.72,.66],[3.9,6.72,.66]].map(([x,y,z])=>{RB(1.05,.3,.24,.07,M.white,x,y,z);B(x-.42,x+.42,y-.15,y-.125,z-.04,z+.1,M.dark,ST,false,false);B(x+.3,x+.4,y-.02,y+.0,z+.12,z+.125,acLed,scene,false,false);
 return[...Array(6)].map((_,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:dotT,color:0xbfefff,transparent:true,opacity:0,depthWrite:false}));s.userData={x:x+rnd(-.35,.35),y:y-.15,z:z+.12,p:i/6};scene.add(s);return s})}).flat();
{const g=new THREE.Group();g.position.set(-10.42,1.15,.4);ST.add(g);B(-.2,.2,-.45,.45,-.5,.5,M.white,g);B(-.35,.35,-.55,-.45,-.45,.45,M.dark,g)}
const acFan=new THREE.Group();acFan.position.set(-10.64,1.15,.4);scene.add(acFan);for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.02,.62,.12),M.dark);m.rotation.x=i*PI/4;acFan.add(m)}
/* ---------- su və qaz xətləri ---------- */
const mkLine=(pts,col,n)=>{const cp=new THREE.CurvePath();for(let i=1;i<pts.length;i++)cp.add(new THREE.LineCurve3(new THREE.Vector3(...pts[i-1]),new THREE.Vector3(...pts[i])));const m=new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:0,depthWrite:false}),me=new THREE.Mesh(new THREE.TubeGeometry(cp,220,.05,6),m);scene.add(me);
 const dm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0}),im=new THREE.InstancedMesh(new THREE.SphereGeometry(.095,8,6),dm,n);im.frustumCulled=false;scene.add(im);const v=new THREE.Mesh(new THREE.SphereGeometry(.16,14,10),new THREE.MeshBasicMaterial({color:0x36d399,transparent:true,opacity:0}));v.position.set(...pts[1]);scene.add(v);return{cp,m,dm,im,n,v,col:new THREE.Color(col),off:0,k:1}};
const LN={gas:mkLine([[6.02,.1,16.4],[6.02,.55,11.7],[6.02,.55,3.68],[6.02,3.66,3.68],[1.2,3.66,3.68],[1.2,3.6,-1.5],[1.2,1.5,-1.5]],0xffb02e,26),water:mkLine([[5.72,.1,16.4],[5.72,.55,11.7],[5.72,.55,5.0],[5.72,3.92,5.92],[-.7,3.92,5.92],[-.7,4.35,5.6],[-.65,4.4,3.0]],0x35b8ff,30),pool:mkLine([[5.72,.55,11.2],[-4.3,.53,11.2],[-4.3,.53,10.1],[-5.2,.5,9.7]],0x35b8ff,16)};
let linesUntil=0;const LMT=new THREE.Matrix4(),lineRed=new THREE.Color(0xff3b4b),lp=new THREE.Vector3();
function linesUpd(dt,t,now){const v=ap('lines',S.lines||now<linesUntil?1:0,3,dt);for(const k in LN){const L=LN[k],open=k==='gas'?S.gas:S.water;L.k+=((open?1:0)-L.k)*Math.min(1,dt*3);L.m.opacity=v*.85;L.im.visible=L.m.visible=L.v.visible=v>.01;if(v<.01)continue;L.m.color.copy(lineRed).lerp(L.col,L.k).multiplyScalar(1.5);L.dm.opacity=v*L.k;L.off=(L.off+dt*.11*L.k)%1;
  for(let i=0;i<L.n;i++){L.cp.getPointAt((i/L.n+L.off)%1,lp);LMT.makeTranslation(lp.x,lp.y,lp.z);L.im.setMatrixAt(i,LMT)}L.im.instanceMatrix.needsUpdate=true;L.v.material.opacity=v;L.v.material.color.setHex(open?0x36d399:0xff3b4b).multiplyScalar(2+(open?0:Math.sin(t*6)));L.v.scale.setScalar(1+.15*Math.sin(t*4))}}
// ocaq guşəsinin alovu
const pitF=[];for(let i=0;i<6;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(.1+R()*.05,.4+R()*.25,8).translate(0,.22,0),glow(i%2?0xffb347:0xff7a22,4));f.position.set(17+Math.cos(i*1.05)*.22,.48,1.6+Math.sin(i*1.05)*.22);scene.add(f);pitF.push(f)}
const pitD=decal(17,.1,1.6,3,0xff9a4a,'pit');

/* ---------- bake static geometry ---------- */
(function bake(){ST.updateMatrixWorld(true);const bk=new Map(),rm=[];ST.traverse(o=>{if(!o.isMesh)return;const key=o.material.uuid+(o.castShadow?1:0)+(o.receiveShadow?1:0);let b=bk.get(key);if(!b)bk.set(key,b={m:o.material,cs:o.castShadow,rs:o.receiveShadow,g:[]});
 let g=o.geometry.clone().applyMatrix4(o.matrixWorld);if(g.index)g=g.toNonIndexed();for(const a in g.attributes)if(a!=='position'&&a!=='normal'&&a!=='uv')g.deleteAttribute(a);g.clearGroups();b.g.push(g)});
 scene.remove(ST);for(const b of bk.values()){const mg=mergeGeometries(b.g,false);if(!mg)continue;const me=new THREE.Mesh(mg,b.m);me.castShadow=b.cs;me.receiveShadow=b.rs;scene.add(me)}})();

/* ============ STATE + PHONE UI ============ */
const S={L:{living:.8,kitchen:.9,entry:1,bedroom:.7,bath:0,office:.6,garage:0},blinds:false,tv:true,fire:false,music:false,climate:true,ac:true,lines:false,target:22,
 garden:true,pool:true,poolheat:false,irrig:false,gate:false,garage:false,ev:true,car:true,alarm:false,cam:true,locked:true,gas:true,water:true,party:false,auto:true};
const FX={leaking:false,puddle:false,gasleak:false,intrude:false,detect:false,alert:false,breach:false,doorOpen:false,heatOn:false};
let T=18*60+14,playing=true,dragging=false,inT=19.6,poolT=24,bat=58,solar=0,use=.5,tick=0,dayF=0,dayE=0,driving=false;
const U=Array(60).fill(.5),P=Array(60).fill(0);
/* ---------- sound engine (procedural WebAudio) ---------- */
const SND=(()=>{let ac=null,mg,on=false,nb,nx=0,beat=0,lastBird=0,prev={},fireT=0;const L={};
 function noiseSrc(){const s=ac.createBufferSource();s.buffer=nb;s.loop=true;s.start(0,R()*1.5);return s}
 function loop(type,f,q){const s=noiseSrc(),fl=ac.createBiquadFilter(),g=ac.createGain();fl.type=type;fl.frequency.value=f;fl.Q.value=q||.7;g.gain.value=0;s.connect(fl).connect(g).connect(mg);return g}
 function env(g,t,a,peak,d){g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+d)}
 function tone(type,f,t,a,d,v,f2,dest){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+a+d);env(g,t,a,v,d);o.connect(g).connect(dest||mg);o.start(t);o.stop(t+a+d+.05)}
 function nz(t,d,v,type,f,q,dest){const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;fl.type=type;fl.frequency.value=f;fl.Q.value=q||1;env(g,t,.003,v,d);s.connect(fl).connect(g).connect(dest||mg);s.start(t,R());s.stop(t+d+.05)}
 function init(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;ac=new AC();mg=ac.createGain();mg.gain.value=0;const comp=ac.createDynamicsCompressor();mg.connect(comp).connect(ac.destination);
  nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
  L.wind=loop('lowpass',380);L.spr=loop('bandpass',4200,.6);L.tv=loop('bandpass',900,1.4);L.pool=loop('lowpass',900);L.motor=loop('lowpass',220,2);
  const tvL=ac.createOscillator(),tvd=ac.createGain();tvL.frequency.value=3.3;tvd.gain.value=.5;tvL.connect(tvd).connect(L.tv.gain);tvL.start();
  const co=ac.createOscillator(),cg=ac.createGain(),cl=ac.createOscillator(),cld=ac.createGain();co.frequency.value=4400;cl.type='square';cl.frequency.value=17;cld.gain.value=.5;cg.gain.value=0;cl.connect(cld).connect(cg.gain);co.connect(cg);L.cr=ac.createGain();L.cr.gain.value=0;cg.connect(L.cr).connect(mg);co.start();cl.start();
  const so=ac.createOscillator(),sl=ac.createOscillator(),sd=ac.createGain();so.type='sawtooth';so.frequency.value=900;sl.frequency.value=1.6;sd.gain.value=320;sl.connect(sd).connect(so.frequency);const sf=ac.createBiquadFilter();sf.type='lowpass';sf.frequency.value=2600;L.siren=ac.createGain();L.siren.gain.value=0;so.connect(sf).connect(L.siren).connect(mg);so.start();sl.start();
  L.mus=ac.createGain();L.mus.gain.value=0;const mf=ac.createBiquadFilter();mf.type='lowpass';mf.frequency.value=9000;L.musF=mf;L.mus.connect(mf).connect(mg);
  document.addEventListener('visibilitychange',()=>{if(!ac)return;if(document.hidden)ac.suspend();else if(on)ac.resume()});return true}
 const set=(g,v,k=.25)=>g.gain.setTargetAtTime(v,ac.currentTime,k);
 const CH=[[220,261.6,329.6],[174.6,220,261.6],[261.6,329.6,392],[196,246.9,293.7]],BS=[55,43.65,65.4,49];
 function music(party){const bpm=party?124:88,spb=60/bpm,ahead=ac.currentTime+.25;if(nx<ac.currentTime)nx=ac.currentTime+.05;
  while(nx<ahead){const t=nx,b=beat%16,bar=Math.floor(beat/16)%4,st=b%4,ch=CH[bar];
   if(party){if(st===0)tone('sine',150,t,.002,.32,.9,42,L.mus);if(st===2)nz(t,.05,.18,'highpass',7000,.7,L.mus);if(b%8===4)nz(t,.16,.35,'bandpass',1500,.8,L.mus);
    if(st===2||st===3&&b%8===7)tone('sawtooth',BS[bar],t,.005,spb*.45,.32,0,L.mus);if(b===0||b===6||b===10)ch.forEach(f=>tone('square',f*2,t,.01,spb*.9,.06,0,L.mus))}
   else{if(b===0||b===10)tone('sine',110,t,.004,.25,.5,45,L.mus);if(st===2)nz(t,.04,.06,'highpass',8000,.7,L.mus);if(b===0)ch.forEach(f=>{tone('triangle',f,t,.08,spb*3.6,.09,0,L.mus);tone('sine',f*2,t,.05,spb*2.5,.04,0,L.mus)});
    if(b===0||b===8)tone('sine',BS[bar]*2,t,.02,spb*1.8,.22,0,L.mus);if(b%4===3&&R()<.5)tone('sine',ch[(beat>>2)%3]*4,t,.01,.4,.05,0,L.mus)}
   beat++;nx+=spb/4}}
 function bird(t){const n=2+Math.floor(R()*4),f=rnd(2600,4200);for(let i=0;i<n;i++)tone('sine',f*rnd(.9,1.1),t+i*rnd(.07,.13),.01,.06,.05,f*rnd(1.2,1.5))}
 function boom(d){if(!on)return;const t=ac.currentTime+d;nz(t,1.2,.5,'lowpass',180,.8);tone('sine',70,t,.005,.9,.5,30);for(let i=0;i<14;i++)nz(t+.35+R()*.9,.03,.12,'highpass',3500,1)}
 function chime(){if(!on)return;const t=ac.currentTime;tone('sine',659,t,.005,1.1,.22);tone('sine',523,t+.45,.005,1.4,.22)}
 function ding(){if(!on)return;const t=ac.currentTime;tone('sine',1318,t,.004,.35,.07);tone('sine',1975,t+.07,.004,.45,.05)}
 function coffee(){if(!on)return;const t=ac.currentTime;nz(t,1.8,.09,'bandpass',1400,1.5);for(let i=0;i<10;i++)tone('sine',rnd(180,320),t+2+i*.22,.01,.12,.05,rnd(120,200))}
 function tick(dt,t,st){if(!on)return;const tv=st.tv,party=st.party,ct=ac.currentTime;
  set(L.wind,.05+.03*Math.sin(t*.13));set(L.cr,st.night>.5&&!party?.012:0,.8);set(L.spr,st.irr*.09);set(L.tv,tv*.035*(party?0:1));set(L.pool,st.pool*.02);
  set(L.motor,st.motor?.12:0,.08);set(L.siren,st.siren?.09:0,.05);
  const musOn=party||st.music;set(L.mus,musOn?(party?.5:.32):0,.4);L.musF.frequency.setTargetAtTime(st.cam<14?9000:2200,ct,.3);if(musOn)music(party);else{beat=0;nx=0}
  if(st.day>.5&&!party&&t-lastBird>rnd(1.2,4.5)){lastBird=t;bird(ct+.05)}
  if(st.fire&&t-fireT>rnd(.05,.4)){fireT=t;nz(ct+.02,.02,.05,'highpass',2500,1)}
  if(st.walk&&st.walk!==prev.walk)prev.walk=st.walk}
 const btn=document.createElement('div');btn.className='chip btn';btn.id='sndBtn';btn.textContent='🔇 SƏS';const ov=$('autoBtn').parentNode;ov.insertBefore(btn,$('autoBtn'));
 btn.onclick=()=>{if(!ac&&!init()){toast('⚠️','Bu brauzer səsi dəstəkləmir');return}on=!on;if(on)ac.resume();set(mg,on?.85:0,.15);btn.textContent=on?'🔊 SƏS':'🔇 SƏS';btn.classList.toggle('on',on);if(on){ding();toast('🔊','Səs rejimi aktivdir: ev, bağ, musiqi, TV')}};
 return{tick,boom,chime,ding,coffee,get on(){return on}}})();

function toast(ic,txt){SND.ding();const t=document.createElement('div');t.className='toast';t.innerHTML=`<i>${ic}</i><div><b>smartsystem.az</b><span>${txt}</span></div><em>indi</em>`;
 const box=$('toasts');box.prepend(t);while(box.children.length>3)box.lastChild.remove();setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),350)},3200)}
const RN={living:'Qonaq',kitchen:'Mətbəx',bedroom:'Yataq',bath:'Hamam',office:'Ofis',entry:'Giriş',garage:'Qaraj işığı'};
const PANES={ev:[...['living','kitchen','bedroom','bath','office','entry'].map(r=>['light:'+r,'i-bulb',RN[r]]),['ac','i-snow','Kondisioner'],['blinds','i-blinds','Pərdələr'],['tv','i-tv','TV'],['fire','i-fire','Kamin'],['music','i-music','Musiqi']],
 heyet:[['garden','i-lamp','Bağ işığı'],['pool','i-pool','Hovuz işığı'],['poolheat','i-steam','Hovuz isitmə'],['irrig','i-sprink','Suvarma'],['gate','i-gate','Darvaza'],['garage','i-garage','Qaraj qapısı'],['light:garage','i-bulb','Qaraj işığı'],['ev','i-plug','EV şarj']],
 muh:[['alarm','i-bell','Siqnalizasiya'],['cam','i-cam','Kameralar'],['lock','i-key','Qapı kilidi'],['gas','i-cloud','Qaz xətti'],['water','i-drop','Su xətti'],['lines','i-eye','Xətləri göstər']]};
const TE={},NAME={};
function mkTile(box,k,ic,n){NAME[k]=n;const d=document.createElement('div');d.className='tile';d.innerHTML=`<div class="ic">${ico(ic)}</div><div style="min-width:0"><b>${n}</b><span></span></div>`;d.onclick=()=>{storyHold();act(k)};box.appendChild(d);TE[k]=d}
const ct=document.createElement('div');ct.className='tile boil';
ct.innerHTML=`<div class="l"><div class="ic">${ico('i-thermo')}</div><div><b>İqlim</b><span id="cS"></span></div></div><div class="tc"><button data-t="-1">−</button><em id="cT">22°</em><button data-t="1">+</button></div>`;
$('t-ev').appendChild(ct);
ct.addEventListener('click',e=>{storyHold();const b=e.target.closest('[data-t]');if(b){e.stopPropagation();S.target=clamp(S.target+(+b.dataset.t),16,28);S.climate=true;render();return}act('climate')});
for(const p in PANES)PANES[p].forEach(([k,ic,n])=>mkTile($('t-'+p),k,ic,n));
const OO=(v,a,b)=>[!!v,v?a:b];
function st(k){if(k.startsWith('light:')){const v=S.L[k.slice(6)];return[v>0,v>0?Math.round(v*100)+'%':'Sönük']}
 switch(k){case 'ac':return OO(S.ac,'Soyudur','Sönük');case 'lines':return OO(S.lines,'Görünür','Gizli');case 'blinds':return OO(S.blinds,'Bağlı','Açıq');case 'tv':return OO(S.tv,'Yanır','Sönük');case 'fire':return OO(S.fire,'Yanır','Sönük');
  case 'music':return OO(S.music,'Oynayır','Sönük');case 'garden':return OO(S.garden,'Yanır','Sönük');case 'pool':return OO(S.pool,S.party?'Parti':'Yanır','Sönük');
  case 'poolheat':return OO(S.poolheat,poolT.toFixed(1)+'°','Sönük');case 'irrig':return OO(S.irrig,'İşləyir','Sönük');case 'gate':return OO(S.gate,'Açıq','Bağlı');
  case 'garage':return OO(S.garage,'Açıq','Bağlı');case 'ev':return OO(S.ev,S.car?'Şarj olur':'Gözləyir','Sönük');case 'alarm':return OO(S.alarm,'Aktiv','Passiv');
  case 'cam':return OO(S.cam,'Qeyd edir','Sönük');case 'solar':return[solar>.2,solar.toFixed(1)+' kW'];case 'lock':return OO(S.locked,'Kilidli','Açıq');case 'gas':return OO(S.gas,'Açıq','Bağlı');case 'water':return OO(S.water,'Açıq','Bağlı')}return[0,'']}
Q('#ptabs button').forEach(b=>b.onclick=()=>{Q('#ptabs button').forEach(x=>x.classList.toggle('on',x===b));Q('.pane').forEach(p=>p.classList.toggle('on',p.id==='pane-'+b.dataset.p));if(b.dataset.p==='en')size()});

/* car motion */
const carZ=dx=>dx<=150?-1.3+dx/150*12.7:11.4+(dx-150)/180*30;
const CAR={z:carZ(0),from:carZ(0),to:carZ(0),t0:0,dur:1};
function carTo(dx,ms){CAR.from=CAR.z;CAR.to=carZ(dx);CAR.t0=performance.now();CAR.dur=ms;driving=true;clearTimeout(carTo.t);carTo.t=setTimeout(()=>driving=false,ms)}
const arrive=()=>S.car?[]:[[0,()=>{S.gate=true;toast('🚗','Avtomobil gəlir — darvaza açılır')}],[700,()=>carTo(150,2300)],[2700,()=>S.garage=true],[3700,()=>carTo(0,2000)],[5900,()=>{S.car=true;S.gate=false;if(home_())S.garage=false}]];
const leave=()=>!S.car?[]:[[0,()=>S.garage=true],[1300,()=>{carTo(150,2000);S.gate=true;S.car=false}],[3400,()=>{S.garage=false;carTo(330,2200)}],[5600,()=>S.gate=false]];

/* "Mən evdən çıxıram": müştərinin mətni ilə addım-addım */
const FLOWTX=[['i-bulb','İşıqlar, televizor və kondisionerlər sönür.'],['i-thermo','İstilik sistemi təyin etdiyiniz rejimə keçir.'],['i-blinds','Pərdələr bağlanır, qapılar kilidlənir.'],['i-drop','Su və qaz xətləri üçün nəzərdə tutulmuş qoruma ssenariləri aktivləşir.'],['i-shield','Mühafizə və təhlükəsizlik sistemi işə düşür.']];
const FLOW={on:false},flEl=document.createElement('div');flEl.className='flow3';flEl.id='flow3';flEl.setAttribute('role','status');
flEl.innerHTML=`<div class="fl-h"><b>“Mən evdən çıxıram”</b><button type="button" aria-label="Bağla">${ico('i-x')}</button></div><ul>${FLOWTX.map(([i,x])=>`<li><i>${ico(i)}</i><span>${x}</span></li>`).join('')}</ul><div class="fl-e"><p>Rahatlıq, enerji qənaəti və təhlükəsizlik – bir sözünüzlə, vahid sistemdə!</p><div><button type="button" data-f="thief">Oğru gəlsə?</button><button type="button" data-f="home">Evə qayıdıram</button></div></div>`;
wrap.appendChild(flEl);
{const mq=matchMedia('(max-width:1040px)'),pl=()=>{if(mq.matches)wrap.after(flEl);else wrap.appendChild(flEl)};if(mq.addEventListener)mq.addEventListener('change',pl);pl()}
function flowHide(){FLOW.on=false;flEl.classList.remove('on','fin');wrap.classList.remove('flowing')}
function flowStep(n){Q('li',flEl).forEach((l,i)=>{l.classList.toggle('do',i===n);l.classList.toggle('ok',i<n)})}
flEl.querySelector('.fl-h button').onclick=flowHide;
flEl.querySelector('[data-f=thief]').onclick=()=>{lastAct=performance.now();flowHide();S.alarm=true;S.cam=true;render();runTest('motion')};flEl.querySelector('[data-f=home]').onclick=()=>runScene('home');
function awayStart(){FLOW.on=true;flowStep(-1);flEl.classList.remove('fin');flEl.classList.add('on');wrap.classList.add('flowing');
 if(!(home_()&&S.car)){clearTimeout(carTo.t);driving=false;CAR.z=CAR.from=CAR.to=carZ(0);S.car=true;S.gate=S.garage=false;rset('hall');RES.h.root.rotation.x=0;RES.h.mode='idle';RES.h.g.visible=true}
 if(Object.values(S.L).reduce((a,b)=>a+b,0)<1){S.L.living=.8;S.L.kitchen=.9;S.L.bedroom=.7;S.L.office=.6;S.L.entry=1;S.tv=true;S.ac=true;S.garden=true}
 S.blinds=false;S.alarm=false;S.gas=S.water=true;if(S.target<20)S.target=22;S.music=false;RES.spd=2.5;render();
 rq(['go','hall'],['do',()=>{S.locked=false;openDoor()}],['go','door0'],['do',()=>{S.garage=true;RES.autoL={};
  runSteps([[0,()=>flowStep(0)],...stag(250,[()=>S.L.office=0,()=>S.L.bedroom=0,()=>S.L.bath=0,()=>{S.tv=false;S.fire=false},()=>S.L.living=0,()=>S.L.kitchen=0,()=>S.L.entry=0,()=>S.ac=false,()=>{S.pool=false;S.garden=false}],210),
   [2700,()=>flowStep(1)],[3000,()=>{S.climate=true;S.target=17}],[4700,()=>{flowStep(2);S.blinds=true;S.locked=true}],[7400,()=>{flowStep(3);linesUntil=performance.now()+6500}],[8700,()=>{S.gas=false;S.water=false;S.irrig=false}],
   [11200,()=>{flowStep(4);S.L.garage=0;S.cam=true;S.alarm=true}],[14000,()=>{flowStep(5);flEl.classList.add('fin');toast('🛡️','Villa mühafizədədir')}]])}],
  ['go','gIn'],['go','car'],['hide'],['do',()=>{RES.spd=0;runSteps(leave())}])}
/* scenes */
const stag=(t0,list,gap=220)=>list.map((f,i)=>[t0+i*gap,f]);
let WARP=null;function warpTo(m){let to=m;while(to<=T)to+=1440;WARP={from:T,to,t0:performance.now(),d:3600}}
const offExcept=k=>Object.keys(S.L).filter(r=>r!==k).map(r=>()=>S.L[r]=0);
const SC={
 home:['i-home','Gəlirəm',()=>{const a=arrive(),t=a.length?5900:0,st=[...a,...stag(t,[()=>{S.climate=true;S.target=22},()=>S.blinds=false,()=>S.L.entry=1])];
  st.push([t+150,()=>{if(!home_())rq(['show','car'],['wait',500],['go','gOut'],['do',()=>{S.garage=false}],['go','door0'],['do',()=>{S.alarm=false;S.locked=false;openDoor();toast('🙂','Üz tanıma: xoş gəldiniz!')}],['go','hall'],['do',()=>{S.locked=true}],['go','sofa'],['do',()=>{S.tv=true;S.music=false;S.L.living=.6;toast('📺','TV avtomatik açıldı — film davam edir')}]);
   else rq(['go','sofa'],['do',()=>{S.tv=true;S.music=false;S.L.living=.6}])}]);return st},['👋','Xoş gəldiniz! Ev 22°-yə qızdırılır'],()=>S.car?'umumi':'giris'],
 away:['i-out','Çıxıram',()=>{awayStart();return[]},['🚪','“Mən evdən çıxıram”'],()=>'umumi'],
 night:['i-moon','Gecə',()=>{if(T>=6*60&&T<20*60)warpTo(22*60);const keep=home_()?RES.room:null;if(keep)RES.autoL[keep]=1;
  const st=stag(0,[()=>{S.tv=false;S.music=false;S.fire=false},...offExcept(keep),()=>S.blinds=true,()=>{S.pool=false;S.party=false},()=>S.garden=true,()=>S.target=20,()=>S.locked=true,()=>S.alarm=true]);
  if(home_())rq(['go','bed'],['wait',1600],['do',()=>{S.L.bedroom=.07;RES.autoL={};toast('😴','Yuxu rejimi — gecə işığı 7%, qalan hamısı sönük')}]);else st.push([2400,()=>S.L.bedroom=.3]);return st},['🌙','Gecə rejimi: perimetr aktiv'],()=>'umumi'],
 movie:['i-film','Kino',()=>{if(home_())rq(['go','sofa']);return stag(0,[()=>S.blinds=true,()=>{S.L.kitchen=0;S.L.entry=0;S.L.office=0},()=>S.L.living=.2,()=>{S.music=false;S.tv=true},()=>S.fire=true])},['🍿','Kino rejimi hazırdır'],()=>'qonaq'],
 party:['i-party','Parti',()=>{if(home_())rq(['go','terrace'],['do',()=>{if(S.party)RES.h.mode='dance'}]);return stag(0,[()=>{S.party=true;S.blinds=false},()=>S.pool=true,()=>S.L.entry=1,()=>S.garden=true,()=>S.L.living=1,()=>S.L.kitchen=1,()=>S.fire=true,()=>{S.tv=false;S.music=true}])},['🎉','Parti rejimi!'],()=>'hovuz'],
 morning:['i-sun','Səhər',()=>{if(!(T>=5*60&&T<10*60))warpTo(6*60+45);const st=stag(300,[()=>S.blinds=false,()=>{S.climate=true;S.target=22},()=>S.alarm=false,()=>{S.garden=false;S.pool=false},()=>{S.irrig=true;S.water=true},()=>S.music=true]);st.push([24000,()=>S.irrig=false]);
  if(home_())rq(['wait',1800],['do',()=>{S.L.bedroom=.6;toast('⏰','Oyanma vaxtı: pərdələr açılır')}],['wait',1400],['go','bath'],['wait',2600],['go','kitchen'],['do',()=>{FX.coffee=performance.now();SND.coffee();S.L.kitchen=1;toast('☕','Qəhvə maşını işə düşdü')}]);
  else st.push([600,()=>S.L.kitchen=1]);return st},['☀️','Sabahınız xeyir! Bağ suvarılır'],()=>'umumi']};
const scBox=$('scenes');
for(const k in SC){const b=document.createElement('button');b.dataset.sc=k;b.innerHTML=`${ico(SC[k][0])}${SC[k][1]}`;b.onclick=()=>{storyHold();runScene(k)};scBox.appendChild(b)}
let scT=[];
function runScene(k){lastAct=performance.now();hideHint();if(k!=='away')flowHide();RES.spd=0;scT.forEach(clearTimeout);scT=[];
 if(k==='party'&&S.party){S.party=false;clearSc();render();toast('🎉','Parti bitdi');return}
 if(k!=='party')S.party=false;
 if(RES.cur&&RES.cur.tp){RES.h.g.visible=true;rset(RES.at)}RES.q=[];RES.cur=null;
 autoView(SC[k][4]());
 scBox.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.sc===k));
 const end=runSteps(SC[k][2]());scT.push(setTimeout(()=>toast(...SC[k][3]),end+250))}
function runSteps(st){let end=0;st.forEach(([t,f])=>{end=Math.max(end,t);scT.push(setTimeout(()=>{f();render()},t))});return end}
const clearSc=()=>scBox.querySelectorAll('button').forEach(b=>b.classList.remove('on'));

/* actions */
let doorT;function openDoor(){FX.doorOpen=true;SND.chime();clearTimeout(doorT);doorT=setTimeout(()=>FX.doorOpen=false,2200)}
const TOG={ac:1,lines:1,blinds:1,tv:1,fire:1,music:1,garden:1,poolheat:1,gate:1,garage:1,ev:1};
let lastAct=-1e9;function act(k){lastAct=performance.now();hideHint();clearSc();
 if(k.startsWith('light:')){const r=k.slice(6);S.L[r]=S.L[r]>0?0:1;RES.autoL[r]=0}
 else if(TOG[k])S[k]=!S[k];
 else if(k==='pool')S.pool=!S.pool;
 else if(k==='irrig'){S.irrig=!S.irrig;if(S.irrig&&!S.water){S.water=true;FX.puddle=FX.leaking=false;toast('💧','Su xətti açıldı — suvarma başladı')}else toast(S.irrig?'💧':'🌿',S.irrig?'Suvarma başladı':'Suvarma dayandı')}
 else if(k==='climate'){S.climate=!S.climate;if(S.climate&&!S.gas)toast('⚠️','Qaz xətti bağlıdır')}
 else if(k==='alarm'){S.alarm=!S.alarm;toast(S.alarm?'🛡️':'🔓',S.alarm?'Siqnalizasiya aktivdir':'Siqnalizasiya söndürüldü')}
 else if(k==='cam'){S.cam=!S.cam;toast(S.cam?'🎥':'⏸️',S.cam?'Kameralar qeyd edir':'Kameralar söndürüldü')}
 else if(k==='lock'){S.locked=!S.locked;if(!S.locked){openDoor();toast('🔓','Qapı uzaqdan açıldı')}else toast('🔒','Qapı kilidləndi')}
 else if(k==='gas'){S.gas=!S.gas;linesUntil=performance.now()+7000;toast('☁️',S.gas?'Qaz klapanı açıldı':'Qaz klapanı bağlandı');if(S.gas)FX.gasleak=false}
 else if(k==='water'){S.water=!S.water;linesUntil=performance.now()+7000;if(!S.water)S.irrig=false;toast('💧',S.water?'Su klapanı açıldı':'Su klapanı bağlandı');if(S.water)FX.puddle=FX.leaking=false}
 render()}

/* tests */
const busy={};
function runTest(k){if(busy[k])return;busy[k]=1;
 if(k==='leak'){linesUntil=performance.now()+8000;autoView('umumi');S.water=true;render();FX.leaking=FX.puddle=true;toast('🚨','Hamamda su sızması!');
  setTimeout(()=>{S.water=false;S.irrig=false;render();FX.leaking=false;toast('✅','Su klapanı avtomatik bağlandı');busy[k]=0},1900);setTimeout(()=>FX.puddle=false,6000)}
 if(k==='gas'){linesUntil=performance.now()+7000;autoView('qonaq');S.gas=true;render();FX.gasleak=true;toast('🚨','Mətbəxdə qaz sızması!');
  setTimeout(()=>{S.gas=false;render();toast('✅','Qaz klapanı bağlandı')},1700);setTimeout(()=>{FX.gasleak=false;busy[k]=0},4200)}
 if(k==='motion'){autoView('giris');FX.intrude=true;FX.t0=performance.now();
  setTimeout(()=>{if(S.cam)FX.detect=FX.alert=true;
   if(S.alarm){FX.breach=true;toast('🚨','Perimetr pozuldu — sirena işə düşdü');setTimeout(()=>toast('📞','Mühafizəyə bildiriş göndərildi'),1200)}
   else toast('📸','Darvazada insan aşkarlandı');S.garden=true;render()},2600);
  setTimeout(()=>{FX.intrude=FX.detect=FX.alert=FX.breach=false;busy[k]=0},11000)}
 if(k==='rain')rainTest()}
Q('[data-test]').forEach(b=>b.onclick=()=>{hideHint();storyHold();runTest(b.dataset.test)});

function render(){
 let n=0;for(const k in TE){const[on,txt]=st(k);TE[k].classList.toggle('on',on);TE[k].querySelector('span').textContent=txt;if(on)n++}
 TE.gas.classList.toggle('warn',FX.gasleak);TE.water.classList.toggle('warn',FX.leaking);
 scBox.querySelector('[data-sc=party]').classList.toggle('on',S.party);
 const hot=S.climate&&S.gas;ct.classList.toggle('on',hot);$('cS').textContent=!S.climate?'Sönük':!S.gas?'Qaz yoxdur':'Aktiv';$('cT').textContent=S.target+'°'}

let hinted=false;function hideHint(){if(hinted)return;hinted=true;$('hint3').style.opacity=0}
setTimeout(hideHint,11000);

/* ---------- sky update ---------- */
const sunDir=new THREE.Vector3(),cDay=new THREE.Color(0xfff3e4),cGold=new THREE.Color(0xff9447),fogN=new THREE.Color(0x0a1122),fogD=new THREE.Color(0xbfd0e0),fogK=new THREE.Color(0xc98e74),hemiD=new THREE.Color(0xd6e6ff),hemiN=new THREE.Color(0x5a6fa8);
let duskF=0,nightK=1;
function updSky(now){const h=T/60,elD=58*Math.sin(PI*(h-6)/12),el=elD*PI/180,az=(h-12)/6*55*PI/180;
 sunDir.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));su.sunPosition.value.copy(sunDir);
 const se=sunDir.y;dayF=SS(se,-.1,.28);nightK=1-SS(se,-.14,.04);duskF=clamp(1-Math.abs(se-.02)/.14,0,1);
 const sunK=SS(se,-.02,.1);sun.position.copy(TGT).addScaledVector(sunDir,70);sun.intensity=3.9*sunK;sun.color.copy(cGold).lerp(cDay,SS(se,.02,.4));streetM.emissiveIntensity=nightK*5;
 moon.position.set(TGT.x+26,TGT.y+44,TGT.z+40);moon.intensity=.8*nightK;
 hemi.intensity=.31+.06*dayF;hemi.color.copy(hemiN).lerp(hemiD,dayF);hemi.groundColor.setHex(0x3d4a2e).multiplyScalar(.3+.7*dayF);
 nightDome.material.opacity=nightK*.85;stars.material.opacity=clamp(nightK*1.2-.15,0,1);
 renderer.toneMappingExposure=lerp(1.02,.4,dayF);scene.environmentIntensity=lerp(.62,.88,dayF);NBW.emissiveIntensity=nightK*1.5;
 scene.fog.color.copy(fogN).lerp(fogD,dayF).lerp(fogK,duskF*.55);
 bloom.strength=lerp(.55,.12,dayF);
 const key=Math.round(elD*1.5);if(key!==envKey&&now-envAt>450){envKey=key;envAt=now;updEnv()}
 return 7+4*Math.sin(PI*(h-9)/12)}

/* ---------- automation ---------- */
const AUTO=[[17*60+55,()=>{S.garden=true;S.pool=true;toast('🌇','Gün batır — bağ və hovuz işıqları yandı')}],[18*60+30,()=>runScene('home')],
 [20*60,()=>{S.irrig=true;S.water=true;toast('💧','Bağın suvarılması başladı')}],[20*60+40,()=>{S.irrig=false;toast('🌿','Suvarma bitdi')}],
 [23*60+30,()=>{if(S.party){toast('🎉','Parti davam edir — gecə rejimi təxirə salındı');return}runScene('night')}],[6*60+40,()=>runScene('morning')],[8*60+30,()=>runScene('away')]];
const crossed=(m,a,b)=>b>=a?a<m&&m<=b:m>a||m<=b;

/* ---------- chart ---------- */
const chv=$('chart'),cx=chv.getContext('2d');
function size(){const d=devicePixelRatio||1,r=chv.getBoundingClientRect();if(!r.width)return;chv.width=r.width*d;chv.height=r.height*d;cx.setTransform(d,0,0,d,0,0);draw()}
function draw(){const w=chv.clientWidth,h=chv.clientHeight;if(!w)return;cx.clearRect(0,0,w,h);const mx=Math.max(3,...U,...P)*1.15;
 const pts=a=>a.map((v,i)=>[i/(a.length-1)*w,h-3-(v/mx)*(h-8)]);
 const line=(a,col,fill)=>{const p=pts(a);cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));
  if(fill){cx.lineTo(w,h);cx.lineTo(0,h);cx.closePath();const g=cx.createLinearGradient(0,0,0,h);g.addColorStop(0,fill);g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fill()}
  else{cx.strokeStyle=col;cx.lineWidth=2;cx.lineJoin='round';cx.stroke();const[lx,ly]=p[p.length-1];cx.beginPath();cx.arc(lx-2,ly,3,0,7);cx.fillStyle=col;cx.fill()}};
 line(P,0,'rgba(255,211,77,.35)');line(P,'#FFD34D');line(U,0,'rgba(76,141,255,.25)');line(U,'#4C8DFF')}
addEventListener('resize',size);

/* ---------- sim loop (10 Hz) ---------- */
const fmt=m=>{m=Math.floor(m);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
let outT=8;
function loop(){tick++;const prev=T;
 if(WARP){const k=clamp((performance.now()-WARP.t0)/WARP.d,0,1);T=lerp(WARP.from,WARP.to,ease(k))%1440;if(k>=1)WARP=null;const ws=Math.sin(PI*(T/60-6)/12);if(ws>0)bat=clamp(bat+ws*1.1,3,100)}
 else if(playing&&!dragging){T=(T+.12)%1440;if(T<prev)dayE=0;if(S.auto&&!FLOW.on&&performance.now()-lastAct>40000)AUTO.forEach(([m,f])=>{if(crossed(m,prev,T)){clearSc();f();render()}})}
 const h=T/60,se=Math.sin(PI*(h-6)/12),s=se>0?se:0;outT=7+4*Math.sin(PI*(h-9)/12);
 const heat=S.climate&&S.gas;if(heat)inT+=(S.target-inT)*.01;else inT+=(outT-inT)*.0015;FX.heatOn=heat&&inT<S.target-.15;
 poolT+=S.poolheat?(28-poolT)*.004:(20-poolT)*.0008;
 solar=7.2*Math.pow(s,1.2)*(.93+R()*.07);
 const lights=Object.values(S.L).reduce((a,b)=>a+b,0),evc=S.car&&S.ev;
 use=.45+lights*.06+(S.tv?.15:0)+(S.ac?.9:0)+(S.music?.06:0)+(heat?.12:0)+(S.poolheat?1.8:0)+(S.pool?.05:0)+(S.garden?.12:0)+(S.irrig?.35:0)+(evc?3.6:0)+R()*.08;
 bat=clamp(bat+(solar-use)*.02,3,100);dayE+=solar*.4/60;
 const t=fmt(T);$('liveT').textContent=t;$('timeLbl').textContent=t;$('clock').textContent=t;if(!dragging)$('time').value=Math.floor(T);
 $('wx').textContent=(se>.25?'☀️':se>-.1?'🌇':'🌙')+' '+Math.round(outT)+'°';
 if(tick%5===0){U.push(use);U.shift();P.push(solar);P.shift();draw();
  $('stTemp').textContent=inT.toFixed(1)+'°';$('stUse').textContent=use.toFixed(1);$('stSun').textContent=solar.toFixed(1);$('stBat').textContent=Math.round(bat)+'%';
  $('stGrid').textContent=Math.max(0,use-solar).toFixed(2)+' kW';$('stDay').textContent=dayE.toFixed(1)+' kWh';$('stEv').textContent=evc?'3.6 kW':'—';$('stPool').textContent=poolT.toFixed(1)+'°';
  if(S.poolheat)TE.poolheat.querySelector('span').textContent=poolT.toFixed(1)+'°'}}
$('playBtn').onclick=()=>{playing=!playing;$('playBtn').textContent=playing?'❚❚':'▶'};
const tm=$('time');tm.addEventListener('input',()=>{dragging=true;T=+tm.value});tm.addEventListener('change',()=>dragging=false);
tm.addEventListener('pointerup',()=>dragging=false);tm.addEventListener('touchend',()=>dragging=false);
$('autoBtn').onclick=()=>{S.auto=!S.auto;$('autoBtn').classList.toggle('on',S.auto);toast('⚙️',S.auto?'Avtomatika aktivdir':'Avtomatika söndürüldü')};

/* ============ CAMERA / CONTROLS ============ */
const controls=new OrbitControls(camera,cv);
Object.assign(controls,{enableDamping:true,dampingFactor:.07,enablePan:false,minDistance:9,maxDistance:58,minPolarAngle:.22,maxPolarAngle:1.47,rotateSpeed:.6,zoomSpeed:.7});
if(MOB)cv.style.touchAction='pan-y';
const VIEWS={umumi:[[4.2,8.2,29.5],[-.9,2.9,4]],hovuz:[[-5.5,4.4,20.5],[-9.5,1.2,6]],giris:[[20,4.6,26.5],[8.5,1.6,9.5]],yuxari:[[-3,33,27],[-2,.5,3.5]],qonaq:[[-1.5,4.2,15.5],[-4.5,2.2,0]]};
let lastInt=-1e9,fly=null,drift=null,viewName='umumi';
function viewVec(n){const[p,t]=VIEWS[n],tg=new THREE.Vector3(...t),off=new THREE.Vector3(...p).sub(tg);const a=camera.aspect,k=a<1.75?Math.min(1.55,1.75/a):1;return[tg.clone().add(off.multiplyScalar(k)),tg]}
function setView(n,inst){viewName=n;Q('#views button').forEach(b=>b.classList.toggle('on',b.dataset.v===n));const[p,t]=viewVec(n);
 if(inst){camera.position.copy(p);controls.target.copy(t);controls.update();return}fly={p0:camera.position.clone(),t0:controls.target.clone(),p1:p,t1:t,s:performance.now(),d:1900};drift=null}
function autoView(n){if(n&&!orbitOn&&performance.now()-lastInt>3500&&n!==viewName)setView(n)}
$('views').insertAdjacentHTML('beforeend','<button data-v="orbit">360°</button>');let orbitOn=false;
Q('#views button').forEach(b=>b.onclick=()=>{hideHint();lastInt=-1e9;if(b.dataset.v==='orbit'){orbitOn=true;setView('umumi');Q('#views button').forEach(x=>x.classList.toggle('on',x===b))}else{orbitOn=false;setView(b.dataset.v)}});
controls.addEventListener('start',()=>{lastInt=performance.now();orbitOn=false;fly=null;drift=null;hideHint();Q('#views button').forEach(b=>b.classList.remove('on'));viewName=''});
wrap.addEventListener('wheel',e=>{if(!(e.ctrlKey||performance.now()-lastInt<2500))e.stopPropagation()},{capture:true});
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

/* picking + tooltip */
const ray=new THREE.Raycaster(),ndc=new THREE.Vector2(),tip=$('tip');let down=null,hoverAt=0;
function pickAt(x,y){const r=cv.getBoundingClientRect();ndc.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);ray.setFromCamera(ndc,camera);const h=ray.intersectObjects(PK,false);return h.length?h[0].object.userData.act:null}
function resolve(a){if(!a)return a;if((a==='light:living'||a==='light:kitchen'||a==='light:bedroom'||a==='light:office')&&A.bl>.5)return 'blinds';return a}
cv.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY,performance.now()]});
cv.addEventListener('pointerup',e=>{if(!down)return;const[x,y,t]=down;down=null;if(Math.hypot(e.clientX-x,e.clientY-y)>7||performance.now()-t>600)return;const a=resolve(pickAt(e.clientX,e.clientY));if(a){storyHold();act(a);showTip(a,e.clientX,e.clientY,true)}});
function showTip(a,x,y,force){const r=wrap.getBoundingClientRect();const nm=a.startsWith('light:')?RN[a.slice(6)]+(a==='light:garage'?'':' · işıq'):({lock:'Qapı kilidi',...NAME})[a]||a;const s=st(a)[1];
 tip.innerHTML=`<b>${nm}</b>${s?'<span>'+s+'</span>':''}`;tip.style.transform=`translate(${x-r.left+14}px,${y-r.top+14}px)`;tip.classList.add('on');if(force){clearTimeout(showTip.t);showTip.t=setTimeout(()=>tip.classList.remove('on'),1400)}}
cv.addEventListener('pointermove',e=>{if(MOB||e.buttons)return;const now=performance.now();if(now-hoverAt<70)return;hoverAt=now;const a=resolve(pickAt(e.clientX,e.clientY));cv.classList.toggle('pt',!!a);if(a)showTip(a,e.clientX,e.clientY);else tip.classList.remove('on')});
cv.addEventListener('pointerleave',()=>tip.classList.remove('on'));

/* ============ RENDER LOOP ============ */
let W=1,H=1;
function resize(){const r=wrap.getBoundingClientRect();W=Math.max(1,Math.round(r.width));H=Math.max(1,Math.round(r.height));renderer.setSize(W,H,false);if(composer){composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(W,H)}camera.aspect=W/H;camera.updateProjectionMatrix()}
new ResizeObserver(()=>{resize();if(viewName)setView(viewName,!started)}).observe(wrap);
let vis=true;new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(wrap);
const A={};
const ap=(k,t,sp,dt)=>{const v=A[k]??t;return A[k]=v+(t-v)*Math.min(1,dt*sp)};
const mv=(k,t,dur,dt)=>{const v=A['_'+k]??t,n=v+Math.sign(t-v)*Math.min(Math.abs(t-v),dt/dur);A['_'+k]=n;return A[k]=ease(n)};
const v3=new THREE.Vector3(),cTmp=new THREE.Color(),cWhiteL=new THREE.Color(0xf4f8ff),hint=$('hint3'),det=$('det3');
function proj(x,y,z){v3.set(x,y,z).project(camera);return[(v3.x*.5+.5)*W,(-v3.y*.5+.5)*H,v3.z<1]}
const DBG=location.search.includes('dbg'),DTC=DBG?1:.06;if(DBG)window.__dbg={get CC(){return CC},get INTR(){return INTR},runScene:k=>runScene(k),runTest:k=>runTest(k),setT:m=>{T=m},hold:()=>{playing=false},act:k=>act(k),renderer,FLOW,SND,sL,S,camera,controls,CAR,car,A,FX,gate,gdoor,RES,warpTo:m=>warpTo(m),setView:v=>setView(v)};

/* ============ v6: street life, rain, hotspots, day story ============ */
// --- traffic on the road ---
const TB={body:new RoundedBoxGeometry(1.92,.62,4.62,3,.24),cab:new RoundedBoxGeometry(1.68,.6,2.5,3,.28),roof:new RoundedBoxGeometry(1.5,.08,1.9,2,.04),
 tyre:new THREE.CylinderGeometry(.37,.37,.27,16).rotateZ(PI/2),rim:new THREE.CylinderGeometry(.24,.24,.28,6).rotateZ(PI/2),lamp:new THREE.BoxGeometry(.46,.08,.05),tail:new THREE.BoxGeometry(1.8,.07,.05),
 beam:new THREE.PlaneGeometry(4.2,10).rotateX(-PI/2).translate(0,.05,-7.4),sh:new THREE.PlaneGeometry(2.6,5.4).rotateX(-PI/2).translate(0,.03,0)};
const tyreM=std({color:0x0b0b0d,roughness:.85}),rimM=std({color:0xb9bec7,metalness:1,roughness:.25}),trShM=new THREE.MeshBasicMaterial({map:aoT,color:0,transparent:true,opacity:.55,depthWrite:false});
const TRC=[0x1f3b66,0x8c1c22,0x2b2d33,0xd9dde3,0x6b7280,0x0f5a4a];
function mkTraffic(i,lane){const g=new THREE.Group();scene.add(g);const pm=std({color:TRC[i%TRC.length],metalness:.55,roughness:.32,envMapIntensity:1.2});
 const add=(geo,m,x,y,z)=>{const me=new THREE.Mesh(geo,m);me.position.set(x,y,z);g.add(me);return me};
 add(TB.body,pm,0,.68,0).castShadow=!MOB;add(TB.cab,cglass,0,1.18,.3);add(TB.roof,pm,0,1.47,.35);
 const hm=new THREE.MeshBasicMaterial({color:0xfff3d6}),tm=new THREE.MeshBasicMaterial({color:0xff2438});
 add(TB.lamp,hm,-.65,.78,-2.31);add(TB.lamp,hm,.65,.78,-2.31);add(TB.tail,tm,0,.815,2.31);
 const wh=[];[[-.88,-1.48],[.88,-1.48],[-.88,1.5],[.88,1.5]].forEach(([x,z])=>{const w=new THREE.Group();w.position.set(x,.37,z);g.add(w);w.add(new THREE.Mesh(TB.tyre,tyreM),new THREE.Mesh(TB.rim,rimM));wh.push(w)});
 add(TB.sh,trShM,0,0,0).renderOrder=1;
 const bm=new THREE.MeshBasicMaterial({map:dotT,color:0xfff0d0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});add(TB.beam,bm,0,0,0).renderOrder=2;
 const dir=lane?-1:1;g.rotation.y=dir>0?-PI/2:PI/2;
 return{g,hm,tm,bm,wh,dir,z:lane?24.9:21.2,x:-dir*(60+i*75),v:0,v0:rnd(9,12.5)}}
const TRAF=[0,1,2,3].slice(0,MOB?2:4).map(i=>mkTraffic(i,i%2));
function trafUpd(dt,night){const block=driving&&CAR.z>15&&CAR.z<33;
 for(const c of TRAF){let tgt=c.v0;const ahead=(9.3-c.x)*c.dir;
  if(block&&ahead>5&&ahead<22)tgt=Math.min(tgt,Math.max(0,(ahead-5.5)*1.1));
  for(const o of TRAF)if(o!==c&&o.dir===c.dir){const gap=(o.x-c.x)*c.dir;if(gap>0&&gap<16)tgt=Math.min(tgt,Math.max(0,(gap-7)*1.3))}
  const brake=tgt<c.v-.4;c.v=clamp(c.v+clamp(tgt-c.v,-9*dt,3*dt),0,14);c.x+=c.v*c.dir*dt;
  if(c.x*c.dir>130){c.x=-c.dir*rnd(130,200);c.v0=rnd(9,12.5);c.v=c.v0}
  c.g.position.set(c.x,0,c.z);c.g.visible=Math.abs(c.x)<165;c.wh.forEach(w=>w.rotation.x-=c.v*dt/.37);
  c.hm.color.setHex(0xfff3d6).multiplyScalar(.6+night*3);c.tm.color.setHex(0xff2438).multiplyScalar(brake?4.5:1+night*1.6);c.bm.opacity=night*.32}}
// --- pedestrians on the sidewalks ---
const PEDS=[[0x3b5b8c,0x2a2d36,0xe0b089,0x2a1a10,28.6,1],[0xb8463c,0x1f2430,0x8d5a3b,0x111111,17.7,-1],[0xe7d8b5,0x3a3f4c,0xf1c7a3,0x6b4a2b,28.1,-1]].slice(0,MOB?2:3).map(([sh,pa,sk,ha,z,dir])=>{
 const h=human({shirt:sh,pants:pa,skin:sk,hair:ha});h.mode='walk';h.pz=z;h.dir=dir;h.px=rnd(-45,45);h.sp=rnd(1.15,1.4);h.g.rotation.y=dir>0?PI/2:-PI/2;return h});
function pedUpd(dt,t){PEDS.forEach(h=>{h.px+=h.dir*h.sp*dt;if(h.px*h.dir>70)h.px=-h.dir*70;h.g.position.set(h.px,0,h.pz);h.g.visible=Math.abs(h.px)<69;if(h.g.visible)poseH(h,dt*h.sp/1.35,t)})}
// --- rain + rain sensor ---
const RNN=MOB?700:1600,rainPos=new Float32Array(RNN*6),rainSeed=Float32Array.from({length:RNN*3},()=>R());
const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPos,3));
const rainM=new THREE.LineBasicMaterial({color:0xb4c8e4,transparent:true,opacity:0,depthWrite:false});
const rainL=new THREE.LineSegments(rainGeo,rainM);rainL.frustumCulled=false;rainL.visible=false;scene.add(rainL);
const fogR=new THREE.Color(0x6f7c8c);
function rainUpd(t){for(let i=0;i<RNN;i++){const x=-34+rainSeed[i*3]*64,z=-20+rainSeed[i*3+1]*50,y=24-((t*17+rainSeed[i*3+2]*24)%24),k=i*6;
  rainPos[k]=x+.12;rainPos[k+1]=y+.85;rainPos[k+2]=z;rainPos[k+3]=x;rainPos[k+4]=y;rainPos[k+5]=z}rainGeo.attributes.position.needsUpdate=true}
function rainTest(){FX.rain=true;autoView('umumi');const wasIrr=S.irrig;S.irrig=false;render();
 toast('🌧️',wasIrr?'Yağış sensoru: suvarma dayandırıldı':'Yağış sensoru: bu günkü suvarma təxirə salındı');
 setTimeout(()=>{FX.rain=false;busy.rain=0;toast('🌤️','Yağış kəsdi')},15000)}
{const tb=document.querySelector('.tests');if(tb){const b=document.createElement('button');b.dataset.test='rain';b.innerHTML=ico('i-rain')+'Yağış';b.onclick=()=>{hideHint();storyHold();runTest('rain')};tb.appendChild(b)}}

// --- hotspot pins ---
NAME.solar='Günəş paneli';
const pinBox=document.createElement('div');pinBox.id='pins3';wrap.appendChild(pinBox);
const PINS=[['gate','i-gate',[9.6,1.9,15.9]],['garage','i-garage',[9.3,3.2,3.8]],['lock','i-key',[4.9,3.05,3.8]],['light:living','i-bulb',[-5.4,2.7,3.7]],['pool','i-pool',[-9.5,1.2,7.5]],['solar','i-sun',[-.8,8.7,-1]],
 ...(MOB?[]:[['irrig','i-sprink',[-9.5,1.1,13.8]],['cam','i-cam',[12.1,3.8,3.7]],['ac','i-snow',[-6.6,6.6,5.6]]])].map(([k,ic,p])=>{const b=document.createElement('button');b.className='pin3';b.setAttribute('aria-label',k==='solar'?'Günəş paneli':(k.startsWith('light:')?RN[k.slice(6)]+' işığı':NAME[k]||k));b.innerHTML=ico(ic);pinBox.appendChild(b);
 const show=e=>{const r=b.getBoundingClientRect();showTip(k,r.left+r.width/2,r.top+r.height/2,!!e)};
 b.onclick=()=>{hideHint();storyHold();if(k==='solar'){const tb=Q('#ptabs button').find(x=>x.dataset.p==='en');if(tb)tb.click();toast('☀️','Günəş panelləri: '+solar.toFixed(1)+' kW istehsal')}else act(k);show(1)};
 if(!MOB){b.onmouseenter=()=>show(0);b.onmouseleave=()=>tip.classList.remove('on')}return{b,k,p}});
let pinsOn=true;
function pinsUpd(f){pinBox.classList.toggle('off',!pinsOn||STORY.on);if(!pinsOn||STORY.on)return;
 for(const P of PINS){const[x,y,ok]=proj(...P.p),vis=ok&&x>8&&x<W-8&&y>8&&y<H-8;P.b.style.visibility=vis?'visible':'hidden';if(vis)P.b.style.transform=`translate(${x}px,${y}px)`;
  if(f%10===0)P.b.classList.toggle('on',P.k==='solar'?solar>.2:!!st(P.k)[0])}}
// --- extra chips: hotspots toggle, fullscreen ---
{const ovr=$('autoBtn').parentNode,pb=document.createElement('div');pb.className='chip btn on';pb.id='pinBtn';pb.title='İşarələr';pb.textContent='◎';ovr.appendChild(pb);
 pb.onclick=()=>{pinsOn=!pinsOn;pb.classList.toggle('on',pinsOn)};
 const card=wrap.closest('.sceneCard')||wrap,d=document;
 if(d.fullscreenEnabled||d.webkitFullscreenEnabled){const fb=document.createElement('div');fb.className='chip btn';fb.id='fsBtn';fb.title='Tam ekran';fb.textContent='⛶';ovr.appendChild(fb);
  fb.onclick=()=>{if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else{const f=card.requestFullscreen||card.webkitRequestFullscreen;if(f)f.call(card)}}}}

// --- "Günün axını": guided day story with auto camera ---
const STEPS=[
 [6,'i-moon','Axşam düşür','Bağ və hovuz işıqları özü yanır.','umumi',()=>{warpTo(18*60+10);S.garden=true;S.pool=true;render()}],
 [16,'i-gate','Evə qayıdış','Darvaza açılır, üz tanıma qapını açır.','giris',()=>runScene('home')],
 [9,'i-film','Kino axşamı','Pərdələr bağlanır, işıq zəifləyir, kamin yanır.','qonaq',()=>runScene('movie')],
 [8,'i-cloud','Qaz sensoru','Sızma olan kimi qaz klapanı özü bağlanır.','qonaq',()=>{rq(['go','kitchen']);stT(()=>runTest('gas'),2600)}],
 [9,'i-moon','Gecə rejimi','İşıqlar sönür, perimetr mühafizədədir.','umumi',()=>runScene('night')],
 [9,'i-bell','Gecə hərəkəti','Kamera insanı tanıyır, siqnalizasiya işə düşür.','giris',()=>{S.alarm=true;S.cam=true;render();runTest('motion')}],
 [10,'i-sun','Sabahınız xeyir','Pərdələr açılır, qəhvə hazırlanır.','umumi',()=>runScene('morning')],
 [7,'i-sprink','Bağ suvarılır','Suvarma cədvəl üzrə özü işə düşür.','hovuz',()=>{if(!S.irrig){S.irrig=true;S.water=true;render()}}],
 [25,'i-out','Evdən çıxış','Bir toxunuş: işıq, qaz və su bağlanır, ev mühafizədədir.','umumi',()=>runScene('away')],
 [9,'i-sun','Günəş enerjisi','','yuxari',()=>{warpTo(13*60);S.irrig=false;render()}],
 [14,'i-party','Parti','İşıq, musiqi və hovuz bir ssenaridə.','hovuz',()=>{warpTo(21*60+20);S.irrig=false;render();stT(()=>{if(!S.party)runScene('party')},900)}]];
const STORY={on:false,paused:false,i:-1,t0:0,el:0,tm:[],prevAuto:true,mode:'idle'},stT=(f,ms)=>STORY.tm.push(setTimeout(f,ms));
const sb=document.createElement('div');sb.className='story';sb.id='story';
sb.innerHTML=`<button class="st-start" id="stStart"><span class="pl">▶</span><span><b>Günün axını</b><small>2 dəqiqəlik canlı tur</small></span></button>
<div class="st-run"><div class="st-ic" id="stIc"></div><div class="st-tx"><div class="st-top"><time id="stClock">18:10</time><span id="stN"></span></div><b id="stTitle"></b><span id="stText"></span></div>
<div class="st-ctl"><button id="stPlay" aria-label="Fasilə">❚❚</button><button id="stNext" aria-label="Növbəti">⏭</button><button id="stClose" aria-label="Bağla">✕</button></div><i class="st-prog"><i id="stProg"></i></i></div>
<div class="st-end"><b>Hamısı bir tətbiqdə.</b><div><a class="st-cta" href="#elaqe">Bizə yazın</a><button id="stAgain">↺ Yenidən</button></div></div>`;
wrap.appendChild(sb);
{const mq=matchMedia('(max-width:820px)'),place=()=>{if(mq.matches){if(sb.parentNode===wrap)wrap.after(sb)}else if(sb.parentNode!==wrap)wrap.appendChild(sb)};if(mq.addEventListener)mq.addEventListener('change',place);else if(mq.addListener)mq.addListener(place);place()}
let stMode='idle',userTouched=false;
function stSet(m){stMode=m;sb.dataset.m=m}stSet('idle');
function stClear(){STORY.tm.forEach(clearTimeout);STORY.tm=[]}
function storyStart(){if(STORY.on)return;hideHint();if(!STORY.prevSet){STORY.prevAuto=S.auto;STORY.prevSet=1}S.auto=false;playing=true;$('playBtn').textContent='❚❚';
 flowHide();clearTimeout(carTo.t);driving=false;S.car=false;S.gate=S.garage=false;CAR.z=CAR.from=CAR.to=carZ(330);RES.q=[];RES.cur=null;RES.h.g.visible=false;RES.at='out';RES.room=null;S.tv=false;S.alarm=false;S.gas=S.water=true;for(const r in S.L)S.L[r]=0;render();STORY.on=true;STORY.paused=false;STORY.i=-1;stSet('run');$('stPlay').textContent='❚❚';stNext()}
function stNext(){stClear();STORY.i++;if(STORY.i>=STEPS.length){storyEnd();return}const s=STEPS[STORY.i];
 try{s[5]()}catch(e){console.warn('story',e)}
 if(performance.now()-lastInt>5000){orbitOn=false;setView(s[4])}
 $('stIc').innerHTML=ico(s[1]);$('stTitle').textContent=s[2];$('stText').textContent=s[3];$('stN').textContent=(STORY.i+1)+'/'+STEPS.length;
 sb.classList.remove('flash');void sb.offsetWidth;sb.classList.add('flash');STORY.t0=performance.now();STORY.el=0;STORY.paused=false;$('stPlay').textContent='❚❚'}
function storyHold(){userTouched=true;if(!STORY.on||STORY.paused)return;STORY.paused=true;STORY.el=performance.now()-STORY.t0;$('stPlay').textContent='▶';sb.classList.add('paused')}
function storyResume(){if(!STORY.on||!STORY.paused)return;STORY.paused=false;STORY.t0=performance.now()-STORY.el;$('stPlay').textContent='❚❚';sb.classList.remove('paused')}
function storyStop(){stClear();STORY.on=false;STORY.paused=false;sb.classList.remove('paused');S.auto=STORY.prevAuto;STORY.prevSet=0;stSet('idle')}
function storyEnd(){stClear();STORY.on=false;S.auto=STORY.prevAuto;STORY.prevSet=0;stSet('end');setTimeout(()=>{if(stMode==='end')stSet('idle')},16000)}
$('stStart').onclick=()=>{userTouched=true;storyStart()};$('stAgain').onclick=()=>storyStart();$('stClose').onclick=()=>storyStop();
$('stPlay').onclick=()=>STORY.paused?storyResume():(storyHold(),0);$('stNext').onclick=()=>{STORY.paused=false;sb.classList.remove('paused');stNext()};
function storyUpd(now){if(!STORY.on)return;$('stClock').textContent=fmt(T);
 if(STEPS[STORY.i]&&STEPS[STORY.i][2]==='Günəş enerjisi')$('stText').textContent='Panellər hazırda '+solar.toFixed(1)+' kW istehsal edir.';
 const s=STEPS[STORY.i];if(!s)return;const el=STORY.paused?STORY.el:now-STORY.t0;$('stProg').style.width=((STORY.i+Math.min(1,el/(s[0]*1000)))/STEPS.length*100).toFixed(2)+'%';
 if(!STORY.paused&&el>s[0]*1000)stNext()}

/* ============ KAMERA MƏRKƏZİ: həqiqi 3D görüntülər ============ */
const CC=(()=>{const C=[['Darvaza',[12.0,3.35,4.0],[9.4,.4,15.5],62,'out'],['Giriş qapısı',[1.6,3.55,8.6],[4.9,1.35,3.6],52,'out'],['Hovuz və bağ',[-15.7,3.5,3.9],[-8.2,0,9.4],66,'out'],['Küçə',[21.2,4.4,17.2],[2,.2,21.5],62,'str'],['Qaraj',[11.75,3.2,-3.55],[8.6,.5,1.6],74,'garage'],['Qonaq otağı',[3.1,3.5,2.9],[-5.6,.7,-.6],64,'living']].map(([n,p,l,f,z])=>({n,p,l,f,z,yaw:0,pit:0,zoom:1}));
 const cam=new THREE.PerspectiveCamera(60,1.6,.1,900),o={on:false,sel:-1,nv:false,froz:false};let k=0,pushed=false;
 const el=document.createElement('div');el.className='cc3';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Kamera mərkəzi');
 el.innerHTML=`<div class="cc3-h"><button type="button" class="cc3-b" data-c="back">${ico('i-left')}<span>Geri</span></button><b><span class="rec"></span><span id="ccN">Kameralar</span></b><time id="ccT" class="mono"></time><a class="cc3-b" href="https://smartsystem.az/">${ico('i-home')}<span>Ana səhifə</span></a></div>
<div class="cc3-g">${C.map((c,i)=>`<button type="button" class="cc3-f" data-i="${i}" aria-label="${c.n}"><canvas width="640" height="400"></canvas><span class="nm">${c.n}</span><span class="rc"><i></i>CANLI</span><em></em></button>`).join('')}</div>
<div class="cc3-t"><button type="button" data-c="all">${ico('i-grid')}Hamısı</button><button type="button" data-c="nv">${ico('i-moon')}Gecə görmə</button><button type="button" data-c="in">${ico('i-search')}Yaxınlaşdır</button><button type="button" data-c="l" aria-label="Sola çevir">${ico('i-left')}</button><button type="button" data-c="r" aria-label="Sağa çevir">${ico('i-right')}</button><button type="button" data-c="fz">${ico('i-pause')}<span>Dayandır</span></button><button type="button" data-c="thief" class="wr">${ico('i-bell')}Oğru testi</button></div>`;
 document.body.appendChild(el);const F=Q('.cc3-f',el),X=F.map(f=>f.querySelector('canvas').getContext('2d')),tb=c=>el.querySelector('[data-c='+c+']');
 function pick(i){o.sel=i;el.classList.toggle('one',i>=0);F.forEach((f,j)=>f.classList.toggle('big',j===i));$('ccN').textContent=i>=0?C[i].n:'Kameralar';tb('all').classList.toggle('on',i<0);tb('back').querySelector('span').textContent=i>=0?'Bütün kameralar':'Villaya qayıt';
  if(i>=0){const cv2=F[i].querySelector('canvas');cv2.width=1280;cv2.height=800}else F.forEach(f=>{const c2=f.querySelector('canvas');if(c2.width!==640){c2.width=640;c2.height=400}})}
 function open(i=-1){if(o.on)return;hideHint();lastAct=performance.now();S.cam=true;render();o.on=true;o.froz=false;tb('fz').classList.remove('on');tb('fz').querySelector('span').textContent='Dayandır';el.hidden=false;document.documentElement.classList.add('cc-open');pick(i);try{history.pushState({cc:1},'','#kameralar');pushed=true}catch(e){}tb('back').focus({preventScroll:true})}
 function shut(fromPop){if(!o.on)return;o.on=false;el.hidden=true;document.documentElement.classList.remove('cc-open');renderer.setScissorTest(false);resize();if(pushed&&!fromPop)history.back();pushed=false}
 addEventListener('popstate',()=>{if(!o.on)return;if(o.sel>=0){pick(-1);try{history.pushState({cc:1},'','#kameralar')}catch(e){}}else shut(true)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&o.on){o.sel>=0?pick(-1):shut()}});
 const turn=(d,p=0)=>{const c=C[Math.max(0,o.sel)];c.yaw=clamp(c.yaw+d,-.9,.9);c.pit=clamp(c.pit+p,-.35,.35)};
 el.addEventListener('click',e=>{const f=e.target.closest('.cc3-f'),b=e.target.closest('[data-c]');if(f){if(o.sel<0)pick(+f.dataset.i);return}if(!b)return;const a=b.dataset.c;
  if(a==='back')o.sel>=0?pick(-1):shut();else if(a==='all')pick(-1);else if(a==='nv'){o.nv=!o.nv;b.classList.toggle('on',o.nv);el.classList.toggle('nv',o.nv)}
  else if(a==='in'){if(o.sel<0)pick(0);const c=C[o.sel];c.zoom=c.zoom>=2.4?1:c.zoom+.7}else if(a==='l'||a==='r'){if(o.sel<0)pick(0);turn(a==='l'?.18:-.18)}
  else if(a==='fz'){o.froz=!o.froz;b.classList.toggle('on',o.froz);b.querySelector('span').textContent=o.froz?'Davam et':'Dayandır'}
  else if(a==='thief'){S.alarm=true;render();runTest('motion');pick(0)}});
 let dg=null;el.addEventListener('pointerdown',e=>{if(o.sel>=0&&e.target.closest('.cc3-f'))dg=[e.clientX,e.clientY]});addEventListener('pointermove',e=>{if(!dg||!o.on)return;turn((e.clientX-dg[0])*.002,(e.clientY-dg[1])*.002);dg=[e.clientX,e.clientY]});addEventListener('pointerup',()=>dg=null);
 const v=new THREE.Vector3(),pj=(x,y,z,w,h)=>{v.set(x,y,z).project(cam);return[(v.x*.5+.5)*w,(-v.y*.5+.5)*h,v.z<1]};
 function boxes(c,g,w,h){const P=[];if(INTR.g.visible&&(c===C[0]||c===C[3]))P.push([INTR.g.position,1,'YAD ŞƏXS','#FF4D5E']);if(RES.h.g.visible&&(RES.room||'out')===c.z&&RES.h.mode!=='lie')P.push([RES.h.g.position,RES.h.mode==='sit'?.72:1,'EV SAHİBİ','#36D399']);if(c.z==='str')PEDS.forEach(p=>{if(p.g.visible)P.push([p.g.position,1,'PİYADA','#35E0D8'])});
  if(car.visible&&(c===C[0]&&CAR.z>3.5||c===C[4]&&CAR.z<3))P.push([car.position,0,'AVTOMOBİLİNİZ','#35E0D8']);
  P.forEach(([p,s,t,col])=>{if(p.distanceTo(cam.position)>26)return;const a=pj(p.x,p.y+(s?1.85*s:1.65),p.z,w,h),b=pj(p.x,p.y,p.z,w,h);if(!a[2]||!b[2]||a[0]<0||a[0]>w||b[1]<0||a[1]>h)return;const hh=Math.abs(b[1]-a[1])+8,ww=s?hh*.5:hh*2;g.strokeStyle=col;g.lineWidth=w/320;g.strokeRect(a[0]-ww/2,a[1]-4,ww,hh);g.font='700 '+Math.round(w/46)+'px sans-serif';const tw=g.measureText(t).width+12,fh=w/34;g.fillStyle=col;g.fillRect(a[0]-ww/2,a[1]-4-fh,tw,fh);g.fillStyle='#04101c';g.fillText(t,a[0]-ww/2+6,a[1]-4-fh*.27)})}
 o.draw=(now,t)=>{if(o.froz)return;const list=o.sel>=0?[o.sel]:[k=(k+1)%C.length],i=list[0],c=C[i],g=X[i],cw=g.canvas.width,ch=g.canvas.height,vw=Math.min(W,H*1.6),vh=vw/1.6,pr=renderer.getPixelRatio();
  cam.position.set(...c.p);cam.fov=c.f/c.zoom;cam.updateProjectionMatrix();cam.lookAt(...c.l);cam.rotateOnWorldAxis(camera.up,c.yaw+(c.z==='out'&&o.sel<0?Math.sin(t*.3+i)*.06:0));cam.rotateX(c.pit);
  const dark=c.z==='living'||c.z==='garage'?1-Math.min(1,(A['L'+c.z]||0)*1.4):nightK*.35,auto=o.nv||dark>.75;const ex=renderer.toneMappingExposure;renderer.toneMappingExposure=ex*(auto?(c.z==='living'||c.z==='garage'?5:2.6):1.25);
  renderer.setScissorTest(true);renderer.setViewport(0,0,vw,vh);renderer.setScissor(0,0,vw,vh);renderer.render(scene,cam);renderer.toneMappingExposure=ex;
  g.filter=auto&&'filter' in g?'grayscale(1) contrast(1.15)':'none';g.drawImage(cv,0,cv.height-vh*pr,vw*pr,vh*pr,0,0,cw,ch);if('filter' in g)g.filter='none';boxes(c,g,cw,ch);
  F[i].classList.toggle('al',FX.breach&&i===0);F[i].querySelector('em').textContent=auto?'GECƏ GÖRMƏ':c.zoom>1?c.zoom.toFixed(1)+'x':'';
  if(fN%12===0){const d=new Date();$('ccT').textContent=[d.getDate(),d.getMonth()+1].map(x=>String(x).padStart(2,'0')).join('.')+'.'+d.getFullYear()+' '+d.toTimeString().slice(0,8)}};
 o.open=open;o.shut=shut;Q('[data-cams]').forEach(b=>b.addEventListener('click',()=>open()));return o})();

/* geri düyməsi: hər yaxın görünüşdən ümumiyə */
const bk3=document.createElement('button');bk3.type='button';bk3.className='bk3';bk3.innerHTML=ico('i-left')+'Ümumi görünüş';wrap.appendChild(bk3);
bk3.onclick=()=>{orbitOn=false;lastInt=-1e9;setView('umumi')};let bkOn=false;function backUpd(){const v=viewName!=='umumi'||orbitOn;if(v!==bkOn){bkOn=v;bk3.classList.toggle('on',v)}}

/* səslə idarə */
(()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition,bs=Q('[data-voice]');if(!SR){bs.forEach(b=>b.hidden=true);return}let r=null;
 const CMD=[[/çıx|cix|чых/,'away','Çıxıram'],[/gəl|gel|qayıt|qayit/,'home','Gəlirəm'],[/gecə|gece|yat/,'night','Gecə'],[/kino|film/,'movie','Kino'],[/parti|əylən/,'party','Parti'],[/səhər|seher|oyan/,'morning','Səhər']];
 const lab=(b,t)=>{const s=b.querySelector('span');if(s){if(!b.dataset.t)b.dataset.t=s.textContent;s.textContent=t||b.dataset.t}};
 bs.forEach(b=>b.onclick=()=>{if(r){r.abort();return}r=new SR();r.lang='az-AZ';r.interimResults=true;r.maxAlternatives=3;let done=false;b.classList.add('rec1');lab(b,'Dinləyirəm…');
  r.onresult=e=>{for(const x of e.results)for(const a of x){const t=a.transcript.toLocaleLowerCase('az');lab(b,'“'+a.transcript.slice(0,28)+'”');const c=CMD.find(c=>c[0].test(t));if(c&&!done){done=true;r.stop();storyStop();runScene(c[1]);wrap.scrollIntoView({behavior:'smooth',block:'center'});return}}};
  r.onerror=e=>{if(e.error==='not-allowed')toast('🎙️','Mikrofona icazə verin və ya düyməyə basın');else if(e.error!=='aborted'&&!done)toast('🎙️','Eşidilmədi. “Mən evdən çıxıram” deyin')};
  r.onend=()=>{b.classList.remove('rec1');setTimeout(()=>lab(b),done?1200:0);r=null};try{r.start()}catch(e){r=null;b.classList.remove('rec1');lab(b)}})})();
Q('[data-scene]').forEach(b=>b.addEventListener('click',()=>{if(STORY.on)storyStop();runScene(b.dataset.scene);if(innerWidth<1041)wrap.scrollIntoView({behavior:'smooth',block:'start'})}));

let fN=0;
let last=performance.now(),started=false,ftAcc=0,ftN=0,qualDone=false;
function frame(now){requestAnimationFrame(frame);const dt=Math.min(DTC,(now-last)/1000);last=now;if(!vis&&!CC.on||document.hidden)return;const t=now/1000;
 updSky(now);const night=nightK;
 // camera
 if(fly){const k=clamp((now-fly.s)/fly.d,0,1),e=ease(k);camera.position.lerpVectors(fly.p0,fly.p1,e);controls.target.lerpVectors(fly.t0,fly.t1,e);if(k>=1)fly=null}
 else if(orbitOn){const sp=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));sp.theta+=dt*.17;camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sp))}
 else if(now-lastInt>9000&&viewName==='umumi'){if(!drift){const o=camera.position.clone().sub(controls.target);drift={s:new THREE.Spherical().setFromVector3(o),ph:0}}drift.ph+=dt*.09;const sp=drift.s.clone();sp.theta+=Math.sin(drift.ph)*.32;camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sp))}
 controls.update();
 {const o=ap('voff',FLOW.on&&innerWidth>1040?Math.min(190,W*.15):0,3,dt);if(o>.5)camera.setViewOffset(W,H,-o,0,W,H);else if(camera.view&&camera.view.enabled)camera.clearViewOffset()}
 // rooms
 for(const k in ROOM){const r=ROOM[k],v=ap('L'+k,S.L[k],5,dt);r.l.intensity=v*r.I*.8;r.m.emissiveIntensity=v*(k==='living'?3.4:3)}
 monitor.emissiveIntensity=A.Loffice*2.2;M.frost.emissiveIntensity=A.Lbath*.55*(.35+.65*night);
 if(S.blinds!==blPrev){blPrev=S.blinds;blT0=now}
 let blSum=0;BL.forEach((b,bi)=>{const tgt=(now-blT0)/1000>b.delay?(S.blinds?1:0):(S.blinds?0:1),v=mv('bl'+bi,tgt,2.4,dt);blSum+=v;b.mat.emissiveIntensity=(A['L'+b.room]||0)*.3*night*v;
  if(Math.abs(v-b.last)<1e-4)return;b.last=v;const Lh=v*b.h,tilt=lerp(.05,1.05,SS(v,.8,1));let low=b.yt;
  for(let i=0;i<b.n;i++){const y=b.yt-.012-Math.max((i+1)/b.n*Lh,(i+1)*.005);low=y;eu.set(tilt,0,0);qq.setFromEuler(eu);vv.set(b.x,y,b.z);ss.set(b.w,1,1);mm.compose(vv,qq,ss);b.im.setMatrixAt(i,mm)}
  b.im.instanceMatrix.needsUpdate=true;b.bar.position.y=low-.025});A.bl=blSum/BL.length;
 const heat=ap('heat',FX.heatOn?1:0,1.5,dt);M.oak.emissiveIntensity=heat*(.05+.06*(Math.sin(t*2)*.5+.5));
 // tv / fire / music
 const tvv=ap('tv',S.tv?1:0,4,dt);tvMat.color.setScalar(tvv*1.25);if(tvv>.01&&t-tvLast>(MOB?.11:.07)){tvLast=t;drawTV(t)}tvCol.setHex(TVCOL[tvScene]);tvL.color.copy(tvCol);tvL.intensity=tvv*(8+3*Math.sin(t*2.3)+2*Math.sin(t*7.1))*(t%7<.35?(t%7)/.35:1);
 const fv=ap('fire',S.fire?1:0,3,dt);fireG.scale.setScalar(Math.max(.001,fv));FL.forEach((f,i)=>f.scale.y=.75+Math.sin(t*(13+i*2.3)+i)*.25+Math.sin(t*31+i*5)*.1);fireL.intensity=fv*(16+Math.sin(t*17)*4+Math.sin(t*29)*3);
 // garden / street decals
 const gv=ap('gar',S.garden?1:0,3,dt),pa=ap('party',S.party?1:0,2.5,dt),beatP=pa>.01?Math.exp(-((t*124/60)%1)*5):0;GL.emissiveIntensity=gv*4;
 cTmp.setHSL((t*.12)%1,.9,.6);treeUp.forEach(l=>{l.intensity=gv*5*(.25+.75*night);l.color.setHex(0xffd7a0).lerp(cTmp,pa)});
 const sb=ap('sb',FX.intrude?1:0,3,dt);DEC.forEach(([m,g])=>m.material.opacity=(g==='street'?.55*night:g==='street2'?Math.min(.95,night*(.55+.4*sb)):gv*.55*night));streetM2.emissiveIntensity=night*(5+5*sb);sL.intensity=night*(18+55*sb);sL.color.setHex(0xffe9cc).lerp(cWhiteL,sb);
 // pool
 const pv=ap('pool',S.pool?1:0,3,dt);cTmp.setHSL((t*.1)%1,.85,.55);const pc=new THREE.Color(0x3ff0ff).lerp(cTmp,pa);
 poolL.intensity=pv*(3+3.2*night)*(1+beatP*.5*pa);poolL.color.copy(pc);poolD.forEach(m=>{m.material.color.copy(pc);m.material.opacity=pv*(.05+.2*night)});M.basin.emissive.setHex(0xffffff).lerp(pc,pv);M.basin.emissiveIntensity=.22*dayF+pv*(.25+.55*night);poolLamp.emissive.copy(pc);poolLamp.emissiveIntensity=pv*1.5;M.water.emissive.copy(pc).multiplyScalar(.25);M.water.emissiveIntensity=pv*(.06+.2*night);M.basin.emissiveMap.offset.set((t*.015)%1,(t*.009)%1);
 waterN.offset.set((t*.018)%1,(t*.011)%1);
 const sv=ap('steam',S.poolheat?1:0,1,dt);STEAM.forEach(s=>{const u=s.userData,p=(t*.18+u.p)%1;s.position.set(u.x+Math.sin(t+u.p*9)*.2,.45+p*1.6,u.z);s.scale.setScalar(.6+p*1.1);s.material.opacity=sv*Math.sin(PI*p)*.28});
 // irrigation
 const iv=ap('irr',S.irrig&&S.water?1:0,2.5,dt),wet=ap('wet',S.irrig&&S.water?1:0,.25,dt),pop=ap('pop',S.irrig&&S.water?1:0,4,dt);stM.opacity=iv*.95;spM.opacity=iv*.55;M.grass.color.setScalar(1-wet*.2);M.grass.roughness=.96-wet*.4;
 HEADS.forEach(n=>n.position.y=-.1+.13*pop);rainbow.material.opacity=iv*SS(dayF,.3,.8)*.28;rainbow.lookAt(camera.position.x,rainbow.position.y,camera.position.z);
 if(iv>.01){updDrops(t);let k=0;SPR.forEach(([sx,sz],s)=>{for(let i=0;i<5;i++,k++){const m=MIST[k],ang=jetAng(s,t-.4)+(i&1)*PI,d=(i+1)/6*4.3;m.position.set(sx+Math.cos(ang)*d,.5+1.2*Math.sin(PI*(i+1)/6),sz+Math.sin(ang)*d);m.scale.setScalar(1.3+i*.35);m.material.opacity=iv*.12}})}else MIST.forEach(m=>m.material.opacity=0);
 // gate / garage / door
 gate.position.x=-5.2*mv('gate',S.gate?1:0,2.0,dt);gdoor.rotation.x=PI/2*.97*mv('gd',S.garage?1:0,1.6,dt);door.rotation.y=1.25*mv('door',FX.doorOpen?1:0,.8,dt);
 lockLed.material.color.setHex(S.locked?0xff4d5e:0x36d399).multiplyScalar(3);
 // car
 if(CAR.z!==CAR.to){const k=clamp((now-CAR.t0)/CAR.dur,0,1),nz=lerp(CAR.from,CAR.to,ease(k)),dz=nz-CAR.z;CAR.z=nz;WH.forEach(w=>w.rotation.x+=dz/.37);if(k>=1)CAR.z=CAR.to}
 car.position.z=CAR.z;car.visible=CAR.z<34;
 const hl=driving?1:0;headM.color.setHex(0xfff3d6).multiplyScalar(.6+hl*3.5);carSpot.intensity=hl*(40+200*night);tailM.color.setHex(0xff2438).multiplyScalar(driving?4:1.2);
 const evc=S.car&&S.ev&&!driving;cable.visible=evc;evLed.color.setHex(evc?0x36d399:0x3a4256).multiplyScalar(evc?2+Math.sin(t*4)*1.5:1);evPort.visible=evc;
 // security
 const al=ap('al',S.alarm?1:0,3,dt);laserM.opacity=al*(.55+.35*Math.sin(t*5))*(FX.breach?1.6:1);
 const br=FX.breach,blink=Math.sin(t*(br?22:4))>0;sirenM.color.setHex(S.alarm&&blink?(br&&Math.sin(t*11)>0?0x2e7dff:0xff2d45):0x3a1015).multiplyScalar(S.alarm&&blink?4:1);
 strobe.intensity=br?(blink?90:0):0;strobe.color.setHex(Math.sin(t*11)>0?0xff2d45:0x2e7dff);
 const cmv=ap('cam',S.cam?1:0,3,dt);CAMS.forEach(c=>{c.sw.rotation.y=Math.sin(t*.55+c.ph)*.45;c.cm.opacity=cmv*(FX.alert?.24:.1)*(.4+.6*night);c.cm.color.setHex(FX.alert?0xff4d5e:0x35e0d8);c.led.visible=S.cam&&Math.sin(t*5)>0});
 // intruder
 const ig=INTR.g;if(FX.intrude){ig.visible=true;const k=clamp((now-FX.t0)/2600,0,1);ig.position.set(lerp(17,13.4,k),0,lerp(25,17.3,k));ig.rotation.y=Math.atan2(13.4-17,17.3-25);INTR.mode=k<1?'walk':'idle';poseH(INTR,dt,t)}else ig.visible=false;
 if(FX.detect&&ig.visible){const[a,b]=[proj(ig.position.x,2.05,ig.position.z),proj(ig.position.x,0,ig.position.z)],hgt=Math.abs(b[1]-a[1]);det.style.cssText=`display:block;left:${a[0]-hgt*.28}px;top:${a[1]}px;width:${hgt*.56}px;height:${hgt}px`}else det.style.display='none';
 leakM.opacity=FX.leaking?.35+.3*Math.sin(t*10):ap('leak',FX.puddle?.08:0,2,dt);gasM.opacity=FX.gasleak?.22+.15*Math.sin(t*8):0;
 // party
 fairyG.visible=pa>.01;if(fairyG.visible){for(let i=0;i<FP.length;i++){cTmp.copy(FC[i%5]).multiplyScalar(pa*(.8+2.4*Math.pow(.5+.5*Math.sin(t*5-i*.45),3)+beatP*1.2));fairy.setColorAt(i,cTmp)}fairy.instanceColor.needsUpdate=true}
 BEAMS.forEach(b=>{b.g.visible=pa>.01;b.m.opacity=pa*.16*(.3+.7*night)*(1+beatP*.8);b.g.rotation.set(Math.sin(t*.7+b.i*2)*.45,0,Math.sin(t*.53+b.i)*.5)});
 SPOTS.forEach((s,i)=>{s.intensity=pa*80*(.3+.7*night);cTmp.setHSL((t*.15+i*.5)%1,1,.55);s.color.copy(cTmp);s.target.position.set(-2+Math.sin(t*.6+i*2)*7,4.5+Math.sin(t*.9+i)*2,3.5)});
 dball.scale.setScalar(Math.max(.001,pa));dball.rotation.y=t*1.4;dball.material.emissiveIntensity=pa*.8;partyIn.intensity=pa*A.Lliving*14;cTmp.setHSL((t*.25)%1,1,.55);partyIn.color.copy(cTmp);partyIn.position.set(-5.5+Math.sin(t*1.3)*2.5,2.6,1+Math.cos(t*1.3));
 const gvis=pa>.02;GUESTS.forEach((h,i)=>{h.g.visible=gvis;if(gvis){h.g.scale.setScalar(Math.min(1,pa*1.2));h.g.rotation.y=h.base+Math.sin(t*.45+i*1.7)*.6;h.g.position.x=h.bp[0]+.22*Math.sin(t*.37+i*2.1);h.g.position.z=h.bp[2]+.18*Math.sin(t*.29+i);poseH(h,dt,t)}});
 DJ.g.visible=booth.visible=gvis;if(gvis){poseH(DJ,dt,t);booth.scale.setScalar(Math.max(.01,pa));boothLed.color.setHSL((t*.2)%1,1,.5).multiplyScalar(1.4+beatP*3);SPK.forEach(c=>c.scale.setScalar(1+beatP*.14))}
 laserFan.visible=gvis&&night>.2;if(laserFan.visible){laserFan.rotation.y=Math.sin(t*.8)*.55;laserFan.rotation.x=Math.sin(t*.37)*.12;laserFanM.opacity=pa*(.25+.45*beatP)}
 fw.visible=gvis&&night>.3;if(fw.visible)fwUpd(t);
 FLOATS.forEach((f,i)=>{f.visible=gvis;f.position.y=.38+.025*Math.sin(t*1.6+i*2);f.rotation.z=t*.12*(i?1:-1)});
 const cf=FX.coffee&&now-FX.coffee<10000?1:0;COF.forEach((sp,i)=>{const p=(t*.5+i/3)%1;sp.position.set(1.22+Math.sin(t*2+i)*.04,Y0+1.36+p*.5,-1.7);sp.material.opacity=cf*Math.sin(PI*p)*.35;sp.scale.setScalar(.12+p*.25)});
 resUpd(dt,t);if(RES.h.mode==='dance'&&!S.party)RES.h.mode='idle';
 if(SND.on){const mot=Math.abs(A.gate_v||0);SND.tick(dt,t,{tv:tvv,party:S.party,music:S.music,night,day:dayF,irr:iv,pool:pv,fire:S.fire,siren:FX.breach&&S.alarm,cam:camera.position.distanceTo(controls.target),motor:BL.some((b,bi)=>A['bl'+bi]>.01&&A['bl'+bi]<.99)||(A.gd>.01&&A.gd<.99)||(A.gate>.01&&A.gate<.99)||CAR.z!==CAR.to})}
 // v6: street life, rain, pins, story
 trafUpd(dt,night);pedUpd(dt,t);
 const rv=ap('rain',FX.rain?1:0,.6,dt);rainL.visible=rv>.01;if(rainL.visible){rainM.opacity=rv*.5;rainUpd(t)}
 sun.intensity*=1-.75*rv;hemi.intensity*=1-.25*rv;renderer.toneMappingExposure*=1-.15*rv;stars.material.opacity*=1-rv;
 scene.fog.near=lerp(80,24,rv);scene.fog.far=lerp(430,150,rv);if(rv>.001)scene.fog.color.lerp(fogR,rv*.65);
 su.rayleigh.value=lerp(2.3,.4,rv);su.turbidity.value=lerp(3.2,16,rv);su.mieCoefficient.value=lerp(.0035,.012,rv);
 const acv=ap('ac',S.ac?1:0,3,dt);acLed.color.setHex(S.ac?0x35e0d8:0xff4d5e).multiplyScalar(S.ac?3:.6);acFan.rotation.x+=dt*acv*14;ACS.forEach(s=>{const u=s.userData,p=(t*.42+u.p)%1;s.position.set(u.x,u.y-p*.75,u.z+p*1.5);s.scale.setScalar(.22+p*.7);s.material.opacity=acv*Math.sin(PI*p)*.2});
 const pf=ap('pit',S.garden||S.party?1:0,2,dt);pitF.forEach((f,i)=>f.scale.set(Math.max(.001,pf),Math.max(.001,pf*(.75+Math.sin(t*(11+i*2.1)+i)*.28)),Math.max(.001,pf)));pitD.material.opacity=pf*(.25+.55*night)*(.85+.15*Math.sin(t*13));
 linesUpd(dt,t,now);fN++;if(MOB){renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=fN<3||fN%3===0&&sun.intensity>.02}pinsUpd(fN);storyUpd(now);backUpd();
 // overlays
 if(!hinted){const[x,y,ok]=proj(-5.4,2.1,3.5);hint.style.transform=`translate(${x}px,${y}px)`;hint.style.opacity=ok?1:0}
 if(CC.on)CC.draw(now,t);else if(composer)composer.render(dt);else renderer.render(scene,camera);
 if(!started){started=true;if(window.__shErr&&!LQ){location.replace(location.pathname+'?lite=1');return}$('load').classList.add('done');window.__v3d=1}
 // adaptive quality
 if(!qualDone){ftAcc+=dt;ftN++;if(ftN===90){const avg=ftAcc/ftN;qualDone=true;if(avg>.034&&DPR>1){DPR=Math.max(1,DPR*.72);renderer.setPixelRatio(DPR);resize()}}}}

rset('sofa');RES.h.g.visible=true;arrive_('sofa');RES.h.g.rotation.y=RES.h.face;render();resize();setView('umumi',true);size();updSky(performance.now());setInterval(loop,100);requestAnimationFrame(frame);
setTimeout(()=>toast('👆','Villanı fırladın, işarələrə toxunun'),2600);
