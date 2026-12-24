(()=>{
const {S,svg,act,render,toast,openDoor,clearSc,time,dark}=window.VILLA;
const $=i=>document.getElementById(i),Q=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- kadrlar ---------- */
const SH=[['Ümumi',0,120,1200]];/* müştərinin istəyi: heç bir ssenari yaxınlaşdırmır */
const RT=580/1200,vig=$('vig');let cur=[0,120,1200],shot=0,raf=0,tour=0,nameT;
const box=$('shots');
const setV=v=>{cur=v;const h=v[2]*RT;svg.setAttribute('viewBox',`${v[0].toFixed(2)} ${v[1].toFixed(2)} ${v[2].toFixed(2)} ${h.toFixed(2)}`);
 vig.setAttribute('x',v[0]);vig.setAttribute('y',v[1]);vig.setAttribute('width',v[2]);vig.setAttribute('height',h)};
function go(i,quiet){i=(i+SH.length)%SH.length;shot=i;const to=SH[i].slice(1),from=cur.slice(),t0=performance.now(),D=calm?1:750;
 cancelAnimationFrame(raf);
 const f=n=>{const p=Math.min(1,(n-t0)/D),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;setV(from.map((a,k)=>a+(to[k]-a)*e));if(p<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);
 Q('[data-s]',box).forEach((b,k)=>{const on=k===i;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);if(on&&!quiet)box.scrollTo({left:b.offsetLeft-box.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})});
 const n=$('shName');n.textContent=SH[i][0];n.classList.toggle('on',i>0)}
SH.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.dataset.s=i;b.setAttribute('role','tab');b.textContent=s[0];b.onclick=()=>{stopTour();go(i)};box.appendChild(b)});
const tb=document.createElement('button');tb.type='button';tb.className='tour';tb.innerHTML='<svg class="ico"><use href="#i-eye"/></svg>Avto tur';box.appendChild(tb);
const stopTour=()=>{clearInterval(tour);tour=0;tb.classList.remove('on')};
tb.onclick=()=>{if(tour){stopTour();go(0);return}tb.classList.add('on');go(1);tour=setInterval(()=>{if(shot===SH.length-1){stopTour();go(0)}else go(shot+1)},3600)};
$('shPrev').onclick=()=>{stopTour();go(shot-1)};$('shNext').onclick=()=>{stopTour();go(shot+1)};
let sx=null,sy=0;if(0)svg.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
svg.addEventListener('touchend',e=>{if(sx===null)return;const d=e.changedTouches[0].clientX-sx,v=e.changedTouches[0].clientY-sy;sx=null;if(Math.abs(d)>55&&Math.abs(v)<45){stopTour();go(shot+(d<0?1:-1))}},{passive:true});
go(0,true);

/* sınaqlar uyğun kadra keçir */
const TS={leak:[5],gas:[3],motion:[10]};
let backT;const look=(i,ms)=>{stopTour();go(i);clearTimeout(backT);backT=setTimeout(()=>{if(shot===i)go(0)},ms)};
Q('[data-test]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.test;
 look(TS[k][0],k==='motion'?8200:5200);
 if(innerWidth<=1040)svg.closest('.sceneCard').scrollIntoView({behavior:'smooth',block:'center'})}));

/* ---------- yağış, işıq kəsilməsi, fasad ---------- */
const NS='http://www.w3.org/2000/svg';
for(let k=0;k<2;k++){let d='';for(let i=0;i<150;i++){const x=Math.random()*1240,y=-60+Math.random()*760;d+=`M${x|0} ${y|0}l-2.4 ${12+k*5}`}const p=document.createElementNS(NS,'path');p.setAttribute('d',d);$('rain').appendChild(p)}
const COL=['#FFC66E','#FFFFFF','#4C8DFF','#35E0D8','#B07BFF','#FF6F91'],CN=['İsti ağ','Ağ','Mavi','Firuzəyi','Bənövşəyi','Çəhrayı'];
COL.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.style.backgroundColor=c;b.setAttribute('aria-label',CN[i]);b.className=c===S.facC?'on':'';b.onclick=()=>{S.facC=c;S.facade=true;Q('#facs button').forEach(x=>x.classList.toggle('on',x===b));render()};$('facs').appendChild(b)});
let outT;const X={
 rain(){S.rain=!S.rain;if(S.rain){S.irrig=false;toast('🌧️','Yağış başladı: suvarma dayandı')}else toast('🌤️','Yağış kəsdi');render()},
 outage(){clearTimeout(outT);S.outage=!S.outage;render();if(S.outage){toast('⚡','Şəbəkə kəsildi: villa batareyaya keçdi');outT=setTimeout(()=>{if(S.outage)X.outage()},14000)}else toast('🔌','Şəbəkə bərpa olundu')},
 bell(){bell()}};
