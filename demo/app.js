(()=>{
'use strict';
const {ROOMS}=SCENE,$=i=>document.getElementById(i),Q=(s,r=document)=>[...r.querySelectorAll(s)];
const CFG=window.SS_CONFIG||{},WA=CFG.WA||'994509999697',calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ico=i=>`<svg class="ico" aria-hidden="true"><use href="#i-${i}"/></svg>`,pad=n=>String(n).padStart(2,'0'),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const svg=$('scene');svg.innerHTML=SCENE.svg;
const RK=Object.keys(ROOMS),LIV=RK.filter(k=>k!=='garage');

/* ============ vəziyyət ============ */
const S={R:{},pres:true,home:false,busy:false,tv:false,fire:false,music:false,coffee:false,pc:false,clim:true,mode:'auto',target:22,floor:false,
 facade:false,facC:'#FFC66E',garden:false,pool:false,poolheat:false,party:false,irrig:false,gate:false,garage:false,ev:true,car:false,
 alarm:true,cam:true,lock:true,gas:true,water:true,rain:false,outage:false,robot:false,live:true,play:true,speed:1};
RK.forEach(k=>S.R[k]={l:0,lv:1,c:'#FFCF87',bl:false,cur:0,auto:false});
const RULES=[
 ['pres','walk','İşıq insanı izləsin','Otağa girəndə yanır, çıxanda sönür',1],
 ['dusk','sun','Gün batanda həyət işıqlansın','Fasad, bağ və hovuz işığı yanır',1],
 ['night','moon','23:30-da gecə rejimi','İşıqlar sönür, pərdələr enir, mühafizə qoşulur',1],
 ['morn','blinds','07:00-da pərdələr qalxsın','Mətbəxdə qəhvə maşını işə düşür',1],
 ['leave','out','Evdən çıxanda hər şey sönsün','İşıq, su, qaz bağlanır, tozsoran işə düşür',1],
 ['water','sprink','20:00-da bağ suvarılsın','20 dəqiqə, yağış yağırsa buraxılır',1],
 ['solar','plug','Avtomobil günəşlə şarj olsun','Yalnız artıq enerji olanda',0]];
const A={};RULES.forEach(x=>A[x[0]]=!!x[4]);S.pres=A.pres;
let T=18*60+20,dayF=1,out=14,inT=20.4,poolT=23,bat=64,solar=0,use=.5,grid=0,made=0,sec='ev',room='living',shot='wide',follow=false,drag=false;
const HU=Array(72).fill(.5),HP=Array(72).fill(0),LOG=[],USED=new Set();
const now=()=>{const m=Math.floor(T);return pad(m/60|0)+':'+pad(m%60)};

/* ============ bildiriş və jurnal ============ */
function log(i,t,k=''){LOG.unshift({t:now(),i,x:t,k});if(LOG.length>60)LOG.pop();dirty()}
function say(i,t,k=''){log(i,t,k);const d=document.createElement('div');d.className='toast '+k;d.innerHTML=ico(i)+'<span></span>';d.lastChild.textContent=t;const b=$('toasts');b.prepend(d);while(b.children.length>2)b.lastChild.remove();setTimeout(()=>{d.classList.add('go');setTimeout(()=>d.remove(),300)},3600)}

/* ============ fiqurlar ============ */
const J=g=>{const o={g};Q('[data-j]',g).forEach(e=>o[e.dataset.j]=e);return o},set=(e,v)=>e.setAttribute('transform',v);
const mk=(id,sp)=>Object.assign(J($(id)),{id,x:1900,y:698,dir:-1,ph:0,sp,pose:'stand',mv:0,on:false,tok:0,wave:0});
const me=mk('me',150),cour=mk('cour',135),thief=mk('thief',92),dog=mk('dog',170);
const FY=694,UY=514,ST=[1146,FY],SB=[1006,UY];
const show=(a,v)=>{a.on=v;a.g.style.display=v?'':'none'};
const roomAt=(x,y)=>LIV.find(k=>{const o=ROOMS[k];return x>=o.x-8&&x<o.x+o.w+4&&y>o.y&&y<=o.y+o.h+2})||(x>1238&&x<1446?'garage':null);
const wait=ms=>new Promise(r=>setTimeout(r,ms/S.speed));
/* düz xətt üzrə yerimə; yeni əmr köhnəni dayandırır */
function step(a,x,y){return new Promise(res=>{const k=a.tok;a.pose='walk';a.to=[x,y,ok=>{a.to=null;a.pose='stand';res(ok&&k===a.tok)}]})}
async function go(a,fl,x){a.tok++;const k=a.tok;if(a.to)a.to[2](false);await 0;if(k!==a.tok)return false;
 const up=a.y<600,ok=()=>k===a.tok;
 if(!!fl!==up){const s=up?[SB,ST]:[ST,SB];if(!await step(a,s[0][0],s[0][1])||!ok())return false;if(!await step(a,s[1][0],s[1][1])||!ok())return false}
 return await step(a,x,fl?UY:a.x>1180&&x>1180?698:FY)&&ok()}
const SPOT={kitchen:[0,590,-1],living:[0,912,-1],hall:[0,1096,1],bedroom:[1,600,-1],bath:[1,770,1],office:[1,880,1],landing:[1,1066,1]};
async function toRoom(k){const s=SPOT[k];if(!s||!S.home)return false;wake();if(!await go(me,s[0],s[1]))return false;me.dir=s[2];
 if(k==='living'){me.x=916;me.pose='sit';me.sy=-24}if(k==='office'){me.pose='sit';me.sy=-24;me.type=true;S.pc=true}
 if(k==='bedroom'&&(dayF<.3)){me.x=505;me.pose='bed';$('duv').style.display=''}
 if(k==='kitchen'){me.type=true;S.coffee=true;setTimeout(()=>{S.coffee=false;dirty()},7000)}
 dirty();return true}
function wake(){me.type=false;S.pc=false;if(me.pose==='bed'){$('duv').style.display='none';me.x=600}me.sy=0}
const rot=(e,a,b='')=>set(e,`${b}rotate(${a.toFixed(1)})`);
function pose(a,dt){if(!a.on)return;let w=false;
 if(a.to){const[tx,ty,cb]=a.to,dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy),v=a.sp*(a.run||1)*S.speed*dt;if(Math.abs(dx)>1)a.dir=dx>0?1:-1;if(d<=v){a.x=tx;a.y=ty;cb(true)}else{a.x+=dx/d*v;a.y+=dy/d*v;a.ph+=v*.082;w=true}}
 a.mv+=((w?1:0)-a.mv)*Math.min(1,dt*10);const m=a.mv,s=Math.sin(a.ph),c=Math.cos(a.ph),t=performance.now()/1000;
 const sit=a.pose==='sit',bed=a.pose==='bed',run=a.run>1?1.35:1;
 if(bed){set(a.g,`translate(527 ${(478+Math.sin(t*1.6)*.6).toFixed(1)}) rotate(-90)`);set(a.flip,'scale(1 1)');set(a.hip,'translate(0 0)');['nh','fh','ns','fs','tor','head'].forEach(k=>rot(a[k],0));rot(a.nk,0,'translate(0 26) ');rot(a.fk,0,'translate(0 26) ');rot(a.ne,0,'translate(0 17) ');rot(a.fe,0,'translate(0 17) ');return}
 const hy=sit?-26:-52+Math.abs(c)*2.2*m;set(a.g,`translate(${a.x.toFixed(1)} ${a.y.toFixed(1)})`);set(a.flip,`scale(${a.dir} 1)`);set(a.hip,`translate(0 ${hy.toFixed(1)})`);
 const H=(e,k,sn,cs)=>{const h=sit?-84:-27*run*sn*m,kn=sit?84:(6+44*run*Math.max(0,cs))*m;rot(e,h);rot(k,kn,'translate(0 26) ')};
 H(a.nh,a.nk,s,c);H(a.fh,a.fk,-s,-c);
 const br=Math.sin(t*2)*1.2;rot(a.tor,sit?-3:5*m*run);
 const ty=a.type?-62+Math.sin(t*16)*4:0,ty2=a.type?-62-Math.sin(t*16)*4:0;
 rot(a.ns,a.wave>0?-150+Math.sin(t*12)*18:ty||(sit?-38:28*run*s*m+br));rot(a.ne,a.type?-26:sit?-52:-(12+16*Math.max(0,-s))*m-6,'translate(0 17) ');
 rot(a.fs,ty2||(sit?-30:-28*run*s*m-br));rot(a.fe,a.type?-26:sit?-50:-(12+16*Math.max(0,s))*m-6,'translate(0 17) ');
 rot(a.head,sit&&!a.type?-4+br:br*.6);if(a.wave>0)a.wave-=dt}
function dogPose(dt){const a=dog;if(!a.on)return;const t=performance.now()/1000;let tx=a.x,ty=a.y;
 if(S.home&&me.on&&!a.lock){if((me.y<600)===(a.y<600)&&me.x<1172){const d=me.x-a.x;if(Math.abs(d)>74)tx=me.x-Math.sign(d)*56}else if(me.y<600&&a.y>600){if(Math.abs(a.x-ST[0])<4&&Math.abs(a.y-FY)<2||a.st===1){a.st=1;tx=SB[0];ty=SB[1]}else tx=ST[0]}else if(me.y>600&&a.y<600){if(Math.abs(a.x-SB[0])<4&&Math.abs(a.y-UY)<2||a.st===2){a.st=2;tx=ST[0];ty=ST[1]}else tx=SB[0]}}
 else if(!S.home)tx=a.wt||1080;
 const dx=tx-a.x,dy=ty-a.y,d=Math.hypot(dx,dy),v=a.sp*S.speed*dt;let w=false;if(d>3){if(Math.abs(dx)>1)a.dir=dx>0?1:-1;const q=Math.min(1,v/d);a.x+=dx*q;a.y+=dy*q;a.ph+=v*.13;w=true}else if(a.st){a.st=0;a.y=a.y<600?UY:FY}
 a.mv+=((w?1:0)-a.mv)*Math.min(1,dt*9);const m=a.mv,s=Math.sin(a.ph)*32*m,joy=a.joy>0;if(joy)a.joy-=dt;
 set(a.g,`translate(${a.x.toFixed(1)} ${(a.y-(joy?Math.abs(Math.sin(t*9))*14:0)).toFixed(1)})`);set(a.flip,`scale(${a.dir} 1)`);
 const sitD=!w&&!joy,leg=(e,x,r)=>set(e,`translate(${x} -14) rotate(${r.toFixed(1)})`);leg(a.b1,-13,s);leg(a.b2,-11,-s);leg(a.b3,11,-s);leg(a.b4,13,s);
 set(a.body,`translate(0 ${(w?Math.abs(Math.sin(a.ph))*-1.5:0).toFixed(1)})`);set(a.tail,`translate(-18 -26) rotate(${(Math.sin(t*(joy?26:sitD?5:12))*(joy?28:12)).toFixed(1)})`);rot(a.hd,sitD?Math.sin(t*1.3)*5:0)}

/* maşın */
const car={g:$('car'),x:1960,v:0,to:null,w:Q('[data-w]',$('car'))};
const drive=(x,sp=300)=>new Promise(r=>{car.to=[x,sp,r];svg.classList.add('drv')});
function carStep(dt){if(car.to){const[x,sp,r]=car.to,d=x-car.x,lim=Math.min(sp,60+Math.abs(d)*1.5);car.v+=(lim-car.v)*Math.min(1,dt*3);svg.classList.toggle('brk',Math.abs(d)<130);const v=car.v*S.speed*dt;if(Math.abs(d)<=v||Math.abs(d)<.5){car.x=x;car.to=null;car.v=0;r()}else car.x+=Math.sign(d)*v}
 set(car.g,`translate(${car.x.toFixed(1)} 698)`);car.w.forEach(e=>set(e,`rotate(${(car.x*3.58%360).toFixed(1)})`))}
const doorO=v=>svg.classList.toggle('doorO',v);

/* ============ giriş və çıxış ============ */
let run=0;const live=k=>k===run;
async function arrive(first){if(S.busy||S.home)return;S.busy=true;run++;S.tk=0;dirty();if(!first)toSec('ev');setShot('');follow='car';
 car.x=Math.max(car.x,1900);svg.classList.remove('hide-car');say('car','Avtomobil tanındı, darvaza açılır');S.gate=true;paint();
 if(dayF<.4||dusk){S.garden=true;S.facade=true}
 await wait(500);const d=drive(1340,310);await wait(900);S.garage=true;S.R.garage.l=1;paint();await d;
 svg.classList.remove('drv','brk');S.car=true;S.gate=false;paint();$('cardrv').style.display='none';
 me.x=1264;me.y=698;me.dir=-1;wake();me.pose='stand';show(me,true);follow='me';await wait(350);S.garage=false;paint();
 me.tok++;await step(me,1216,698);say('finger','Barmaq izi tanındı, qapı açıldı','ok');S.lock=false;S.alarm=false;doorO(true);paint();await wait(420);
 S.home=true;dog.wt=0;dog.x=1060;dog.joy=2.6;dog.lock=true;S.R.garage.l=0;me.tok++;await step(me,1160,698);await step(me,1112,FY);doorO(false);await wait(350);S.lock=true;me.wave=0;
 S.water=S.gas=true;S.clim=true;S.target=22;S.robot=false;LIV.forEach(k=>S.R[k].bl=false);paint();await wait(900);dog.lock=false;
 say('home','Xoş gəldiniz! Ev 22°-yə qızır');S.busy=false;S.music=true;paint();await toRoom('living');S.tv=true;S.music=false;if(dayF<.4)S.fire=true;paint();follow=false;setShot('wide');next(16000)}
async function leave(){if(S.busy||!S.home)return;S.busy=true;run++;toSec('ev');setShot('');follow='me';S.party=false;paint();say('out','Evdən çıxırsınız');
 await go(me,0,1130);wake();dog.lock=true;
 if(A.leave){S.tv=S.music=S.fire=S.pc=S.coffee=S.floor=false;LIV.forEach((k,i)=>setTimeout(()=>{if(k!=='hall')S.R[k].l=0;S.R[k].bl=true;paint()},i*130));S.target=17;S.water=S.gas=S.irrig=S.pool=S.poolheat=false}
 paint();S.lock=false;doorO(true);await wait(500);me.tok++;await step(me,1172,698);S.home=false;dog.lock=false;dog.wt=1120;await step(me,1212,698);doorO(false);await wait(420);S.lock=true;S.R.hall.l=0;S.R.garage.l=1;S.garage=true;paint();
 await step(me,1268,698);await wait(250);show(me,false);$('cardrv').style.display='';S.car=false;follow='car';svg.classList.add('drv');S.gate=true;paint();await wait(1300);
 await drive(1610,250);S.garage=false;S.R.garage.l=0;paint();await drive(1960,340);S.gate=false;svg.classList.remove('drv','brk');S.alarm=true;S.cam=true;if(A.leave){S.robot=true;if(dayF<.4){S.facade=false}}paint();
 say('shield','Ev boşdur: mühafizə və kameralar aktivdir','ok');follow=false;setShot('wide');S.busy=false;dirty()}

/* özü yaşayan ev: saata uyğun otaq seçir */
let nt=0;function next(ms){clearTimeout(nt);nt=setTimeout(async()=>{if(S.live&&S.home&&!S.busy&&!document.hidden&&!thief.on){const h=T/60,o=h<6||h>=23.5?['bedroom']:h<9?['kitchen','bath','kitchen']:h<17?['office','kitchen','office','landing']:h<20?['kitchen','living','office']:['living','kitchen','living','bath'];
 const c=roomAt(me.x,me.y),l=o.filter(k=>k!==c),k=l[Math.random()*l.length|0];if(k){await toRoom(k)}}next(13000+Math.random()*7000)},ms)}

/* ============ əmrlər ============ */
const NM={tv:'Televizor',fire:'Kamin',music:'Musiqi',clim:'Kondisioner',floor:'İsti döşəmə',facade:'Fasad işığı',garden:'Bağ işığı',pool:'Hovuz işığı',poolheat:'Hovuz isitməsi',gate:'Darvaza',garage:'Qaraj qapısı',ev:'Avtomobil şarjı',robot:'Tozsoran',irrig:'Suvarma',cam:'Kameralar',alarm:'Mühafizə',lock:'Qapı kilidi',gas:'Qaz klapanı',water:'Su klapanı',coffee:'Qəhvə maşını'};
const NI={tv:'tv',fire:'fire',music:'music',clim:'thermo',floor:'steam',facade:'home',garden:'lamp',pool:'pool',poolheat:'steam',gate:'gate',garage:'garage',ev:'plug',robot:'robot',irrig:'sprink',cam:'cam',alarm:'shield',lock:'key',gas:'cloud',water:'drop',coffee:'cup'};
const VB={gate:['açıldı','bağlandı'],garage:['açıldı','bağlandı'],lock:['bağlandı','açıldı'],gas:['açıldı','bağlandı'],water:['açıldı','bağlandı'],alarm:['qoşuldu','söndürüldü'],irrig:['başladı','dayandı']};
function tog(k){S[k]=!S[k];USED.add(k);
 if(k==='irrig'&&S.irrig){if(S.rain){S.irrig=false;say('rain','Yağış yağır, suvarma lazım deyil');return paint()}S.water=true}
 if(k==='water'&&!S.water)S.irrig=false;if(k==='water'||k==='gas')svg.classList.remove(k==='gas'?'gasOn':'leakOn');
 if(k==='lock'){doorO(!S.lock);if(!S.lock)setTimeout(()=>{if(!S.lock&&!S.busy){doorO(false);S.lock=true;log('key','Qapı özü kilidləndi');paint()}},4000)}
 if(k==='alarm'||k==='cam')say(NI[k],`${NM[k]} ${(VB[k]||['yandı','söndü'])[S[k]?0:1]}`);else log(NI[k],`${NM[k]} ${(VB[k]||['yandı','söndü'])[S[k]?0:1]}`);
 paint()}
function light(k,v){const o=S.R[k];o.l=v===undefined?(o.l?0:1):v;o.auto=false;o.man=performance.now();USED.add('light');log('bulb',`${ROOMS[k].n}: işıq ${o.l?'yandı':'söndü'}`);paint()}
const seq=(l,g=160)=>l.forEach((f,i)=>setTimeout(()=>{f();paint()},i*g));
const SC={
 morning:['sun','Səhər',()=>{T=7*60+5;seq([()=>LIV.forEach(k=>S.R[k].bl=false),()=>{S.alarm=false;S.garden=S.facade=S.pool=false},()=>{S.target=22;S.coffee=true},()=>S.music=true]);S.home&&toRoom('kitchen');say('sun','Sabahınız xeyir, qəhvə hazırlanır')}],
 movie:['film','Kino',()=>{seq([()=>['living','hall'].forEach(k=>S.R[k].bl=true),()=>LIV.forEach(k=>S.R[k].l=0),()=>{S.R.living.l=1;S.R.living.lv=.22;S.R.living.c='#B07BFF';S.R.living.man=performance.now()},()=>{S.tv=true;S.music=false},()=>S.fire=true]);S.home&&toRoom('living');say('film','Kino rejimi: işıq zəiflədi, pərdə endi')}],
 dinner:['cup','Şam',()=>{seq([()=>{S.R.kitchen.l=1;S.R.kitchen.lv=.75;S.R.kitchen.c='#FFB45E'},()=>{S.R.living.l=1;S.R.living.lv=.5;S.R.living.c='#FFB45E'},()=>S.music=true,()=>S.fire=true]);S.home&&toRoom('kitchen');say('cup','Şam rejimi: isti işıq və musiqi')}],
 party:['party','Məclis',()=>{S.party=!S.party;if(S.party){seq([()=>{S.pool=S.garden=S.facade=true},()=>['living','kitchen','hall'].forEach(k=>{S.R[k].l=1;S.R[k].lv=1;S.R[k].man=performance.now()}),()=>S.music=true]);say('party','Məclis rejimi: rəngli işıqlar və musiqi')}else{S.music=false;['living','kitchen','hall'].forEach(k=>S.R[k].c='#FFCF87');say('party','Məclis bitdi')}}],
 night:['moon','Gecə',()=>{S.party=false;seq([()=>{S.tv=S.music=S.fire=false},()=>LIV.forEach(k=>{S.R[k].bl=true;if(k!=='bedroom')S.R[k].l=0}),()=>{S.pool=S.facade=false;S.garden=true},()=>{S.target=20;S.lock=true;S.alarm=true}]);S.home&&toRoom('bedroom').then(o=>o&&setTimeout(()=>{S.R.bedroom.l=0;paint()},1200));say('moon','Gecə rejimi: perimetr mühafizədədir')}],
 eco:['leaf','Qənaət',()=>{seq([()=>LIV.forEach(k=>{S.R[k].lv=.55}),()=>{S.target=dayF>.3&&out>22?25:20;S.floor=S.poolheat=S.pool=false},()=>{S.fire=S.tv=false}]);say('leaf','Qənaət rejimi: sərfiyyat azaldıldı')}]};
let lastSc='';function scene(k){lastSc=k;USED.add('scene');if(k!=='movie'&&k!=='dinner')['living','kitchen'].forEach(r=>{S.R[r].c='#FFCF87';S.R[r].lv=1});SC[k][2]();next(20000);paint()}

/* sınaqlar */
const TS={
 leak:()=>{setShot('bath');S.water=true;S.irrig=false;svg.classList.add('leakOn');say('drop','Hamamda su sızması aşkarlandı','bad');setTimeout(()=>{S.water=false;paint();say('check','Su klapanı bağlandı, bildiriş göndərildi','ok')},2300);setTimeout(()=>{svg.classList.remove('leakOn');shot==='bath'&&setShot('wide')},5600)},
 gas:()=>{setShot('kitchen');S.gas=true;svg.classList.add('gasOn');say('cloud','Mətbəxdə qaz qoxusu aşkarlandı','bad');setTimeout(()=>{S.gas=false;paint();say('check','Qaz klapanı bağlandı, havalandırma işə düşdü','ok')},2300);setTimeout(()=>{svg.classList.remove('gasOn');shot==='kitchen'&&setShot('wide')},5600)},
 thief:async()=>{if(thief.on)return;setShot('gate');thief.x=1860;thief.y=698;thief.run=1;show(thief,true);thief.tok++;await step(thief,1716,698);const d=$('det');d.style.display='';svg.classList.add('alertOn');S.garden=true;paint();
  if(S.alarm){svg.classList.add('breach');say('bell','Darvazada yad şəxs: sirena işə düşdü','bad');await wait(1500);say('phone','Mühafizəyə və sizə bildiriş göndərildi');thief.run=2.6;d.style.display='none';await step(thief,1960,698)}
  else{say('cam','Darvazada yad şəxs görüntüləndi','bad');await wait(2200);d.style.display='none';thief.run=1;await step(thief,1960,698)}
  show(thief,false);svg.classList.remove('alertOn');setTimeout(()=>{svg.classList.remove('breach');shot==='gate'&&setShot('wide')},1200)},
 bell:async()=>{if(cour.on)return;setShot('door');cour.x=1480;cour.y=698;cour.run=1;show(cour,true);cour.tok++;await step(cour,1222,698);svg.classList.add('bell');say('bell','Qapı zəngi: kuryer gəlib');openCall()},
 rain:()=>{S.rain=!S.rain;if(S.rain&&S.irrig)S.irrig=false;say('rain',S.rain?'Yağış başladı, suvarma dayandırıldı':'Yağış kəsdi');paint()},
 outage:()=>{S.outage=!S.outage;say('bolt',S.outage?'Şəbəkə kəsildi, ev batareyadan işləyir':'Şəbəkə bərpa olundu',S.outage?'bad':'ok');paint()}};
/* domofon */
let callT,talk;function openCall(){$('callT').textContent='Kuryer qapıdadır';$('call').hidden=false;grab().then(()=>cam($('callCv'),1));callT=setTimeout(()=>endCall('Zəng cavabsız qaldı'),18000)}
async function endCall(t,open){clearTimeout(callT);clearInterval(talk);$('call').hidden=true;svg.classList.remove('bell');if(t)say(open?'key':'phone',t,open?'ok':'');if(open){S.lock=false;doorO(true);paint();await wait(1900);cour.extra&&0;doorO(false);S.lock=true;paint()}
 await step(cour,1500,698);show(cour,false);if(shot==='door')setShot('wide')}
$('call').onclick=e=>{const b=e.target.closest('[data-call]');if(!b)return;const k=b.dataset.call;if(k==='open')endCall('Qapı telefondan açıldı',true);if(k==='no')endCall('Zəng rədd edildi');if(k==='talk'){clearTimeout(callT);clearInterval(talk);let s=0;const f=()=>{$('callT').textContent='Danışıq 00:'+pad(s++);if(s>30)endCall('Danışıq bitdi')};f();talk=setInterval(f,1000)}};

/* ============ kadrlar ============ */
const SHOTS={wide:['Ev'],yard:['Hovuz',40,540,480,290],kitchen:['Mətbəx',440,528,260,180],living:['Qonaq',690,528,300,180],bedroom:['Yataq',400,348,276,180],bath:['Hamam',650,348,176,180],office:['Kabinet',796,348,200,180],hall:['Giriş',980,348,200,352],door:['Qapı',1080,540,220,170],garage:['Qaraj',1210,540,270,170],gate:['Darvaza',1440,540,340,180]};
let vb=[1480,480,400,240],stg=$('stage');
function want(){const r=stg.getBoundingClientRect(),a=Math.max(.6,r.width/Math.max(1,r.height));let x,y,w,h;
 if(follow){const o=follow==='car'?{x:car.x-10,y:698}:me;w=a>1.2?620:470;h=w/a;x=o.x-w/2;y=o.y-h*.72}
 else if(!SHOTS[shot]||shot==='wide'){w=clamp(a*690,r.width<700?1090:1270,1790);h=w/a;x=(w<1200?905:w<1500?900:862)-w/2;y=706-h*.82}
 else{[,x,y,w,h]=SHOTS[shot];if(w/h<a){const n=h*a;x-=(n-w)/2;w=n}else{const n=w/a;y-=(n-h)*.55;h=n}}
 x=clamp(x,-400,2000-w);y=clamp(y,-400,1500-h);return[x,y,w,h]}
function setShot(k){shot=k;follow=false;Q('#shots [data-shot]').forEach(b=>{const o=b.dataset.shot===k;b.classList.toggle('on',o);b.setAttribute('aria-pressed',o);if(o&&b.parentNode.scrollWidth>b.parentNode.clientWidth)b.parentNode.scrollBy({left:b.getBoundingClientRect().left-b.parentNode.getBoundingClientRect().left-90,behavior:'smooth'})})}
$('shots').innerHTML=Object.entries(SHOTS).map(([k,o])=>`<button type="button" data-shot="${k}">${o[0]}</button>`).join('')+`<button type="button" data-follow>${ico('eye')}Adamı izlə</button>`;
$('shots').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.shot){setShot(b.dataset.shot);if(ROOMS[b.dataset.shot]){room=b.dataset.shot;dirty()}}else if(S.home||me.on){setShot('');follow='me'}else say('out','Evdə heç kim yoxdur')};

