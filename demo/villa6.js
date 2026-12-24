(()=>{
const $=id=>document.getElementById(id), Q=(s,r=document)=>[...r.querySelectorAll(s)];
const svg=$('scene'), NS='http://www.w3.org/2000/svg', R=Math.random;
const el=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.appendChild(e);return e};
const ico=i=>`<svg class="ico"><use href="#${i}"/></svg>`;

/* ---------- generation ---------- */
for(let i=0;i<90;i++){const c=el('circle',{cx:R()*1200,cy:120+R()*280,r:.4+R()*1.3,fill:'#fff',class:'tw'},$('stars'));c.style.animationDelay=(-R()*3)+'s';c.style.animationDuration=(2+R()*3)+'s'}
let x=0;while(x<1200){const w=22+R()*38,h=40+R()*120;el('rect',{x,y:500-h,width:w,height:h+5,class:'bld'},$('city'));
 for(let yy=500-h+8;yy<490;yy+=11)for(let xx=x+5;xx<x+w-6;xx+=9)if(R()<.3)el('rect',{x:xx,y:yy,width:4,height:5,fill:'#FFD27A'},$('cityWin'));x+=w+2+R()*6}
for(let i=0;i<50;i++){const cx=R()*1200,cy=572+R()*124;if(cx>110&&cx<380&&cy<664)continue;el('ellipse',{cx,cy,rx:1+R()*3,ry:1+R()*1.6,fill:'#26231A'},$('stones'))}
for(let i=0;i<6;i++){const px=411+i*74;el('polygon',{points:`${px},279 ${px+66},279 ${px+61},261 ${px+5},261`,fill:'url(#gPanel)',stroke:'#4C72D6','stroke-width':1},$('panels'));
 el('path',{d:`M${px+24} 279L${px+25} 261M${px+43} 279L${px+42} 261M${px+3} 270H${px+63}`,stroke:'#3A5CB8','stroke-width':.7},$('panels'))}

/* room depth (3D) */
['living','kitchen','bedroom','bath','office','garage'].forEach(r=>{const g=$('rm-'+r),w0=g.querySelector('.wall');
 const x=+w0.getAttribute('x'),y=+w0.getAttribute('y'),w=+w0.getAttribute('width'),h=+w0.getAttribute('height');
 const dx=Math.max(10,Math.min(20,w*.07)),dt=7,db=Math.min(16,h*.14),ref=w0.nextSibling,fr=document.createDocumentFragment();
 const P=(pts,a)=>el('polygon',Object.assign({points:pts.map(p=>p.join(',')).join(' '),'pointer-events':'none'},a),fr);
 P([[x,y+h],[x+w,y+h],[x+w-dx,y+h-db],[x+dx,y+h-db]],{class:'floor'});
 for(let i=1;i<8;i++){const t=i/8;el('line',{x1:x+w*t,y1:y+h,x2:x+dx+(w-2*dx)*t,y2:y+h-db,stroke:'#000','stroke-opacity':.2,'pointer-events':'none'},fr)}
 P([[x,y],[x+dx,y+dt],[x+dx,y+h-db],[x,y+h]],{fill:'#000',opacity:.32});
 P([[x+w,y],[x+w-dx,y+dt],[x+w-dx,y+h-db],[x+w,y+h]],{fill:'#000',opacity:.2});
 P([[x,y],[x+w,y],[x+w-dx,y+dt],[x+dx,y+dt]],{fill:'#000',opacity:.4});
 g.insertBefore(fr,ref)});
/* sprinklers */
[[28,552],[98,552],[470,553],[610,553],[780,553]].forEach(([sx,sy],i)=>{
 el('rect',{x:sx-2,y:sy-5,width:4,height:5,rx:1,fill:'#2A3140'},$('sprHeads'));
 const g=el('g',{transform:`translate(${sx} ${sy-4})`},$('sprinklers'));
 el('ellipse',{cx:0,cy:2,rx:62,ry:5,class:'mist'},g);
 const rot=el('g',{class:'sprRot'},g);rot.style.animationDelay=(-i*.6)+'s';
 [[-66,40],[-44,56],[-20,64],[20,64],[44,56],[66,40]].forEach(([dx,hh])=>el('path',{class:'jet',d:`M0 0Q${dx*.45} ${-hh} ${dx} 4`},rot))});
/* fairy lights */
const FC=['#FFD34D','#FF6FB5','#35E0D8','#FFFFFF','#9B7BFF'];
function fstring(x1,y1,x2,y2,sag,n){const cx=(x1+x2)/2,cy=(y1+y2)/2+sag*2;el('path',{d:`M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`,stroke:'#3A3F4C','stroke-width':.8,fill:'none'},$('fairy'));
 for(let i=1;i<n;i++){const t=i/n,u=1-t,qx=u*u*x1+2*u*t*cx+t*t*x2,qy=u*u*y1+2*u*t*cy+t*t*y2;const c=el('circle',{cx:qx,cy:qy+1.6,r:1.7,class:'fb',fill:FC[i%5]},$('fairy'));c.style.animationDelay=(-R()*1.2)+'s'}}
fstring(906,428,1054,428,4,14);fstring(112,534,376,534,6,24);fstring(330,303,880,303,2,44);
/* parallax */
const LY=[[$('lyrSky'),16,7],[$('lyrCity'),9,3],[$('lyrHill'),4,1.5]],card=document.querySelector('.sceneCard');
card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;LY.forEach(([g,ax,ay])=>g.style.transform=`translate(${(-nx*ax).toFixed(1)}px,${(-ny*ay).toFixed(1)}px)`)});
card.addEventListener('pointerleave',()=>LY.forEach(([g])=>g.style.transform=''));