Q('[data-x]').forEach(b=>b.onclick=()=>{X[b.dataset.x]();mark()});
const mark=()=>Q('[data-x]').forEach(b=>{if(b.dataset.x!=='bell')b.classList.toggle('on',!!S[b.dataset.x])});

/* ---------- kameralar ---------- */
/* n: ad, x,y,w: səhnədəki sahə, k: bucaq */
const CAMS=[{n:'Darvaza',x:985,y:436,w:215,k:.05,o:1},{n:'Giriş qapısı',x:762,y:436,w:200,k:-.05,o:1},{n:'Qaraj',x:856,y:424,w:260,k:.04,o:1},{n:'Hovuz',x:70,y:440,w:340,k:-.03,o:1},{n:'Bağ',x:0,y:350,w:330,k:.03,o:1},{n:'Qonaq otağı',x:374,y:410,w:304,k:-.03},{n:'Mətbəx',x:640,y:420,w:210,k:.04},{n:'Fasad',x:270,y:220,w:680,k:0}];
CAMS.forEach(c=>{c.z=1;c.px=0;c.py=0;c.nv=null});
let frame=null,busy=false,css='',sel=0,view=8,W=0;
const open=()=>!$('cc').hidden,pipOn=()=>!$('pip').hidden,callOn=()=>$('call').classList.contains('on');
function styles(){let o='';for(const s of document.styleSheets){let r;try{r=s.cssRules}catch(e){continue}for(const x of r){if(x.type===1&&/(^|,)\s*(body|header|html|a|h1|\*)/.test(x.selectorText)&&!x.selectorText.includes(':root'))continue;if(x.type===1||x.type===7)o+=x.cssText+'\n'}}
 return o+'*{transition:none!important}#hint,#vig,.flow,.valve,.cone,#world>text,path:has(+.flow){display:none!important}'}
/* səhnənin cari vəziyyətindən bir kadr */
async function grab(){if(busy||document.hidden)return;busy=true;let u;
 try{if(!css)css=styles();
  const c=svg.cloneNode(true);
  ['car','gate','gDoor','intruder','visitor','robot'].forEach(i=>{const a=$(i),b=c.querySelector('#'+i);if(a&&b){const m=getComputedStyle(a);b.style.transform=m.transform;b.style.opacity=m.opacity;b.style.animation='none'}});
  ['lyrSky','lyrCity','lyrHill'].forEach(i=>c.querySelector('#'+i).style.transform='');
  W=innerWidth<800?1800:2400;c.setAttribute('viewBox','0 120 1200 580');c.setAttribute('width',W);c.setAttribute('height',W*RT);
  const st=document.createElementNS(NS,'style');st.textContent=css;c.prepend(st);
  u=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(c)],{type:'image/svg+xml'}));
  const im=new Image();im.src=u;await im.decode();const old=frame;
  frame=document.createElement('canvas');frame.width=W;frame.height=W*RT;frame.getContext('2d').drawImage(im,0,0,W,W*RT);if(old)old.width=0;
 }catch(e){console.warn('kamera kadrı alınmadı',e)}finally{if(u)URL.revokeObjectURL(u);busy=false}}
