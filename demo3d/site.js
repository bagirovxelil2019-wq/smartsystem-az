(()=>{
const CFG=window.SS_CONFIG||{}, WA=CFG.WA||'994000000000', TEL=CFG.TEL||'+994000000000', TEL_TXT=CFG.TEL_TXT||'+994 XX XXX XX XX';
const $=id=>document.getElementById(id), Q=(s,r=document)=>[...r.querySelectorAll(s)];
Q('[data-wa]').forEach(a=>a.href='https://wa.me/'+WA);
Q('[data-tel]').forEach(a=>a.href='tel:'+TEL);
Q('.telTxt').forEach(e=>e.textContent=TEL_TXT);
const pad=n=>String(n).padStart(2,'0');
const now=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds())};

/* menu */
$('burger').onclick=()=>$('mnav').classList.toggle('open');
Q('#mnav a').forEach(a=>a.onclick=()=>$('mnav').classList.remove('open'));

/* demo bildirişləri yalnız demo görünəndə */
new IntersectionObserver(e=>$('toasts').classList.toggle('hide',!e[0].isIntersecting),{threshold:.1}).observe(document.querySelector('.stage'));

/* marquee */
const tr=$('mqTr');tr.innerHTML+=tr.innerHTML;

/* spotlight */
Q('.spot').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
Q('.rv').forEach(el=>{const sib=[...el.parentElement.children].filter(x=>x.classList.contains('rv'));el.style.transitionDelay=(sib.indexOf(el)%4*70)+'ms';io.observe(el)});

/* services -> contact */
const sel=$('svcSel');
Q('[data-svc]').forEach(c=>c.onclick=()=>{sel.value=c.dataset.svc;$('elaqe').scrollIntoView({behavior:'smooth'})});

/* ===== CAMERAS ===== */
const OBJ={
 ev:['Villa','4–6',['Gecə görmə','Perimetr','Mobil bildiriş'],[['Darvaza','gate'],['Həyət','yard'],['Giriş qapısı','door'],['Qonaq otağı','room']]],
 ofis:['Ofis','6–8',['Resepşn','Server otağı','Bulud arxiv'],[['Resepşn','door'],['Ofis zalı','room'],['Parkinq','yard'],['Şlaqbaum','gate']]],
 magaza:['Mağaza','6–10',['Kassa','Zal','Anbar girişi'],[['Kassa','room'],['Giriş','door'],['Anbar','yard'],['Yükləmə','gate']]],
 anbar:['Anbar','8+',['Perimetr','Rampa','Uzun arxiv'],[['Rampa','gate'],['Rəflər','room'],['Perimetr','yard'],['Xidməti qapı','door']]],
 restoran:['Restoran','6+',['Zal','Mətbəx','Terras'],[['Zal','room'],['Giriş','door'],['Terras','yard'],['Xidməti giriş','gate']]],
 parkinq:['Parkinq','4–6',['Nömrə tanıma','Şlaqbaum','Gecə görmə'],[['Şlaqbaum','gate'],['Sıra A','yard'],['Piyada girişi','door'],['Kassa','room']]]
};
const ctabs=$('ctabs'),feedsEl=$('feeds');
for(const k in OBJ){const b=document.createElement('button');b.className='ctab'+(k==='ev'?' on':'');b.innerHTML=`${OBJ[k][0]}<small>${OBJ[k][1]}</small>`;b.onclick=()=>setObj(k);ctabs.appendChild(b)}
const feeds=[];
for(let i=0;i<4;i++){const f=document.createElement('div');f.className='feed';f.innerHTML=`<canvas></canvas><span class="lb"></span><span class="rc"><i></i>REC</span><span class="ts"></span>`;
 f.onclick=()=>{const one=feedsEl.classList.contains('one');Q('.feed',feedsEl).forEach(x=>x.classList.remove('big'));if(!one){f.classList.add('big');feedsEl.classList.add('one')}else feedsEl.classList.remove('one');sizeF()};
 feedsEl.appendChild(f);feeds.push({el:f,cv:f.querySelector('canvas'),type:'door',off:Math.random()*10})}
