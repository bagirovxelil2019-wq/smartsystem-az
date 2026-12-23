(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},A=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function ev(k){try{var b=new URLSearchParams({k:k});if(navigator.sendBeacon)navigator.sendBeacon('/api/e',b);else fetch('/api/e',{method:'POST',body:b,keepalive:true})}catch(e){}}
function track(n,p){if(window.gtag)gtag('event',n,p||{});else if(window.dataLayer)dataLayer.push(Object.assign({event:n},p||{}))}
if(!document.cookie.match(/ss_admin=1/))ev('pv');
var src=location.search.slice(0,200);try{if(src)sessionStorage.setItem('src',src);else src=sessionStorage.getItem('src')||''}catch(e){}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.href;
 if(h.indexOf('wa.me/')>0){ev('wa');track('whatsapp_click',{page:location.pathname});if(window.fbq)fbq('track','Contact')}
 else if(h.indexOf('tel:')===0){ev('tel');track('phone_click',{page:location.pathname});if(window.fbq)fbq('track','Contact')}
 else if(h.indexOf('mailto:')===0){ev('mail');track('email_click')}
 else if(h.indexOf('smartsystem-smarthome')>0){ev('demo');track('demo_open')}});
/* menyu */
var b=$('#burger'),n=$('#mainnav');
if(b)b.onclick=function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);document.body.classList.toggle('lock',o)};
A('.dd>button').forEach(function(x){x.onclick=function(){var o=x.parentNode.classList.toggle('open');x.setAttribute('aria-expanded',o);A('.dd.open').forEach(function(d){if(d!==x.parentNode){d.classList.remove('open');d.firstElementChild.setAttribute('aria-expanded','false')}})}});
document.addEventListener('click',function(e){if(!e.target.closest('.dd'))A('.dd.open').forEach(function(d){d.classList.remove('open')})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){A('.dd.open').forEach(function(d){d.classList.remove('open')});if(document.activeElement)document.activeElement.blur()}});
/* ana səhifədəki panel */
var hp=$('#hp');if(hp){var T={'İşıq':['Qonaq otağı','Sönülü'],'İstilik':['22 °C','Qənaət, 17 °C'],'Pərdə':['Açıq','Bağlı'],'Giriş qapısı':['Kilidli','Açıq'],'Kameralar':['Qeyd edir','Sönük'],'Su və qaz':['Açıq','Bağlı']},ts=A('.tile',hp);
 var set=function(t,o){t.classList.toggle('on',o);t.setAttribute('aria-pressed',o);$('span',t).textContent=T[t.dataset.n][o?0:1];$('#hpS').textContent=A('.tile.on',hp).length+' zona aktivdir'};
 ts.forEach(function(t){t.onclick=function(){set(t,!t.classList.contains('on'))}});
 var SC={home:[1,1,1,0,0,1],night:[0,1,0,1,1,0],out:[0,0,0,1,1,0]};
 A('.scn button',hp).forEach(function(x){x.onclick=function(){SC[x.dataset.s].forEach(function(v,i){setTimeout(function(){set(ts[i],!!v)},i*90)})}})}