const pad=n=>String(n).padStart(2,'0');
const stamp=()=>{const d=new Date();return `${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`};
const isNv=c=>c.nv===null?!!c.o&&dark():c.nv;
const tmp=document.createElement('canvas');
function paint(cv,i){const c=CAMS[i],w=cv.width,h=cv.height,g=cv.getContext('2d'),f=cv.clientWidth?Math.min(w/400,w/cv.clientWidth*.95):w/640;
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.fillStyle='#05080F';g.fillRect(0,0,w,h);
 if(S.cam&&frame){const bw=Math.min(1200,c.w*Math.max(1,w/h/1.6)),cw=bw/c.z,ch=cw*h/w,s=frame.width/1200;
  let x=c.x+(c.w-cw)/2+c.px,y=c.y+(c.w*.625-ch)/2+c.py;x=Math.max(0,Math.min(1200-cw,x));y=Math.max(120,Math.min(700-ch,y));
  g.save();g.translate(w/2,h/2);g.transform(1.06+Math.abs(c.k),c.k,0,1.06+Math.abs(c.k)*1.6,0,0);g.drawImage(frame,x*s,(y-120)*s,cw*s,ch*s,-w/2,-h/2,w,h);g.restore();
  if(isNv(c)){g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,w,h);g.globalCompositeOperation='color-dodge';g.fillStyle='#5C605E';g.fillRect(0,0,w,h);g.globalCompositeOperation='multiply';g.fillStyle='#DCEFE3';g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'}
  g.fillStyle='rgba(255,255,255,.035)';for(let k=0;k<h;k+=4*f)g.fillRect(0,k,w,f);
  const v=g.createRadialGradient(w/2,h/2,h*.45,w/2,h/2,w*.68);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=v;g.fillRect(0,0,w,h)}
 g.font=`700 ${15*f}px Manrope,sans-serif`;g.textBaseline='middle';
 if(!S.cam){g.fillStyle='#7F8CAB';g.textAlign='center';g.fillText('Kamera söndürülüb',w/2,h/2)}
 const tag=(t,x,y,a,col)=>{g.textAlign=a;const m=g.measureText(t).width+14*f;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(a==='left'?x:x-m,y-12*f,m,24*f);g.fillStyle=col;g.fillText(t,a==='left'?x+7*f:x-7*f,y)};
 tag(`${i+1} · ${c.n}`,10*f,24*f,'left','#fff');
 if(S.cam){g.font=`500 ${13*f}px 'JetBrains Mono',monospace`;tag(stamp(),w-10*f,h-22*f,'right','#DDE7FF');
  g.fillStyle=Date.now()%1600<900?'#FF4D5E':'rgba(255,77,94,.3)';g.beginPath();g.arc(w-20*f,24*f,6*f,0,7);g.fill();
  if(c.z>1)tag(c.z.toFixed(1)+'×',10*f,h-22*f,'left','#35E0D8')}}

/* mərkəz */
const ccG=$('ccG');
CAMS.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.className='cf';b.setAttribute('aria-label','Kamera '+(i+1)+': '+c.n);b.innerHTML='<canvas width="640" height="400"></canvas>';b.onclick=()=>{if(sel===i&&view!==1)setView(1);else if(view===1)setView(last);else{sel=i;upd()}};ccG.appendChild(b)});
const cfs=Q('.cf',ccG);let last=8,rot=0,opener;
function upd(){const base=Math.floor(sel/4)*4;cfs.forEach((b,i)=>{b.hidden=view===1?i!==sel:view===4?(i<base||i>=base+4):false;b.style.display=b.hidden?'none':'';b.setAttribute('aria-pressed',i===sel)});
 ccG.className='ccG v'+view;Q('#ccV button').forEach(b=>b.classList.toggle('on',+b.dataset.v===view));
 $('ccF').querySelector('[data-c=nv]').classList.toggle('on',isNv(CAMS[sel]));$('ccF').querySelector('[data-c=tour]').classList.toggle('on',!!rot);$('ccF').querySelector('[data-c=pip]').classList.toggle('on',pipOn());drawAll()}
