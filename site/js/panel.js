(function(){'use strict';var A=function(s){return [].slice.call(document.querySelectorAll(s))};
A('[data-ask]').forEach(function(b){b.addEventListener('click',function(e){if(!confirm(b.dataset.ask))e.preventDefault()})});
A('[data-auto]').forEach(function(s){s.addEventListener('change',function(){s.form.requestSubmit(s.form.querySelector('button:not(.del)'))})});
A('[data-n]').forEach(function(i){var c=document.createElement('span');c.className='cnt';i.parentNode.insertBefore(c,i);var f=function(){var n=i.value.length;c.textContent=n+' / '+i.dataset.n;c.classList.toggle('over',n>+i.dataset.n)};i.addEventListener('input',f);f()});
var t=document.getElementById('body');if(t){var ins=function(a,b){var s=t.selectionStart,e=t.selectionEnd,x=t.value.slice(s,e)||'mətn';t.setRangeText(a+x+b,s,e,'end');t.focus()};
A('[data-w]').forEach(function(b){b.onclick=function(){ins(b.dataset.w,b.dataset.w)}});A('[data-l]').forEach(function(b){b.onclick=function(){ins((t.selectionStart&&t.value[t.selectionStart-1]!=='\n'?'\n':'')+b.dataset.l,'')}});A('[data-k]').forEach(function(b){b.onclick=function(){var u=prompt('Linkin ünvanı','https://');if(u)ins('[','](' + u + ')')}})}
var d=false;A('form.box').forEach(function(f){f.addEventListener('input',function(){d=true});f.addEventListener('submit',function(){d=false})});window.addEventListener('beforeunload',function(e){if(d)e.preventDefault()});
})();