/* ---------- state ---------- */
const S={ac:true,home:true,L:{living:1,kitchen:1,entry:0,bedroom:.6,bath:0,office:0,garage:0},blinds:false,tv:true,fire:true,music:false,climate:true,target:22,
 garden:false,pool:false,poolheat:false,irrig:false,gate:false,garage:false,ev:true,car:true,alarm:false,cam:true,locked:true,gas:true,water:true,party:false,auto:true,facade:false,facC:'#FFC66E',rain:false,robot:false,outage:false};
let T=17*60+40,playing=true,dragging=false,inT=19.6,poolT=24,bat=58,solar=0,use=.5,tick=0,dayF=0,dayE=0,driving=false;
const U=Array(60).fill(.5),P=Array(60).fill(0);

/* ---------- toasts ---------- */
function toast(ic,txt){const t=document.createElement('div');t.className='toast';t.innerHTML=`<i>${ic}</i><div><b>SMART SYSTEM</b><span>${txt}</span></div><em>indi</em>`;
 const box=$('toasts');box.prepend(t);while(box.children.length>3)box.lastChild.remove();
 setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),350)},3200)}

/* ---------- tiles ---------- */
const RN={living:'Qonaq',kitchen:'Mətbəx',bedroom:'Yataq',bath:'Hamam',office:'Ofis',entry:'Giriş',garage:'Qaraj işığı'};
const PANES={
 ev:[...['living','kitchen','bedroom','bath','office','entry'].map(r=>['light:'+r,'i-bulb',RN[r]]),['ac','i-snow','Kondisioner'],['blinds','i-blinds','Pərdələr'],['tv','i-tv','TV'],['fire','i-fire','Kamin'],['music','i-music','Musiqi'],['robot','i-robot','Robot tozsoran']],
 heyet:[['facade','i-home','Fasad işığı'],['garden','i-lamp','Bağ işığı'],['pool','i-pool','Hovuz işığı'],['poolheat','i-steam','Hovuz isitmə'],['irrig','i-sprink','Suvarma'],['gate','i-gate','Darvaza'],['garage','i-garage','Qaraj qapısı'],['light:garage','i-bulb','Qaraj işığı'],['ev','i-plug','EV şarj']],
 muh:[['alarm','i-bell','Siqnalizasiya'],['cam','i-cam','Kameralar'],['lock','i-key','Qapı kilidi'],['gas','i-cloud','Qaz xətti'],['water','i-drop','Su xətti']]
};
const TE={};
function mkTile(box,k,ic,n){const d=document.createElement('div');d.className='tile';d.innerHTML=`<div class="ic">${ico(ic)}</div><div style="min-width:0"><b>${n}</b><span></span></div>`;d.onclick=()=>act(k);box.appendChild(d);TE[k]=d}
const ct=document.createElement('div');ct.className='tile boil';
ct.innerHTML=`<div class="l"><div class="ic">${ico('i-thermo')}</div><div><b>İqlim</b><span id="cS"></span></div></div><div class="tc"><button data-t="-1">−</button><em id="cT">22°</em><button data-t="1">+</button></div>`;
$('t-ev').appendChild(ct);
ct.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){e.stopPropagation();S.target=Math.max(16,Math.min(28,S.target+(+b.dataset.t)));S.climate=true;render();return}act('climate')});
for(const p in PANES)PANES[p].forEach(([k,ic,n])=>mkTile($('t-'+p),k,ic,n));
const OO=(v,a,b)=>[!!v,v?a:b];
function st(k){
 if(k.startsWith('light:')){const v=S.L[k.slice(6)];return[v>0,v>0?Math.round(v*100)+'%':'Sönük']}
 switch(k){
  case 'ac':return OO(S.ac,'İşləyir','Sönük');case 'blinds':return OO(S.blinds,'Bağlı','Açıq');case 'tv':return OO(S.tv,'Yanır','Sönük');case 'fire':return OO(S.fire,'Yanır','Sönük');
  case 'music':return OO(S.music,'Oynayır','Sönük');case 'facade':return OO(S.facade,'Yanır','Sönük');case 'robot':return OO(S.robot,'Təmizləyir','Bazada');case 'garden':return OO(S.garden,'Yanır','Sönük');
  case 'pool':return OO(S.pool,S.party?'Parti':'Yanır','Sönük');case 'poolheat':return OO(S.poolheat,poolT.toFixed(1)+'°','Sönük');
  case 'irrig':return OO(S.irrig,'İşləyir','Sönük');case 'gate':return OO(S.gate,'Açıq','Bağlı');case 'garage':return OO(S.garage,'Açıq','Bağlı');
  case 'ev':return OO(S.ev,S.car?'Şarj olur':'Gözləyir','Sönük');case 'alarm':return OO(S.alarm,'Aktiv','Passiv');
  case 'cam':return OO(S.cam,'Qeyd edir','Sönük');case 'lock':return OO(S.locked,'Kilidli','Açıq');
  case 'gas':return OO(S.gas,'Açıq','Bağlı');case 'water':return OO(S.water,'Açıq','Bağlı')}}