function setObj(k){const o=OBJ[k];Q('.ctab',ctabs).forEach((b,i)=>b.classList.toggle('on',Object.keys(OBJ)[i]===k));
 $('recN').textContent=o[1];$('recF').innerHTML=o[2].map(t=>`<li><svg class="ico"><use href="#i-check"/></svg>${t}</li>`).join('');
 $('nvrObj').textContent=o[0].toUpperCase();
 o[3].forEach(([n,t],i)=>{feeds[i].type=t;feeds[i].el.querySelector('.lb').textContent=`CH${i+1} · ${n}`})}
setObj('ev');
function sizeF(){const d=Math.min(devicePixelRatio||1,1.5);feeds.forEach(f=>{const r=f.cv.getBoundingClientRect();if(!r.width)return;f.cv.width=r.width*d;f.cv.height=r.height*d;f.cx=f.cv.getContext('2d');f.cx.setTransform(d,0,0,d,0,0);f.w=r.width;f.h=r.height})}
addEventListener('resize',sizeF);
const G='rgba(150,230,205,', BG1='#0C1714', BG2='#040807';
function box(c,x,y,w,h,label,col){c.strokeStyle=col;c.lineWidth=1.4;c.setLineDash([]);c.strokeRect(x,y,w,h);
 c.font='700 9px JetBrains Mono, monospace';const tw=c.measureText(label).width+8;c.fillStyle=col;c.fillRect(x,y-13,tw,12);c.fillStyle='#fff';c.fillText(label,x+4,y-4)}
function person(c,cx,fy,h,a){c.globalAlpha=a;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(cx,fy,h*.22,h*.04,0,0,7);c.fill();
 c.fillStyle=G+'.55)';c.beginPath();c.arc(cx,fy-h*.88,h*.1,0,7);c.fill();c.beginPath();c.roundRect(cx-h*.15,fy-h*.76,h*.3,h*.46,h*.1);c.fill();
 c.fillRect(cx-h*.12,fy-h*.34,h*.1,h*.34);c.fillRect(cx+h*.02,fy-h*.34,h*.1,h*.34);c.globalAlpha=1}