/* ============ görünüş ============ */
const DAY={win:'#BFE3FF',city:'#A9C4DE',hill:'#9CC7A6',hill2:'#7DB48A',trunk:'#8A6242',leaf:'#4E9A5E',leaf2:'#6BB377',wall:'#FBF8F1',slab:'#D9D4C8',gate:'#4A5468',grass:'#6BB35E',grass2:'#8CCB74',e1:'#A97F56',e2:'#6B4A30',stone:'#C9A27A',road:'#8A92A0',glass:'#CFE6FF'},
 NGT={win:'#1B2C5C',city:'#101B40',hill:'#152847',hill2:'#11223A',trunk:'#2B2530',leaf:'#14363A',leaf2:'#1B4646',wall:'#5A6484',slab:'#3C4565',gate:'#262F48',grass:'#1C4038',grass2:'#285548',e1:'#2B2433',e2:'#120F1C',stone:'#3E3644',road:'#2A3148',glass:'#2A3A66'};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),PAL=Object.keys(DAY).map(k=>[k,hx(DAY[k]),hx(NGT[k])]);
let dusk=0,lastF=-1;const DK={},GW={},BL={};Q('[data-dk]').forEach(e=>DK[e.dataset.dk]=e);Q('[data-gw]').forEach(e=>GW[e.dataset.gw]=e);
function sky(){const h=T/60,q=(h-6.4)/13,s=q>0&&q<1?Math.sin(Math.PI*q):0;dayF=clamp(s*2.1,0,1);dusk=Math.max(clamp(Math.min(h-16.2,(20.5-h)/1.1),0,1),clamp(Math.min(h-5.3,(8.6-h)),0,1));const rn=S.rain?.55:1;
 $('skD').setAttribute('opacity',(dayF*(S.rain?.7:1)).toFixed(3));$('skS').setAttribute('opacity',(dusk*rn).toFixed(3));$('stars').setAttribute('opacity',(clamp(1-dayF*1.6-dusk*.8,0,1)*rn).toFixed(2));
 set($('sun'),`translate(${(-40+q*1700).toFixed(1)} ${(600-s*460).toFixed(1)})`);$('sun').setAttribute('opacity',s>0?(S.rain?.25:1):0);
 const n=((h+24-19.4)%24)/11,z=n>0&&n<1?Math.sin(Math.PI*n):0;set($('moon'),`translate(${(60+n*1560).toFixed(1)} ${(560-z*430).toFixed(1)})`);$('moon').setAttribute('opacity',z>0?(1-dayF)*rn:0);
 $('clouds').setAttribute('opacity',(.12+dayF*.75+(S.rain?.15:0)).toFixed(2));$('cityW').setAttribute('opacity',clamp(1-dayF*1.4,0,1).toFixed(2));$('poolD').setAttribute('opacity',((1-dayF)*.62*(S.pool?.35:1)).toFixed(2));
 const f=clamp(dayF*1.15+dusk*.2,0,1);if(Math.abs(f-lastF)>.008){lastF=f;PAL.forEach(([k,d,g])=>svg.style.setProperty('--'+k,`rgb(${d.map((v,i)=>Math.round(g[i]+(v-g[i])*f)).join(',')})`))}
 const nv=.42+.58*f;[me,cour,thief,dog].forEach(a=>{const o=a.x>1182&&!(a.x>1240&&a.x<1444);a.g.style.filter=o&&nv<.97?`brightness(${clamp(nv+(S.garden?.18:0),0,1).toFixed(2)})`:''});
 car.g.style.filter=car.x>1370&&nv<.97?`brightness(${clamp(nv+.1,0,1).toFixed(2)})`:'';$('beam').setAttribute('opacity',svg.classList.contains('drv')?(.12+.88*(1-f)).toFixed(2):0);
 document.body.classList.toggle('night',dayF<.32);svg.classList.toggle('sunOn',dayF>.5&&!S.rain);
 solar=8.4*Math.pow(s,1.15)*(S.rain?.2:1);out=9+7*Math.sin(Math.PI*(h-8.5)/13)*(h>8.5&&h<21.5?1:0)-(h<=8.5||h>=21.5?2:0)-(S.rain?3:0)}
