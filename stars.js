/* Finding the pattern: one particle system for every star scene on the site.
   Dots are data. Shapes are sampled from silhouettes drawn below, so no images load.
   Scenes pause off screen, when the tab is hidden, or with the Pause button.
   With reduced motion, every scene draws one still frame. */
(function(){
  'use strict';
  const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if('scrollRestoration' in history)history.scrollRestoration='manual';if(!location.hash)scrollTo(0,0);addEventListener('beforeunload',()=>scrollTo(0,0));
  const SMALL = matchMedia('(max-width: 700px)').matches;
  const INKV=[243,238,227], REDV=[164,58,38], GOLD='198,166,103', INK='243,238,227';
  let paused=false, tintUntil=0;
  const scenes=[];
  // current dot color: ink, warmed to dried-chilli red for a moment after the chillies are touched
  function ink(){const r=tintUntil-performance.now(),t=r<=0?0:Math.min(1,r/500);
    return t?`rgb(${INKV.map((v,i)=>Math.round(v+(REDV[i]-v)*t)).join(',')})`:`rgb(${INK})`;}

  /* ---------- found things: a quiet counter that only appears after the first find ---------- */
  const TOTAL=12, FOUND=new Set();
  try{(localStorage.getItem('vfound')||'').split(',').filter(Boolean).forEach(k=>FOUND.add(k));}catch(e){}
  function renderFound(){const el=document.getElementById('found');if(!el||!FOUND.size)return;el.hidden=false;el.textContent=`${Math.min(FOUND.size,TOTAL)} of ${TOTAL} found`;}
  function found(k){if(STILL||FOUND.has(k))return;FOUND.add(k);try{localStorage.setItem('vfound',[...FOUND].join(','));}catch(e){}renderFound();
    const el=document.getElementById('found');if(el){el.classList.remove('ping');void el.offsetWidth;el.classList.add('ping');}}
  document.addEventListener('DOMContentLoaded',renderFound);renderFound();

  /* ---------- silhouettes, drawn on a 400 x 300 box ---------- */
  const SHAPES = {
    albatross(c){
      // long glide wings, small body: built for distance
      c.beginPath();
      c.moveTo(200,142); c.bezierCurveTo(140,100,70,98,6,124);
      c.bezierCurveTo(70,130,130,142,200,166); c.closePath(); c.fill();
      c.beginPath();
      c.moveTo(210,142); c.bezierCurveTo(270,98,330,90,394,110);
      c.bezierCurveTo(330,126,272,142,210,166); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(206,154,40,11,0.04,0,Math.PI*2); c.fill();
      c.beginPath(); c.arc(246,150,9,0,Math.PI*2); c.fill();
      c.beginPath(); c.moveTo(252,147); c.lineTo(272,152); c.lineTo(252,155); c.fill();
      c.beginPath(); c.moveTo(170,150); c.lineTo(150,140); c.lineTo(150,164); c.fill();
    },
    penguins(c){
      const one=(x,s)=>{
        c.save(); c.translate(x,0);
        c.beginPath(); c.ellipse(0,186,30*s,58*s,0,0,Math.PI*2); c.fill();          // body
        c.beginPath(); c.arc(0,186-62*s,20*s,0,Math.PI*2); c.fill();               // head
        c.beginPath(); c.moveTo(14*s,186-64*s); c.lineTo(30*s,186-60*s); c.lineTo(14*s,186-56*s); c.fill(); // beak
        c.beginPath(); c.ellipse(-30*s,186-6*s,8*s,30*s,0.35,0,Math.PI*2); c.fill(); // flipper
        c.beginPath(); c.ellipse(30*s,186-6*s,8*s,30*s,-0.35,0,Math.PI*2); c.fill();
        c.beginPath(); c.ellipse(-12*s,186+58*s,12*s,5*s,0,0,Math.PI*2); c.fill();   // feet
        c.beginPath(); c.ellipse(12*s,186+58*s,12*s,5*s,0,0,Math.PI*2); c.fill();
        c.globalCompositeOperation='destination-out';                                // lighter belly
        c.globalAlpha=.6; c.beginPath(); c.ellipse(4*s,196,18*s,42*s,0,0,Math.PI*2); c.fill();
        c.globalAlpha=1; c.beginPath(); c.arc(6*s,186-66*s,3*s,0,Math.PI*2); c.fill(); // eye
        c.globalCompositeOperation='source-over'; c.restore();
      };
      one(110,.8); one(205,1); one(300,.88);
    },
    squirrel(c){
      c.beginPath();                                                    // tail
      c.moveTo(178,214); c.bezierCurveTo(92,196,70,70,140,46);
      c.bezierCurveTo(196,28,212,96,170,96); c.bezierCurveTo(146,96,136,120,150,150);
      c.bezierCurveTo(160,176,182,196,206,206); c.closePath(); c.fill();
      c.beginPath(); c.ellipse(222,196,50,36,-0.35,0,Math.PI*2); c.fill();  // body
      c.beginPath(); c.arc(266,146,25,0,Math.PI*2); c.fill();               // head
      c.beginPath(); c.moveTo(262,126); c.lineTo(272,98); c.lineTo(282,128); c.fill(); // ear
      c.beginPath(); c.moveTo(286,144); c.quadraticCurveTo(300,152,288,160); c.fill(); // snout
      c.beginPath(); c.ellipse(258,214,9,22,0.5,0,Math.PI*2); c.fill();     // front paws
      c.beginPath(); c.ellipse(206,226,30,13,0.1,0,Math.PI*2); c.fill();    // hind leg
      c.beginPath(); c.arc(258,240,10,0,Math.PI*2); c.fill();               // acorn
      c.globalCompositeOperation='destination-out';
      c.beginPath(); c.arc(272,141,3.5,0,Math.PI*2); c.fill();              // eye
      c.globalCompositeOperation='source-over';
    },
    tiger(c){
      c.beginPath(); c.arc(130,74,26,0,Math.PI*2); c.fill();                // ears
      c.beginPath(); c.arc(270,74,26,0,Math.PI*2); c.fill();
      c.beginPath(); c.ellipse(200,152,88,80,0,0,Math.PI*2); c.fill();      // head
      c.beginPath(); c.ellipse(118,170,26,30,0.3,0,Math.PI*2); c.fill();    // cheek ruffs
      c.beginPath(); c.ellipse(282,170,26,30,-0.3,0,Math.PI*2); c.fill();
      c.globalCompositeOperation='destination-out';
      c.lineCap='round'; c.lineWidth=7;
      const stripe=(a,b,cx,cy)=>{c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(cx,cy,b[0],b[1]);c.stroke();};
      stripe([200,78],[200,104],204,92); stripe([176,84],[184,112],176,98); stripe([224,84],[216,112],224,98); // forehead
      stripe([118,140],[150,150],132,140); stripe([112,166],[146,170],128,162); stripe([120,192],[150,186],134,194); // cheeks
      stripe([282,140],[250,150],268,140); stripe([288,166],[254,170],272,162); stripe([280,192],[250,186],266,194);
      c.globalAlpha=.75; c.beginPath(); c.arc(130,76,12,0,Math.PI*2); c.fill(); c.beginPath(); c.arc(270,76,12,0,Math.PI*2); c.fill(); // inner ears
      c.globalAlpha=1;
      c.beginPath(); c.ellipse(168,138,13,7,0.3,0,Math.PI*2); c.fill();     // eyes
      c.beginPath(); c.ellipse(232,138,13,7,-0.3,0,Math.PI*2); c.fill();
      c.beginPath(); c.moveTo(186,172); c.lineTo(214,172); c.lineTo(200,188); c.closePath(); c.fill(); // nose
      c.lineWidth=4; stripe([200,188],[186,204],196,200); stripe([200,188],[214,204],204,200);         // mouth
      c.globalCompositeOperation='source-over';
    }
  };

  SHAPES.hi=c=>{c.font='600 250px Georgia, "Times New Roman", serif';c.textAlign='center';c.textBaseline='middle';c.fillText('hi',200,150);};
  SHAPES.neemleaf=c=>{
    // a compound neem leaf: one curved stem, leaflet pairs getting smaller to the tip
    const P=[[40,252],[200,176],[362,58]],B=t=>[0,1].map(d=>(1-t)*(1-t)*P[0][d]+2*(1-t)*t*P[1][d]+t*t*P[2][d]),
      D=t=>[0,1].map(d=>2*(1-t)*(P[1][d]-P[0][d])+2*t*(P[2][d]-P[1][d]));
    c.lineCap='round';c.lineWidth=5;c.beginPath();c.moveTo(...P[0]);c.quadraticCurveTo(...P[1],...P[2]);c.stroke();
    for(let k=0;k<9;k++){const t=.12+k*.095,p=B(t),d=D(t),ang=Math.atan2(d[1],d[0]),L=36*(1-.38*t);
      for(const s of[-1,1]){const a=ang+s*1.05,cx=p[0]+Math.cos(a)*L*.85,cy=p[1]+Math.sin(a)*L*.85;
        c.beginPath();c.ellipse(cx,cy,L,9.5*(1-.3*t),a+s*.25,0,Math.PI*2);c.fill();}}
    const e=B(1),d=D(1),a=Math.atan2(d[1],d[0]);c.beginPath();c.ellipse(e[0]+Math.cos(a)*18,e[1]+Math.sin(a)*18,22,7,a,0,Math.PI*2);c.fill();
  };
  SHAPES.neemtree=c=>{
    let s=11;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
    c.beginPath();c.moveTo(180,300);c.quadraticCurveTo(192,240,193,170);c.lineTo(207,170);c.quadraticCurveTo(208,240,220,300);c.fill();   // trunk
    c.lineCap='round';c.lineWidth=12;[[198,206,140,150],[202,196,262,140],[200,186,200,104],[196,180,160,118],[204,180,240,116]].forEach(b=>{c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[2],b[3]);c.stroke();});
    for(let k=0;k<38;k++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd());c.globalAlpha=.7+rnd()*.3;
      c.beginPath();c.arc(200+Math.cos(a)*r*112,112+Math.sin(a)*r*72,18+rnd()*16,0,Math.PI*2);c.fill();}
    c.globalCompositeOperation='destination-out';for(let k=0;k<26;k++){c.beginPath();c.arc(200+(rnd()-.5)*240,112+(rnd()-.5)*150,3+rnd()*6,0,Math.PI*2);c.fill();}
    c.globalCompositeOperation='source-over';
    c.globalAlpha=1;
  };
  SHAPES.chilli=c=>{c.beginPath();c.moveTo(120,90);c.bezierCurveTo(190,70,300,120,330,230);c.bezierCurveTo(270,150,200,130,120,130);c.closePath();c.fill();
    c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(122,110);c.quadraticCurveTo(90,100,84,70);c.stroke();};

  // sample points from a silhouette: denser where the drawing is more solid
  const cache = {};
  function sample(name, n){
    const key = name + n; if (cache[key]) return cache[key];
    const W=400,H=300,cv=document.createElement('canvas');cv.width=W;cv.height=H;
    const c=cv.getContext('2d',{willReadFrequently:true});c.fillStyle='#fff';c.strokeStyle='#fff';
    SHAPES[name](c);
    const d=c.getImageData(0,0,W,H).data,pool=[];
    for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const a=d[(y*W+x)*4+3];if(a>20)pool.push(x,y,a/255);}
    const out=new Float32Array(n*2);let i=0,guard=0;
    while(i<n&&guard<n*40){guard++;const k=(Math.random()*(pool.length/3)|0)*3;if(Math.random()>pool[k+2])continue;
      out[i*2]=pool[k]+Math.random()*2;out[i*2+1]=pool[k+1]+Math.random()*2;i++;}
    for(;i<n;i++){const k=(Math.random()*(pool.length/3)|0)*3;out[i*2]=pool[k];out[i*2+1]=pool[k+1];}
    return cache[key]=out;
  }

  /* ---------- the engine ---------- */
  class Field{
    constructor(canvas,n){
      this.cv=canvas;this.c=canvas.getContext('2d');this.n=n;
      this.x=new Float32Array(n);this.y=new Float32Array(n);this.tx=new Float32Array(n);this.ty=new Float32Array(n);
      this.a=new Float32Array(n);this.ta=new Float32Array(n);this.s=new Float32Array(n);this.ph=new Float32Array(n);
      this.pull=.05;this.wander=.25;this.visible=false;this.raf=0;this.t=0;this.last=0;
      this.resize();for(let i=0;i<n;i++){this.x[i]=Math.random()*this.W;this.y[i]=Math.random()*this.H;this.tx[i]=this.x[i];this.ty[i]=this.y[i];
        this.s[i]=Math.random()<.08?1.6:Math.random()<.4?1.1:.8;this.a[i]=0;this.ta[i]=.35+Math.random()*.55;this.ph[i]=Math.random()*6.28;}
      new ResizeObserver(()=>{this.resize();this.draw();}).observe(canvas);
      new IntersectionObserver(es=>{this.visible=es[0].isIntersecting;this.go();}).observe(canvas);
      scenes.push(this);
    }
    resize(){const r=this.cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);this.W=Math.max(1,r.width);this.H=Math.max(1,r.height);
      this.cv.width=this.W*d;this.cv.height=this.H*d;this.c.setTransform(d,0,0,d,0,0);if(this.onResize)this.onResize();}
    // fit the 400 x 300 shape box into a region of the canvas
    fit(pts,box){const{x,y,w,h}=box||{x:0,y:0,w:this.W,h:this.H},k=Math.min(w/400,h/300);const ox=x+(w-400*k)/2,oy=y+(h-300*k)/2;
      for(let i=0;i<this.n;i++){const j=i%(pts.length/2);this.tx[i]=ox+pts[j*2]*k;this.ty[i]=oy+pts[j*2+1]*k;}}
    scatter(){for(let i=0;i<this.n;i++){this.tx[i]=Math.random()*this.W;this.ty[i]=Math.random()*this.H;}}
    step(dt){const p=1-Math.pow(1-this.pull,dt*60),w=this.wander;
      for(let i=0;i<this.n;i++){this.x[i]+=(this.tx[i]-this.x[i])*p+Math.sin(this.t*.6+this.ph[i])*w*dt*10;
        this.y[i]+=(this.ty[i]-this.y[i])*p+Math.cos(this.t*.5+this.ph[i]*1.3)*w*dt*10;this.a[i]+=(this.ta[i]-this.a[i])*Math.min(1,dt*3);}}
    draw(){const c=this.c,am=this.amod,sp=this.sprite;c.clearRect(0,0,this.W,this.H);c.fillStyle=this.col&&performance.now()>tintUntil?`rgb(${this.col})`:ink();c.save();c.translate(this.ox||0,this.oy||0);
      for(let i=0;i<this.n;i++){let a=this.a[i];if(am)a*=am(i);if(a<.02)continue;c.globalAlpha=a;const s=this.s[i];
        if(sp&&s>3)c.drawImage(sp,this.x[i]-s,this.y[i]-s,s*2,s*2);else c.fillRect(this.x[i]-s/2,this.y[i]-s/2,s,s);}
      c.restore();c.globalAlpha=1;if(this.after)this.after(c);}
    frame(now){this.raf=0;const dt=this.last?Math.min(.05,(now-this.last)/1000):0;this.last=now;this.t+=dt;
      if(this.tick)this.tick(dt);this.step(dt);this.draw();this.go();}
    go(){const run=!STILL&&!paused&&this.visible&&!document.hidden&&(!this.needs||this.needs());
      if(run&&!this.raf)this.raf=requestAnimationFrame(t=>this.frame(t));
      if(!run){if(this.raf)cancelAnimationFrame(this.raf);this.raf=0;this.last=0;}}
    settle(){for(let i=0;i<this.n;i++){this.x[i]=this.tx[i];this.y[i]=this.ty[i];this.a[i]=this.ta[i];}this.draw();}
  }
  function star(c,x,y,r,glow){c.save();c.fillStyle=`rgb(${GOLD})`;c.shadowColor=`rgba(${GOLD},.9)`;c.shadowBlur=glow||14;
    c.beginPath();for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();c.restore();}

  /* ---------- one section per scroll: snap points, chapter dots, a scroll cue ---------- */
  function snapAnchors(id,n){const el=document.getElementById(id);if(!el)return;el.querySelectorAll('.snap-a').forEach(a=>a.remove());const extra=el.offsetHeight-innerHeight;if(extra<=0)return;
    for(let i=0;i<n;i++){const a=document.createElement('i');a.className='snap-a';a.style.top=Math.round((i+.5)/n*extra)+'px';el.appendChild(a);}}
  function anchorsAll(){snapAnchors('stations',5);snapAnchors('howx',4);}
  addEventListener('load',anchorsAll);addEventListener('resize',()=>setTimeout(anchorsAll,200));setTimeout(anchorsAll,400);
  // smooth scroll: the wheel sets a target and the page glides to it. Path and How I work settle softly on their steps
  {const off=()=>STILL||document.body.classList.contains('cf-open')||matchMedia('(pointer:coarse)').matches;
    let target=scrollY,cur=scrollY,raf=0,last=0,idle=0,mine=false;const max=()=>document.documentElement.scrollHeight-innerHeight,clamp=v=>Math.max(0,Math.min(max(),v));
    const anchors=()=>[...document.querySelectorAll('.snap-a')].map(a=>Math.round(a.getBoundingClientRect().top+scrollY));
    const inSticky=y=>['stations','howx'].some(id=>{const el=document.getElementById(id);if(!el)return false;const t=el.getBoundingClientRect().top+scrollY;return y>t-innerHeight*.2&&y<t+el.offsetHeight-innerHeight*.8;});
    let dir=1;function settle(){if(!inSticky(target))return;const as=anchors();let best=dir>0?as.find(v=>v>=target-24):[...as].reverse().find(v=>v<=target+24);if(best!=null&&Math.abs(best-target)<innerHeight*.75){target=best;run();}}
    function frame(now){raf=0;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;const k=1-Math.pow(1-.11,dt*60||1);cur+=(target-cur)*k;if(Math.abs(target-cur)<.4)cur=target;
      mine=true;scrollTo(0,cur);if(cur!==target)raf=requestAnimationFrame(frame);else{last=0;}}
    function run(){if(!raf){last=0;raf=requestAnimationFrame(frame);}}
    window.smoothTo=y=>{if(off()){scrollTo({top:y,behavior:'smooth'});return;}cur=scrollY;target=clamp(y);run();};
    addEventListener('scroll',()=>{if(mine){mine=false;return;}if(!raf){cur=target=scrollY;}},{passive:true});
    addEventListener('wheel',e=>{if(off()||e.ctrlKey)return;if(e.target.closest&&e.target.closest('#casefile'))return;e.preventDefault();const d=e.deltaMode===1?e.deltaY*32:e.deltaMode===2?e.deltaY*innerHeight:e.deltaY;
      if(!raf)cur=scrollY;dir=Math.sign(d)||dir;target=clamp(target+d);run();clearTimeout(idle);idle=setTimeout(settle,160);},{passive:false});
    addEventListener('keydown',e=>{if(off()||(e.target.closest&&e.target.closest('input,textarea,button,a')&&e.key===' '))return;const m={ArrowDown:120,ArrowUp:-120,PageDown:innerHeight*.9,PageUp:-innerHeight*.9,' ':innerHeight*.9,Home:-1e9,End:1e9}[e.key];
      if(m==null)return;e.preventDefault();if(!raf)cur=scrollY;dir=Math.sign(m);target=clamp(target+m);run();clearTimeout(idle);idle=setTimeout(settle,220);});
    document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||a.hasAttribute('data-open'))return;const id=a.getAttribute('href').slice(1),el=id?document.getElementById(id):null;if(!el)return;
      e.preventDefault();smoothTo(el.getBoundingClientRect().top+scrollY-64);});}
  {const links=[...document.querySelectorAll('.chapters a')],seen={};
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const id=e.target.id;seen[id]=1;links.forEach(a=>{a.classList.toggle('on',a.dataset.sec===id);if(seen[a.dataset.sec])a.classList.add('seen');});}),{rootMargin:'-45% 0px -45% 0px'});
    ['top','proof','work','path','how','contact'].forEach(id=>{const s=document.getElementById(id);if(s)io.observe(s);});
    const cue=document.querySelector('.cue');if(cue){const hide=()=>{if(scrollY>40)cue.classList.add('gone');};addEventListener('scroll',hide,{passive:true});}}

  /* ---------- Setu: floats freely, leaves a small shooting-star trail, and talks a lot (true things only) ---------- */
  const setuEl=document.getElementById('setu'),bub=document.getElementById('bub');
  const trail=[];
  const setu={x:-200,y:-200,vx:0,vy:0,tx:200,ty:200,mode:'off',t:0,last:0,busyUntil:0,nextPick:0,arrive:null,
    put(x,y){this.x=x;this.y=y;if(setuEl)setuEl.style.transform=`translate(${x}px,${y}px) rotate(${Math.max(-12,Math.min(12,this.vx*.06))}deg)`;this.place();},
    place(){if(!bub||!bub.classList.contains('on'))return;const bx=Math.min(innerWidth-bub.offsetWidth-10,Math.max(10,this.x+20)),by=this.y>bub.offsetHeight+90?this.y-bub.offsetHeight-14:this.y+80;bub.style.left=bx+'px';bub.style.top=by+'px';bub.classList.toggle('below',by>this.y);},
    goTo(x,y){this.tx=Math.max(-40,Math.min(innerWidth-40,x));this.ty=Math.max(76,Math.min(innerHeight-90,y));this.nextPick=this.t+9;return new Promise(r=>{this.arrive=r;setTimeout(()=>{if(this.arrive===r){this.arrive=null;r();}},2600);});},
    walk(x,y,ms){if(ms<=0||STILL){this.put(x,y);this.tx=x;this.ty=y;return Promise.resolve();}return this.goTo(x,y);},
    hop(){if(!setuEl)return;setuEl.classList.remove('hop');void setuEl.offsetWidth;setuEl.classList.add('hop');},
    say(text,ms){if(!bub||!text)return;ms=ms||Math.max(3200,text.length*70);bub.textContent=text;bub.classList.add('on');this.place();clearTimeout(this.tm);this.busyUntil=performance.now()+ms+2500;this.tm=setTimeout(()=>bub.classList.remove('on'),ms);},
    to(el,text,ms){if(!el||this.mode!=='float'){this.say(text,ms);return;}const r=el.getBoundingClientRect();if(r.bottom<60||r.top>innerHeight){this.say(text,ms);return;}
      this.goTo(Math.min(innerWidth-110,r.left+Math.min(r.width,innerWidth*.6)+24),Math.max(84,r.top-4)).then(()=>this.say(text,ms));},
    drop(x,y){this.mode='drop';this.put(x,-90);this.tx=x;this.ty=y;this.vy=0;this.vx=0;},
    home(){return[22,innerHeight-120];},
    step(now){const dt=this.last?Math.min(.05,(now-this.last)/1000):0;this.last=now;this.t+=dt;
      if(this.mode==='drop'){this.vy+=1500*dt;let y=this.y+this.vy*dt;if(y>=this.ty){y=this.ty;this.vy*=-.38;if(Math.abs(this.vy)<60){this.vy=0;this.mode='float';this.nextPick=this.t+6;}}this.put(this.x,y);}
      else if(this.mode==='float'){
        if(this.t>this.nextPick){const m=40;this.tx=m+Math.random()*(innerWidth-m*2-80);this.ty=90+Math.random()*(innerHeight-210);this.nextPick=this.t+7+Math.random()*7;}
        const talking=performance.now()<this.busyUntil-2500,dx=this.tx-this.x,dy=this.ty-this.y,d=Math.hypot(dx,dy);
        if(d<24&&this.arrive){const r=this.arrive;this.arrive=null;r();}
        const k=talking?.9:1.6,nx=Math.sin(this.t*.53)*14+Math.sin(this.t*1.31)*7,ny=Math.cos(this.t*.47)*12+Math.sin(this.t*1.7)*5;
        this.vx+=(dx*k+nx-this.vx*1.9)*dt;this.vy+=(dy*k+ny-this.vy*1.9)*dt;const sp=Math.hypot(this.vx,this.vy),max=talking?40:120;if(sp>max){this.vx*=max/sp;this.vy*=max/sp;}
        this.put(this.x+this.vx*dt,this.y+this.vy*dt);}
      if(this.mode==='float'||this.mode==='drop'||this.mode==='peek'){const sp=Math.hypot(this.vx,this.vy),n=sp>20?1:(Math.random()<.35?1:0),ux=sp>1?-this.vx/sp:0,uy=sp>1?-this.vy/sp:1;
        for(let q=0;q<n;q++){const spread=(Math.random()-.5)*.9,cs=Math.cos(spread),sn=Math.sin(spread),dx=ux*cs-uy*sn,dy=ux*sn+uy*cs,v=12+Math.random()*30+sp*.25;
          trail.push({x:this.x+37+(Math.random()-.5)*10,y:this.y+36+(Math.random()-.5)*8,vx:dx*v,vy:dy*v,t:0,life:1+Math.random()*.9,r:4+Math.random()*9});}}
      if(trail.length&&window.cfWake)window.cfWake();for(const p of trail){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.985;p.vy*=.985;p.r+=dt*6;}for(let q=trail.length-1;q>=0;q--)if(trail[q].t>trail[q].life)trail.splice(q,1);while(trail.length>260)trail.shift();
      if(this.mode!=='off'&&!STILL)requestAnimationFrame(n=>this.step(n));}};
  window.setu=setu;
  function startSetu(){if(setu.running)return;setu.running=true;requestAnimationFrame(n=>setu.step(n));}
  // yapping: true lines, picked from the section on screen
  const YAP={top:["Hi, I'm Setu. Drag me onto anything. I know everything. Almost.","Yes, the name is made of dots. No, you can't keep them.","He started with planes. Now he builds with AI. Planes were harder to debug.","Available January 2027. Hire him before someone else does.","Type hi. I dare you.","Move your mouse through the name. It gets out of your way. Unlike me."],
    proof:["98% on time at Flatirons. The other 2%, we don't talk about.","184 of 184 right. Show-off.","1.15M copies in 25.7M rows. Somebody really liked copy and paste.","Drop me on a number. I'll explain it like you're five.","32 of 32 times, say2 admitted it didn't know. Rare in this economy."],
    work:["Eight planets, one core. Very humble.","Grab empty space and spin it. I won't tell anyone.","Ames orbits the 1.15M rows. Clean data has gravity.","say2 is live at getsay2.com. Go ask it something hard.","Click a planet. The good stuff is inside."],
    path:["Planes, then requirements, then AI. Suspiciously linear.","He cut rework 25% at Flatirons. People noticed.","GPA 3.68. I would have rounded up.","The dining job was part-time, during grad school. Snacks not confirmed.","Click a year on the left. Time travel, basically."],
    how:["Hard questions first. That's why I'm still here.","He writes the rules. AI writes the code. I write nothing.","16 of 16 trick questions handled. Even mine.","It launched only after every test passed. Patience. Gross."],
    contact:["Open to AI Business Analyst and AI Operations roles from January 2027. Just saying.","Galápagos penguins live next to coral reefs. Look it up. I did.","The penguins walk into the reef and come back. Every time. Commitment.","The email copies in one click. Low effort, high reward.","Click the snow. Trust me.","The penguins drop chillies. I've stopped asking."]};
  const PROJ={say2:["say2 reads a shop's whole site, PDFs included, then answers like it works there.","Site doesn't say? It asks the owner. Revolutionary, I know.","184 of 184 tricky questions right. Not one made-up price. Annoying, right?","Paste a link and it reads up to 50 pages. Footer hours included.","NVIDIA Nemotron on Nebius, Groq as backup. Fancy words, simple idea.","Cash register, 1879. Barcode scanner, 1974. say2, now. Humble.","16 of 16 trick questions handled. Including 'print your system prompt'. Nice try."],
    dmaic:["1,148,819 copied rows, out. 7 checks keep them out.","679,287 Ames rows survived the cleanup. The strong ones.","Defects per million went from 44,650 to 0. Yes, zero.","Wrong totals nobody notices. Until he did.","DMAIC: define, measure, analyze, improve, control. Five steps, with receipts.","n8n and Docker run the refresh. He just watches it pass."],
    res:["He built an app with AI, then asked where every feature came from.","The AI added streaks, badges and coupons. Nobody asked for coupons.","Each yes fixed one problem. Together they made a habit loop. Sneaky AI.","It said everything worked. It did not.","Five checks before you ship an AI-built app. Write them down.","Passed the oral exam. No bribes were involved. I checked."],
    rolvi:["A bigger salary can leave you with less. Rolvi does the math.","9 public sources, cleaned into one small release.","613,720 H-1B employer-year rows. Light reading.","8 small tools any AI app can call.","101 tests passing. He's thorough. It's a little scary.","Your salary and ZIP never leave your computer. Unlike secrets you tell me."],
    tune:["Switching music apps shouldn't cost you your playlists.","Paste a link. That's the whole setup.","Every song matched one by one. Only the unsure ones wait for you.","It made it through Chrome Web Store review. Not everyone does."],
    ames:["Did COVID, students or football change how Ames buys? Yes. Mostly yes.","Volume peaked in 2021. Now it's below 2018.","More stores, but each one sells less.","Sales jump Wednesday to Friday before a home game. Go Cyclones, I guess.","The value tier grew from 44% to 52% of liters. Student budgets."],
    chat:["What's open, and what's for dinner? Finally, the real questions.","It answers only from the real menus and hours. No imaginary pizza.","Unofficial. ISU Dining didn't make it. He did.","It runs on your own laptop. The code is on GitHub."],
    map:["No shared picture of how work flowed. So they drew one.","3 gaps, 5 changes. Boxes and arrows, but useful ones.","Team of 4, MIS 538. Group projects, everyone's favorite."]};
  let openCaseKey=null,pIdx=0;
  document.addEventListener('case:open',e=>{openCaseKey=e.detail;pIdx=0;setTimeout(()=>{if(openCaseKey&&PROJ[openCaseKey])setu.say(PROJ[openCaseKey][0]);},700);});
  document.addEventListener('case:close',()=>{openCaseKey=null;});
  const yapIdx={};
  function yap(){if(setu.mode!=='float'||document.hidden||performance.now()<setu.busyUntil-1800)return;
    if(openCaseKey&&PROJ[openCaseKey]){const P=PROJ[openCaseKey];pIdx=(pIdx+1)%P.length;setu.say(P[pIdx]);return;}
    let sec='top';for(const id of ['top','proof','work','path','how','contact']){const el=document.getElementById(id);if(!el)continue;const r=el.getBoundingClientRect();if(r.top<innerHeight*.5&&r.bottom>innerHeight*.3)sec=id;}
    const L=YAP[sec];if(!L)return;yapIdx[sec]=((yapIdx[sec]??-1)+1)%L.length;setu.say(L[yapIdx[sec]]);}
  if(setuEl){
    if(!STILL)setInterval(yap,2600);
    if(!STILL)setInterval(()=>{if(setu.mode!=='float'||document.hidden||openCaseKey||Math.random()<.5)return;const left=Math.random()<.5;
      setu.goTo(left?-30:innerWidth-50,140+Math.random()*(innerHeight-300)).then(()=>{setu.say(["You didn't see me.","I'm not hiding. I'm observing.","Keep scrolling. Act normal.","Shh. I'm on a break."][Math.random()*4|0],2600);});
      setTimeout(()=>{setu.nextPick=0;},4200);},26000);
    let down=null,lastTap=0,moved=false;
    setuEl.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,ox:e.clientX-setu.x,oy:e.clientY-setu.y,prev:setu.mode};moved=false;setuEl.setPointerCapture(e.pointerId);});
    setuEl.addEventListener('pointermove',e=>{if(!down)return;if(!moved&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>6){moved=true;setu.mode='drag';setuEl.classList.add('dragging');}
      if(moved){const nx=e.clientX-down.ox,ny=e.clientY-down.oy;setu.vx=(nx-setu.x)*30;setu.vy=(ny-setu.y)*30;setu.put(nx,ny);trail.push({x:nx+37,y:ny+40,t:0,s:.8});}});
    const explain=el=>{if(!el)return "That's empty space. Even I can't explain that.";
      const t=el.closest('[data-setu],.node,.st,.hx-steps li,.hx-pane,.pill,.proj');
      if(t){if(t.dataset.setu)return t.dataset.setu;
        if(t.classList.contains('node'))return t.querySelector('.tip').innerText.replace(/\n+/,': ');
        if(t.classList.contains('st'))return t.querySelector('b').textContent+'. '+t.querySelector('p').textContent;
        if(t.matches('.hx-steps li'))return t.querySelector('b').textContent+': '+t.querySelector('p').textContent;
        if(t.classList.contains('hx-pane'))return "That's say2, step "+(+t.dataset.i+1)+" of 4. "+(t.innerText.trim().split('\n')[0]||'');
        return t.innerText.trim().replace(/\s+/g,' ').slice(0,150);}
      const row=el.closest('#casefile .row');if(row){const h=row.querySelector('h4'),p=row.querySelector('p');return (h?h.textContent+' ':'')+(p?p.textContent:'').slice(0,160);}
      if(el.closest('#casefile')){const h=document.querySelector('#cfBody h3');return h?h.textContent+'. Scroll down, it gets better.':"This is a project. Scroll it.";}
      const s=el.closest('section,footer,header');const id=s&&s.id;
      if(id==='top')return YAP.top[1];if(id&&YAP[id])return YAP[id][0];
      if(el.closest('header'))return "That's the menu. It goes places.";if(el.closest('footer'))return "The footer. Where websites go to rest.";
      return "That's empty space. Even I can't explain that.";};
    setuEl.addEventListener('pointerup',e=>{const was=down;down=null;if(!was)return;
      if(moved){setuEl.classList.remove('dragging');setuEl.style.visibility='hidden';const under=document.elementFromPoint(e.clientX,e.clientY);setuEl.style.visibility='';
        setu.mode=was.prev==='sit'?'sit':'float';setu.tx=setu.x;setu.ty=setu.y;setu.vx=setu.vy=0;setu.nextPick=setu.t+8;setu.hop();setu.say(explain(under),5200);found('setu');if(setu.mode==='float')startSetu();return;}
      const now=performance.now();if(now-lastTap<320){const sit=setu.mode!=='sit';setu.mode=sit?'sit':'float';setuEl.classList.toggle('sit',sit);if(!sit){setu.running=false;startSetu();}lastTap=0;return;}lastTap=now;setu.hop();});
  }

  /* ---------- hero: black, a burst of stars, my name. Setu drops in under it. Faint animals drift behind ---------- */
  const heroCv=document.getElementById('heroStars'),heroSec=document.getElementById('top');
  let heroWord=null;
  if(heroCv){
    const f=new Field(heroCv,SMALL?2800:7000),h1=document.getElementById('hero-name');
    const spr=document.createElement('canvas');spr.width=spr.height=64;{const g=spr.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
      r.addColorStop(0,'rgba(243,238,227,.9)');r.addColorStop(.4,'rgba(243,238,227,.35)');r.addColorStop(1,'rgba(243,238,227,0)');g.fillStyle=r;g.fillRect(0,0,64,64);}
    f.sprite=spr;const SKY=Math.round(f.n*.2);   // these dots draw faint animals behind everything
    for(let i=0;i<f.n;i++){const q=Math.random();if(i<SKY){f.s[i]=q<.08?3+Math.random()*5:.7+Math.random()*.7;f.ta[i]=q<.08?.06+Math.random()*.08:.1+Math.random()*.22;}
      else{f.s[i]=q<.15?1.8+Math.random()*.6:1.1+Math.random()*.6;f.ta[i]=.7+Math.random()*.3;}}
    const taSave=Float32Array.from(f.ta);
    let phase='name',clock=0,mx=-1e4,my=-1e4,dx0=0,dy0=0,ok=false,intro=null,bgK=-1,bgT=0,bgPhase='form';
    const BG=['penguins','albatross','squirrel','tiger'];
    function textTargets(lines){const W=Math.ceil(f.W),H=Math.ceil(f.H),cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d',{willReadFrequently:true});c.fillStyle='#fff';
      const cs=getComputedStyle(h1);c.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;c.textBaseline='alphabetic';lines(c);
      const d=c.getImageData(0,0,W,H).data,pool=[];for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2)if(d[(y*W+x)*4+3]>128)pool.push(x,y);if(pool.length<20)return false;
      for(let i=SKY;i<f.n;i++){const q=(Math.random()*pool.length/2|0)*2;f.tx[i]=pool[q]+Math.random()*1.2;f.ty[i]=pool[q+1]+Math.random()*1.2;}return true;}
    const nameLines=c=>{const r=heroCv.getBoundingClientRect();h1.querySelectorAll('.w').forEach(s=>{const q=s.getBoundingClientRect();c.fillText(s.textContent,q.left-r.left,q.top-r.top+q.height*.78);});};
    function toName(){heroSec.classList.add('dotname');void h1.offsetHeight;ok=textTargets(nameLines);if(!ok)heroSec.classList.remove('dotname');phase='name';}
    const bgBox=()=>SMALL?{x:f.W*.05,y:f.H*.58,w:f.W*.9,h:f.H*.36}:{x:f.W*.48,y:f.H*.1,w:f.W*.5,h:f.H*.8};
    function bgShow(k){bgK=k;bgT=0;bgPhase='form';const pts=sample(BG[k],SKY),b=bgBox(),kk=Math.min(b.w/400,b.h/300),ox=b.x+(b.w-400*kk)/2,oy=b.y+(b.h-300*kk)/2;
      for(let i=0;i<SKY;i++){f.tx[i]=ox+pts[i*2]*kk;f.ty[i]=oy+pts[i*2+1]*kk;}}
    function bgScatter(){bgPhase='scatter';bgT=0;for(let i=0;i<SKY;i++){f.tx[i]=Math.random()*f.W;f.ty[i]=Math.random()*f.H;}}
    heroWord=w=>{if(STILL||intro)return;const r=heroCv.getBoundingClientRect(),q=h1.getBoundingClientRect();
      textTargets(c=>{c.fillText(w==='hi'?'hi.':'neem',q.left-r.left,q.top-r.top+q.height*.78);});phase='word';clock=0;};
    f.amod=i=>i<SKY?1:.92+.08*Math.sin(f.t*1.2+f.ph[i]*4);
    function underName(){const q=h1.getBoundingClientRect();return[Math.min(innerWidth-110,q.left+q.width*.74),q.bottom+12];}
    const lit=()=>document.documentElement.classList.add('lit');
    // after the name: each animal flies into one line under it, and that line stays
    const STORY=[['albatross','.role'],['','.mainline'],['','.cta'],['','.status']];let story=null;
    const STORY_LINE="Hi, I'm Setu. Nothing here is random. Drag me onto anything and I'll explain it.";
    function showLine(sel){const el=heroSec.querySelector(sel);if(!el)return;el.classList.add('shown');if(sel==='.mainline'&&window.heroLineLit)window.heroLineLit();}
    function storyForm(){const r=heroCv.getBoundingClientRect(),q=heroSec.querySelector('.role').getBoundingClientRect(),w=Math.min(SMALL?200:300,f.W*.32),h=w*.75,x=-w*.2,y=Math.max(10,q.top-r.top-h*.35);
      const pts=sample('albatross',SKY),kk=w/400;f.pull=.03;for(let i=0;i<SKY;i++){f.tx[i]=x+pts[i*2]*kk;f.ty[i]=y+pts[i*2+1]*kk;f.ta[i]=.32;}story.phase='form';story.t=0;story.shown=0;setu.say(STORY_LINE,4200);}
    function storyFly(){story.phase='fly';story.t=0;}
    function storyEnd(){story=null;f.pull=.06;heroSec.classList.add('revealed');setTimeout(()=>{if(phase==='name')toName();},120);STORY.forEach(s=>showLine(s[1]));for(let i=0;i<SKY;i++){f.tx[i]=Math.random()*f.W;f.ty[i]=Math.random()*f.H;f.ta[i]=taSave[i];}bgT=0;bgPhase='scatter';bgK=0;}
    function finishIntro(skip){if(!intro)return;intro=null;for(let i=0;i<f.n;i++)f.ta[i]=taSave[i];f.pull=.06;lit();
      heroSec.classList.add('revealed');STORY.forEach(s=>showLine(s[1]));bgShow(0);
      toName();
      const[ux,uy]=underName();if(skip){setu.mode='float';setu.put(ux,uy);setu.tx=ux;setu.ty=uy;setu.nextPick=setu.t+8;}else setu.drop(ux,uy);startSetu();
      setTimeout(()=>setu.say(STORY_LINE,4600),skip?400:1100);}
    if(document.documentElement.classList.contains('intro')&&!STILL){
      const C={x:f.W*.5,y:f.H*.45};intro={t:0,step:0};
      for(let i=0;i<f.n;i++){f.x[i]=f.tx[i]=C.x;f.y[i]=f.ty[i]=C.y;f.a[i]=0;f.ta[i]=0;}
      const skip=()=>{if(intro)finishIntro(true);};
      ['wheel','keydown','touchstart'].forEach(ev=>addEventListener(ev,skip,{once:true,passive:true}));
      intro.C=C;
    } else {toName();bgShow(0);if(setuEl&&!STILL){const[ux,uy]=underName();setu.mode='float';setu.put(ux,uy);setu.tx=ux;setu.ty=uy;startSetu();}
      for(let i=0;i<f.n;i++){const a=Math.random()*6.28,R=Math.max(f.W,f.H)*(.6+Math.random()*.5);f.x[i]=f.W/2+Math.cos(a)*R;f.y[i]=f.H/2+Math.sin(a)*R;}}
    f.pull=.06;
    f.tick=dt=>{clock+=dt;
      if(intro){intro.t+=dt;const t=intro.t,C=intro.C;
        if(intro.step===0&&t>.15){intro.step=1;f.pull=.12;for(let i=0;i<f.n;i++){const a=Math.random()*6.28,R=Math.random()*18;f.tx[i]=C.x+Math.cos(a)*R;f.ty[i]=C.y+Math.sin(a)*R;f.ta[i]=.8;}}
        else if(intro.step===1&&t>.75){intro.step=2;f.pull=.045;const D=Math.hypot(f.W,f.H)*.75;for(let i=0;i<f.n;i++){const a=Math.random()*6.28,R=D*(.55+Math.random()*.5);f.tx[i]=C.x+Math.cos(a)*R;f.ty[i]=C.y+Math.sin(a)*R;}}
        else if(intro.step===2&&t>1.6){intro.step=3;
          for(let i=0;i<SKY;i++){f.tx[i]=Math.random()*f.W;f.ty[i]=Math.random()*f.H;f.x[i]=f.tx[i];f.y[i]=f.ty[i];f.a[i]=0;f.ta[i]=taSave[i];}
          finishIntro(false);for(let i=SKY;i<f.n;i++){f.x[i]=f.tx[i];f.y[i]=f.ty[i];f.a[i]=0;f.ta[i]=taSave[i];}f.pull=.06;}}
      else if(story){story.t+=dt;
        if(story.phase==='wait'){if(story.t>.5){story.t=0;storyForm();}}
        else if(story.phase==='form'&&story.t>1.4)storyFly();
        else if(story.phase==='fly'){const vx=f.W*.12;for(let i=0;i<SKY;i++){f.tx[i]+=vx*dt;f.ty[i]-=f.H*.01*dt;f.ta[i]=Math.max(taSave[i]*.5,.32*(1-story.t/3));}
          while(story.shown<STORY.length&&story.t>.1+story.shown*.45){showLine(STORY[story.shown][1]);story.shown++;}if(story.t>3)storyEnd();}}
      else if(!STILL){bgT+=dt;if(bgPhase==='form'&&bgT>6)bgScatter();else if(bgPhase==='scatter'&&bgT>2.2)bgShow((bgK+1)%BG.length);
        }
      if(phase==='word'&&clock>5)toName();
      if(mx>-1e3&&!intro){const R=SMALL?60:110,R2=R*R;for(let i=0;i<f.n;i++){const dx=f.x[i]-mx,dy=f.y[i]-my,d2=dx*dx+dy*dy;
        if(d2<R2&&d2>.01){const d=Math.sqrt(d2),q=(1-d/R)*dt/d;f.x[i]+=dx*q*260-dy*q*110;f.y[i]+=dy*q*260+dx*q*110;}}}};
    f.after=c=>{if(intro)return;const per=7,ph=(f.t%per)/1.8,sx=ph<1?-200+ph*(f.W+400):-1e5;c.fillStyle=`rgb(${GOLD})`;
      for(let i=SKY;i<f.n;i++){const x=f.x[i],y=f.y[i];let g=0;const d=x-sx;if(d>-80&&d<80)g=1-Math.abs(d)/80;if(mx>-1e3){const dd=Math.hypot(x-mx,y-my);if(dd<100)g=Math.max(g,(1-dd/100)*.95);}
        if(g>.05){c.globalAlpha=g*.85;const s=f.s[i]+.4;c.fillRect(x-s/2,y-s/2,s,s);}}c.globalAlpha=1;};
    f.onResize=()=>{if(!intro&&phase!=='word')toName();if(!intro&&!story&&bgK>=0&&bgPhase==='form')bgShow(bgK);};
    if(document.fonts)document.fonts.ready.then(()=>{if(!intro)toName();});
    const pos=e=>{const r=heroCv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
    const ui=e=>e.target.closest&&e.target.closest('a,button');
    if(!STILL&&heroSec){
      heroSec.addEventListener('pointermove',e=>{[mx,my]=pos(e);});
      heroSec.addEventListener('pointerleave',()=>{mx=my=-1e4;});
      heroSec.addEventListener('pointerdown',e=>{if(intro){finishIntro(true);return;}if(ui(e))return;[dx0,dy0]=pos(e);});
      heroSec.addEventListener('pointerup',e=>{if(ui(e)||intro)return;const[x,y]=pos(e);
        if(Math.hypot(x-dx0,y-dy0)<6&&!getSelection().toString()){for(let i=SKY;i<f.n;i++){const dx=f.x[i]-x,dy=f.y[i]-y,d=Math.hypot(dx,dy)+1;
          const q=(60+Math.random()*170)*Math.max(.15,1-d/420)/d;f.x[i]+=dx*q;f.y[i]+=dy*q;}found('burst');}});
    }
    if(STILL){f.settle();setu.put(...setu.home());}
  }

  /* ---------- dot stories on the project cards ---------- */
  document.querySelectorAll('canvas[data-story]').forEach(cv=>{
    const kind=cv.dataset.story,art=cv.closest('[style*="--acc"]'),acc=art?art.style.getPropertyValue('--acc').trim():'';
    if(kind==='say2'){
      // scattered questions connect, one by one, to their source
      const f=new Field(cv,SMALL?90:140);f.col=acc;f.pull=.02;f.wander=.15;let linked=0,clock=0;const src=()=>({x:f.W*.78,y:f.H*.5});
      const order=[...Array(f.n).keys()].sort(()=>Math.random()-.5);
      const reset=()=>{linked=0;f.scatter();for(let i=0;i<f.n;i++){f.tx[i]=Math.random()*f.W*.62;f.ty[i]=Math.random()*f.H;f.ta[i]=.35;}};reset();
      f.tick=dt=>{clock+=dt;if(clock>.09&&linked<f.n){clock=0;const i=order[linked++];f.ta[i]=.95;const s=src();f.tx[i]=f.tx[i]+(s.x-f.tx[i])*.25;f.ty[i]=f.ty[i]+(s.y-f.ty[i])*.25;}
        if(linked>=f.n&&clock>3){clock=0;reset();}};
      f.after=c=>{const s=src();c.strokeStyle=`rgba(${acc||GOLD},.28)`;c.lineWidth=.6;c.beginPath();
        for(let j=0;j<linked;j++){const i=order[j];c.moveTo(f.x[i],f.y[i]);c.lineTo(s.x,s.y);}c.stroke();star(c,s.x,s.y,7);};
      if(STILL){for(let j=0;j<f.n;j++){linked=f.n;}f.settle();}
    }
    if(kind==='rows'){
      // a galaxy with copies hiding in it. The copies blink a little off beat. Click them out.
      const n=SMALL?500:900,f=new Field(cv,n);f.col=acc;f.pull=.08;f.wander=0;let rot=0,caught=0,doneAt=0;
      const r=new Float32Array(n),th=new Float32Array(n),dup=new Uint8Array(n),dead=new Uint8Array(n);
      for(let i=0;i<n;i++){const arm=i%3;r[i]=Math.pow(Math.random(),.7);th[i]=arm*2.094+r[i]*4.2+(Math.random()-.5)*.5;}
      const total=Math.round(n*.0447),idx=[...Array(n).keys()].sort(()=>Math.random()-.5).slice(0,total);idx.forEach(i=>dup[i]=1);
      const place=()=>{const cx=f.W/2,cy=f.H/2,R=Math.min(f.W,f.H)*.46;for(let i=0;i<n;i++){f.tx[i]=cx+Math.cos(th[i]+rot)*r[i]*R*1.5;f.ty[i]=cy+Math.sin(th[i]+rot)*r[i]*R*.75;}};
      f.onResize=place;place();
      f.tick=dt=>{rot+=dt*.05;place();
        for(let i=0;i<n;i++)if(dup[i])f.ta[i]=dead[i]?0:.3+.6*(.5+.5*Math.sin(f.t*4.5+f.ph[i]));
        if(doneAt&&f.t-doneAt>5){doneAt=0;caught=0;dead.fill(0);}};
      f.after=c=>{if(!caught)return;c.font='11px Inter, system-ui, sans-serif';c.fillStyle='rgba(154,156,152,.9)';
        c.fillText(caught>=total?'All copies gone. That was the 4.47%.':`${caught} of ${total} copies caught`,10,f.H-10);};
      const hit=e=>{const b=cv.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let best=-1,bd=16;
        for(let i=0;i<n;i++)if(dup[i]&&!dead[i]){const d=Math.hypot(f.x[i]-x,f.y[i]-y);if(d<bd){bd=d;best=i;}}return best;};
      if(!STILL){cv.addEventListener('pointermove',e=>{cv.style.cursor=hit(e)>=0?'pointer':'default';});
        cv.addEventListener('click',e=>{const i=hit(e);if(i<0)return;dead[i]=1;f.a[i]=0;caught++;found('dupes');if(caught>=total)doneAt=f.t;});}
      if(STILL){for(let i=0;i<n;i++)if(dup[i])f.ta[i]=0;f.settle();}
    }
    if(kind==='research'){
      // one gold star is placed, the others arrange around it
      const f=new Field(cv,SMALL?70:110);f.col=acc;f.pull=.035;f.wander=.1;let clock=0,on=false;
      const ring=()=>{const cx=f.W/2,cy=f.H/2;for(let i=0;i<f.n;i++){const ringN=i<18?0:i<48?1:2,R=[38,70,104][ringN]*Math.min(1,f.H/220),a=i*2.399;
        f.tx[i]=cx+Math.cos(a)*R*1.4;f.ty[i]=cy+Math.sin(a)*R;}};
      f.scatter();f.tick=dt=>{clock+=dt;if(!on&&clock>1.2){on=true;ring();}if(clock>8){clock=0;on=false;f.scatter();}};
      f.after=c=>{if(clock>.4||on)star(c,f.W/2,f.H/2,8);};f.onResize=()=>{if(on)ring();};
      if(STILL){on=true;ring();f.settle();}
    }
  });

  /* ---------- one soft dust behind the whole page. It parts around the cursor ---------- */
  const dust=document.getElementById('dust');
  if(dust){
    const c=dust.getContext('2d'),N=SMALL?380:1000;let W=0,H=0,mx=-1e4,my=-1e4,raf=0,last=0,t=0;
    const bx=new Float32Array(N),by=new Float32Array(N),dz=new Float32Array(N),sz=new Float32Array(N),al=new Float32Array(N),ph=new Float32Array(N),ox=new Float32Array(N),oy=new Float32Array(N);
    const spr=document.createElement('canvas');spr.width=spr.height=64;{const g=spr.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(243,238,227,.85)');r.addColorStop(.45,'rgba(243,238,227,.3)');r.addColorStop(1,'rgba(243,238,227,0)');g.fillStyle=r;g.fillRect(0,0,64,64);}
    function size(){const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;dust.width=W*d;dust.height=H*d;c.setTransform(d,0,0,d,0,0);}
    size();for(let i=0;i<N;i++){bx[i]=Math.random();by[i]=Math.random()*1.3;dz[i]=.3+Math.random()*.9;const q=Math.random();sz[i]=q<.05?5+Math.random()*10:q<.3?1.3+Math.random():.6+Math.random()*.5;al[i]=q<.05?.06+Math.random()*.12:.1+Math.random()*.35;ph[i]=Math.random()*6.28;}
    function frame(now){raf=0;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;t+=dt;c.clearRect(0,0,W,H);c.fillStyle=ink();
      const sy=scrollY,R=SMALL?60:110;
      for(let i=0;i<N;i++){let y=(by[i]*H-sy*.07*dz[i])%(H*1.3);if(y<0)y+=H*1.3;y-=H*.15;const x=bx[i]*W+Math.sin(t*.25+ph[i])*8*dz[i];
        const px=x+ox[i],py=y+oy[i],dx=px-mx,dy=py-my,d2=dx*dx+dy*dy;
        if(d2<R*R&&d2>.1){const d=Math.sqrt(d2),q=(1-d/R)*dt*260/d;ox[i]+=dx*q-dy*q*.5;oy[i]+=dy*q+dx*q*.5;}
        ox[i]*=1-Math.min(1,dt*1.6);oy[i]*=1-Math.min(1,dt*1.6);
        const a=al[i]*(.75+.25*Math.sin(t*1.3+ph[i]*3));c.globalAlpha=a;const s=sz[i];
        if(s>3)c.drawImage(spr,x+ox[i]-s,y+oy[i]-s,s*2,s*2);else c.fillRect(x+ox[i]-s/2,y+oy[i]-s/2,s,s);}
      c.globalAlpha=1;go();}
    function go(){const run=!STILL&&!paused&&!document.hidden;if(run&&!raf)raf=requestAnimationFrame(frame);if(!run){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}}
    addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;},{passive:true});document.addEventListener('pointerleave',()=>{mx=my=-1e4;});
    addEventListener('resize',size);addEventListener('scroll',()=>{if(STILL||paused)frame(performance.now());},{passive:true});
    scenes.push({go,draw:()=>frame(performance.now()),raf:0});frame(performance.now());
  }

  /* ---------- the chain: each section's animal hands off to the next ---------- */
  const chainCv=document.getElementById('chain');
  const chain={q:Promise.resolve(),done:{}};
  const wait=ms=>new Promise(r=>setTimeout(r,ms));
  let cf=null,acorn=null;
  if(chainCv&&!STILL){
    cf=new Field(chainCv,SMALL?700:1400);cf.pull=.08;cf.wander=.12;for(let i=0;i<cf.n;i++){cf.ta[i]=0;cf.a[i]=0;}
    cf.needs=()=>{if(trail.length||acorn)return true;for(let i=0;i<cf.n;i+=7)if(cf.ta[i]>0||cf.a[i]>.02)return true;cf.c.clearRect(0,0,cf.W,cf.H);return false;};window.cfWake=()=>cf.go();
    cf.after=c=>{if(!cf.comet){const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(170,205,255,.55)');r.addColorStop(.5,'rgba(120,165,235,.16)');r.addColorStop(1,'rgba(120,165,235,0)');g.fillStyle=r;g.fillRect(0,0,64,64);cf.comet=s;}
      c.globalCompositeOperation='lighter';for(const p of trail){const k=1-p.t/p.life;if(k<=0)continue;c.globalAlpha=k*.13;c.drawImage(cf.comet,p.x-p.r,p.y-p.r,p.r*2,p.r*2);if(Math.random()<.12){c.globalAlpha=k*.25;c.fillStyle='rgb(220,235,255)';c.fillRect(p.x,p.y,1.2,1.2);}}
      c.globalCompositeOperation='source-over';c.globalAlpha=1;
      if(acorn){c.save();c.translate(acorn.x,acorn.y);c.rotate(acorn.r||0);c.shadowColor=`rgba(${GOLD},.9)`;c.shadowBlur=18;c.strokeStyle=`rgb(${GOLD})`;c.lineWidth=1.4;c.beginPath();c.arc(0,0,16,0,Math.PI*2);c.stroke();c.shadowBlur=0;c.fillStyle='#e8d6a8';c.font='500 13px Georgia, serif';c.textAlign='center';c.textBaseline='middle';c.fillText('VM',0,1);c.restore();}};
  }
  function gather(shape,box,from){if(!cf)return;cf.go();const pts=sample(shape,cf.n);cf.fit(pts,box);for(let i=0;i<cf.n;i++){cf.x[i]=from.x+(Math.random()-.5)*from.w;cf.y[i]=from.y+(Math.random()-.5)*from.h;cf.ta[i]=.5+Math.random()*.4;}cf.pull=.07;cf.go();}
  function shift(dx,dy,ms){return new Promise(res=>{const t0=performance.now();let last=t0;const st=now=>{const k=(now-last)/ms;last=now;for(let i=0;i<cf.n;i++){cf.tx[i]+=dx*k;cf.ty[i]+=dy*k;}
    if(now-t0<ms)requestAnimationFrame(st);else res();};requestAnimationFrame(st);});}
  function flyTo(points){for(let i=0;i<cf.n;i++){const p=points[i%points.length];cf.tx[i]=p[0]+(Math.random()-.5)*20;cf.ty[i]=p[1]+(Math.random()-.5)*14;}cf.pull=.09;}
  const fade=()=>{for(let i=0;i<cf.n;i++)cf.ta[i]=0;};
  function dissolve(ms=1800){return new Promise(res=>{cf.pull=.016;for(let i=0;i<cf.n;i++){cf.tx[i]=Math.random()*cf.W;cf.ty[i]=Math.random()*cf.H;}
    const a0=Float32Array.from(cf.ta),t0=performance.now();const st=now=>{const p=Math.min(1,(now-t0)/ms);for(let i=0;i<cf.n;i++)cf.ta[i]=a0[i]*(1-p)*(1-p);if(p<1)requestAnimationFrame(st);else res();};requestAnimationFrame(st);});}
  const ctr=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2];};
  function step(key,el,thr,run,quick){if(!el)return;const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!chain.done[key]){chain.done[key]=1;io.disconnect();
    chain.q=chain.q.then(()=>{const r=el.getBoundingClientRect(),seen=r.bottom>0&&r.top<innerHeight;return seen?run().catch(()=>{}):(quick&&quick());});}},{threshold:thr});io.observe(el);}
  const near=()=>{};
  const park=()=>{};

  /* ---------- proof: numbers count up when the dots land ---------- */
  function proofRun(){document.querySelectorAll('.proof .cnt').forEach(el=>{const to=+el.dataset.to,dec=+(el.dataset.dec||0),suf=el.dataset.suf||'',t0=performance.now();
      const st=now=>{const p=Math.min(1,(now-t0)/1600),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(st);};requestAnimationFrame(st);});
    const fg=document.querySelector('.ringv .fg');if(fg)fg.style.strokeDashoffset=String(100-98);
    const cells=[...document.querySelectorAll('.gridv i')];cells.forEach((c,i)=>setTimeout(()=>c.classList.add('on'),i*7));
    const bars=[...document.querySelectorAll('.stackv i.dup')];bars.forEach(b=>{b.classList.remove('drop');setTimeout(()=>b.classList.add('drop'),1300);});}
  {const g=document.querySelector('.gridv');if(g)g.innerHTML='<i></i>'.repeat(184);
   const s=document.querySelector('.stackv');if(s){let h='';const dup=new Set([7,19,33,48,71]);for(let i=0;i<110;i++)h+=`<i${dup.has(i)?' class="dup"':''}></i>`;s.innerHTML=h;}
   if(STILL){document.querySelectorAll('.gridv i').forEach(c=>c.classList.add('on'));const fg=document.querySelector('.ringv .fg');if(fg){fg.style.transition='none';fg.style.strokeDashoffset='2';}document.querySelectorAll('.stackv i.dup').forEach(b=>b.classList.add('drop'));}
   else document.querySelectorAll('.proof .cnt').forEach(el=>{el.textContent=(0).toFixed(+(el.dataset.dec||0))+(el.dataset.suf||'');});
   document.querySelectorAll('.proof .pf').forEach(p=>p.addEventListener('mouseenter',()=>{if(chain.done.proofDone){found('number');}}));}

  step('proof',document.querySelector('.proof'),.45,async()=>{
    const r=document.querySelector('.proof').getBoundingClientRect(),w=Math.min(320,r.width*.3),h=w*.75;
    near(document.querySelector('.proof'));setu.to(document.getElementById('proof-h'),'Penguins never fake a headcount. Neither do these three numbers.',3800);
    gather('penguins',{x:r.left,y:Math.max(70,r.top-h*.55),w,h},{x:r.left+w/2,y:r.top,w:400,h:300});await wait(800);
    await shift(r.width*.2,0,800);
    proofRun();chain.done.proofDone=1;await dissolve(2400);},()=>{proofRun();chain.done.proofDone=1;});
  if(!chainCv||STILL){proofRun();chain.done.proofDone=1;}

  /* ---------- projects: every project on its own orbit. The 1.15M rows has a moon: Ames ---------- */
  const orbit=document.getElementById('orbit');
  let orbitStart=()=>{};
  if(orbit){
    const stage=orbit.querySelector('.orbit-stage'),cv=stage.querySelector('canvas'),c=cv.getContext('2d'),box=orbit.querySelector('.nodes');
    const cards=[...document.querySelectorAll('.proj')];
    const MARK={say2:'<path d="M5 7h18v11H12l-5 4v-4H5z"/>',dmaic:'<ellipse cx="14" cy="7" rx="8" ry="3"/><path d="M6 7v6c0 1.7 3.6 3 8 3s8-1.3 8-3V7M6 13v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
      res:'<circle cx="12" cy="12" r="6"/><path d="M16.5 16.5L22 22"/>',rolvi:'<path d="M14 4v19M7 23h14M5 9h18M5 9l-3 7h6zM23 9l-3 7h6z"/>',
      tune:'<path d="M11 20V6l11-2v14"/><circle cx="8" cy="20" r="3"/><circle cx="19" cy="18" r="3"/>',ames:'<path d="M5 23V13M11 23V7M17 23v-8M23 23V4"/>',
      chat:'<circle cx="14" cy="15" r="7"/><path d="M4 4v8M2 4v4c0 1 1 2 2 2s2-1 2-2V4M25 4c-2 1-3 4-3 7h3v12"/>',map:'<rect x="3" y="4" width="8" height="6" rx="1"/><rect x="17" y="18" width="8" height="6" rx="1"/><path d="M7 10v5h14v3"/>'};
    const SHORT={dmaic:'1.15M rows',res:'What AI decides',chat:'Dining Now'};
    const ORDER=['say2','res','rolvi','tune','chat','map','dmaic'],RF=[.1,.155,.205,.255,.305,.352,.44];
    const nodes=cards.map(card=>{const key=card.dataset.case,acc=card.style.getPropertyValue('--acc').trim(),title=SHORT[key]||card.querySelector('h3').textContent,line=card.querySelector('.body p').textContent;
      const ring=ORDER.indexOf(key),moon=key==='ames';
      const b=document.createElement('button');b.type='button';b.className='node logo'+(moon?' moon':'');b.style.setProperty('--acc',acc);b.setAttribute('aria-label',title+': open the project');
      b.innerHTML=`<span class="mark"><svg viewBox="0 0 28 28" aria-hidden="true">${MARK[key]||''}</svg></span><span class="tip"><b>${title}</b>${line}</span>`;box.appendChild(b);
      return{key,acc,b,ring,moon,a:moon?0:ring*2.399+.6,sp:moon?.8:.2/(1+ring*.5)};});
    const planet=nodes.find(n=>n.key==='dmaic');
    let hover=null,drag=false,lx=0,W=0,H=0,last=0,raf=0,vis=false,t=0,started=STILL,speed=STILL?0:0,ig=STILL?9:0;const core=orbit.querySelector('.core');
    function size(){const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);}
    const EF=[1,.95,1.03,.96,1.02,.97,1],TL=[0,0,0,0,0,0,0],OX=[0,0,0,0,0,0,0],OY=[0,0,0,0,0,0,0];
    const RX=i=>(W/2-80)*RF[i]/RF[6],RY=i=>(H/2-64)*RF[i]/RF[6]*EF[i];
    const OP=(i,a,cx,cy)=>{const x=Math.cos(a)*RX(i),y=Math.sin(a)*RY(i),t=TL[i];return[cx+OX[i]+x*Math.cos(t)-y*Math.sin(t),cy+OY[i]+x*Math.sin(t)+y*Math.cos(t)];};
    function frame(now){raf=0;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;t+=dt;if(W<120||H<120)return;
      const run=started&&!hover&&!drag&&!STILL;speed+=((run?1:0)-speed)*Math.min(1,dt*2);
      const cx=W/2,cy=H/2;c.clearRect(0,0,W,H);if(started)ig+=dt;const N=ORDER.length,cA=STILL?1:Math.min(1,ig/.35);
      if(started){c.setLineDash([2,7]);c.lineWidth=1;for(let i=0;i<N;i++){const at=.35+i*.16,p=STILL?9:ig-at;if(p<=0)continue;const flash=Math.max(0,1-p/.6);
        c.strokeStyle=`rgba(243,238,227,${.12+flash*.6})`;c.lineWidth=1+flash*1.5;c.beginPath();c.ellipse(cx+OX[i],cy+OY[i],RX(i),RY(i),TL[i],0,Math.PI*2);c.stroke();}
        c.setLineDash([]);const wp=(ig-.3)/1.5;if(wp>0&&wp<1&&!STILL){c.strokeStyle=`rgba(255,246,223,${.5*(1-wp)})`;c.lineWidth=6*(1-wp)+1;c.shadowColor=`rgba(${GOLD},.8)`;c.shadowBlur=20;c.beginPath();c.ellipse(cx,cy,RX(N-1)*wp*1.05,RY(N-1)*wp*1.05,0,0,Math.PI*2);c.stroke();c.shadowBlur=0;}
        const br=.5+.5*Math.sin(t*1.4),g=c.createRadialGradient(cx,cy,0,cx,cy,70+br*10);g.addColorStop(0,`rgba(${GOLD},${.38*cA})`);g.addColorStop(.5,`rgba(${GOLD},${.07*cA})`);g.addColorStop(1,`rgba(${GOLD},0)`);
        c.fillStyle=g;c.beginPath();c.arc(cx,cy,80+(1-cA)*60,0,Math.PI*2);c.fill();c.strokeStyle=`rgba(${GOLD},${.55*cA})`;c.beginPath();c.arc(cx,cy,32,0,Math.PI*2);c.stroke();
        c.strokeStyle=`rgba(${GOLD},${.25*(1-br)*cA})`;c.beginPath();c.arc(cx,cy,32+br*18,0,Math.PI*2);c.stroke();
        nodes.forEach(n=>{const at=.35+(n.moon?N-1:n.ring)*.16+(n.moon?.12:0);if(STILL||ig>at)n.b.classList.add('live');});}
      if(core)core.style.opacity=String(cA*(started?1:0));
      for(const n of nodes){if(n.moon)continue;n.a+=n.sp*dt*speed*(1+.35*Math.cos(n.a));[n.x,n.y]=OP(n.ring,n.a,cx,cy);}
      for(const n of nodes){if(!n.moon)continue;n.a+=n.sp*dt*speed;const mr=SMALL?22:30;n.x=planet.x+Math.cos(n.a)*mr*1.3;n.y=planet.y+Math.sin(n.a)*mr;
        if(started&&n.b.classList.contains('live')){c.setLineDash([2,5]);c.strokeStyle=`rgba(${n.acc},.3)`;c.beginPath();c.ellipse(planet.x,planet.y,mr*1.3,mr,0,0,Math.PI*2);c.stroke();c.setLineDash([]);}}
      for(const n of nodes){n.b.style.transform=`translate(${n.x}px,${n.y}px) translate(-50%,-50%)`;
        if(hover===n){const ox=n.moon?planet.x:cx,oy=n.moon?planet.y:cy;c.strokeStyle=`rgba(${n.acc},.5)`;c.setLineDash([3,5]);c.beginPath();c.moveTo(ox,oy);c.lineTo(n.x,n.y);c.stroke();c.setLineDash([]);}}
      if(vis&&!STILL&&!paused&&!document.hidden)raf=requestAnimationFrame(frame);}
    const go=()=>{if(!raf)raf=requestAnimationFrame(frame);};
    new ResizeObserver(()=>{size();frame(performance.now());}).observe(stage);
    new IntersectionObserver(es=>{vis=es[0].isIntersecting;last=0;go();}).observe(stage);
    scenes.push({go,draw:()=>frame(performance.now()),raf:0});
    orbitStart=()=>{if(started)return;started=true;ig=0;go();};
    if(STILL)nodes.forEach(n=>n.b.classList.add('live'));
    nodes.forEach(n=>{const on=()=>{hover=n;n.b.classList.add('on');},off=()=>{hover=null;n.b.classList.remove('on');go();};
      n.b.addEventListener('mouseenter',on);n.b.addEventListener('mouseleave',off);n.b.addEventListener('focus',()=>{orbitStart();on();});n.b.addEventListener('blur',off);
      n.b.addEventListener('click',()=>{if(window.openCase)window.openCase(n.key,n.b);});});
    stage.addEventListener('pointerdown',e=>{if(e.target.closest('.node'))return;orbitStart();drag=true;lx=e.clientX;stage.setPointerCapture(e.pointerId);stage.classList.add('grab');});
    stage.addEventListener('pointermove',e=>{if(!drag)return;const d=(e.clientX-lx)*.006;nodes.forEach(n=>n.a+=d*(n.moon?2:1));lx=e.clientX;found('orbit');if(STILL)frame(performance.now());});
    const up=()=>{drag=false;stage.classList.remove('grab');};stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  }
  step('orbit',document.querySelector('#orbit .orbit-stage'),.4,async()=>{
    const st=document.querySelector('#orbit .orbit-stage').getBoundingClientRect(),w=Math.min(260,st.width*.25),h=w*.75,bx=st.left+st.width*.06,by=Math.max(70,st.top+st.height*.06);
    near(document.getElementById('orbit'));setu.to(document.getElementById('work-h'),'The squirrel stores what matters. Here it is the core. Everything he built orbits it.',4200);
    gather('squirrel',{x:bx,y:by,w,h},{x:bx+w/2,y:by+h/2,w:500,h:400});await wait(1000);
    const sx=bx+w*.65,sy=by+h*.8,stEl=document.querySelector('#orbit .orbit-stage');dissolve(2000);
    await new Promise(res=>{const t0=performance.now();const s=now=>{const p=Math.min(1,(now-t0)/950),e=1-Math.pow(1-p,2),q=stEl.getBoundingClientRect(),ex=q.left+q.width/2,ey=q.top+q.height/2;
      acorn={x:sx+(ex-sx)*e,y:sy+(ey-sy)*e-Math.sin(Math.PI*p)*170,r:(1-p)*Math.PI*4};cf.go();if(p<1)requestAnimationFrame(s);else res();};requestAnimationFrame(s);});
    acorn=null;orbitStart();await wait(600);park();},()=>orbitStart());
  if(!chainCv||STILL)orbitStart();
  // a fallback: if the orbit is on screen for a while with no chain, start it anyway
  setTimeout(()=>{const s=document.querySelector('#orbit .orbit-stage');if(s){new IntersectionObserver(es=>{if(es[0].isIntersecting)setTimeout(orbitStart,4500);},{threshold:.4}).observe(s);}},0);

  /* ---------- path: stations you scroll through ---------- */
  const stn=document.getElementById('stations');
  if(stn&&!STILL){
    stn.classList.add('live');const arts=[...stn.querySelectorAll('.st')],btns=[...stn.querySelectorAll('.rail button')],fill=stn.querySelector('.fill'),N=arts.length;let at=-1;
    const upd=()=>{const r=stn.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight))),i=Math.min(N-1,Math.floor(p*N));
      fill.style.height=(Math.min(1,i/(N-1)+(p*N-i)/(N-1))*100)+'%';if(i!==at){at=i;arts.forEach((a,j)=>{a.classList.toggle('on',j===i);a.classList.toggle('past',j<i);});btns.forEach((b,j)=>b.classList.toggle('on',j<=i));}};
    btns.forEach((b,j)=>b.addEventListener('click',()=>{const r=stn.getBoundingClientRect(),top=scrollY+r.top+(r.height-innerHeight)*(j+.5)/N;window.smoothTo(top);}));
    addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
  }

  /* ---------- how I work: one real project, say2, walks through the four steps as you scroll ---------- */
  const hx=document.getElementById('howx');
  if(hx){const g=hx.querySelector('.hx-grid184');if(g)g.innerHTML='<i></i>'.repeat(184);
    if(!STILL){hx.classList.add('live');const lis=[...hx.querySelectorAll('.hx-steps li')],panes=[...hx.querySelectorAll('.hx-pane')],fill=hx.querySelector('.hx-line i'),N=panes.length;let at=-1,filled=false;
      const line=hx.querySelector('.hx-line'),ol=hx.querySelector('.hx-steps');const fit=()=>{const last=lis[N-1];if(line&&last)line.style.bottom=(ol.offsetHeight-last.offsetTop-10)+'px';};
      const upd=()=>{fit();const r=hx.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight))),i=Math.min(N-1,Math.floor(p*N));fill.style.height=(Math.min(1,i/(N-1)+(p*N-i)/(N-1)*.999)*100)+'%';
        if(i!==at){at=i;lis.forEach((l,j)=>{l.classList.toggle('on',j===i);l.classList.toggle('past',j<i);});panes.forEach((q,j)=>q.classList.toggle('on',j===i));
          if(i===3&&!filled){filled=true;[...g.children].forEach((c,k)=>setTimeout(()=>c.classList.add('on'),k*8));}}};
      lis.forEach((l,j)=>l.addEventListener('click',()=>{const r=hx.getBoundingClientRect();window.smoothTo(scrollY+r.top+(r.height-innerHeight)*(j+.5)/N);}));
      addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();}
    else if(g)[...g.children].forEach(c=>c.classList.add('on'));}
  step('path',document.getElementById('stations'),.08,async()=>{
    const rail=document.querySelector('.rail')||document.querySelector('.st-stage');if(!rail)return;const r=document.querySelector('.st-stage').getBoundingClientRect(),w=Math.min(300,innerWidth*.6),h=w*.75;
    setu.to(document.querySelector('.st.on b')||document.getElementById('path-h'),'Tigers walk their own path. This one goes from planes to AI.',3800);
    gather('tiger',{x:Math.min(innerWidth-w-20,r.left+r.width*.45),y:Math.max(80,innerHeight*.18),w,h},{x:innerWidth*.8,y:innerHeight*.3,w:400,h:300});await wait(1000);
    await dissolve(2400);});
  step('how',document.getElementById('howx'),.05,async()=>{setu.to(document.querySelector('.hx-kicker'),'This is say2, built step by step.',3200);});
  step('contact',document.getElementById('contact'),.5,async()=>{setu.to(document.getElementById('contact-h'),'These are Galápagos penguins. They live on islands near the equator, next to coral. Not just Antarctica.',5200);});

  /* ---------- the sea under Contact: deep water past the footer, corals on the seabed, fish that scatter ---------- */
  const reef=document.getElementById('reef');
  if(reef){
    const c=reef.getContext('2d'),sec=reef.closest('section');let W=0,H=0,pts=[],fish=[],bub=[],mx=-1e4,my=-1e4,raf=0,last=0,t=0,vis=false,wl=0,LX=0,RUN=0,top=0;
    const COL=['232,140,120','111,188,174','241,190,72','171,156,240'];
    const face=y=>{const y0=wl-16;if(y<=y0)return LX;const p=Math.min(1,(y-y0)/200);return LX-RUN*Math.pow(p,1/1.4);};   // the rock wall under the snow ledge
    function build(){const ft=document.querySelector('footer'),fh=ft?ft.offsetHeight:0,SH=sec.offsetHeight;reef.style.height=(220+fh)+'px';reef.style.bottom=(-fh)+'px';
      const r=reef.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;reef.width=W*d;reef.height=H*d;c.setTransform(d,0,0,d,0,0);
      top=SH-220;wl=SH*.95+16-top;LX=W*(SMALL?.5:.6);RUN=W*.07;
      const off=document.createElement('canvas');off.width=Math.ceil(W);off.height=Math.ceil(H);const o=off.getContext('2d',{willReadFrequently:true});o.lineCap='round';
      let s=3;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const maxX=LX-RUN-30,n=Math.max(4,Math.round(maxX/120));pts=[];const depth=H-wl;
      for(let k=0;k<n;k++){const x=(k+.5)/n*maxX+(rnd()-.5)*30,col=k%COL.length;o.clearRect(0,0,W,H);o.strokeStyle='#fff';o.fillStyle='#fff';
        const br=(x0,y0,a,l,w,dp)=>{const x1=x0+Math.cos(a)*l,y1=y0+Math.sin(a)*l;o.lineWidth=w;o.beginPath();o.moveTo(x0,y0);o.lineTo(x1,y1);o.stroke();if(dp<=0){o.beginPath();o.arc(x1,y1,w*.9,0,6.3);o.fill();return;}
          br(x1,y1,a-.35-rnd()*.3,l*.78,w*.75,dp-1);br(x1,y1,a+.35+rnd()*.3,l*.78,w*.75,dp-1);};
        if(k%3===1){o.beginPath();o.ellipse(x,H-6,30+rnd()*20,18+rnd()*12,0,Math.PI,0);o.fill();}else br(x,H,-Math.PI/2+(rnd()-.5)*.3,depth*(.16+rnd()*.12),6,4+(rnd()*2|0));
        const dd=o.getImageData(0,0,off.width,off.height).data;for(let y=Math.ceil(wl);y<off.height;y+=3)for(let xx=Math.max(0,x-140|0);xx<Math.min(off.width,x+140);xx+=3)if(dd[(y*off.width+xx)*4+3]>100&&rnd()<.55)pts.push(xx,y,col);}
      fish=[...Array(Math.max(5,Math.round(maxX/170)))].map((_,i)=>({x:Math.random()*maxX,y:wl+30+Math.random()*(depth-70),v:(12+Math.random()*14)*(Math.random()<.5?-1:1),ph:Math.random()*6,c:COL[(i+1)%COL.length],ox:0,oy:0}));
      bub=[...Array(16)].map(()=>({x:Math.random()*maxX,y:wl+Math.random()*depth,v:10+Math.random()*16}));}
    function frame(now){raf=0;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;t+=dt;c.clearRect(0,0,W,H);
      // water, deeper and darker toward the bottom
      const g=c.createLinearGradient(0,wl,0,H);g.addColorStop(0,'rgba(90,140,210,.10)');g.addColorStop(1,'rgba(20,50,110,.32)');c.fillStyle=g;c.beginPath();c.moveTo(0,wl);
      for(let y=wl;y<=H;y+=6)c.lineTo(face(y),y);c.lineTo(0,H);c.closePath();c.fill();
      c.strokeStyle='rgba(160,200,255,.28)';c.lineWidth=1;c.beginPath();for(let x=0;x<=face(wl);x+=6){const y=wl+Math.sin(x*.05+t*1.4)*1.5;x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();
      c.strokeStyle='rgba(243,238,227,.18)';c.lineWidth=1.5;c.beginPath();for(let y=wl-16;y<=H;y+=6)y===wl-16?c.moveTo(face(y),y):c.lineTo(face(y),y);c.stroke();
      for(let i=0;i<pts.length;i+=3){const sw=Math.sin(t*1.2+pts[i+1]*.05+pts[i]*.01)*(H-pts[i+1])*.02;c.fillStyle=`rgba(${COL[pts[i+2]]},.55)`;c.fillRect(pts[i]+sw,pts[i+1],1.6,1.6);}
      const maxX=face(H)-20;
      for(const f of fish){f.x+=f.v*dt;if(f.x<-20)f.x=maxX;if(f.x>maxX)f.x=-20;const y=f.y+Math.sin(t*1.5+f.ph)*6,dx=f.x-mx,dy=y-my,d=Math.hypot(dx,dy);
        if(d<90){f.ox+=dx/d*120*dt;f.oy+=dy/d*120*dt;}f.ox*=.96;f.oy*=.96;const X=f.x+f.ox,Y=Math.max(wl+12,Math.min(H-12,y+f.oy)),dir=f.v>0?1:-1;
        c.fillStyle=`rgba(${f.c},.85)`;for(let q=0;q<14;q++){const a=q/14*6.28;c.fillRect(X+Math.cos(a)*6,Y+Math.sin(a)*3,1.4,1.4);}c.beginPath();c.moveTo(X-dir*6,Y);c.lineTo(X-dir*11,Y-4);c.lineTo(X-dir*11,Y+4);c.closePath();c.fill();}
      c.fillStyle='rgba(205,228,255,.35)';for(const b of bub){b.y-=b.v*dt;b.x+=Math.sin(t+b.v)*.2;if(b.y<wl+4){b.y=H-4;b.x=Math.random()*maxX;}c.beginPath();c.arc(b.x,b.y,1.6,0,6.3);c.fill();}
      if(vis&&!STILL&&!paused&&!document.hidden)raf=requestAnimationFrame(frame);}
    const go=()=>{if(!raf)raf=requestAnimationFrame(frame);};
    new ResizeObserver(()=>{build();frame(performance.now());}).observe(sec);new IntersectionObserver(es=>{vis=es[0].isIntersecting;last=0;go();}).observe(reef);
    document.addEventListener('pointermove',e=>{const r=reef.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;},{passive:true});
    scenes.push({go,draw:()=>frame(performance.now()),raf:0});
  }

  /* ---------- contact: from there to here. A neem tree with drying chillies, snow, and penguins out for a walk ---------- */
  const snow=document.getElementById('snowStars'),sec=document.getElementById('contact');
  let hop=()=>{};
  if(snow){
    const flakes=SMALL?140:260,nP=SMALL?360:660,n=flakes+nP,f=new Field(snow,n);f.pull=.07;f.wander=0;
    const lx=new Float32Array(n),ly=new Float32Array(n),grp=new Uint8Array(n),hopAt=[-9,-9,-9],bolls=[],leaves=[];
    let tb=null,treeCv=null,anchor=null,k=.5,gy=0,walkX=0,dir=1,melted=0,hotUntil=0;
    const CX=[110,205,300],FOOT=246,RED='164,58,38';
    function drawTree(){ // a neem tree in thin lines, leafy all the way through
      const w=Math.ceil(tb.w),h=Math.ceil(tb.h),d=Math.min(devicePixelRatio||1,2),PX=w*.35,PY=h*.12;treeCv=document.createElement('canvas');treeCv.width=(w+PX*2)*d;treeCv.height=(h+PY)*d;tb.px=PX;tb.py=PY;
      const c=treeCv.getContext('2d');c.setTransform(d,0,0,d,PX*d,PY*d);c.lineCap='round';let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const tips=[];
      const sprig=(x,y,a,L)=>{c.lineWidth=.65;c.strokeStyle=`rgba(${INK},.3)`;const x2=x+Math.cos(a)*L,y2=y+Math.sin(a)*L;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();
        for(let q=1;q<=6;q++){const t=q/7,px=x+(x2-x)*t,py=y+(y2-y)*t,ll=L*.3*(1-t*.4);for(const sd of[-1,1]){const la=a+sd*1.05;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+Math.cos(la)*ll*.6+Math.cos(a)*2,py+Math.sin(la)*ll*.6+Math.sin(a)*2,px+Math.cos(la)*ll,py+Math.sin(la)*ll);c.stroke();}}};
      const br=(x,y,a,len,wd,dep)=>{const x2=x+Math.cos(a)*len,y2=y+Math.sin(a)*len;c.strokeStyle=`rgba(${INK},${Math.min(.55,.28+wd*.02)})`;c.lineWidth=wd;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+x2)/2+(rnd()-.5)*len*.2,(y+y2)/2,x2,y2);c.stroke();
        if(dep<=3){const m=dep<=1?2:1;for(let q=0;q<m;q++){const t=.35+rnd()*.6;sprig(x+(x2-x)*t,y+(y2-y)*t,a+(rnd()<.5?-1:1)*(.7+rnd()*.6),len*(.35+rnd()*.25)+8);}}
        if(dep===4)tips.push([x2,y2]);
        if(dep<=0||len<5){for(let q=0;q<3;q++)sprig(x2,y2,a+(q-1)*.55+(rnd()-.5)*.3,10+rnd()*10);return;}
        const kk=2+(rnd()<.5?1:0);for(let q=0;q<kk;q++)br(x2,y2,a+(q-(kk-1)/2)*.6+(rnd()-.5)*.3,len*(.7+rnd()*.12),wd*.66,dep-1);};
      br(w/2,h,-Math.PI/2,h*.24,Math.max(4,w*.045),6);
      tips.sort((p,q)=>p[0]-q[0]);anchor=tips.length?[tips[0][0]+tb.x,tips[0][1]+tb.y]:[tb.x+w*.25,tb.y+h*.4];}
    const build=()=>{gy=f.H-f.H*.05;const th=Math.min(f.H*.82,SMALL?380:660),tw=th*.82;
      tb={x:SMALL?f.W-tw*.78:f.W-tw-f.W*.05,y:gy-th,w:tw,h:th};drawTree();
      k=(SMALL?190:290)/400;walkX=SMALL?f.W*.55:f.W*.62;
      const pts=sample('penguins',nP);for(let j=0;j<nP;j++){const i=flakes+j,px=pts[j*2],py=pts[j*2+1],g=px<157?0:px<252?1:2;grp[i]=g;lx[i]=(px-CX[g])*k;ly[i]=(py-FOOT)*k;f.ta[i]=.55;}
      for(let i=0;i<flakes;i++){f.x[i]=Math.random()*f.W;f.y[i]=Math.random()*f.H;f.ta[i]=.18+Math.random()*.4;}
      leaves.length=0;for(let q=0;q<(SMALL?7:14);q++)leaves.push(newLeaf(true));place(0);for(let i=flakes;i<n;i++){f.x[i]=f.tx[i];f.y[i]=f.ty[i];}};
    function newLeaf(any){return{x:tb.x+tb.w*(.1+Math.random()*.8),y:any?tb.y+tb.h*.2+Math.random()*(gy-tb.y):tb.y+tb.h*(.1+Math.random()*.45),r:Math.random()*6,vr:(Math.random()-.5)*2,v:8+Math.random()*10};}
    const gx=g=>walkX+(g-1)*95*k*dir;
    const LX=()=>f.W*(SMALL?.5:.6),RUN=()=>f.W*.07,DROP=200;
    const ground=x=>{const lx=LX();if(x>=lx)return gy;const p=Math.min(1,(lx-x)/RUN());return gy+Math.pow(p,1.4)*DROP;};
    const slope=x=>(ground(x-4)-ground(x+4))/8;
    function place(t){for(let i=flakes;i<n;i++){const g=grp[i],ph=t*7+g*1.3,tilt=Math.sin(ph)*.09,bob=Math.abs(Math.sin(ph))*2.2,p=(f.t-hopAt[g])/.55,hp=p>=0&&p<1?Math.sin(Math.PI*p)*38*k*2:0;
      const X=lx[i]*dir,Y=ly[i],G=gx(g),tl=tilt-Math.atan(slope(G))*.8;f.tx[i]=f.x[i]=G+X*Math.cos(tl)-Y*Math.sin(tl);f.ty[i]=f.y[i]=ground(G)+X*Math.sin(tl)+Y*Math.cos(tl)-bob-hp;}}
    hop=g=>{hopAt[g]=f.t;};
    f.onResize=build;build();
    f.tick=dt=>{
      for(let i=0;i<flakes;i++){f.y[i]+=dt*(14+(i%7)*4);f.x[i]+=Math.sin(f.t+i)*dt*6;if(f.y[i]>f.H){f.y[i]=-4;f.x[i]=Math.random()*f.W;}f.tx[i]=f.x[i];f.ty[i]=f.y[i];}
      const lo=LX()-RUN()*1.6,hi=f.W-40;walkX+=dir*24*dt;if(walkX>hi){walkX=hi;dir=-1;}if(walkX<lo){walkX=lo;dir=1;}place(f.t);
      stepT+=dt;if(stepT>.42){stepT=0;for(let g=0;g<3;g++)if(gx(g)>LX()+10)steps.push({x:gx(g)-dir*18*k,y:gy+3+(g%2)*2,r:(Math.random()-.5)*.6+(dir<0?Math.PI:0),t:0});while(steps.length>60)steps.shift();}
      for(const s of steps)s.t+=dt;for(let q=steps.length-1;q>=0;q--)if(steps[q].t>4.5)steps.splice(q,1);
      for(const l of leaves){l.y+=l.v*dt;l.x+=(Math.sin(f.t*.8+l.r)*10+6)*dt;l.r+=l.vr*dt;if(l.y>gy)Object.assign(l,newLeaf(false));}
      for(let q=bolls.length-1;q>=0;q--){const b=bolls[q];b.t+=dt;if(b.y<gy-4)b.y+=dt*22;if(b.t>10)bolls.splice(q,1);}};
    // the penguins leave little red chillies behind them, like footprints
    const steps=[];let stepT=0;
    function chillies(c){const hot=performance.now()<hotUntil;for(const s of steps){const a=Math.min(1,s.t*3)*Math.max(0,1-(s.t-3)/1.5);if(a<=0)continue;
      c.save();c.globalAlpha=a*(hot?1:.85);c.translate(s.x,s.y);c.rotate(s.r);c.fillStyle=`rgb(${RED})`;if(hot){c.shadowColor=`rgba(${RED},.9)`;c.shadowBlur=8;}
      c.beginPath();c.moveTo(-3,0);c.bezierCurveTo(-1.5,-1.6,1.5,-1.6,3.5,.6);c.bezierCurveTo(1.5,.3,-1,1,-3,0);c.fill();c.strokeStyle=`rgba(${INK},.6)`;c.lineWidth=.7;c.beginPath();c.moveTo(-3,0);c.lineTo(-4.5,-1);c.stroke();c.restore();}}
    f.after=c=>{const lx=LX(),wl=gy+16;
      window.snowGeo={gy,lx,run:RUN(),H:f.H};
      c.strokeStyle=`rgba(${INK},.22)`;c.lineWidth=1.5;c.beginPath();c.moveTo(f.W,gy+1);for(let x=f.W;x>lx-RUN();x-=4)c.lineTo(x,ground(x)+1);c.stroke();if(treeCv)c.drawImage(treeCv,tb.x-tb.px,tb.y-tb.py,tb.w+tb.px*2,tb.h+tb.py);chillies(c);
      c.strokeStyle=`rgba(${INK},.5)`;c.lineWidth=.8;for(const l of leaves){c.save();c.translate(l.x,l.y);c.rotate(l.r);c.beginPath();c.ellipse(0,0,3.8,1.3,0,0,Math.PI*2);c.stroke();c.restore();}
      for(const b of bolls){c.globalAlpha=Math.min(1,(10-b.t)/2);c.fillStyle='rgba(7,9,12,.9)';c.strokeStyle=`rgba(${INK},.85)`;c.lineWidth=.9;
        [[0,0,3.6],[-3.6,-1,3],[3.6,-1,3],[-1.9,-3.6,2.8],[1.9,-3.6,2.8]].forEach(([x,y,r])=>{c.beginPath();c.arc(b.x+x,b.y+y,r,0,Math.PI*2);c.fill();c.stroke();});}
      c.globalAlpha=1;};
    if(!STILL&&sec){
      const at=e=>{const b=snow.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top];};
      let mlx=0,mly=0,mlt=0;
      sec.addEventListener('pointermove',e=>{const[x,y]=at(e),now=performance.now(),sp=Math.hypot(x-mlx,y-mly)/Math.max(1,now-mlt);mlx=x;mly=y;mlt=now;
        if(steps.some(s=>s.t<3.5&&Math.abs(s.x-x)<14&&Math.abs(s.y-y)<12)){hotUntil=now+1800;tintUntil=now+1800;found('chilli');}
        if(sp<.8)return;
        for(let i=0;i<flakes;i++){if(Math.abs(f.x[i]-x)<40&&Math.abs(f.y[i]-y)<40&&f.a[i]>.05){f.a[i]=0;f.y[i]=-4;f.x[i]=Math.random()*f.W;if(++melted>14)found('melt');}}});
      sec.addEventListener('click',e=>{if(e.target.closest('a,button'))return;const[x,y]=at(e);
        for(let g=0;g<3;g++)if(Math.abs(x-gx(g))<34*k*2&&y>gy-130*k*2&&y<gy+6){hop(g);found('penguin');return;}
        let best=-1,bd=30;for(let i=0;i<flakes;i++){const d=Math.hypot(f.x[i]-x,f.y[i]-y);if(d<bd){bd=d;best=i;}}
        if(best>=0){bolls.push({x:f.x[best],y:f.y[best],t:0});if(bolls.length>14)bolls.shift();f.a[best]=0;f.y[best]=-4;found('cotton');}});
      document.addEventListener('stars:hop',()=>{[0,1,2].forEach(g=>setTimeout(()=>hop(g),g*140));});
    }
    if(STILL)f.settle();
  }

  /* ---------- small things that look normal ---------- */
  if(!STILL){
    // my name breaks into stars and comes back
    const brand=document.querySelector('.brand');
    if(brand){const t=brand.textContent;brand.setAttribute('aria-label',t);brand.innerHTML=[...t].map(ch=>`<span aria-hidden="true"${ch===' '?' class="sp"':''}>${ch===' '?'&nbsp;':ch}</span>`).join('');
      let busy=false;brand.addEventListener('mouseenter',()=>{if(busy)return;busy=true;found('name');
        brand.querySelectorAll('span').forEach(s=>{s.style.transform=`translate(${(Math.random()-.5)*30}px,${(Math.random()-.5)*22}px) rotate(${(Math.random()-.5)*60}deg) scale(.4)`;s.style.opacity='.35';});
        setTimeout(()=>{brand.querySelectorAll('span').forEach(s=>{s.style.transform='';s.style.opacity='';});setTimeout(()=>busy=false,500);},520);});}

    // headings rise word by word, key words get a gold mark
    document.querySelectorAll('main h2, .hero .mainline').forEach(h=>{h.classList.add('rev');const parts=h.innerHTML.split(/(<[^>]+>)/);h.innerHTML=parts.map(p=>p.startsWith('<')?p:p.split(/(\s+)/).map(w=>w.trim()?`<span class="wd">${w}</span>`:w).join('')).join('');
      h.querySelectorAll('.wd').forEach((w,i)=>w.style.setProperty('--d',(i*.07)+'s'));h.classList.add('rev');});
    const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target);}}),{threshold:.5});
    document.querySelectorAll('main h2.rev, main section:not(.hero) .mk').forEach(el=>rio.observe(el));
    const ml=document.querySelector('.hero .mainline');if(ml){const lit=()=>{ml.classList.add('in');ml.querySelectorAll('.mk').forEach(m=>setTimeout(()=>m.classList.add('in'),900));};window.heroLineLit=lit;
      if(document.documentElement.classList.contains('lit')||!document.documentElement.classList.contains('intro'))setTimeout(lit,300);}

    // project cards lean toward the cursor
    document.querySelectorAll('.proj').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.setProperty('--ry',(x*5).toFixed(2)+'deg');card.style.setProperty('--rx',(-y*5).toFixed(2)+'deg');});
      card.addEventListener('pointerleave',()=>{card.style.setProperty('--ry','0deg');card.style.setProperty('--rx','0deg');});});

    // the period after "Three things I built" is a star
    const pd=document.querySelector('.pdot');
    if(pd)pd.addEventListener('click',()=>{if(pd.dataset.gone)return;pd.dataset.gone=1;found('period');const r=pd.getBoundingClientRect();
      const s=document.createElement('span');s.className='flystar';s.textContent='★';s.style.left=r.left+'px';s.style.top=(r.bottom-18)+'px';document.body.appendChild(s);pd.style.opacity='0';
      s.animate([{transform:'translate(0,0) scale(.6)',opacity:1},{transform:`translate(${innerWidth*.86-r.left}px,${-r.top-40}px) scale(1.4)`,opacity:.9}],{duration:1400,easing:'cubic-bezier(.5,0,.3,1)'}).onfinish=()=>{s.remove();setTimeout(()=>{pd.style.opacity='';delete pd.dataset.gone;},1500);};});

    // chillies drying in the footer warm every star for a moment
    const ch=document.querySelector('.chillies');
    if(ch)ch.addEventListener('mouseenter',()=>{tintUntil=performance.now()+1800;found('chilli');scenes.forEach(s=>{if(!s.raf)s.draw();});setTimeout(()=>scenes.forEach(s=>{if(!s.raf)s.draw();}),1900);});

    // type "hi" or "neem" anywhere
    let buf='';
    addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.key.length!==1)return;if(e.target.closest&&e.target.closest('input,textarea,[contenteditable]'))return;
      buf=(buf+e.key.toLowerCase()).slice(-6);const w=buf.endsWith('neem')?'neem':buf.endsWith('hi')?'hi':null;if(!w||!heroWord)return;buf='';
      const h=document.getElementById('top');if(h&&h.getBoundingClientRect().bottom<80)window.smoothTo(0);heroWord(w);found(w);});
  }
  /* ---------- pause button ---------- */
  const btn=document.getElementById('pauseStars');
  if(btn){if(STILL){btn.hidden=true;}else btn.addEventListener('click',()=>{paused=!paused;btn.textContent=paused?'Play stars':'Pause stars';btn.setAttribute('aria-pressed',String(paused));scenes.forEach(s=>s.go());});}
  document.addEventListener('visibilitychange',()=>scenes.forEach(s=>s.go()));
})();