function draw(f,t){const c=f.cx,w=f.w,h=f.h;if(!c)return;t+=f.off;
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,BG1);g.addColorStop(1,BG2);c.fillStyle=g;c.fillRect(0,0,w,h);
 c.strokeStyle=G+'.16)';c.lineWidth=1;
 if(f.type==='door'){const L=w*.36,R=w*.64,T=h*.2,B=h*.6;c.strokeRect(L,T,R-L,B-T);
  [[0,0,L,T],[w,0,R,T],[0,h,L,B],[w,h,R,B]].forEach(([a,b,x,y])=>{c.beginPath();c.moveTo(a,b);c.lineTo(x,y);c.stroke()});
  for(let i=1;i<6;i++){const k=i/6,y=B+(h-B)*k*k;c.beginPath();c.moveTo(L-(L)*k*k,y);c.lineTo(R+(w-R)*k*k,y);c.stroke()}
  c.fillStyle=G+'.07)';c.fillRect(w*.45,h*.3,w*.1,h*.3);
  const p=(t%6)/6,s=.18+p*p*1.1,fy=B+(h-B)*p*p*.95,ph=h*.5*s,x=w/2+Math.sin(p*5)*w*.03,a=p>.92?(1-p)/.08:Math.min(1,p*6);
  person(c,x,fy,ph,a);if(p>.15&&p<.9)box(c,x-ph*.24,fy-ph,ph*.48,ph,'İNSAN '+(94+Math.floor(p*5))+'%','#FF4D5E')}
 else if(f.type==='yard'){const hz=h*.44;c.fillStyle=G+'.05)';c.fillRect(0,hz,w,h-hz);
  for(let x=0;x<w;x+=w/14){c.beginPath();c.moveTo(x,hz-h*.12);c.lineTo(x,hz);c.stroke()}c.beginPath();c.moveTo(0,hz-h*.09);c.lineTo(w,hz-h*.09);c.stroke();
  c.fillStyle=G+'.08)';[[.15,.1],[.5,.14],[.82,.11]].forEach(([x,r])=>{c.beginPath();c.arc(w*x,hz-h*.16,h*r,0,7);c.fill()});
  c.fillStyle=G+'.04)';c.fillRect(0,h*.62,w,h*.2);c.setLineDash([12,10]);c.beginPath();c.moveTo(0,h*.72);c.lineTo(w,h*.72);c.stroke();c.setLineDash([]);
  const p=(t%5.5)/5.5,cw=w*.26,ch=h*.13,x=-cw+p*(w+cw*1.6),y=h*.6;
  const lg=c.createRadialGradient(x+cw,y+ch*.6,2,x+cw,y+ch*.6,w*.25);lg.addColorStop(0,G+'.35)');lg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=lg;c.fillRect(x+cw-4,y-h*.1,w*.3,h*.35);
  c.fillStyle=G+'.5)';c.beginPath();c.roundRect(x,y,cw,ch,6);c.fill();c.beginPath();c.roundRect(x+cw*.2,y-ch*.6,cw*.55,ch*.7,6);c.fill();
  c.fillStyle='#050A08';c.beginPath();c.arc(x+cw*.22,y+ch,ch*.32,0,7);c.arc(x+cw*.78,y+ch,ch*.32,0,7);c.fill();
  if(x>0&&x+cw<w)box(c,x-3,y-ch*.7,cw+6,ch*1.95,'AVTOMOBİL','#35E0D8')}
 else if(f.type==='room'){for(let i=0;i<9;i++){const k=i/8,y=h*.3+h*.7*k*k;c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
  for(let i=-6;i<=6;i++){c.beginPath();c.moveTo(w/2+i*w*.04,h*.3);c.lineTo(w/2+i*w*.22,h);c.stroke()}
  c.fillStyle=G+'.1)';c.fillRect(w*.08,h*.5,w*.22,h*.12);c.fillRect(w*.7,h*.46,w*.2,h*.13);c.fillRect(w*.4,h*.34,w*.2,h*.07);
  const x=w*(.5+.32*Math.sin(t*.55)),fy=h*(.78+.1*Math.sin(t*1.1)),ph=h*.42;person(c,x,fy,ph,1);
  box(c,x-ph*.24,fy-ph,ph*.48,ph,'İNSAN','#FF4D5E')}
 else{const hz=h*.4;c.fillStyle=G+'.04)';c.beginPath();c.moveTo(w*.42,hz);c.lineTo(w*.58,hz);c.lineTo(w,h);c.lineTo(0,h);c.fill();
  c.beginPath();c.moveTo(w*.42,hz);c.lineTo(0,h);c.moveTo(w*.58,hz);c.lineTo(w,h);c.stroke();
  const p=(t%7)/7,up=p>.38&&p<.78?1:0;f.arm=f.arm==null?0:f.arm+(up-f.arm)*.08;
  const s=p<.38?.25+p/.38*.55:.8+(p-.38)*1.2,cy=hz+(h-hz)*Math.min(1,s*.55),cw=w*.3*s,ch=h*.2*s,cx=w/2-cw/2;
  if(p<.95){c.fillStyle=G+'.45)';c.beginPath();c.roundRect(cx,cy-ch,cw,ch,6*s);c.fill();c.fillStyle='rgba(255,255,230,.8)';c.beginPath();c.arc(cx+cw*.15,cy-ch*.45,3*s,0,7);c.arc(cx+cw*.85,cy-ch*.45,3*s,0,7);c.fill();
   c.fillStyle='#E9F2EE';c.fillRect(cx+cw*.36,cy-ch*.25,cw*.28,ch*.16)}
  const px=w*.2,py=h*.72;c.fillStyle=G+'.4)';c.fillRect(px-6,py-h*.2,12,h*.2);
  c.save();c.translate(px,py-h*.17);c.rotate(-f.arm*1.3);c.fillStyle='#E4EAF5';c.fillRect(0,-3,w*.62,6);c.fillStyle='#FF4D5E';for(let i=1;i<6;i+=2)c.fillRect(w*.1*i,-3,w*.05,6);c.restore();
  if(p>.2&&p<.6)box(c,cx+cw*.3,cy-ch*.33,cw*.4,ch*.3,'NÖMRƏ OXUNDU','#35E0D8')}
 for(let i=0;i<160;i++){c.fillStyle=`rgba(200,255,230,${Math.random()*.12})`;c.fillRect(Math.random()*w,Math.random()*h,1.2,1.2)}
 const v=c.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,w*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.6)');c.fillStyle=v;c.fillRect(0,0,w,h)}