function lamps(dt){const pr=roomAt(me.x,me.y),dark=dayF<.55;
 if(S.pres&&me.on&&S.home||S.pres&&me.on&&S.busy)LIV.forEach(k=>{const o=S.R[k];if(o.man&&performance.now()-o.man<9000)return;if(k===pr&&(dark||o.bl)&&me.pose!=='bed'){o.t=0;if(!o.l){o.l=1;o.auto=true;log('walk',`Hərəkət: ${ROOMS[k].n}, işıq yandı`);paint()}}else if(o.auto&&o.l){o.t=(o.t||0)+dt;if(o.t>1.3||me.pose==='bed'){o.l=0;o.auto=false;paint()}}});
 RK.forEach((k,i)=>{const o=S.R[k];if(S.party&&(k==='living'||k==='kitchen'||k==='hall')){const c=['#FF5C8A','#5C8DFF','#35E0D8','#FFC23C','#B07BFF'][(performance.now()/650+i|0)%5];if(c!==o.pc){o.pc=c;svg.style.setProperty('--c-'+k,c)}}else if(o.pc!==o.c){o.pc=o.c;svg.style.setProperty('--c-'+k,o.c)}
  const g=o.l*o.lv;o.cur+=(g-o.cur)*Math.min(1,dt*6);const am=(dayF*1.2+dusk*.2)*(o.bl?.34:1),tv=k==='living'&&(S.tv||S.fire)?.18:0;
  const a=clamp(.8*(1-clamp(am,0,1))*(1-clamp(o.cur*.96+tv,0,1)),0,.8).toFixed(3);if(a!==o.a){o.a=a;DK[k].setAttribute('opacity',a)}const w=(o.cur*(.16+.62*(1-clamp(am,0,1)))).toFixed(3);if(w!==o.w){o.w=w;GW[k].setAttribute('opacity',w)}})}