function setView(v){if(v!==1)last=v;view=v;upd()}
Q('#ccV button').forEach(b=>b.onclick=()=>setView(+b.dataset.v));
function openCC(i){if(typeof i==='number'){sel=i;view=1}else view=innerWidth<620?8:last;opener=document.activeElement;$('cc').hidden=false;document.documentElement.style.overflow='hidden';upd();tickCam();$('ccX').focus()}
function closeCC(){$('cc').hidden=true;document.documentElement.style.overflow='';clearInterval(rot);rot=0;opener&&opener.focus&&opener.focus({preventScroll:true})}
$('ccX').onclick=closeCC;
Q('[data-cams]').forEach(b=>b.onclick=()=>openCC());
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
 if(open()){if(e.key==='Escape')closeCC();else if(e.key==='ArrowRight'){sel=(sel+1)%8;upd()}else if(e.key==='ArrowLeft'){sel=(sel+7)%8;upd()}else if(e.key>='1'&&e.key<='8'){sel=+e.key-1;upd()}
  else if(e.key==='Tab'){const f=Q('button',$('cc')).filter(x=>x.offsetParent),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}}
 else if((e.key==='k'||e.key==='K')&&!e.ctrlKey&&!e.metaKey)openCC()});
$('ccF').onclick=e=>{const z=e.target.closest('[data-z]'),b=e.target.closest('[data-c]'),c=CAMS[sel];
 if(z){const k=z.dataset.z,st=c.w/c.z*.12;if(k==='+')c.z=Math.min(3,c.z+.4);else if(k==='-')c.z=Math.max(1,c.z-.4);else{if(k==='l')c.px-=st;if(k==='r')c.px+=st;if(k==='u')c.py-=st;if(k==='d')c.py+=st}
  const m=c.w*.5;c.px=Math.max(-m,Math.min(m,c.px));c.py=Math.max(-m*.6,Math.min(m*.6,c.py));if(c.z===1&&k==='-'){c.px=0;c.py=0}drawAll()}
 if(b){const k=b.dataset.c;
  if(k==='nv'){c.nv=!isNv(c);upd()}
  if(k==='tour'){if(rot){clearInterval(rot);rot=0}else{setView(1);rot=setInterval(()=>{sel=(sel+1)%8;upd()},3500)}upd()}
  if(k==='pip'){pipUser=true;pipI=sel;$('pip').hidden=pipOn();if(pipOn()){closeCC();drawAll()}else upd()}
  if(k==='save'){tmp.width=1280;tmp.height=800;paint(tmp,sel);tmp.toBlob(bl=>{if(!bl)return;const a=document.createElement('a'),u=URL.createObjectURL(bl);a.href=u;a.download=`smartsystem-kamera-${sel+1}.png`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)},'image/png')}}};

/* mini pəncərə: səhnədən aşağı düşəndə açılır */
let pipI=0,pipUser=false,pipShut=false;
$('pip').onclick=e=>{const b=e.target.closest('[data-pip]'),k=b?b.dataset.pip:'open';
 if(k==='prev')pipI=(pipI+7)%8;if(k==='next')pipI=(pipI+1)%8;if(k==='open')openCC(pipI);if(k==='close'){$('pip').hidden=true;pipShut=true;pipUser=false}drawAll()};
new IntersectionObserver(e=>{if(pipShut||pipUser||innerWidth<=1040)return;const v=e[0];$('pip').hidden=v.isIntersecting||v.boundingClientRect.top>0;if(pipOn())tickCam()},{threshold:0}).observe(svg.closest('.sceneCard'));

/* domofon */
let bellT;
function bell(){if(callOn())return;(innerWidth<=620?document.body:svg.closest('.sceneCard')).appendChild($('call'));svg.classList.add('visit');look(8,12000);$('callT').textContent='Kuryer qapıdadır';$('call').classList.add('on');toast('🔔','Qapı zəngi: kuryer');tickCam();clearTimeout(bellT);bellT=setTimeout(()=>hang('📵','Zəng cavabsız qaldı'),20000);
 if(innerWidth<=1040)svg.closest('.sceneCard').scrollIntoView({behavior:'smooth',block:'start'})}