/* ---------- phone tabs ---------- */
Q('#ptabs button').forEach(b=>b.onclick=()=>{Q('#ptabs button').forEach(x=>x.classList.toggle('on',x===b));Q('.pane').forEach(p=>p.classList.toggle('on',p.id==='pane-'+b.dataset.p));if(b.dataset.p==='en')size()});

/* ---------- car ---------- */
function carTo(dx,ms){const c=$('car');c.style.transition=`transform ${ms}ms cubic-bezier(.45,0,.25,1)`;c.style.transform=`translateX(${dx}px)`;driving=true;clearTimeout(carTo.t);carTo.t=setTimeout(()=>driving=false,ms)}
const arrive=()=>S.car?[]:[[0,()=>{S.gate=true;toast('🚗','Avtomobil gəlir — darvaza açılır')}],[900,()=>carTo(150,1500)],[1700,()=>S.garage=true],[2500,()=>carTo(0,1700)],[4300,()=>{S.car=true;S.garage=false;S.gate=false}]];
const leave=()=>!S.car?[]:[[0,()=>S.garage=true],[1100,()=>{carTo(150,1700);S.gate=true;S.car=false}],[2900,()=>{S.garage=false;carTo(330,1500)}],[4500,()=>S.gate=false]];

/* ---------- scenes ---------- */
const isDay=()=>T>=7*60&&T<17.8*60;
const stag=(t0,list,gap=220)=>list.map((f,i)=>[t0+i*gap,f]);
const SC={
 home:['i-home','Gəlirəm',()=>{const a=arrive(),t=a.length?4300:0,h=S.home,q=t+(h?0:200);return[...a,...(h?[]:[[t,()=>MAN.enter()]]),[q+(h?0:900),()=>{S.alarm=false;S.locked=false;openDoor();step(0)}],...STEPS.home.map((x,i)=>[q+(h?500:2300)+i*650,()=>{x[1]();step(i+1)}])]},['👋','Xoş gəldiniz! Ev sizi gözləyirdi']],
 away:['i-out','Çıxıram',()=>{const h=S.home,car=S.car,t0=h?(car?4600:5200):0;return[...(h?[[0,()=>MAN.leave(car)],[2500,()=>{S.locked=false;openDoor()}]]:[]),...(car?leave().map(([t,f])=>[t+(h?3000:0),f]):[]),...STEPS.away.map((x,i)=>[t0+i*900,()=>{x[1]();step(i)}])]},['🛡️','Ev boşdur, villa mühafizədədir']],
 night:['i-moon','Gecə',()=>stag(0,[()=>{S.tv=false;S.music=false;S.fire=false},...['living','kitchen','entry','bath','office','garage'].map(r=>()=>S.L[r]=0),()=>S.L.bedroom=.3,()=>S.blinds=true,()=>{S.pool=false;S.party=false;S.facade=false},()=>S.garden=true,()=>S.target=20,()=>S.locked=true,()=>S.alarm=true]),['🌙','Gecə rejimi: perimetr aktiv']],
 movie:['i-film','Kino',()=>stag(0,[()=>S.blinds=true,()=>{S.L.kitchen=0;S.L.entry=0;S.L.office=0},()=>S.L.living=.2,()=>{S.music=false;S.tv=true},()=>S.fire=true]),['🍿','Kino rejimi hazırdır']],
 party:['i-party','Parti',()=>stag(0,[()=>{S.party=true;S.blinds=false;S.facade=true},()=>S.pool=true,()=>S.L.entry=1,()=>S.garden=true,()=>S.L.living=1,()=>S.L.kitchen=1,()=>S.fire=true,()=>{S.tv=false;S.music=true}]),['🎉','Parti rejimi!']],
 morning:['i-sun','Səhər',()=>stag(0,[()=>S.blinds=false,()=>S.L.bedroom=.6,()=>S.L.kitchen=1,()=>{S.climate=true;S.target=22},()=>S.alarm=false,()=>{S.garden=false;S.facade=false},()=>S.music=true]),['☀️','Sabahınız xeyir!']]
};
/* addım-addım: ekranda nə baş verdiyi görünsün */
const lightsOff=()=>Object.keys(S.L).forEach((r,i)=>setTimeout(()=>{S.L[r]=0;render()},i*90));
const STEPS={away:[['İşıqlar söndü',lightsOff],['Kondisioner söndü',()=>{S.ac=false;S.target=17}],['Televizor və musiqi söndü',()=>{S.tv=false;S.music=false}],['Kamin söndü',()=>S.fire=false],['Pərdələr bağlandı',()=>S.blinds=true],['Qaz və su xətti bağlandı',()=>{S.gas=false;S.water=false;S.irrig=false}],['Hovuz və bağ işığı söndü',()=>{S.pool=false;S.party=false;S.garden=false;S.facade=false}],['Qapı kilidləndi',()=>S.locked=true],['Mühafizə və kameralar işə düşdü',()=>{S.alarm=true;S.cam=true}]],
 home:[['Mühafizə söndü, qapı açıldı',()=>{}],['Giriş işığı yandı',()=>S.L.entry=1],['Pərdələr açıldı',()=>S.blinds=false],['Qonaq otağı və mətbəx işığı yandı',()=>{S.L.living=1;S.L.kitchen=1}],['Qaz və su xətti açıldı',()=>{S.gas=true;S.water=true}],['Kondisioner 22°-yə qoşuldu',()=>{S.ac=true;S.climate=true;S.target=22}],['Televizor və kamin yandı',()=>{S.tv=true;S.fire=true}]]};