function paint(){const c=svg.classList,F={tvOn:S.tv,fireOn:S.fire,musicOn:S.music,acOn:S.clim&&!S.floor,heatOn:S.floor,facadeOn:S.facade,gardenOn:S.garden,poolOn:S.pool,poolHeat:S.poolheat,party:S.party,irrigOn:S.irrig,gateO:S.gate,garageO:S.garage,unlocked:!S.lock,alarmOn:S.alarm,camOn:S.cam,rainOn:S.rain,outage:S.outage,cofOn:S.coffee,pcOn:S.pc,evOn:S.car&&S.ev};for(const k in F)c.toggle(k,!!F[k]);
 svg.style.setProperty('--fac',S.facC);svg.style.setProperty('--acc',S.target>inT?'#FF9A5C':'#5CC8FF');
 Q('[data-bl]',svg).forEach(e=>e.classList.toggle('dn',S.R[e.dataset.bl].bl));Q('[data-b]',svg).forEach(e=>e.classList.toggle('on',S.R[e.dataset.b].l>0));dirty()}

/* ============ bölmələr ============ */
let need=true;const dirty=()=>{need=true};
const sw=(k,o,l)=>`<button type="button" class="sw${o?' on':''}" role="switch" aria-checked="${!!o}" aria-label="${l}" data-a="${k}"><i></i></button>`;
const row=(k,sub,o=S[k])=>`<div class="row${o?' on':''}"><span class="ri">${ico(NI[k])}</span><div><b>${NM[k]}</b><small>${sub}</small></div>${sw('t:'+k,o,NM[k])}</div>`;
const h2=(t,x='')=>`<div class="ph"><h2>${t}</h2>${x}</div>`,h3=t=>`<h3>${t}</h3>`,lit=()=>RK.filter(k=>S.R[k].l).length;
const tile=(k,sub)=>`<button type="button" class="tile${S[k]?' on':''}" aria-pressed="${!!S[k]}" data-a="t:${k}">${ico(NI[k])}<b>${NM[k]}</b><small>${sub||(S[k]?'Yanır':'Sönük')}</small></button>`;
const COLS=[['#FFCF87','İsti'],['#FFFFFF','Ağ'],['#5C8DFF','Mavi'],['#35E0D8','Firuzəyi'],['#B07BFF','Bənövşəyi'],['#FF6F91','Çəhrayı']];
const cols=(cur,a)=>`<div class="cols">${COLS.map(([c,n])=>`<button type="button" style="--c:${c}" class="${cur===c?'on':''}" aria-label="${n}" aria-pressed="${cur===c}" data-a="${a}:${c}"></button>`).join('')}</div>`;
const scenes=()=>`<div class="scs">${Object.entries(SC).map(([k,o])=>`<button type="button" class="${k==='party'?(S.party?'on':''):lastSc===k?'on':''}" data-a="sc:${k}">${ico(o[0])}${o[1]}</button>`).join('')}</div>`;
const VIEW={
 ev:['home','Ev',()=>h2(S.home?'Evdəsiniz':'Ev boşdur',`<span class="tag${S.alarm?' ok':''}">${S.alarm?'Mühafizədə':'Mühafizə sönük'}</span>`)+
  `<div class="io"><button type="button" class="pri" data-a="arrive" ${S.home||S.busy?'disabled':''}>${ico('car')}Evə gəlirəm</button><button type="button" class="pri alt" data-a="leave" ${!S.home||S.busy?'disabled':''}>${ico('out')}Evdən çıxıram</button></div>
  ${h3('Ssenarilər')}${scenes()}${h3('Tez idarə')}<div class="tiles">${tile('tv')}${tile('fire')}${tile('music',S.music?'Oynayır':'Sönük')}${tile('robot',S.robot?'Təmizləyir':'Bazada')}</div>
  <div class="row${S.live?' on':''}"><span class="ri">${ico('walk')}</span><div><b>Ev özü yaşasın</b><small>Adam saata uyğun otaqdan otağa keçir</small></div>${sw('live',S.live,'Ev özü yaşasın')}</div>
  <button type="button" class="banner" data-go="lay"><b>Bu evi sizdə quraq</b><span>Lazım olan funksiyaları seçin, siyahını WhatsApp-a göndərin.</span>${ico('arrow')}</button>`],
 otaq:['bulb','Otaqlar',()=>{const o=S.R[room],n=ROOMS[room].n;return h2(n,`<span class="tag">${lit()} işıq yanır</span>`)+`<div class="chips">${RK.map(k=>`<button type="button" class="${k===room?'on':''}${S.R[k].l?' lit':''}" data-a="rm:${k}">${ROOMS[k].n}</button>`).join('')}</div>
  <div class="card"><div class="row flat${o.l?' on':''}"><span class="ri">${ico('bulb')}</span><div><b>İşıq</b><small>${o.l?Math.round(o.lv*100)+'%':'Sönük'}${o.auto?', hərəkətlə yandı':''}</small></div>${sw('l:'+room,o.l,n+' işığı')}</div>
  <label class="rng">Parlaqlıq<input type="range" min="5" max="100" value="${Math.round(o.lv*100)}" data-r="lv"></label>${cols(o.c,'lc')}</div>
  ${Q(`[data-bl="${room}"]`,svg).length?`<div class="row${o.bl?' on':''}"><span class="ri">${ico('blinds')}</span><div><b>Pərdə</b><small>${o.bl?'Endirilib':'Açıqdır'}</small></div>${sw('bl:'+room,o.bl,'Pərdə')}</div>`:''}
  ${{living:row('tv',S.tv?'Yanır':'Sönük')+row('fire',S.fire?'Yanır':'Sönük')+row('music',S.music?'Oynayır':'Sönük'),kitchen:row('coffee',S.coffee?'Hazırlanır':'Hazırdır')+row('gas',S.gas?'Açıqdır':'Bağlıdır'),bath:row('water',S.water?'Açıqdır':'Bağlıdır')+row('floor',S.floor?'Qızdırır':'Sönük'),garage:row('garage',S.garage?'Açıqdır':'Bağlıdır')+row('ev',S.car?(S.ev?'Şarj olur':'Dayanıb'):'Avtomobil yoxdur'),hall:row('lock',S.lock?'Kilidlidir':'Açıqdır')}[room]||''}
  ${room!=='garage'?`<button type="button" class="ghost" data-a="walk:${room}" ${S.home&&!S.busy?'':'disabled'}>${ico('walk')}Bu otağa keç</button>`:''}`}],
 iqlim:['thermo','İqlim',()=>{const a=(S.target-16)/14,L=Math.PI*1.5*84;return h2('İqlim',`<span class="tag">Çöldə <span data-lv="out"></span></span>`)+`<div class="dial"><svg viewBox="0 0 220 200" aria-hidden="true"><path d="M50.600 169.400A84 84 0 1 1 169.400 169.400" class="d0"/><path d="M50.600 169.400A84 84 0 1 1 169.400 169.400" class="d1" stroke-dasharray="${(L*a).toFixed(1)} 900" style="stroke:${S.target>inT?'#FF8A4C':'#1769FF'}"/></svg><button type="button" data-a="tmp:-1" aria-label="Azalt">−</button><div><b>${S.target}°</b><span>Evdə <span data-lv="in"></span></span></div><button type="button" data-a="tmp:1" aria-label="Artır">+</button></div>
  ${row('clim',S.clim?(S.target>inT+.2?'Qızdırır':S.target<inT-.2?'Soyudur':'Temperaturu saxlayır'):'Sönük')}${row('floor',S.floor?'Qızdırır':'Sönük')}
  ${h3('Otaqlar üzrə')}<div class="tbl">${LIV.map((k,i)=>`<div><span>${ROOMS[k].n}</span><b data-lv="r${i}"></b></div>`).join('')}</div>`}],
 muh:['shield','Təhlükəsizlik',()=>h2('Təhlükəsizlik',`<span class="tag${S.alarm?' ok':' bad'}">${S.alarm?'Aktiv':'Sönük'}</span>`)+row('alarm',S.alarm?'Qapı, pəncərə və həyət izlənir':'Söndürülüb')+row('lock',S.lock?'Kilidlidir':'Açıqdır')+row('cam',S.cam?'8 kamera qeyd edir':'Sönük')+row('gas',S.gas?'Açıqdır':'Bağlıdır')+row('water',S.water?'Açıqdır':'Bağlıdır')+
  `${h3('Sınaqdan keçirin')}<div class="tst"><button type="button" data-a="ts:thief">${ico('bell')}Yad şəxs</button><button type="button" data-a="ts:bell">${ico('intercom')}Qapı zəngi</button><button type="button" data-a="ts:leak">${ico('drop')}Su sızması</button><button type="button" data-a="ts:gas">${ico('cloud')}Qaz sızması</button></div>`],
 kam:['cam','Kameralar',()=>h2('Kameralar',`<span class="tag${S.cam?' ok':' bad'}">${S.cam?'Qeyd edir':'Sönük'}</span>`)+`<div class="seg">${[1,4,8].map(n=>`<button type="button" class="${CV===n?'on':''}" data-a="cv:${n}">${n} kadr</button>`).join('')}</div>
  <div class="clist">${CAMS.map((c,i)=>`<button type="button" class="${i===cs?'on':''}" data-a="cs:${i}"><b>${i+1}</b>${c.n}</button>`).join('')}</div>
  ${h3('Seçilmiş kamera')}<div class="ptz">${[['l','left','Sola'],['r','right','Sağa'],['u','up','Yuxarı'],['d','dn','Aşağı']].map(([k,i,n])=>`<button type="button" data-a="pz:${k}" aria-label="${n}">${ico(i)}</button>`).join('')}<button type="button" data-a="pz:+" aria-label="Yaxınlaşdır">+</button><button type="button" data-a="pz:-" aria-label="Uzaqlaşdır">−</button></div>
  <div class="row${isNv(CAMS[cs])?' on':''}"><span class="ri">${ico('moon')}</span><div><b>Gecə görmə</b><small>${CAMS[cs].n}</small></div>${sw('nv',isNv(CAMS[cs]),'Gecə görmə')}</div>
  <div class="row${tour?' on':''}"><span class="ri">${ico('eye')}</span><div><b>Avtomatik növbə</b><small>Kameralar 3 saniyədən bir dəyişir</small></div>${sw('tour',tour,'Avtomatik növbə')}</div>${row('cam',S.cam?'Bütün kameralar yazır':'Sönük')}
  <button type="button" class="ghost" data-a="save">${ico('save')}Kadrı saxla</button>`],
 heyet:['pool','Həyət',()=>h2('Həyət',`<span class="tag"><span data-lv="out"></span></span>`)+`<div class="tiles">${tile('gate',S.gate?'Açıqdır':'Bağlıdır')}${tile('garage',S.garage?'Açıqdır':'Bağlıdır')}${tile('garden')}${tile('pool')}${tile('irrig',S.irrig?'İşləyir':'Dayanıb')}${tile('facade')}</div>
  ${h3('Fasad rəngi')}${cols(S.facC,'fc')}${row('poolheat',`Su <span data-lv="pool"></span>`)}${row('ev',S.car?(S.ev?'Şarj olur':'Dayanıb'):'Avtomobil yoxdur')}
  <div class="row${S.rain?' on':''}"><span class="ri">${ico('rain')}</span><div><b>Yağış</b><small>Yağış sensorunu yoxlayın</small></div>${sw('ts:rain',S.rain,'Yağış')}</div>`],
 en:['bolt','Enerji',()=>h2('Enerji',`<span class="tag${S.outage?' bad':' ok'}">${S.outage?'Şəbəkə yoxdur':'Normal'}</span>`)+`<svg class="flow" viewBox="0 0 300 190" role="img" aria-label="Enerji axını"><path d="M150 46V84" class="fw" data-fl="sun"/><path d="M102 106H62" class="fw" data-fl="bat"/><path d="M238 106H198" class="fw" data-fl="grid"/>
  <g><circle cx="150" cy="24" r="22"/><circle cx="40" cy="106" r="22"/><circle cx="260" cy="106" r="22"/><circle cx="150" cy="106" r="30" class="hc"/></g><use href="#i-sun" x="138" y="12" width="24" height="24"/><use href="#i-bat" x="28" y="94" width="24" height="24"/><use href="#i-bolt" x="248" y="94" width="24" height="24"/><use href="#i-home" x="136" y="92" width="28" height="28"/>
  <text x="180" y="29" data-lv="sun"></text><text x="40" y="148" text-anchor="middle" data-lv="bat"></text><text x="260" y="148" text-anchor="middle" data-lv="grid"></text><text x="150" y="156" text-anchor="middle" data-lv="use"></text></svg>
  <canvas id="chart" height="110"></canvas><div class="leg"><span class="a">Günəş</span><span class="b">Sərfiyyat</span></div>
  <div class="tbl"><div><span>Bu gün günəşdən</span><b data-lv="made"></b></div><div><span>Avtomobil şarjı</span><b data-lv="evc"></b></div></div>
  <div class="row${S.outage?' on':''}"><span class="ri">${ico('bolt')}</span><div><b>İşıq kəsilsin</b><small>Batareyaya keçidi yoxlayın</small></div>${sw('ts:outage',S.outage,'İşıq kəsilməsi')}</div>`],
 avt:['gear','Avtomatika',()=>h2('Avtomatika',`<span class="tag">${RULES.filter(r=>A[r[0]]).length} qayda aktiv</span>`)+`<p class="hint">Bir dəfə qurulur, sonra ev özü edir. Qaydanı söndürün və fərqə baxın.</p>`+RULES.map(([k,i,n,s])=>`<div class="row${A[k]?' on':''}"><span class="ri">${ico(i)}</span><div><b>${n}</b><small>${s}</small></div>${sw('au:'+k,A[k],n)}</div>`).join('')],
 jur:['list','Jurnal',()=>h2('Jurnal')+(LOG.length?`<ol class="log">${LOG.map(l=>`<li class="${l.k}"><time>${l.t}</time>${ico(l.i)}<span>${l.x}</span></li>`).join('')}</ol>`:'<p class="hint">Hələ hadisə yoxdur.</p>')],
 lay:['check','Layihəm',()=>h2('Layihəm')+`<p class="hint">Evinizi təsvir edin və lazım olanları seçin. Siyahı WhatsApp-da açılır, göndərməzdən əvvəl dəyişə bilərsiniz.</p>
  <div class="seg">${['Mənzil','Villa','Ofis','Otel'].map(o=>`<button type="button" class="${P.obj===o?'on':''}" data-a="po:${o}">${o}</button>`).join('')}</div><div class="seg">${['Təmirli','Təmirsiz'].map(o=>`<button type="button" class="${P.tm===o?'on':''}" data-a="pt:${o}">${o}</button>`).join('')}</div>
  <div class="stp"><span>Otaq sayı</span><button type="button" data-a="pr:-1" aria-label="Azalt">−</button><b>${P.rooms}</b><button type="button" data-a="pr:1" aria-label="Artır">+</button></div>
  <div class="opts">${OPTS.map(([k,i,n])=>`<button type="button" class="${P.on.has(k)?'on':''}" aria-pressed="${P.on.has(k)}" data-a="px:${k}">${ico(i)}${n}</button>`).join('')}</div>
  <a class="pri wa" href="${waLink()}" target="_blank" rel="noopener">${ico('wa')}WhatsApp-a göndər (${P.on.size})</a><a class="ghost" href="tel:${CFG.TEL||'+994509999697'}">${ico('phone')}${CFG.TEL_TXT||'+994 50 999 96 97'}</a>`]};