let camOn=false,t0=performance.now(),lastTs=0;
new IntersectionObserver(e=>{camOn=e[0].isIntersecting;if(camOn){sizeF();requestAnimationFrame(camLoop)}},{threshold:.05}).observe(feedsEl);
function camLoop(ts){if(!camOn)return;const t=(ts-t0)/1000;feeds.forEach(f=>{if(f.el.offsetParent)draw(f,t)});
 if(ts-lastTs>500){lastTs=ts;const d=new Date(),s=`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())} ${now()}`;$('nvrClock').textContent=s;feeds.forEach(f=>f.el.querySelector('.ts').textContent=s)}
 requestAnimationFrame(camLoop)}

/* ===== ACCESS LOG ===== */
const WHO=['Əməkdaş #1043','Əməkdaş #0871','Qonaq','Kuryer','Mühasibat #12','Direktor','Texniki xidmət','Əməkdaş #1290','Satış #07','Əməkdaş #0532'];
const MET=[['Kart','i-card'],['Üz tanıma','i-face'],['QR','i-qr'],['Barmaq izi','i-finger']];
const DOOR=['Əsas giriş','Server otağı','Anbar','3-cü mərtəbə'];
let cIn=247,cNow=86,cNo=3,accOn=false;const rows=$('rows'),arm=$('arm'),gl=$('glight');
function addRow(back){const park=Math.random()<.3,ok=Math.random()>.12;
 const who=park?'Avtomobil':WHO[Math.random()*WHO.length|0],m=park?['Nömrə','i-car']:MET[Math.random()*MET.length|0],door=park?'Parkinq':DOOR[Math.random()*DOOR.length|0];
 const r=document.createElement('div');r.className='row';
 const d=new Date(Date.now()-(back||0)*1000),tt=pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds());
 r.innerHTML=`<span class="tm">${tt}</span><div><b>${who}</b><small><svg class="ico"><use href="#${m[1]}"/></svg>${m[0]} · ${door}</small></div><span class="pill ${ok?'ok':'no'}">${ok?'İCAZƏ':(park?'QEYDİYYATSIZ':'RƏDD')}</span>`;
 rows.prepend(r);while(rows.children.length>9)rows.lastChild.remove();
 if(ok){cIn++;cNow+=Math.random()<.65?1:-1}else cNo++;
 $('cIn').textContent=cIn;$('cNow').textContent=cNow;$('cNo').textContent=cNo;
 gl.setAttribute('fill',ok?'#36D399':'#FF4D5E');setTimeout(()=>gl.setAttribute('fill','#3A4256'),900);
 if(ok&&park){arm.classList.add('up');setTimeout(()=>arm.classList.remove('up'),1700)}}
for(let i=6;i>0;i--)addRow(i*23+Math.random()*15|0);
Q('.row',rows).forEach(r=>r.style.animation='none');
new IntersectionObserver(e=>accOn=e[0].isIntersecting,{threshold:.05}).observe(rows);
setInterval(()=>{if(accOn)addRow()},1900);

/* ===== FORM ===== */
Q('#objs button').forEach(b=>b.onclick=()=>{Q('#objs button').forEach(x=>x.classList.remove('on'));b.classList.add('on')});
$('form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,ad=f.ad.value.trim(),tel=f.tel.value.trim(),okT=tel.replace(/\D/g,'').length>=7;
 $('fName').classList.toggle('err',!ad);$('fTel').classList.toggle('err',!okT);if(!ad||!okT)return;
 const obj=(document.querySelector('#objs .on')||{}).textContent||'';
 const msg=`Salam! smartsystem.az demosundan yazıram.\n\nAd: ${ad}\nTelefon: ${tel}\nXidmət: ${f.svc.value}\nObyekt: ${obj}`;
 window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(msg),'_blank')});
})();
