/* Project panels: a card opens its project full screen, in that project's colors.
   Deep links work too: index.html#case-say2. Escape or the back button closes. */
(function(){
  'use strict';
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- say2 demo: a customer types, say2 answers with a source, asks the owner, learns ---------- */
  window.runDemo=function(root){const box=root.querySelector('[data-demo]');if(!box)return;
    const log=box.querySelector('.cw-log'),typing=box.querySelector('.typing'),steps=[...box.querySelectorAll('.steps3 li')];
    const S=[{k:0,type:'',sys:'<small>say2</small>Read 6 pages and 1 PDF menu in 48 seconds.'},
      {k:1,type:'how much is the chicory latte?',ans:'<small>say2</small>The chicory latte is $5.25.<br><span class="src">Source: Menu</span>'},
      {k:2,type:'is there parking nearby?',ans:'<small>say2</small>The site doesn\'t say. I\'ve asked the owner and will remember the answer.'},
      {k:3,owner:'<small>Owner reply, saved</small>Free lot behind the shop, open after 5 pm.'},
      {k:3,type:'any parking after work?',ans:'<small>say2</small>Yes. There\'s a free lot behind the shop, open after 5 pm.<br><span class="src">Source: Owner answer</span>'}];
    const add=(cls,html)=>{const m=document.createElement('div');m.className='msg '+cls;m.innerHTML=html;log.appendChild(m);while(log.children.length>5)log.firstChild.remove();};
    const on=k=>steps.forEach((li,j)=>li.classList.toggle('on',j===k));
    if(still){S.forEach(x=>{if(x.sys)add('a',x.sys);if(x.type)add('u',x.type);if(x.ans)add('a',x.ans);if(x.owner)add('o',x.owner);});on(3);return;}
    let alive=true;const wait=ms=>new Promise(r=>setTimeout(r,ms));
    root._stopDemo=()=>alive=false;
    (async()=>{while(alive){log.innerHTML='';for(const x of S){if(!alive)return;on(x.k);
      if(x.sys){add('a',x.sys);await wait(1600);}
      if(x.type){for(const ch of x.type){if(!alive)return;typing.textContent+=ch;await wait(38+Math.random()*40);}await wait(350);add('u',typing.textContent);typing.textContent='';await wait(900);}
      if(x.ans){add('a',x.ans);await wait(2600);}
      if(x.owner){add('o',x.owner);await wait(2000);}}
      await wait(2500);}})();};


  const wrap=document.getElementById('casefile');if(!wrap)return;
  if(wrap.classList.contains('page-mode')){const b=document.getElementById('cfBody'),lead=b.querySelector(':scope>figure.media');if(lead){lead.classList.add('lead');const kids=[...b.children],li=kids.indexOf(lead),wi=kids.findIndex((k,j)=>j>li&&k.classList.contains('wide'));lead.style.gridRow=`3 / span ${Math.max(1,(wi<0?kids.length:wi)-li-1)}`;}
    if(wrap.dataset.theme==='tune')wrap.querySelector('.cf-world').innerHTML='<span class="stars s1"></span><span class="stars s2"></span><span class="orbitline"></span>';
    window.runDemo&&window.runDemo(b);return;}
  const body=document.getElementById('cfBody'),panel=wrap.querySelector('.cf'),world=wrap.querySelector('.cf-world');let last=null,closing=0;
  function clipFrom(el){const r=el.getBoundingClientRect(),W=innerWidth,H=innerHeight;
    panel.style.setProperty('--ct',Math.max(0,r.top)+'px');panel.style.setProperty('--cl',Math.max(0,r.left)+'px');
    panel.style.setProperty('--cr',Math.max(0,W-r.right)+'px');panel.style.setProperty('--cb',Math.max(0,H-r.bottom)+'px');}
  function open(key,from){const tpl=document.getElementById('case-'+key);if(!tpl)return;clearTimeout(closing);last=from||null;
    clipFrom(from||{getBoundingClientRect:()=>({top:innerHeight*.4,left:innerWidth*.4,right:innerWidth*.6,bottom:innerHeight*.6})});
    wrap.dataset.theme=key;wrap.classList.remove('closing');
    world.innerHTML=key==='tune'?'<span class="stars s1"></span><span class="stars s2"></span><span class="orbitline"></span>':'';
    body.replaceChildren(tpl.content.cloneNode(true));
    const lead=body.querySelector(':scope>figure.media');if(lead){lead.classList.add('lead');const kids=[...body.children],li=kids.indexOf(lead),wi=kids.findIndex((k,j)=>j>li&&k.classList.contains('wide'));const n=(wi<0?kids.length:wi)-li-1;lead.style.gridRow=`3 / span ${Math.max(1,n)}`;}
    wrap.hidden=false;panel.scrollTop=0;document.body.classList.add('cf-open');window.runDemo&&window.runDemo(body);document.dispatchEvent(new CustomEvent('case:open',{detail:key}));
    if(location.hash!=='#case-'+key)history.replaceState(null,'','#case-'+key);
    requestAnimationFrame(()=>requestAnimationFrame(()=>{wrap.classList.add('open');wrap.querySelector('.cf-close').focus({preventScroll:true});}));}
  function close(){if(wrap.hidden)return;if(body._stopDemo)body._stopDemo();if(last&&document.contains(last))clipFrom(last);
    wrap.classList.add('closing');wrap.classList.remove('open');document.dispatchEvent(new Event('case:close'));document.body.classList.remove('cf-open');
    if(location.hash.startsWith('#case-'))history.replaceState(null,'',location.pathname+location.search);
    closing=setTimeout(()=>{panel.scrollTop=0;wrap.hidden=true;wrap.classList.remove('closing');body.replaceChildren();world.innerHTML='';last&&last.focus&&last.focus({preventScroll:true});},460);}
  window.openCase=open;
  document.querySelectorAll('[data-open]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open(a.dataset.open,a.closest('[data-case]')||a.closest('li')||a);}));
  document.querySelectorAll('article[data-case]').forEach(card=>{card.addEventListener('click',e=>{if(e.target.closest('a,button'))return;open(card.dataset.case,card);});card.style.cursor='pointer';});
  wrap.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close();});
  addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'&&!wrap.hidden){const q=[...panel.querySelectorAll('a[href],button:not([disabled]),summary,[tabindex]:not([tabindex="-1"])')].filter(el=>el.offsetParent!==null);if(!q.length)return;const f0=q[0],f1=q[q.length-1];
    if(e.shiftKey&&document.activeElement===f0){e.preventDefault();f1.focus();}else if(!e.shiftKey&&document.activeElement===f1){e.preventDefault();f0.focus();}}});
  const fromHash=()=>{const m=location.hash.match(/^#case-([a-z0-9]+)$/);if(m){const card=document.querySelector(`[data-case="${m[1]}"]`);open(m[1],card);}};
  addEventListener('hashchange',fromHash);fromHash();
})();