const OPTS=[['isiq','bulb','İşıq idarəsi'],['perde','blinds','Pərdə'],['iqlim','thermo','İqlim və istilik'],['kamera','cam','Kameralar'],['domofon','intercom','Domofon'],['kilid','key','Ağıllı kilid'],['siq','shield','Siqnalizasiya'],['su','drop','Su və qaz sensoru'],['darvaza','gate','Darvaza və qaraj'],['bag','sprink','Bağ və hovuz'],['gunes','sun','Günəş paneli'],['avto','gear','Avtomatika']];
const P={obj:'Villa',tm:'Təmirsiz',rooms:4,on:new Set(['isiq','iqlim','kamera'])};
const waLink=()=>'https://wa.me/'+WA+'?text='+encodeURIComponent(`Salam! Demo villadan yazıram.\nObyekt: ${P.obj}, ${P.tm.toLocaleLowerCase('az')}, ${P.rooms} otaq\nLazım olanlar: ${OPTS.filter(o=>P.on.has(o[0])).map(o=>o[2]).join(', ')||'məsləhət lazımdır'}\nQiymət təklifi göndərə bilərsiniz?`);
const MOB=['ev','otaq','kam','muh'];
$('side').innerHTML=Object.entries(VIEW).map(([k,v])=>`<button type="button" data-go="${k}">${ico(v[0])}<span>${v[1]}</span></button>`).join('');
$('tabs').innerHTML=MOB.map(k=>`<button type="button" data-go="${k}">${ico(VIEW[k][0])}${VIEW[k][1]}</button>`).join('')+`<button type="button" data-menu>${ico('menu')}Menyu</button>`;
function toSec(k){if(!VIEW[k])return;const ch=k!==sec;sec=k;document.body.classList.remove('menu');document.body.classList.toggle('cams',k==='kam');Q('[data-go]').forEach(b=>{const o=b.dataset.go===k;if(b.closest('#side,#tabs')){b.classList.toggle('on',o);o?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')}});if(k!=='kam'&&tour){clearInterval(tour);tour=0}if(ch)$('panel').scrollTop=0;draw();if(k==='kam'){cams();tick()}if(k==='otaq'&&!S.busy)setShot(room)}
function draw(){need=false;const p=$('pbody'),f=document.activeElement,k=f&&p.contains(f)?(f.dataset.a||f.dataset.r&&'r:'+f.dataset.r||''):'';if(drag)return;p.innerHTML=VIEW[sec][2]();if(k){const e=k.startsWith('r:')?p.querySelector(`[data-r="${k.slice(2)}"]`):Q('[data-a]',p).find(x=>x.dataset.a===k);e&&e.focus({preventScroll:true})}live2()}
const LV={out:()=>Math.round(out)+'°',in:()=>inT.toFixed(1)+'°',pool:()=>poolT.toFixed(1)+'°',sun:()=>solar.toFixed(1)+' kVt',bat:()=>Math.round(bat)+'%',grid:()=>S.outage?'0 kVt':(grid>=0?grid.toFixed(1):'−'+(-grid).toFixed(1))+' kVt',use:()=>'Ev '+use.toFixed(1)+' kVt',made:()=>made.toFixed(1)+' kVt·saat',evc:()=>evc()?evc().toFixed(1)+' kVt':'Dayanıb'};LIV.forEach((k,i)=>LV['r'+i]=()=>(inT+[.4,.6,-.3,-.5,1.1,.2,-.2][i]+(S.R[k].l?.2:0)).toFixed(1)+'°');
const evc=()=>S.car&&S.ev?(A.solar?clamp(solar-1.2,0,7):3.6):0;
function live2(){Q('[data-lv]').forEach(e=>{const v=LV[e.dataset.lv]();if(e.textContent!==v)e.textContent=v});Q('[data-fl]').forEach(e=>{const k=e.dataset.fl,v=k==='sun'?solar:k==='bat'?(bat<99&&solar>use?-1:solar<use?1:0):S.outage?0:grid;e.setAttribute('class','fw'+(Math.abs(v)>.05?v>0?' in':' ot':''))});
 $('clock').textContent=now();$('wx').textContent=Math.round(out)+'°';$('wxi').innerHTML=ico(S.rain?'rain':dayF>.32?'sun':'moon');$('stat').textContent=S.busy?(S.home?'Qapı prosesi gedir':'Yolda'):(S.home?'Evdə':'Ev boşdur')+', '+(lit()?lit()+' işıq yanır':'işıqlar sönük');chart()}
function chart(){const c=$('chart');if(!c)return;const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=110;if(!w)return;if(c.width!==w*d){c.width=w*d;c.height=h*d}const g=c.getContext('2d'),cs2=getComputedStyle(document.body);g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);const m=Math.max(4,...HU,...HP)*1.1;
 [[HP,'#F2A516',1],[HU,'#1769FF',0]].forEach(([a,col,fill])=>{g.beginPath();a.forEach((v,i)=>{const x=i/(a.length-1)*w,y=h-4-v/m*(h-12);i?g.lineTo(x,y):g.moveTo(x,y)});g.strokeStyle=col;g.lineWidth=2.2;g.lineJoin='round';g.stroke();if(fill){g.lineTo(w,h);g.lineTo(0,h);g.globalAlpha=.16;g.fillStyle=col;g.fill();g.globalAlpha=1}})}
/* əmrlərin ünvanı */
document.addEventListener('click',e=>{const m=e.target.closest('[data-menu]');if(m){document.body.classList.toggle('menu');return}if(e.target.id==='shade')return document.body.classList.remove('menu');
 const go2=e.target.closest('[data-go]');if(go2)return toSec(go2.dataset.go);const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const s=b.dataset.a,i=s.indexOf(':'),k=i<0?s:s.slice(0,i),v=i<0?'':s.slice(i+1);
 ({t:()=>tog(v),l:()=>light(v),sc:()=>scene(v),ts:()=>TS[v](),arrive:()=>arrive(),leave:()=>leave(),live:()=>{S.live=!S.live;dirty()},
  rm:()=>{room=v;setShot(v);dirty()},bl:()=>{S.R[v].bl=!S.R[v].bl;log('blinds',`${ROOMS[v].n}: pərdə ${S.R[v].bl?'endirildi':'qaldırıldı'}`);paint()},walk:()=>{next(22000);toRoom(v)},
  lc:()=>{const o=S.R[room];o.c=v;o.l=1;o.man=performance.now();o.auto=false;paint()},fc:()=>{S.facC=v;S.facade=true;paint()},tmp:()=>{S.target=clamp(S.target+ +v,16,30);S.clim=true;paint()},
  au:()=>{A[v]=!A[v];S.pres=A.pres;log('gear',`Qayda ${A[v]?'qoşuldu':'söndürüldü'}: ${RULES.find(r=>r[0]===v)[2]}`)},
  cv:()=>{CV=+v;cams()},cs:()=>{cs=+v;cams()},pz:()=>ptz(v),nv:()=>{CAMS[cs].nv=!isNv(CAMS[cs]);cams()},tour:()=>{if(tour){clearInterval(tour);tour=0}else{CV=1;tour=setInterval(()=>{cs=(cs+1)%8;cams()},3000)}cams()},save:snap,
  po:()=>{P.obj=v;dirty()},pt:()=>{P.tm=v;dirty()},pr:()=>{P.rooms=clamp(P.rooms+ +v,1,20);dirty()},px:()=>{P.on.has(v)?P.on.delete(v):P.on.add(v);dirty()}}[k]||(()=>{}))();
 if(need)draw()});
document.addEventListener('input',e=>{if(e.target.dataset.r==='lv'){const o=S.R[room];o.lv=e.target.value/100;o.l=1;o.auto=false;o.man=performance.now();drag=true;paint()}});
document.addEventListener('change',e=>{if(e.target.dataset.r){drag=false;dirty()}});
addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('menu')});
svg.addEventListener('click',e=>{const d=e.target.closest('[data-do]');if(d)return tog(d.dataset.do==='door'?'lock':d.dataset.do);const g=e.target.closest('[data-room]');if(!g||S.busy)return;const k=g.dataset.room;room=k;if(k==='garage'){light(k);return}if(S.home){next(22000);toRoom(k)}else light(k);if(sec==='otaq')dirty()});
/* vaxt */
const tm=$('time');tm.oninput=()=>{T=+tm.value;S.hold=true};tm.onchange=()=>S.hold=false;$('play').onclick=()=>{S.play=!S.play;$('play').innerHTML=ico(S.play?'pause':'play');$('play').setAttribute('aria-label',S.play?'Vaxtı dayandır':'Vaxtı davam etdir')};

/* ============ kameralar ============ */
const CAMS=[{n:'Darvaza',x:1470,y:560,w:330,o:1},{n:'Giriş qapısı',x:1080,y:560,w:240,o:1},{n:'Qaraj',x:1210,y:560,w:280,o:1},{n:'Hovuz',x:30,y:570,w:400,o:1},{n:'Fasad',x:350,y:260,w:880,o:1},{n:'Qonaq otağı',x:690,y:528,w:300,r:'living'},{n:'Mətbəx',x:440,y:528,w:270,r:'kitchen'},{n:'Üst dəhliz',x:970,y:344,w:230,r:'landing'}];
CAMS.forEach(c=>{c.z=1;c.px=c.py=0;c.nv=null});let CV=8,cs=0,tour=0,frame=null,gb=false,css='';
const isNv=c=>c.nv===null?dayF<.32&&(!!c.o||!S.R[c.r].l):c.nv;
fetch('scene.css?v=5').then(r=>r.text()).then(t=>css=t+'*{transition:none!important}.cone,#det rect{display:none}').catch(()=>{});
async function grab(){if(gb||document.hidden)return;gb=true;let u;try{const c=svg.cloneNode(true);['leaf','gleaf','gate'].forEach(i=>{const m=getComputedStyle($(i)).transform;c.querySelector('#'+i).style.transform=m});
 const W=innerWidth<900?1800:2600,H=W*.36;c.setAttribute('viewBox','20 230 1800 648');c.setAttribute('width',W);c.setAttribute('height',H);const s=document.createElementNS('http://www.w3.org/2000/svg','style');s.textContent=css;c.prepend(s);
 u=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(c)],{type:'image/svg+xml'}));const im=new Image();im.src=u;await im.decode();if(!frame)frame=document.createElement('canvas');frame.width=W;frame.height=H;frame.getContext('2d').drawImage(im,0,0,W,H)}catch(e){console.warn('kadr alınmadı',e)}finally{u&&URL.revokeObjectURL(u);gb=false}}