/* hərəkətli banner */
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var sd=$('#sld');if(sd){var sl=A('.sl',sd),tb=A('.sl-tabs button',sd),si=0,pz=$('[data-pause]',sd),
 stop=function(o){sd.classList.toggle('stop',o);if(pz)pz.setAttribute('aria-label',o?'Hərəkəti davam etdir':'Hərəkəti dayandır')},
 go=function(i){i=(i+sl.length)%sl.length;if(i===si)return;si=i;sl.forEach(function(x,k){x.classList.toggle('on',k===i);x.inert=k!==i});tb.forEach(function(x,k){x.classList.toggle('on',k===i);if(k===i)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')})};
 if(sl.length>1){if(calm)stop(true);sd.classList.add('js-sl');
 sd.addEventListener('animationend',function(e){if(e.animationName==='slb')go(si+1)});
 tb.forEach(function(x,k){x.onclick=function(){stop(true);go(k)}});A('[data-go]',sd).forEach(function(x){x.onclick=function(){stop(true);go(si+ +x.dataset.go)}});
 pz.onclick=function(){stop(!sd.classList.contains('stop'))};
 A('.tile,.scn button',sd).forEach(function(x){x.addEventListener('click',function(){stop(true)})});
 if(matchMedia('(hover:hover)').matches){sd.addEventListener('mouseenter',function(){sd.classList.add('hold')});sd.addEventListener('mouseleave',function(){sd.classList.remove('hold')})}
 sd.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible'))sd.classList.add('hold')});sd.addEventListener('focusout',function(){sd.classList.remove('hold')});
 if(window.IntersectionObserver)new IntersectionObserver(function(e){sd.classList.toggle('away',!e[0].isIntersecting)}).observe(sd);
 var tx=0,ty=0;sd.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
 sd.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx,v=e.changedTouches[0].clientY-ty;if(Math.abs(d)>50&&Math.abs(v)<50){stop(true);go(si+(d<0?1:-1))}},{passive:true})}}
/* layihə lenti: özü sürüşür, üstünə gələndə dayanır */
var sr=$('[data-strip]');if(sr&&!calm){var row=sr.firstElementChild,w0=row.scrollWidth;[].slice.call(row.children).forEach(function(x){var c=x.cloneNode(true);c.setAttribute('aria-hidden','true');row.appendChild(c)});
 var hold=false,vis=false,pos=0,last=0,tm,step=0,per=function(){return row.children[row.children.length/2].offsetLeft-row.children[0].offsetLeft};
 var rest=function(){hold=true;clearTimeout(tm);tm=setTimeout(function(){hold=false;pos=sr.scrollLeft},2500)};
 sr.addEventListener('mouseenter',function(){clearTimeout(tm);hold=true});sr.addEventListener('mouseleave',function(){hold=false;pos=sr.scrollLeft});
 ['touchstart','touchmove','wheel','keydown'].forEach(function(n){sr.addEventListener(n,rest,{passive:true})});
 sr.addEventListener('focus',function(){if(sr.matches(':focus-visible'))hold=true});sr.addEventListener('blur',function(){hold=false;pos=sr.scrollLeft});
 var fr=function(t){if(!vis)return;var d=Math.min(50,t-last);last=t;if(!hold){pos+=d*.034;var p=per();if(pos>=p)pos-=p;sr.scrollLeft=pos}else{var q=per();if(sr.scrollLeft>=q)sr.scrollLeft-=q}requestAnimationFrame(fr)};
 new IntersectionObserver(function(e){var v=e[0].isIntersecting;if(v&&!vis){vis=true;last=performance.now();requestAnimationFrame(fr)}vis=v}).observe(sr)}
/* bölmələr görünəndə yumşaq qalxır; yalnız ekrandan aşağıda qalanlar */
if(!calm&&window.IntersectionObserver){var ro=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');ro.unobserve(x.target);setTimeout(function(){x.target.classList.remove('rv','in')},900)}})},{rootMargin:'0px 0px -8% 0px'});
 A('main .sec-head,main .g3>*,main .cats>*,main .steps li,main .faq,main .cta').forEach(function(x){if(x.getBoundingClientRect().top>innerHeight){x.style.transitionDelay=([].indexOf.call(x.parentNode.children,x)%4)*70+'ms';x.classList.add('rv');ro.observe(x)}})}
/* filtr və axtarış */
A('.filt button').forEach(function(x){x.onclick=function(){A('.filt button').forEach(function(y){y.classList.toggle('on',y===x)});A('#prj .media').forEach(function(m){m.hidden=!!x.dataset.f&&m.dataset.c!==x.dataset.f})}});
var q=$('#q');if(q){var norm=function(s){return s.toLocaleLowerCase('az').replace(/ə/g,'e').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ç/g,'c')};
 q.oninput=function(){var v=norm(q.value.trim()),any=false;A('.cblock').forEach(function(c){var f=0;A('.pcard',c).forEach(function(p){var o=!v||norm(p.textContent).indexOf(v)>=0;p.hidden=!o;if(o)f++});c.hidden=!f;if(f)any=true});$('#qn').hidden=any}}