function hang(i,t,ms=900){clearTimeout(bellT);clearInterval(talk);$('call').classList.remove('on');setTimeout(()=>svg.classList.remove('visit'),ms);if(t)toast(i,t)}
let talk;$('call').onclick=e=>{const b=e.target.closest('[data-call]');if(!b)return;const k=b.dataset.call;
 if(k==='open'){S.locked=false;clearSc();openDoor();render();hang('🔓','Qapı telefondan açıldı',2200);setTimeout(()=>{S.locked=true;render()},6000)}
 if(k==='no')hang('🚫','Zəng rədd edildi');
 if(k==='talk'){clearTimeout(bellT);clearInterval(talk);let s=0;const f=()=>{$('callT').textContent='Danışıq 00:'+pad(s++);if(s>30)hang('📞','Danışıq bitdi')};f();talk=setInterval(f,1000)}};

/* dövr */
function drawAll(){if(open()){$('ccClock').textContent=stamp();cfs.forEach((b,i)=>{if(b.hidden)return;const cv=b.firstChild,d=Math.min(2,devicePixelRatio||1),w=Math.round(b.clientWidth*d),h=Math.round(b.clientHeight*d);if(!w||!h)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}paint(cv,i)})}
 if(pipOn()){paint($('pipCv'),pipI);$('pipN').textContent='Kamera '+(pipI+1)+': '+CAMS[pipI].n}
 if(callOn())paint($('callCv'),1)}
async function tickCam(){if(!(open()||pipOn()||callOn()))return;await grab();drawAll()}
setInterval(tickCam,1000);addEventListener('resize',()=>open()&&drawAll());
/* səhnə görünəndə üzən düymələr panelin üstünü örtməsin */
const at=(el,c)=>new IntersectionObserver(e=>document.body.classList.toggle(c,e[0].isIntersecting&&e[0].intersectionRatio>.25),{threshold:[0,.25,.5]}).observe(el);
at(document.querySelector('.stage'),'atStage');at(svg.closest('.sceneCard'),'atScene');
window.VILLA.go=go;

/* ---------- yan menyu ---------- */
const V=window.VILLA,test=k=>document.querySelector(`[data-test=${k}]`).click();
const RAIL=[['cams','i-cam','Kameralar',()=>S.cam?'8 kamera':'Sönük',()=>S.cam,()=>openCC()],
 ['guard','i-shield','Mühafizə rejimi',()=>S.alarm?'Aktivdir':'Sönük',()=>S.alarm,()=>{const on=!S.alarm;S.alarm=on;if(on){S.locked=true;S.cam=true}toast(on?'🛡️':'🔓',on?'Mühafizə aktivdir: qapı kilidli, kameralar yazır':'Mühafizə söndürüldü');render()}],
 ['thief','i-bell','Oğru rejimi',()=>svg.classList.contains('intrude')?'Həyəcan!':'Sınaqdan keçir',()=>svg.classList.contains('intrude'),()=>{if(!S.alarm||!S.cam){S.alarm=true;S.cam=true;S.locked=true;render()}test('motion')}],
 ['gas','i-cloud','Qaz xətti',()=>S.gas?'Açıqdır':'Bağlıdır',()=>S.gas,()=>act('gas')],
 ['water','i-drop','Su xətti',()=>S.water?'Açıqdır':'Bağlıdır',()=>S.water,()=>act('water')],
 ['ac','i-snow','Kondisioner',()=>S.ac?'İşləyir':'Sönük',()=>S.ac,()=>act('ac')],
 ['party','i-party','Parti rejimi',()=>S.party?'Davam edir':'Sönük',()=>S.party,()=>V.runScene('party')],
 ['bell','i-intercom','Domofon',()=>callOn()?'Zəng var':'Kuryer gəlsin',()=>callOn(),()=>bell()]];
RAIL.forEach(r=>{const b=document.createElement('button');b.type='button';b.dataset.r=r[0];b.innerHTML=`<svg class="ico"><use href="#${r[1]}"/></svg><span><b>${r[2]}</b><i></i></span>`;b.onclick=()=>{V.hold(45000);r[5]();rail()};$('rail').appendChild(b);r.el=b});
const rail=()=>RAIL.forEach(r=>{const on=!!r[4]();r.el.classList.toggle('on',on);r.el.setAttribute('aria-pressed',on);const t=r[3](),i=r.el.querySelector('i');if(i.textContent!==t)i.textContent=t});
rail();setInterval(rail,300);
})();