STEPS.home.shift();STEPS.homeAll=[['Mühafizə söndü, qapı açıldı'],...STEPS.home];
const stBox=$('steps');let stT;const idle=()=>{stBox.classList.remove('on');stBox.innerHTML='<em>“Çıxıram” düyməsinə basın: siz gedəndən sonra evdə nə baş verdiyini addım-addım görəcəksiniz.</em>'};idle();
function showSteps(k){clearTimeout(stT);const l=k==='home'?STEPS.homeAll:STEPS[k];if(!l){idle();return}
 stBox.innerHTML='<b>'+(k==='away'?'Evdən çıxırsınız':'Evə gəlirsiniz')+'</b>'+l.map(x=>`<span>${x[0]}</span>`).join('');stBox.classList.add('on')}
const step=i=>{const x=stBox.querySelectorAll('span');x.forEach((e,j)=>{e.classList.toggle('ok',j<=i);e.classList.toggle('now',j===i)});if(i>=x.length-1)stT=setTimeout(idle,9000)};

/* ev sahibi: həmişə ümumi planda, yaxınlaşdırma yoxdur */
const MAN=(()=>{const g=$('me');let x=560,raf,tm=[];const put=v=>{x=v;g.setAttribute('transform',`translate(${v} 552)`)};
 const to=(tx,ms,done)=>{cancelAnimationFrame(raf);const a=x,t0=performance.now();g.classList.add('wk');g.classList.toggle('lf',tx<a);const f=n=>{const p=Math.min(1,(n-t0)/ms);put(a+(tx-a)*p);if(p<1)raf=requestAnimationFrame(f);else{g.classList.remove('wk');done&&done()}};raf=requestAnimationFrame(f)};
 const clr=()=>{tm.forEach(clearTimeout);tm=[];cancelAnimationFrame(raf)},at=(t,f)=>tm.push(setTimeout(f,t));put(x);
 return{leave(car){clr();S.home=false;put(560);g.classList.remove('gone','sit');to(853,2500);at(3000,()=>car?to(972,1250,()=>g.classList.add('gone')):to(1235,3600,()=>g.classList.add('gone')))},
  enter(){clr();S.home=true;put(972);g.classList.remove('gone','sit');to(853,1200);at(1500,()=>to(560,2900))}}})();