/* səbət: brauzerdə saxlanılır */
var CK='ss_cart',mem=[],cg=function(){try{return JSON.parse(localStorage.getItem(CK))||[]}catch(e){return mem}},cs=function(c){mem=c;try{localStorage.setItem(CK,JSON.stringify(c))}catch(e){}cb()},
 cb=function(){var n=cg().reduce(function(a,x){return a+x.q},0);A('[data-cart]').forEach(function(i){i.hidden=!n;i.textContent=n})},
 ctx=function(){return cg().map(function(x){return x.n+(x.m?' ('+x.m+')':'')+' x '+x.q}).join('\n')};cb();
A('[data-add]').forEach(function(b){b.onclick=function(){var c=cg(),i=c.filter(function(x){return x.s===b.dataset.add})[0];if(i)i.q=Math.min(999,i.q+1);else c.push({s:b.dataset.add,n:b.dataset.name,m:b.dataset.model,q:1});cs(c);$('span',b).textContent='Səbətdədir: '+cg().filter(function(x){return x.s===b.dataset.add})[0].q;track('add_to_cart',{item:b.dataset.add})}});
var cl=$('#cart');if(cl){var rc=function(){var c=cg();cl.textContent='';c.forEach(function(x){var d=document.createElement('div');d.className='citem';var t=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small');b.textContent=x.n;s.textContent=x.m||'';t.append(b,s);var q=document.createElement('div');q.className='qty';var m=document.createElement('button'),n=document.createElement('span'),p=document.createElement('button');m.type=p.type='button';m.textContent='−';p.textContent='+';m.setAttribute('aria-label',x.n+': azalt');p.setAttribute('aria-label',x.n+': artır');n.textContent=x.q;q.append(m,n,p);d.append(t,q);cl.append(d);var ch=function(k){var y=cg();y.forEach(function(z){if(z.s===x.s)z.q=Math.min(999,z.q+k)});cs(y.filter(function(z){return z.q>0}));rc()};m.onclick=function(){ch(-1)};p.onclick=function(){ch(1)}});
 $('#cartE').hidden=!!c.length;var w=$('#cartW');w.hidden=!c.length;w.href=w.dataset.wa+'?text='+encodeURIComponent('Salam. Bu məhsulların qiymətini bilmək istəyirəm:\n'+ctx())};rc()}
/* sorğu forması */
A('[data-lead]').forEach(function(f){var note=$('[role=status]',f),btn=$('button[type=submit]',f);
 f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
  if(!String(d.get('name')).trim()||String(d.get('phone')).replace(/\D/g,'').length<7){note.className='note err';note.textContent='Ad və telefon nömrəsini yazın.';(String(d.get('name')).trim()?f.phone:f.elements.name).focus();return}
  if(f.hasAttribute('data-cartform')){if(!cg().length){note.className='note err';note.textContent='Səbət boşdur. Əvvəlcə məhsul seçin.';return}d.set('msg','Səbət:\n'+ctx()+(d.get('msg')?'\n\n'+d.get('msg'):''));d.set('type','Məhsul sifarişi')}d.append('page',location.pathname);d.append('src',src);btn.disabled=true;btn.textContent='Göndərilir…';
  fetch('/api/lead',{method:'POST',body:d}).then(function(r){return r.json()}).then(function(r){
   btn.disabled=false;btn.textContent='Sorğunu göndər';
   if(!r.ok)throw new Error(r.e||'');
   track('generate_lead',{page:location.pathname});if(window.fbq)fbq('track','Lead');
   note.className='note good';note.textContent='Sorğunuz qəbul olundu. İş saatlarında sizə zəng edəcəyik.';f.reset();if(f.hasAttribute('data-cartform')){cs([]);rc()}
  }).catch(function(x){btn.disabled=false;btn.textContent='Sorğunu göndər';note.className='note err';note.textContent=x.message&&!/JSON|fetch/i.test(x.message)?x.message:'Göndərmək alınmadı. WhatsApp-a yazın və ya zəng edin.'})})});
})();