function cam(cv,i,f0){const c=CAMS[i],w=cv.width,h=cv.height,g=cv.getContext('2d'),f=f0||(cv.clientWidth?Math.min(w/360,w/cv.clientWidth*.95):1);g.globalCompositeOperation='source-over';g.fillStyle='#060B18';g.fillRect(0,0,w,h);
 if(S.cam&&frame){const k=frame.width/1800,cw=c.w/c.z,ch=cw*h/w,x=clamp(c.x+(c.w-cw)/2+c.px,20,1820-cw),y=clamp(c.y+(c.w*.6-ch)/2+c.py,230,878-ch);g.drawImage(frame,(x-20)*k,(y-230)*k,cw*k,ch*k,0,0,w,h);
  if(isNv(c)){[['saturation','#808080'],['color-dodge',c.r||!S.garden?'#8E9290':'#747876'],['multiply','#DCEFE3']].forEach(([o,l])=>{g.globalCompositeOperation=o;g.fillStyle=l;g.fillRect(0,0,w,h)});g.globalCompositeOperation='source-over'}
  g.fillStyle='rgba(255,255,255,.03)';for(let q=0;q<h;q+=4*f)g.fillRect(0,q,w,f);const v=g.createRadialGradient(w/2,h/2,h*.5,w/2,h/2,w*.72);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=v;g.fillRect(0,0,w,h)}
 g.font=`700 ${13*f}px Manrope,sans-serif`;g.textBaseline='middle';const tag=(t,x,y,r)=>{g.textAlign=r?'right':'left';const m=g.measureText(t).width+14*f;g.fillStyle='rgba(4,8,20,.62)';g.fillRect(r?x-m:x,y-11*f,m,22*f);g.fillStyle='#fff';g.fillText(t,r?x-7*f:x+7*f,y)};
 tag(`${i+1}  ${c.n}`,8*f,20*f);if(S.cam){tag(now()+(c.z>1?'  '+c.z.toFixed(1)+'×':''),w-8*f,h-18*f,1);g.fillStyle=Date.now()%1600<900?'#FF3B4B':'rgba(255,59,75,.3)';g.beginPath();g.arc(w-17*f,20*f,5*f,0,7);g.fill()}else{g.textAlign='center';g.fillStyle='#8FA0C4';g.fillText('Kamera söndürülüb',w/2,h/2)}}
