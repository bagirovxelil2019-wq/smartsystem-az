/* Ağıllı villa: 2D səhnə. Bütün çizgilər burada koddan yaranır. */
(()=>{
const G=700,F1=536,F2=520,U1=356;/* yer, alt mərtəbənin tavanı, üst mərtəbənin döşəməsi, üst tavan */
const r=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const rr=(x,y,w,h,q,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${e}/>`;
const c=(x,y,q,f,e='')=>`<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`;
const el=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const p=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const ln=(d,s,w,e='')=>`<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" ${e}/>`;
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};

const ROOMS={
 kitchen:{n:'Mətbəx',x:448,y:F1,w:242,h:164,wall:'#DDE6DA',lamp:[568,560]},
 living:{n:'Qonaq otağı',x:698,y:F1,w:284,h:164,wall:'#EADDCB',lamp:[836,552]},
 hall:{n:'Giriş',x:990,y:F1,w:182,h:164,wall:'#E8E2D6',lamp:[1090,552]},
 bedroom:{n:'Yataq otağı',x:408,y:U1,w:260,h:164,wall:'#CBD5E8',lamp:[540,372]},
 bath:{n:'Hamam',x:676,y:U1,w:124,h:164,wall:'#CBE3E5',lamp:[738,372]},
 office:{n:'Kabinet',x:808,y:U1,w:174,h:164,wall:'#DCD4C2',lamp:[892,372]},
 landing:{n:'Üst dəhliz',x:990,y:U1,w:182,h:164,wall:'#EAE4D9',lamp:[1090,372]},
 garage:{n:'Qaraj',x:1238,y:572,w:206,h:128,wall:'#C8CED8',lamp:[1340,584]}};

/* ---------- mebel ---------- */
const win=(id,x,y,w,h)=>`<g>${r(x,y,w,h,'var(--win)')}<path d="M${x} ${y+h}l${w*.42} ${-h}h${w*.2}l${-w*.42} ${h}z" fill="#fff" opacity=".16"/>${ln(`M${x+w/2} ${y}v${h}`,'#F6F3EC',3)}<rect class="bl" data-bl="${id}" x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#gBl)"/>${`<rect x="${x-2}" y="${y-2}" width="${w+4}" height="${h+4}" fill="none" stroke="#F6F3EC" stroke-width="4"/>`}${r(x-5,y+h+1,w+10,4,'#fff')}</g>`;
const plant=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${p('M-9 0h18l-3 -18h-12z','#C9764A')}${ln('M0 -18C-2 -34 -10 -40 -16 -44M0 -18C2 -36 4 -46 2 -56M0 -18C4 -30 12 -38 18 -40','#3D7A4E',2.4)}${el(-17,-46,9,5,'#4F9A63','transform="rotate(35 -17 -46)"')}${el(2,-59,5,10,'#5BAA70')}${el(19,-42,9,5,'#4F9A63','transform="rotate(-30 19 -42)"')}${el(-8,-34,8,4.500,'#3F8754','transform="rotate(20 -8 -34)"')}${el(9,-32,8,4.500,'#3F8754','transform="rotate(-25 9 -32)"')}</g>`;
const ac=(x,y)=>`<g>${rr(x,y,62,17,5,'#F7F9FC')}${r(x+5,y+12,52,2,'#C7D1DE')}<circle class="acled" cx="${x+54}" cy="${y+6}" r="1.800"/><g class="acf">${[0,1,2,3].map(i=>ln(`M${x+10+i*14} ${y+20}q-6 12 0 22t0 20`,'var(--acc)',2.4,`style="animation-delay:-${i*.35}s"`)).join('')}</g></g>`;
const pend=(x,y0,y1,id)=>`${ln(`M${x} ${y0}V${y1-10}`,'#3B4252',1.6)}${p(`M${x-13} ${y1}q13 -22 26 0z`,'#2F3646')}<ellipse class="bulb" data-b="${id}" cx="${x}" cy="${y1+1}" rx="7" ry="3"/>`;
const spots=(xs,y,id)=>xs.map(x=>`${r(x-6,y,12,3,'#fff')}<rect class="bulb" data-b="${id}" x="${x-4}" y="${y+2}" width="8" height="2.500"/>`).join('');

const F={
kitchen:`
 ${[0,1,2,3,4,5,6,7].map(i=>r(492+i*18.5,606,17.5,14,i%2?'#F4F7F2':'#EAF0E8')+r(492+i*18.5,621,17.5,14,i%2?'#EAF0E8':'#F4F7F2')).join('')}
 ${rr(494,560,50,44,3,'#5E7F6C')}${ln('M519 562v40','#4C6B5A',1.5)}${rr(598,560,50,44,3,'#5E7F6C')}${ln('M623 562v40','#4C6B5A',1.5)}
 ${r(548,536,46,34,'#B9C1CB')}${p('M542 570h58l6 14h-70z','#98A2B0')}
 ${rr(450,574,40,126,4,'#E9EDF2')}${ln('M450 624h40','#C3CBD6',2)}${ln('M484 584v28M484 634v36','#8A95A6',2.6)}${rr(456,584,14,9,2,'#17233F')}<path d="M459 588.500h8" stroke="#3AD0FF" stroke-width="1.500"/>
 ${r(490,636,160,6,'#F7F3EA')}${r(492,642,156,58,'#6F917D')}${ln('M544 644v54M598 644v54','#587766',1.5)}${rr(549,648,44,44,3,'#232B3A')}${rr(554,658,34,26,2,'#3A4560')}<rect class="ovl" x="554" y="658" width="34" height="26" rx="2"/>${ln('M553 652.500h36','#AEB8C6',2)}
 ${ln('M506 652h22M614 652h22','#CFE0D5',2)}
 ${r(552,633,38,3,'#1A2030')}
 ${rr(560,620,20,13,3,'#D95B43')}${ln('M580 625h8','#7D2F22',3)}
 <g class="cof">${rr(498,608,26,28,3,'#2B3346')}${r(502,614,18,6,'#E9EDF2')}${rr(506,627,10,9,1.500,'#fff')}<g class="cst">${ln('M509 624q-3 -5 0 -9','#fff',1.8)}${ln('M513 624q3 -5 0 -9','#fff',1.8)}</g></g>
 ${rr(606,622,9,14,2,'#E8B04A')}${rr(618,618,8,18,2,'#fff')}${rr(629,625,12,11,3,'#4C8C6B')}
 ${rr(656,590,30,40,2,'#fff')}${p('M660 624l8 -14 6 8 4 -5 5 11z','#8FB89A')}${c(677,601,4,'#F1BC5A')}
 ${plant(668,700,.8)}${pend(470,F1,560,'kitchen')}`,
living:`
 ${r(698,F1,284,164,'url(#pPanel)','opacity=".5"')}
 ${rr(712,582,116,66,4,'#141B2B')}<g class="tv"><rect x="716" y="586" width="108" height="58" fill="url(#gTv)"/><path d="M716 644l30 -26 20 14 26 -24 32 22v14z" fill="#0D2B4F" opacity=".55"/><circle class="tvb" cx="744" cy="606" r="8" fill="#FFE3A1"/></g>${ln('M716 586l108 58','#2A3550',1,'class="tvoff"')}
 ${rr(704,664,136,36,3,'#8A5F3E')}${rr(712,670,92,22,2,'#1B1413')}<g class="fire">${[0,1,2,3,4,5,6].map(i=>p(`M${718+i*12} 692q-6 -9 1 -18q3 6 5 9q3 -3 2 -7q6 8 1 16z`,i%2?'#FFB13C':'#FF7A2F',`style="animation-delay:-${(i*.13).toFixed(2)}s"`)).join('')}</g>${rr(812,670,20,24,2,'#6E4A2F')}${c(822,682,2,'#E8D3B9')}
 ${win('living',862,562,102,64)}
 ${ln('M848 700V610q0 -16 -14 -18','#3B4252',2.6)}${el(848,699,12,2.500,'#3B4252')}${p('M822 600q2 -13 14 -14q12 1 14 14z','#F0E4CF')}<ellipse class="bulb" data-b="living" cx="836" cy="600" rx="11" ry="3"/>
 ${el(900,700,86,5,'#B9543F')}${el(900,700,70,3.500,'#D98B6B')}
 ${rr(862,640,112,34,9,'#4B6B93')}${rr(868,662,100,24,6,'#5C7FA9')}${rr(856,650,16,42,7,'#43618A')}${rr(964,650,16,42,7,'#43618A')}${r(864,690,5,10,'#2A3346')}${r(967,690,5,10,'#2A3346')}${rr(878,646,24,20,5,'#F0B35A','transform="rotate(-8 890 656)"')}${rr(938,646,24,20,5,'#EDE6DA','transform="rotate(7 950 656)"')}
 ${rr(798,642,8,20,2,'#273047')}${c(802,656,2.600,'#5C6C8E')}<g class="notes"><text x="800" y="636">♪</text><text x="808" y="630">♫</text><text x="794" y="626">♪</text></g>
 ${ac(884,541)}`,
hall:`
 <g>${Array.from({length:9},(_,i)=>`${r(1003+i*16.2,520+i*20,17,180-i*20,i%2?'#CDB59A':'#D6BFA5')}${r(1001+i*16.2,519+i*20,20,4,'#8A5F3E')}`).join('')}</g>
 ${ln('M1004 484L1150 664','#3B4252',3)}${Array.from({length:8},(_,i)=>ln(`M${1012+i*18} ${494+i*22}v${30}`,'#3B4252',1.6)).join('')}
 ${rr(1140,606,16,24,2,'#17233F')}<rect class="pnl" x="1142" y="609" width="12" height="13" rx="1"/>
 ${spots([1050,1130],F1,'hall')}`,
bedroom:`
 ${r(408,470,260,50,'#B9C5DC')}${ln('M408 470h260','#A4B2CE',2)}
 ${win('bedroom',464,384,104,58)}
 ${rr(424,452,12,68,3,'#7C5A40')}${rr(432,494,150,16,3,'#8A6647')}${rr(434,482,146,16,6,'#F4F1EA')}${rr(438,470,34,15,6,'#fff')}${r(440,510,6,10,'#5A412D')}${r(570,510,6,10,'#5A412D')}
 ${rr(590,488,26,32,3,'#8A6647')}${ln('M596 502h14','#D9C0A5',1.6)}${ln('M603 488v-10','#3B4252',2)}${p('M594 478l4 -14h10l4 14z','#F0E4CF')}<ellipse class="bulb" data-b="bedroom" cx="603" cy="478" rx="8" ry="2.500"/>
 ${rr(622,384,44,136,3,'#E9E3D8')}${ln('M644 386v132','#CFC6B6',2)}${ln('M640 448v14M648 448v14','#8A7A63',2)}
 ${ac(588,360)}${spots([480,560],U1,'bedroom')}`,
bath:`
 ${Array.from({length:7},(_,i)=>ln(`M676 ${380+i*22}h124`,'#B6D3D6',1)).join('')}${Array.from({length:6},(_,i)=>ln(`M${696+i*20} 356v164`,'#B6D3D6',1)).join('')}
 ${win('bath',694,376,40,34)}
 ${c(778,424,16,'#EAF7F9','stroke="#fff" stroke-width="4"')}<circle class="bulbr" data-b="bath" cx="778" cy="424" r="19"/>
 ${rr(764,470,30,8,3,'#fff')}${r(774,478,10,42,'#E8EEF2')}${ln('M779 470v-9h-7','#8A97A8',2.5)}
 ${p('M682 484h74v14q0 18 -18 18h-38q-18 0 -18 -18z','#fff')}${rr(678,480,82,6,3,'#F0F5F7')}${r(694,514,7,6,'#9AA7B5')}${r(738,514,7,6,'#9AA7B5')}${ln('M686 480v-62h20','#8A97A8',2.6)}${p('M700 418h14l3 5h-20z','#8A97A8')}
 ${el(716,481,24,4,'#DDF1F6')}
 <g class="leak">${[0,1,2].map(i=>c(752+i*3,500,2.400,'#3E9BEA',`style="animation-delay:-${i*.25}s"`)).join('')}<ellipse class="pud" cx="740" cy="518" rx="46" ry="4" fill="#4BA8F0"/></g>
 ${spots([738],U1,'bath')}`,
office:`
 ${rr(814,392,40,128,2,'#8A6647')}${[0,1,2,3].map(k=>r(817,396+k*31,34,27,'#5E432E')).join('')}${[['#D95B43',4,20],['#F0B35A',9,17],['#4B6B93',14,21],['#EDE6DA',19,16],['#5E7F6C',24,20]].map(([f,x,h])=>r(816+x,423-h,4,h,f)).join('')}${[['#4B6B93',3,18],['#EDE6DA',8,21],['#D95B43',21,19]].map(([f,x,h])=>r(816+x,454-h,4,h,f)).join('')}${rr(822,466,14,18,3,'#E9EDF2')}${c(842,510,6,'#F0B35A')}
 ${win('office',884,382,82,52)}
 ${r(890,474,84,5,'#A7784F')}${r(894,479,4,41,'#3B4252')}${r(966,479,4,41,'#3B4252')}
 ${rr(918,438,48,30,3,'#141B2B')}<g class="pcs"><rect x="921" y="441" width="42" height="24" fill="#1B56C9"/><path d="M925 460l7 -8 6 4 8 -10 12 14z" fill="#7FD6FF"/></g>${r(939,468,6,6,'#3B4252')}${rr(904,470,16,4,1.500,'#DDE3EC')}
 ${ln('M868 520h26M881 520v-18','#3B4252',3)}${rr(866,496,32,7,3,'#2F3A55')}${rr(862,462,8,38,4,'#2F3A55')}
 ${spots([860,930],U1,'office')}`,
landing:`
 ${win('landing',1078,382,76,60)}
 ${rr(1096,486,54,24,8,'#C96F4A')}${rr(1142,462,14,48,7,'#B9603E')}${r(1100,508,4,12,'#3B2A1E')}${r(1146,508,4,12,'#3B2A1E')}
 ${plant(1078,520,.9)}
 ${ln('M1004 486h52','#3B4252',3)}${[1006,1022,1038,1054].map(x=>ln(`M${x} 486v34`,'#3B4252',1.8)).join('')}
 ${spots([1040,1120],U1,'landing')}`,
garage:`
 ${rr(1246,596,44,4,1,'#7D8798')}${rr(1250,582,10,14,1,'#D95B43')}${rr(1263,585,8,11,1,'#4B6B93')}${rr(1275,580,11,16,1,'#F0B35A')}
 ${ln('M1246 640h40','#7D8798',3)}${ln('M1254 640v18M1264 640v12M1274 640v20','#5B6474',3)}
 ${rr(1398,606,22,40,5,'#F7F9FC')}<rect class="evb" x="1403" y="612" width="12" height="7" rx="1.500"/>${ln('M1409 646q2 34 -20 30','#1F2738',3)}
 ${spots([1290,1390],572,'garage')}`};

/* ---------- fiqur ---------- */
function person(id,o){const L=(k)=>`<g data-j="${k}h"><path d="M0 0V26" stroke="${o.pants}" stroke-width="9.500" stroke-linecap="round"/><g data-j="${k}k" transform="translate(0 26)"><path d="M0 0V22" stroke="${o.pants}" stroke-width="8" stroke-linecap="round"/><path d="M-4 26q-1 -6 4 -6h3q7 2 8 6z" fill="${o.shoe}"/></g></g>`;
 const A=(k,f)=>`<g data-j="${k}s"><path d="M0 0V17" stroke="${f}" stroke-width="7.500" stroke-linecap="round"/><g data-j="${k}e" transform="translate(0 17)"><path d="M0 0V13" stroke="${f}" stroke-width="6.500" stroke-linecap="round"/><circle cx="0" cy="17" r="4" fill="${o.skin}"/></g></g>`;
 return `<g id="${id}" class="act" style="display:none"><g data-j="flip"><g data-j="hip"><g data-j="fa" transform="translate(-1 -30)">${A('f',o.top2)}</g><g data-j="fl" opacity=".82">${L('f')}</g><g data-j="tor"><path d="M-9 1L-9 -26Q-9 -36 0 -36Q9 -36 9.500 -26L9 1Q0 5 -9 1Z" fill="${o.top}"/>${o.strap||''}<path d="M-3 -36h6v-6h-6z" fill="${o.skin}"/><g data-j="head"><circle cx="1" cy="-50" r="10.500" fill="${o.skin}"/>${o.hair}<circle cx="7.500" cy="-51" r="1.300" fill="#2a1c14"/><path d="M6 -45.500q2.500 1 4 -.8" stroke="#8c5a42" stroke-width="1.200" fill="none" stroke-linecap="round"/></g></g>${L('n')}<g data-j="na" transform="translate(1 -30)">${A('n',o.top)}</g>${o.extra||''}</g></g></g>`}
const LOOK={
 me:{skin:'#EDB893',top:'#1769FF',top2:'#0F4FC9',pants:'#27324B',shoe:'#fff',hair:'<path d="M-9.500 -50Q-12 -63 0 -63Q12 -63 11 -54Q5 -57 1 -56Q-3 -55 -3 -50Q-4 -46 -8 -46Q-9.500 -47 -9.500 -50Z" fill="#3B2417"/>'},
 cour:{skin:'#E3AA82',top:'#E8762D',top2:'#C55D1C',pants:'#3A4152',shoe:'#1E2433',hair:'<path d="M-10 -53Q-9 -63 1 -63Q12 -63 12 -54L17 -53V-51H-9Z" fill="#C55D1C"/>',extra:'<g transform="translate(6 -22)"><rect width="24" height="18" rx="2" fill="#D9A765"/><path d="M0 7h24" stroke="#B98446" stroke-width="2.500"/></g>'},
 thief:{skin:'#D9A47F',top:'#262B38',top2:'#1B1F2A',pants:'#1B1F2A',shoe:'#0E1118',hair:'<path d="M-10 -50Q-11 -62 1 -62Q12 -62 12 -52L11 -49H-10Z" fill="#14171F"/><path d="M-9 -47Q1 -43 11 -47V-42Q1 -37 -9 -42Z" fill="#14171F"/>'}};
const dog=`<g id="dog" class="act"><g data-j="flip"><g data-j="b1"><path d="M0 0V13" stroke="#B87A45" stroke-width="5" stroke-linecap="round"/></g><g data-j="b3"><path d="M0 0V13" stroke="#B87A45" stroke-width="5" stroke-linecap="round"/></g><g data-j="tail"><path d="M0 0q-9 -4 -10 -14" stroke="#D9995C" stroke-width="5" fill="none" stroke-linecap="round"/></g><g data-j="body"><rect x="-19" y="-29" width="38" height="17" rx="8.500" fill="#D9995C"/><path d="M8 -16q8 4 10 -4v-6h-10z" fill="#F6E3CB"/><g data-j="hd"><circle cx="21" cy="-34" r="9.500" fill="#D9995C"/><rect x="24" y="-35" width="13" height="8" rx="4" fill="#F0CFA6"/><circle cx="36" cy="-33" r="2" fill="#26190f"/><circle cx="24" cy="-37" r="1.500" fill="#26190f"/><path d="M14 -40q-7 3 -4 14q6 -2 7 -11z" fill="#9C6334"/><rect x="12" y="-27" width="11" height="3.500" rx="1.700" fill="#1769FF"/></g></g><g data-j="b2"><path d="M0 0V13" stroke="#D9995C" stroke-width="5" stroke-linecap="round"/></g><g data-j="b4"><path d="M0 0V13" stroke="#D9995C" stroke-width="5" stroke-linecap="round"/></g></g></g>`;
const wheel=(k,x)=>`<g transform="translate(${x} -16)"><g data-w="${k}">${c(0,0,16,'#171C28')}${c(0,0,10.500,'#C9D2DF')}${[0,72,144,216,288].map(a=>`<path d="M0 0V-10" stroke="#5C6880" stroke-width="3" transform="rotate(${a})"/>`).join('')}${c(0,0,3,'#2A3346')}</g></g>`;
const car=`<g id="car" class="act">${el(0,0,104,4,'#000','opacity=".28"')}<polygon id="beam" points="-98,-36 -330,-62 -330,2 -98,-24" fill="url(#gBeam)" opacity="0"/>
 <path d="M-98 -22Q-100 -36 -84 -39L-56 -44Q-34 -66 -4 -67H22Q52 -66 70 -46L88 -43Q99 -40 99 -28V-18Q99 -12 92 -12H-91Q-98 -13 -98 -22Z" fill="#1769FF"/><path d="M-98 -22Q-98 -26 -96 -29H99V-18Q99 -12 92 -12H-91Q-98 -13 -98 -22Z" fill="#0F4FC9"/>
 <path d="M-46 -45Q-29 -60 -4 -61H2V-45Z" fill="var(--glass)"/><path d="M8 -61H22Q44 -60 58 -45H8Z" fill="var(--glass)"/><g id="cardrv"><circle cx="-14" cy="-52" r="6.500" fill="#EDB893"/><path d="M-22 -45q8 -6 16 0z" fill="#1769FF"/><path d="M-20 -53q1 -8 7 -7q7 0 6 6q-6 -3 -13 1z" fill="#3B2417"/></g>
 ${ln('M5 -44V-16M-52 -40Q-56 -26 -50 -14','#0A3C9E',1.6)}${ln('M12 -37h10M-34 -37h10','#BFD5FF',2.4)}<rect class="hl" x="-98" y="-36" width="13" height="7" rx="3"/><rect class="tl" x="90" y="-38" width="9" height="7" rx="2.500"/>${wheel(1,-58)}${wheel(2,60)}</g>`;

/* ---------- xarici mühit ---------- */
let city='',cw='';for(let x=-380;x<2000;){const w=40+rnd()*56,h=60+rnd()*150;city+=r(x.toFixed(0),(640-h).toFixed(0),w.toFixed(0),(h+70).toFixed(0),'var(--city)');for(let yy=652-h;yy<628;yy+=17)for(let xx=x+8;xx<x+w-8;xx+=14)if(rnd()<.36)cw+=r(xx.toFixed(0),yy.toFixed(0),6,8,'#FFD98A');x+=w+3+rnd()*12}
let stars='';for(let i=0;i<110;i++)stars+=`<circle cx="${(-380+rnd()*2380).toFixed(0)}" cy="${(-380+rnd()*780).toFixed(0)}" r="${(.7+rnd()*1.500).toFixed(1)}" fill="#fff" class="tw" style="animation-delay:-${(rnd()*4).toFixed(1)}s"/>`;
const cloud=(x,y,s,d)=>`<g class="cl" style="animation-duration:${d}s"><g transform="translate(${x} ${y}) scale(${s})">${el(0,0,70,19,'#fff')}${el(-30,-12,32,22,'#fff')}${el(14,-20,42,29,'#fff')}${el(48,-6,30,17,'#fff')}</g></g>`;
const tree=(x,s,d)=>`<g transform="translate(${x} ${G}) scale(${s})"><path d="M-6 0Q-3 -60 -4 -110H5Q4 -60 8 0Z" fill="var(--trunk)"/><g class="sway" style="animation-delay:-${d}s"><circle cx="0" cy="-150" r="46" fill="var(--leaf)"/><circle cx="-34" cy="-124" r="33" fill="var(--leaf)"/><circle cx="36" cy="-126" r="35" fill="var(--leaf2)"/><circle cx="8" cy="-178" r="31" fill="var(--leaf2)"/><circle cx="-16" cy="-160" r="20" fill="var(--leaf2)" opacity=".7"/></g></g>`;
const cyp=(x,h)=>`<g class="sway" style="animation-delay:-${(x%5)}s">${p(`M${x} ${G}q-17 ${-h*.35} 0 ${-h}q17 ${h*.65} 0 ${h}z`,'var(--leaf)')}${p(`M${x+2} ${G}q10 ${-h*.35} 0 ${-h*.9}q6 ${h*.6} 0 ${h*.9}z`,'var(--leaf2)','opacity=".6"')}</g>`;
const bush=(x,s)=>`<g transform="translate(${x} ${G}) scale(${s})">${el(0,-12,30,18,'var(--leaf)')}${el(-20,-8,20,13,'var(--leaf2)')}${el(20,-9,21,14,'var(--leaf2)')}${[[-12,-20],[6,-24],[18,-14],[-24,-10]].map(([a,b])=>c(a,b,2.600,'#FFB3C7')).join('')}</g>`;
const glamp=x=>`<g>${r(x-2,656,4,44,'#2A3346')}${rr(x-7,646,14,12,3,'#2A3346')}<rect class="gb" x="${x-5}" y="648" width="10" height="8" rx="2"/><path class="gg" d="M${x-7} 658L${x-46} 700H${x+46}L${x+7} 658Z" fill="url(#gCone)"/></g>`;
const spr=x=>`<g transform="translate(${x} ${G})">${r(-2,-7,4,7,'#2A3346')}<g class="jets">${[-78,-52,-26,26,52,78].map((d,i)=>ln(`M0 -7Q${d*.5} ${-58+Math.abs(d)*.2} ${d} -1`,'#BFE6FF',2,`style="animation-delay:-${i*.1}s"`)).join('')}</g></g>`;

const svg=`
<defs>
 <linearGradient id="gN" x2="0" y2="1"><stop offset="0" stop-color="#070D26"/><stop offset=".6" stop-color="#16244F"/><stop offset="1" stop-color="#2D3F77"/></linearGradient>
 <linearGradient id="gD" x2="0" y2="1"><stop offset="0" stop-color="#4FA8F5"/><stop offset=".7" stop-color="#BFE3FF"/><stop offset="1" stop-color="#EAF6FF"/></linearGradient>
 <linearGradient id="gS" x2="0" y2="1"><stop offset="0" stop-color="#3A3F86"/><stop offset=".45" stop-color="#C5668A"/><stop offset=".75" stop-color="#FF9E6B"/><stop offset="1" stop-color="#FFD29A"/></linearGradient>
 <radialGradient id="gSun"><stop offset="0" stop-color="#FFF3C9"/><stop offset=".24" stop-color="#FFD978"/><stop offset=".3" stop-color="#FFD978" stop-opacity=".45"/><stop offset="1" stop-color="#FFD978" stop-opacity="0"/></radialGradient>
 <radialGradient id="gMoon"><stop offset="0" stop-color="#DDE8FF" stop-opacity=".6"/><stop offset="1" stop-color="#DDE8FF" stop-opacity="0"/></radialGradient>
 <linearGradient id="gEarth" x2="0" y2="1"><stop offset="0" stop-color="var(--e1)"/><stop offset="1" stop-color="var(--e2)"/></linearGradient>
 <linearGradient id="gW" x2="0" y2="1"><stop offset="0" stop-color="#5FD3EE"/><stop offset="1" stop-color="#1D78B8"/></linearGradient>
 <radialGradient id="gPool"><stop offset="0" stop-color="#C9FFFF" stop-opacity=".95"/><stop offset="1" stop-color="#4FE3F5" stop-opacity="0"/></radialGradient>
 <linearGradient id="gBl" x2="0" y2=".125" spreadMethod="repeat"><stop offset="0" stop-color="#F3ECDF"/><stop offset=".8" stop-color="#E4DACA"/><stop offset="1" stop-color="#BFB3A0"/></linearGradient>
 <linearGradient id="gTv" x2="1" y2="1"><stop offset="0" stop-color="#FF8A5C"/><stop offset=".5" stop-color="#C55BC0"/><stop offset="1" stop-color="#3B6BE8"/></linearGradient>
 <linearGradient id="gBeam" x1="1" x2="0"><stop offset="0" stop-color="#FFF4C9" stop-opacity=".75"/><stop offset="1" stop-color="#FFF4C9" stop-opacity="0"/></linearGradient>
 <linearGradient id="gCone" x2="0" y2="1"><stop offset="0" stop-color="#FFE3A3" stop-opacity=".7"/><stop offset="1" stop-color="#FFE3A3" stop-opacity="0"/></linearGradient>
 <linearGradient id="gFac" x2="0" y2="1"><stop offset="0" stop-color="var(--fac)" stop-opacity=".75"/><stop offset="1" stop-color="var(--fac)" stop-opacity="0"/></linearGradient>
 <linearGradient id="gHeat" x2="0" y2="1"><stop offset="0" stop-color="#FF7A3D" stop-opacity="0"/><stop offset="1" stop-color="#FF7A3D" stop-opacity=".6"/></linearGradient>
 <linearGradient id="gPv" x2="1" y2="1"><stop offset="0" stop-color="#2E62D9"/><stop offset="1" stop-color="#0E2766"/></linearGradient>
 <pattern id="pWood" width="16" height="60" patternUnits="userSpaceOnUse"><rect width="16" height="60" fill="#B07A4C"/><rect width="1.600" height="60" fill="#8A5A34"/><rect x="8" width="1" height="60" fill="#C28D5E"/></pattern>
 <pattern id="pFl" width="46" height="8" patternUnits="userSpaceOnUse"><rect width="46" height="8" fill="#B98A5E"/><path d="M0 0H46M22 0V8" stroke="#94683F" stroke-width="1.500"/></pattern>
 <pattern id="pPanel" width="22" height="40" patternUnits="userSpaceOnUse"><rect width="1.200" height="40" fill="#CDB99F"/></pattern>
 <pattern id="pGate" width="13" height="80" patternUnits="userSpaceOnUse"><rect width="8.500" height="80" fill="var(--gate)"/></pattern>
 ${Object.entries(ROOMS).map(([k,o])=>`<radialGradient id="gl-${k}" gradientUnits="userSpaceOnUse" cx="${o.lamp[0]}" cy="${o.lamp[1]}" r="${o.w*.72}"><stop offset="0" stop-color="var(--c-${k})" stop-opacity=".85"/><stop offset=".35" stop-color="var(--c-${k})" stop-opacity=".32"/><stop offset="1" stop-color="var(--c-${k})" stop-opacity="0"/></radialGradient>`).join('')}
 <clipPath id="cPool"><path d="M66 706H336V792Q336 806 322 806H80Q66 806 66 792Z"/></clipPath><clipPath id="cHouse"><rect x="400" y="340" width="780" height="360"/></clipPath>
</defs>
<g id="world">
 <rect x="-400" y="-400" width="2400" height="1120" fill="url(#gN)"/><rect id="skS" x="-400" y="-400" width="2400" height="1120" fill="url(#gS)"/><rect id="skD" x="-400" y="-400" width="2400" height="1120" fill="url(#gD)"/>
 <g id="stars">${stars}</g>
 <g id="moon">${c(0,0,86,'url(#gMoon)')}${c(0,0,25,'#F1F4FF')}${c(-8,-6,5,'#D5DDF3')}${c(8,7,4,'#D5DDF3')}${c(5,-10,2.500,'#D5DDF3')}</g><g id="sun">${c(0,0,110,'url(#gSun)')}</g>
 <g id="clouds">${cloud(180,160,1,90)}${cloud(760,70,.8,120)}${cloud(1350,190,1.15,105)}${cloud(1700,40,.7,140)}</g>
 <g>${city}</g><g id="cityW">${cw}</g>
 <path d="M-400 700V610Q-150 540 120 600T640 590T1200 600T2000 570V720H-400Z" fill="var(--hill)"/>
 <path d="M-400 712V660Q-100 612 260 652T900 650T1500 648T2000 640V720H-400Z" fill="var(--hill2)"/>
 ${tree(-210,1.1,1)}${tree(-60,.95,2.2)}${cyp(12,190)}${tree(1790,1.15,.6)}${tree(1930,.9,3)}${cyp(1476,150)}
 <!-- hasar -->
 <g>${r(-400,640,430,60,'var(--wall)')}${r(-400,634,430,7,'var(--slab)')}${r(1666,640,334,60,'var(--wall)')}${r(1666,634,334,7,'var(--slab)')}</g>
 <!-- yer -->
 <rect x="-400" y="${G}" width="2400" height="900" fill="url(#gEarth)"/>
 <path d="M-400 760q300 18 700 4t800 10 900 -8v14q-500 14 -900 4t-800 -6 -700 2z" fill="#000" opacity=".07"/><path d="M-400 840q400 -14 900 6t1500 -8v16q-700 14 -1500 2t-900 0z" fill="#000" opacity=".07"/>
 ${Array.from({length:46},()=>el((-380+rnd()*2360).toFixed(0),(735+rnd()*200).toFixed(0),(4+rnd()*9).toFixed(1),(3+rnd()*4).toFixed(1),'var(--stone)','opacity=".5"')).join('')}
 <rect x="-400" y="${G-3}" width="1580" height="15" rx="5" fill="var(--grass)"/><rect x="-400" y="${G-3}" width="1580" height="5" fill="var(--grass2)"/>
 <rect x="1180" y="${G-2}" width="820" height="14" fill="var(--road)"/>${Array.from({length:14},(_,i)=>r(1200+i*58,703,26,3,'#fff','opacity=".28"')).join('')}
 <!-- hovuz -->
 <path d="M54 698H348V796Q348 818 326 818H76Q54 818 54 796Z" fill="var(--slab)"/>
 <g clip-path="url(#cPool)"><rect x="66" y="706" width="270" height="100" fill="url(#gW)"/><rect id="poolD" x="66" y="706" width="270" height="100" fill="#071A3A"/><ellipse class="pg" cx="200" cy="792" rx="190" ry="80" fill="url(#gPool)"/>
 ${[0,1,2].map(i=>ln(`M20 ${726+i*24}q14 -7 28 0t28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0 28 0`,'#fff',2,`class="wv" opacity="${.32-i*.08}" style="animation-delay:-${i*1.300}s"`)).join('')}</g>
 <rect x="66" y="704" width="270" height="4" fill="#E4FBFF" opacity=".8"/>
 <g class="float">${el(150,704,28,7,'#FF8FB1')}${el(150,702,13,3,'#5FD3EE')}</g>
 ${ln('M318 742V682q0 -9 9 -9t9 9v16M304 742V682q0 -9 9 -9','#DDE6F1',3)}${ln('M304 716h14M304 730h14','#DDE6F1',3)}
 <g class="stm">${[110,190,270].map((x,i)=>ln(`M${x} 696q-9 -12 0 -24t0 -24`,'#fff',4,`style="animation-delay:-${i}s"`)).join('')}</g>
 ${p('M372 690l40 -4 14 -26 6 2 -15 32 -45 4z','#fff')}${ln('M378 694v6M412 692v8','#8A97A8',3)}${rr(376,684,34,5,2,'#3AB6E8')}
 ${ln('M364 700V590','#8A97A8',4)}<path d="M296 604Q364 548 432 604Q364 590 296 604Z" fill="#FF8A5C"/><path d="M340 600Q364 552 388 600Q364 592 340 600Z" fill="#fff"/>
 ${bush(28,1)}${bush(1210,.55)}${glamp(-20)}${glamp(1482)}${glamp(1692)}${spr(-130)}${spr(1790)}
 <!-- qaraj arxası -->
 <g>${r(690,F1,8,164,'#D9D3C4')}${r(982,F1,8,164,'#DDD3C3')}${r(1000,F2-6,56,24,'#D3CBBB')}</g>
 <g id="bk">${Object.entries(ROOMS).map(([k,o])=>`<g id="rm-${k}" class="rm" data-room="${k}">${r(o.x,o.y,o.w,o.h,o.wall)}${r(o.x,o.y,o.w,7,'#000','opacity=".07"')}${F[k]}<rect class="hot" x="${o.x}" y="${o.y+o.h-34}" width="${o.w}" height="34" fill="url(#gHeat)"/></g>`).join('')}</g>
 <g id="acts">${dog}${car}${person('me',LOOK.me)}${person('cour',LOOK.cour)}${person('thief',LOOK.thief)}
  <g id="robo">${rr(-13,-7,26,7,3.500,'#F7F9FC')}${rr(-5,-9,10,3,1.500,'#2A3346')}<circle cx="8" cy="-4" r="1.500" class="rbl"/></g></g>
 <g id="duv" style="display:none">${p('M494 471q46 -13 86 0l3 28h-92z','#5C7FA9')}${p('M494 471q46 -13 86 0l.8 7q-44 -12 -87 1z','#8FACD0')}</g>
 <g class="gas"><g>${[0,1,2,3].map(i=>`<circle cx="${548+i*18}" cy="622" r="${16+i*3}" fill="#E8C94A" style="animation-delay:-${i*.6}s"/>`).join('')}</g></g>
 <!-- işıq və qaranlıq -->
 <g pointer-events="none">${Object.entries(ROOMS).map(([k,o])=>`<rect class="dk" data-dk="${k}" x="${o.x-(k==='living'?8:0)}" y="${o.y-(k==='hall'?22:0)}" width="${o.w+(k==='living'?16:0)}" height="${o.h+(k==='hall'?22:0)}" fill="#0A1330"/><rect class="gw" data-gw="${k}" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="url(#gl-${k})"/>`).join('')}
  <rect class="flash" id="fl-bath" x="676" y="356" width="124" height="164" fill="#FF3B4B"/><rect class="flash" id="fl-kitchen" x="448" y="536" width="242" height="164" fill="#FF3B4B"/></g>
 <!-- konstruksiya -->
 <g pointer-events="none">
  ${r(448,694,724,6,'url(#pFl)')}${r(408,514,592,6,'url(#pFl)')}${r(1056,514,116,6,'url(#pFl)')}
  ${r(400,U1,8,164,'var(--wall)')}${r(440,F1,8,164,'var(--wall)')}${r(668,U1,8,164,'var(--wall)')}${r(800,U1,8,164,'var(--wall)')}${r(982,U1,8,164,'var(--wall)')}
  ${r(690,F1,8,58,'var(--wall)')}${r(982,F1,8,58,'var(--wall)')}${ln('M694 594v104M986 594v104','var(--wall)',2,'opacity=".25"')}
  ${r(1172,U1,10,164,'var(--wall)')}${r(1172,F1,10,52,'var(--wall)')}
  <!-- slab, dam -->
  ${r(384,F2,616,16,'var(--slab)')}${r(1056,F2,140,16,'var(--slab)')}${r(384,F2+13,616,3,'#000','opacity=".18"')}
  ${r(384,340,816,16,'var(--slab)')}${r(376,334,832,8,'var(--wall)')}${r(384,353,816,3,'#000','opacity=".2"')}
  ${r(400,U1,6,164,'url(#pWood)')}
  ${r(1230,572,8,54,'var(--wall)')}${r(1230,F1+24,226,12,'var(--slab)')}${r(1222,F1+18,242,7,'var(--wall)')}${r(1444,572,8,12,'var(--wall)')}
  ${r(1182,F1-6,48,5,'var(--slab)')}
  ${ln('M424 536V700','var(--slab)',7)}
  <!-- eyvan məhəccəri -->
  <g opacity=".9">${r(384,484,16,3,'#8FA3BF')}${ln('M386 486v34','#8FA3BF',2)}</g>
  <!-- panellər -->
  ${[0,1,2,3,4,5].map(i=>`<g transform="translate(${470+i*78} 334)">${ln('M10 0v-8M58 0v-20','#7C879A',3)}<path d="M0 -6L64 -28L70 -22L6 0Z" fill="url(#gPv)" stroke="#8FB0F5" stroke-width="1.500"/><path d="M22 -13l6 6M43 -21l6 6" stroke="#8FB0F5" stroke-width="1"/></g>`).join('')}
  <path class="shn" d="M470 328l64 -22 6 6 -64 22z" fill="#fff"/>
  ${rr(1030,296,34,38,2,'var(--wall)')}${r(1025,290,44,7,'var(--slab)')}<g class="smk">${[0,1,2].map(i=>c(1047,284,8+i*2,'#DDE3EE',`style="animation-delay:-${i*1.300}s"`)).join('')}</g>
  ${r(1120,300,3,34,'#7C879A')}${p('M1108 306q13 -12 26 0z','#7C879A')}
 </g>
 <!-- giriş qapısı, qaraj qapısı, darvaza -->
 <g id="door" data-do="door">${r(1166,584,24,116,'transparent')}<rect id="leaf" x="1174" y="588" width="7" height="110" rx="1.500" fill="#7A4A2A"/><circle id="lockL" cx="1177.500" cy="646" r="2.800"/></g>
 <g pointer-events="none">${rr(1194,622,12,22,3,'#1B2438')}${c(1200,628,2.600,'#5C6C8E')}<circle class="ring" cx="1200" cy="638" r="2.600"/></g>
 <g id="gdr" data-do="garage">${r(1438,584,24,116,'transparent')}<rect id="gleaf" x="1445" y="584" width="7" height="114" fill="var(--gate)"/></g>
 <g pointer-events="none"><g class="facg">${r(384,536,58,3,'var(--fac)')}${r(384,538,58,40,'url(#gFac)')}${r(376,331,832,3,'var(--fac)')}${r(1182,531,48,3,'var(--fac)')}${r(1183,533,46,120,'url(#gFac)')}${r(1452,560,14,3,'var(--fac)')}${r(1452,562,34,90,'url(#gFac)')}${p('M388 520L366 356H404V520Z','url(#gFac)','opacity=".7"')}</g></g>
 <g>${r(1508,612,16,88,'var(--wall)')}${r(1504,606,24,8,'var(--slab)')}${r(1650,612,16,88,'var(--wall)')}${r(1646,606,24,8,'var(--slab)')}<circle class="gled" cx="1516" cy="626" r="3.500"/></g>
 <g id="gate" data-do="gate">${r(1524,626,126,72,'url(#pGate)')}${r(1524,628,126,5,'var(--gate)')}${r(1524,688,126,5,'var(--gate)')}</g>
 <!-- kameralar -->
 <g pointer-events="none">${[[392,366,-1],[1206,548,1],[1470,580,1]].map(([x,y,d])=>`<g transform="translate(${x} ${y}) scale(${d} 1)"><path class="cone" d="M12 4L130 62L74 104Z"/>${ln('M-6 0h8','#8A97A8',3)}${rr(0,-5,20,10,3,'#F7F9FC')}${c(18,0,3.500,'#141B2B')}<circle class="cled" cx="5" cy="-1.500" r="1.600"/></g>`).join('')}
 ${rr(1160,344,14,10,2,'#D6453D')}<circle class="srn" cx="1167" cy="341" r="5"/></g>
 <g id="det" style="display:none" pointer-events="none"><rect x="-26" y="-116" width="52" height="118" fill="none" stroke="#FF3B4B" stroke-width="3" stroke-dasharray="9 6"/><rect x="-26" y="-138" width="104" height="21" fill="#FF3B4B"/><text x="-20" y="-123" fill="#fff" font-size="14" font-weight="700">Yad şəxs</text></g>
 <g id="rain" pointer-events="none">${[0,1].map(k=>`<path d="${Array.from({length:120},()=>`M${(-380+rnd()*2400).toFixed(0)} ${(-240+rnd()*930).toFixed(0)}l-5 ${20+k*8}`).join('')}" stroke="#CFE3FF" stroke-width="${1.5+k*.5}" opacity=".55" fill="none"/>`).join('')}</g>
 <rect id="strobe" x="-400" y="-400" width="2400" height="1700" fill="#FF2D45" pointer-events="none"/>
</g>`;
window.SCENE={svg,ROOMS,G,F2};
})();