const scBox=$('scenes');
for(const k in SC){const b=document.createElement('button');b.dataset.sc=k;b.innerHTML=`${ico(SC[k][0])}${SC[k][1]}`;b.onclick=()=>{hold=Date.now()+45000;runScene(k)};scBox.appendChild(b)}
let scT=[],hold=0;
function runScene(k){hideHint();showSteps(k);scT.forEach(clearTimeout);scT=[];
 if(k==='party'&&S.party){S.party=false;clearSc();render();toast('🎉','Parti bitdi');return}
 if(k!=='party')S.party=false;
 scBox.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.sc===k));
 const steps=SC[k][2]();let end=0;steps.forEach(([t,f])=>{end=Math.max(end,t);scT.push(setTimeout(()=>{f();render()},t))});
 scT.push(setTimeout(()=>toast(...SC[k][3]),end+250))}
const clearSc=()=>scBox.querySelectorAll('button').forEach(b=>b.classList.remove('on'));

/* ---------- actions ---------- */
let doorT;function openDoor(){svg.classList.add('doorOpen');clearTimeout(doorT);doorT=setTimeout(()=>svg.classList.remove('doorOpen'),1900)}
const TOG={ac:1,facade:1,robot:1,blinds:1,tv:1,fire:1,music:1,garden:1,poolheat:1,gate:1,garage:1,ev:1};
function act(k){hideHint();clearSc();
 if(k.startsWith('light:')){const r=k.slice(6);S.L[r]=S.L[r]>0?0:1}
 else if(TOG[k])S[k]=!S[k];
 else if(k==='pool')S.pool=!S.pool;
 else if(k==='irrig'){S.irrig=!S.irrig;if(S.irrig&&!S.water){S.water=true;svg.classList.remove('puddle','leaking');toast('💧','Su xətti açıldı — suvarma başladı')}else toast(S.irrig?'💧':'🌿',S.irrig?'Suvarma başladı':'Suvarma dayandı')}
 else if(k==='climate'){S.climate=!S.climate;if(S.climate&&!S.gas)toast('⚠️','Qaz xətti bağlıdır')}
 else if(k==='alarm'){S.alarm=!S.alarm;toast(S.alarm?'🛡️':'🔓',S.alarm?'Siqnalizasiya aktivdir':'Siqnalizasiya söndürüldü')}
 else if(k==='cam'){S.cam=!S.cam;toast(S.cam?'🎥':'⏸️',S.cam?'Kameralar qeyd edir':'Kameralar söndürüldü')}
 else if(k==='lock'){S.locked=!S.locked;if(!S.locked){openDoor();toast('🔓','Qapı uzaqdan açıldı')}else toast('🔒','Qapı kilidləndi')}
 else if(k==='gas'){S.gas=!S.gas;toast('☁️',S.gas?'Qaz klapanı açıldı':'Qaz klapanı bağlandı');if(S.gas)svg.classList.remove('gasleak')}
 else if(k==='water'){S.water=!S.water;if(!S.water)S.irrig=false;toast('💧',S.water?'Su klapanı açıldı':'Su klapanı bağlandı');if(S.water)svg.classList.remove('puddle','leaking')}
 render()}