const cg=$('cams');CAMS.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML='<canvas></canvas>';b.setAttribute('aria-label','Kamera '+(i+1)+': '+c.n);b.onclick=()=>{if(CV===1)CV=8;else if(cs===i)CV=1;cs=i;cams();draw()};cg.appendChild(b)});
function cams(){const b0=CV===4?(cs>>2)*4:0;cg.className='v'+CV;Q('button',cg).forEach((b,i)=>{b.hidden=CV===1?i!==cs:CV===4?i<b0||i>=b0+4:false;b.classList.toggle('on',i===cs)});dirty();shoot()}
function shoot(){if(sec!=='kam')return;Q('button',cg).forEach((b,i)=>{if(b.hidden)return;const v=b.firstChild,d=Math.min(2,devicePixelRatio||1),w=Math.round(b.clientWidth*d),h=Math.round(b.clientHeight*d);if(!w||!h)return;if(v.width!==w||v.height!==h){v.width=w;v.height=h}cam(v,i)})}
function ptz(k){const c=CAMS[cs],s=c.w/c.z*.13;if(k==='+')c.z=Math.min(3,c.z+.4);else if(k==='-'){c.z=Math.max(1,+(c.z-.4).toFixed(1));if(c.z===1)c.px=c.py=0}else{c.px=clamp(c.px+(k==='r'?s:k==='l'?-s:0),-c.w*.5,c.w*.5);c.py=clamp(c.py+(k==='d'?s:k==='u'?-s:0),-c.w*.3,c.w*.3)}shoot()}
function snap(){const v=document.createElement('canvas');v.width=1280;v.height=800;cam(v,cs,2.2);v.toBlob(b=>{if(!b)return;const a=document.createElement('a'),u=URL.createObjectURL(b);a.href=u;a.download=`smartsystem-kamera-${cs+1}.png`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);say('save','Kadr yükləndi')},'image/png')}
async function tick(){if(sec==='kam'){await grab();shoot()}else if(!$('call').hidden){await grab();const v=$('callCv');cam(v,1)}}
setInterval(tick,900);