svg.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(a)act(a.dataset.act)});

/* ---------- tests ---------- */
const busy={};
Q('[data-test]').forEach(b=>b.onclick=()=>{hideHint();const k=b.dataset.test;if(busy[k])return;busy[k]=1;
 if(k==='leak'){S.water=true;render();svg.classList.add('leaking','puddle');toast('🚨','Hamamda su sızması!');
  setTimeout(()=>{S.water=false;render();svg.classList.remove('leaking');toast('✅','Su klapanı avtomatik bağlandı');busy[k]=0},1900)}
 if(k==='gas'){S.gas=true;render();svg.classList.add('gasleak');toast('🚨','Mətbəxdə qaz sızması!');
  setTimeout(()=>{S.gas=false;render();toast('✅','Qaz klapanı bağlandı')},1700);
  setTimeout(()=>{svg.classList.remove('gasleak');busy[k]=0},4200)}
 if(k==='motion'){svg.classList.add('intrude');
  setTimeout(()=>{if(S.cam)svg.classList.add('detect','alert');
   if(S.alarm){svg.classList.add('breach');toast('🚨','Perimetr pozuldu — sirena işə düşdü');setTimeout(()=>toast('📞','Mühafizəyə bildiriş göndərildi'),1200)}
   else toast('📸','Darvazada insan aşkarlandı');
   S.garden=true;render()},2400);
  setTimeout(()=>{svg.classList.remove('intrude','detect','alert','breach');busy[k]=0},7600)}
});

/* ---------- render ---------- */
function render(){
 svg.style.setProperty('--facC',S.facC);
 for(const r in S.L){const g=$('rm-'+r);g.classList.toggle('lit',S.L[r]>0);Q('.glow',g).forEach(x=>x.style.opacity=S.L[r])}
 const c=svg.classList;
 const F={acOn:S.ac,blindsDown:S.blinds,tvOn:S.tv,fireOn:S.fire,musicOn:S.music,gardenOn:S.garden,poolOn:S.pool,party:S.party,poolHeat:S.poolheat,irrigOn:S.irrig&&S.water,
  gateOpen:S.gate,garageOpen:S.garage,evCharging:S.car&&S.ev,facadeOn:S.facade,rainOn:S.rain,robotOn:S.robot,outage:S.outage,alarmOn:S.alarm,camOn:S.cam,camOff:!S.cam,unlocked:!S.locked,gasOff:!S.gas,waterOff:!S.water};
 for(const k in F)c.toggle(k,!!F[k]);
 Q('#rm-office .scr')[0].setAttribute('opacity',S.L.office?.95:.35);
 let n=0;for(const k in TE){const[on,txt]=st(k);TE[k].classList.toggle('on',on);TE[k].querySelector('span').textContent=txt;if(on)n++}
 TE.gas.classList.toggle('warn',c.contains('gasleak'));TE.water.classList.toggle('warn',c.contains('leaking'));
 scBox.querySelector('[data-sc=party]').classList.toggle('on',S.party);
 const hot=S.climate&&S.gas;ct.classList.toggle('on',hot);$('cS').textContent=!S.climate?'Sönük':!S.gas?'Qaz yoxdur':'Aktiv';$('cT').textContent=S.target+'°'}

/* ---------- hint ---------- */
let hinted=false;function hideHint(){if(hinted)return;hinted=true;$('hint').style.opacity=0}
setTimeout(hideHint,9000);

/* ---------- sky ---------- */
const mix=(a,b,t)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`;
const C={slabTop:[[56,60,70],[252,251,248]],floor:[[30,25,22],[150,118,88]],wall:[[12,15,24],[92,96,106]],conc:[[34,37,46],[226,222,214]],slab:[[44,48,58],[240,238,233]],stone:[[34,36,42],[196,190,178]],hill:[[7,12,24],[52,92,84]],grass:[[12,26,20],[70,128,72]],tree:[[8,18,15],[38,92,58]],far:[[12,19,40],[118,148,188]]};
const SH=Q('.shadeW'),GR=Q('.gref'),SKD=null;
function sky(){const h=T/60,p=(h-6)/12,s=p>0&&p<1?Math.sin(Math.PI*p):0;
 dayF=Math.min(1,s*1.7);
 const dusk=Math.min(1,Math.max(0,1-Math.abs(h-17.9)/1.1)+Math.max(0,1-Math.abs(h-6.4)/1.1)),night=1-dayF;
 $('skyDay').setAttribute('opacity',dayF);$('skyDusk').setAttribute('opacity',(dusk*.95*(1-dayF*.6)).toFixed(3));
 $('stars').setAttribute('opacity',Math.max(0,1-dayF*1.4-dusk*.7).toFixed(3));
 $('sun').setAttribute('transform',`translate(${100+p*1000} ${440-s*230})`);$('sun').setAttribute('opacity',Math.max(0,Math.min(1,(Math.min(p,1-p)+.03)/.06)).toFixed(2));
 const pm=(((h+12)%24)-6)/12,sm=pm>0&&pm<1?Math.sin(Math.PI*pm):0;$('moon').setAttribute('transform',`translate(${100+pm*1000} ${440-sm*220})`);$('moon').setAttribute('opacity',pm>0&&pm<1?Math.max(0,1-dayF*1.5):0);
 for(const k in C)svg.style.setProperty('--'+k,mix(C[k][0],C[k][1],dayF));
 SH.forEach(r=>{if(!r.closest('#gDoor'))r.setAttribute('opacity',(night*.62).toFixed(2))});
 GR.forEach(r=>r.setAttribute('opacity',(.12+dayF*.6).toFixed(2)));
 $('cityWin').setAttribute('opacity',Math.max(0,1-dayF*1.3));$('clouds').setAttribute('opacity',(.1+dayF*.65).toFixed(2));
 $('shine').setAttribute('opacity',dayF*.9);$('haze2').setAttribute('opacity',(night*.9).toFixed(2));
 $('carShade').setAttribute('opacity',(night*.55).toFixed(2));
 $('carBeam').setAttribute('opacity',driving?(.15+night*.85).toFixed(2):0);
 const bl=S.blinds?.35:1;$('spillL').setAttribute('opacity',(S.L.living*night*bl).toFixed(2));$('spillK').setAttribute('opacity',(S.L.kitchen*night).toFixed(2));
 solar=7.2*Math.pow(s,1.2)*(.93+R()*.07)*(S.rain?.25:1);
 $('solarFlow').setAttribute('opacity',Math.min(1,solar/1.5).toFixed(2));
 const out=7+4*Math.sin(Math.PI*(h-9)/12);
 $('wx').textContent=(dayF>.4?'☀️':dusk>.3?'🌇':'🌙')+' '+Math.round(out)+'°';
 return out}

/* ---------- automation ---------- */
const AUTO=[
 [17*60+55,()=>{S.garden=true;S.pool=true;S.facade=true;toast('🌇','Gün batır: fasad, bağ və hovuz işıqları yandı')}],
 [18*60+30,()=>runScene('home')],
 [20*60,()=>{if(S.rain){toast('🌧️','Yağış yağır: suvarma buraxıldı');return}S.irrig=true;S.water=true;toast('💧','Bağın suvarılması başladı')}],
 [20*60+40,()=>{S.irrig=false;toast('🌿','Suvarma bitdi')}],
 [23*60+30,()=>{if(S.party){toast('🎉','Parti davam edir — gecə rejimi təxirə salındı');return}runScene('night')}],
 [6*60+40,()=>runScene('morning')],
 [8*60+30,()=>runScene('away')]];
const crossed=(m,a,b)=>b>=a?a<m&&m<=b:m>a||m<=b;

/* ---------- chart ---------- */
const cv=$('chart'),cx=cv.getContext('2d');
function size(){const d=devicePixelRatio||1,r=cv.getBoundingClientRect();if(!r.width)return;cv.width=r.width*d;cv.height=r.height*d;cx.setTransform(d,0,0,d,0,0);draw()}
function draw(){const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;cx.clearRect(0,0,w,h);const mx=Math.max(3,...U,...P)*1.15;
 const pts=a=>a.map((v,i)=>[i/(a.length-1)*w,h-3-(v/mx)*(h-8)]);
 const line=(a,col,fill)=>{const p=pts(a);cx.beginPath();p.forEach(([x,y],i)=>i?cx.lineTo(x,y):cx.moveTo(x,y));
  if(fill){cx.lineTo(w,h);cx.lineTo(0,h);cx.closePath();const g=cx.createLinearGradient(0,0,0,h);g.addColorStop(0,fill);g.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=g;cx.fill()}
  else{cx.strokeStyle=col;cx.lineWidth=2;cx.lineJoin='round';cx.stroke();const[lx,ly]=p[p.length-1];cx.beginPath();cx.arc(lx-2,ly,3,0,7);cx.fillStyle=col;cx.fill()}};
 line(P,0,'rgba(255,211,77,.35)');line(P,'#FFD34D');line(U,0,'rgba(76,141,255,.25)');line(U,'#4C8DFF')}
addEventListener('resize',size);

/* ---------- loop ---------- */
const fmt=m=>{m=Math.floor(m);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
function loop(){tick++;const prev=T;
 if(playing&&!dragging){T=(T+.4)%1440;if(T<prev)dayE=0;if(S.auto)AUTO.forEach(([m,f])=>{if(crossed(m,prev,T)&&Date.now()>hold){clearSc();f();render()}})}
 const out=sky(),heat=S.climate&&S.gas;
 if(heat)inT+=(S.target-inT)*.01;else inT+=(out-inT)*.0015;
 svg.classList.toggle('heatOn',heat&&inT<S.target-.15);
 poolT+=S.poolheat?(28-poolT)*.004:(20-poolT)*.0008;
 const lights=Object.values(S.L).reduce((a,b)=>a+b,0),evc=S.car&&S.ev;
 use=.45+lights*.06+(S.tv?.15:0)+(S.ac?.55:0)+(S.music?.06:0)+(heat?.12:0)+(S.poolheat?1.8:0)+(S.pool?.05:0)+(S.garden?.12:0)+(S.facade?.09:0)+(S.robot?.04:0)+(S.irrig?.35:0)+(evc?3.6:0)+R()*.08;
 bat=Math.max(3,Math.min(100,bat+(solar-use)*(S.outage?.04:.02)));dayE+=solar*.4/60;
 const lv=48*bat/100;$('batLvl').setAttribute('y',537-lv);$('batLvl').setAttribute('height',lv);$('batLvl').setAttribute('fill',bat<20?'#FF4D5E':'#36D399');
 const t=fmt(T);$('liveT').textContent=t;$('timeLbl').textContent=t;$('clock').textContent=t;if(!dragging)$('time').value=Math.floor(T);
 if(tick%5===0){U.push(use);U.shift();P.push(solar);P.shift();draw();
  $('stTemp').textContent=inT.toFixed(1)+'°';$('stUse').textContent=use.toFixed(1);$('stSun').textContent=solar.toFixed(1);$('stBat').textContent=Math.round(bat)+'%';
  $('stGrid').textContent=S.outage?'Kəsilib':Math.max(0,use-solar).toFixed(2)+' kW';$('stDay').textContent=dayE.toFixed(1)+' kWh';$('stEv').textContent=evc?'3.6 kW':'—';$('stPool').textContent=poolT.toFixed(1)+'°';
  if(S.poolheat)TE.poolheat.querySelector('span').textContent=poolT.toFixed(1)+'°'}}

/* ---------- controls ---------- */
$('playBtn').onclick=()=>{playing=!playing;$('playBtn').textContent=playing?'❚❚':'▶'};
const tm=$('time');tm.addEventListener('input',()=>{dragging=true;T=+tm.value});tm.addEventListener('change',()=>dragging=false);
tm.addEventListener('pointerup',()=>dragging=false);tm.addEventListener('touchend',()=>dragging=false);
$('autoBtn').onclick=()=>{S.auto=!S.auto;$('autoBtn').classList.toggle('on',S.auto);toast('⚙️',S.auto?'Avtomatika aktivdir':'Avtomatika söndürüldü')};

render();sky();size();setInterval(loop,100);
window.VILLA={hold:n=>hold=Date.now()+n,runScene,S,svg,act,render,toast,openDoor,clearSc,time:()=>fmt(T),dark:()=>dayF<.35};
setTimeout(()=>toast('👆','Otağa, darvazaya, hovuza toxunun'),1200);
})();