/* ============ dövr ============ */
const AT=[[18*60+50,'dusk',()=>{S.facade=S.garden=S.pool=true;say('sun','Gün batır: həyət işıqları yandı')}],[23*60+30,'night',()=>{if(!S.party&&S.home&&!S.busy)scene('night')}],[7*60,'morn',()=>{LIV.forEach(k=>S.R[k].bl=false);S.garden=S.facade=S.pool=false;S.coffee=true;setTimeout(()=>{S.coffee=false;dirty()},8000);say('blinds','07:00: pərdələr qalxdı, qəhvə hazırlanır');if(S.home&&!S.busy)toRoom('kitchen')}],[20*60,'water',()=>{if(S.rain)return say('rain','Yağış yağır, suvarma buraxıldı');S.irrig=true;S.water=true;say('sprink','20:00: bağ suvarılır')}],[20*60+20,'water',()=>{if(S.irrig){S.irrig=false;log('sprink','Suvarma bitdi')}}]];
let rb={x:712,d:1,on:0};const robo=$('robo');function robot(dt){const t=S.robot;if(t){rb.x+=rb.d*46*dt*S.speed;if(rb.x>975)rb.d=-1;if(rb.x<465)rb.d=1}else if(Math.abs(rb.x-712)>2)rb.x+=Math.sign(712-rb.x)*46*dt;set(robo,`translate(${rb.x.toFixed(1)} 694)`)}
let L=performance.now(),acc=0,ac2=0,hist=0,fr=0;const slow=innerWidth<900||(navigator.hardwareConcurrency||8)<=4;
function loop(t){requestAnimationFrame(loop);if(slow&&(fr^=1))return;let dt=Math.min(.06,(t-L)/1000);L=t;if(document.hidden||dt<=0)return;
 const pv=T;if(S.play&&!S.hold){T=(T+dt*(S.busy?.6:2.6))%1440;AT.forEach(([m,k,f])=>{if(A[k]&&(T>=pv?pv<m&&m<=T:m>pv||m<=T)){f();paint()}});if(T<pv)made=0}
 [me,cour,thief].forEach(a=>pose(a,dt));dogPose(dt);carStep(dt);robot(dt);lamps(dt);if(thief.on)set($('det'),`translate(${thief.x.toFixed(1)} 698)`);
 if(!document.body.classList.contains('cams')||frame===null){const w=want(),k=calm?1:1-Math.exp(-dt*(follow?3.2:3.8));vb=vb.map((v,i)=>v+(w[i]-v)*k);svg.setAttribute('viewBox',vb.map(v=>v.toFixed(1)).join(' '))}
 ac2+=dt;if(ac2>.12){ac2=0;sky()}
 acc+=dt;if(acc>.5){const q=acc;acc=0;if(S.clim)inT+=(S.target-inT)*.035;else inT+=(out-inT)*.004;poolT+=S.poolheat?(29-poolT)*.02:(22-poolT)*.004;
  use=.45+lit()*.05+(S.tv?.16:0)+(S.clim&&Math.abs(S.target-inT)>.2?1.3:.1)+(S.floor?1.1:0)+(S.poolheat?2.1:0)+(S.pool?.08:0)+(S.garden?.12:0)+(S.facade?.1:0)+(S.robot?.05:0)+(S.coffee?1:0)+(S.irrig?.4:0)+evc();
  const n=solar-use;let b=0;if(n>0&&bat<99.5){b=Math.min(n,4)}else if(n<0&&bat>12&&(S.outage||dayF<.3)){b=-Math.min(-n,S.outage?9:1.6)}bat=clamp(bat+b*.05,0,100);grid=S.outage?0:-(n-b);made+=solar*q*2.6/60;
  if(++hist%3===0){HU.push(use);HU.shift();HP.push(solar);HP.shift()}
  if(!S.hold)tm.value=T|0;if(need)draw();else live2()}
 else if(need&&!drag)draw()}
addEventListener('resize',()=>{shoot();chart()});

/* başlanğıc */
show(me,false);show(cour,false);show(thief,false);show(dog,true);dog.x=1080;dog.y=FY;dog.wt=1080;S.R.hall.bl=false;S.robot=true;
$('play').innerHTML=ico('pause');sky();toSec('ev');paint();next(20000);requestAnimationFrame(loop);
setTimeout(()=>arrive(true),calm?100:700);
window.VILLA={S,A,car,me,dog,toSec,setShot,scene,TS,arrive,leave,toRoom,set T(v){T=v},get T(){return T},get cam(){return[shot,follow]},CAMS};
})();
