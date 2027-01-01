// Ink smoke: soft puffs drift on a swirling field, loosely gather into the icon, and take new colours from the cursor.
(async()=>{const cv=document.querySelector('.a canvas'),g=cv.getContext('2d'),links=[...document.querySelectorAll('.a a')];
const W=480,H=400,q=new URLSearchParams(location.search),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const D=Math.min(devicePixelRatio||1,2);const TOP=84,VH=228;cv.width=W*D;cv.height=VH*D;g.scale(D,D);g.translate(0,-TOP);
await document.fonts.load('900 220px "Font Awesome 6 Free"','\uf0ac');
const rnd=(a,b)=>a+Math.random()*(b-a);
// 36 pre-drawn soft puffs, one for each hue step
const light=()=>document.documentElement.dataset.theme=='light';
const makePuffs=()=>Array.from({length:36},(_,i)=>{const L=light()?[46,44,42]:[66,60,55];const o=document.createElement('canvas');o.width=o.height=64;const c=o.getContext('2d'),r=c.createRadialGradient(32,32,0,32,32,32);
 r.addColorStop(0,`hsla(${i*10},90%,${L[0]}%,1)`);r.addColorStop(.45,`hsla(${i*10},90%,${L[1]}%,.45)`);r.addColorStop(1,`hsla(${i*10},90%,${L[2]}%,0)`);c.fillStyle=r;c.fillRect(0,0,64,64);return o});
let puff=makePuffs();addEventListener('themechange',()=>{puff=makePuffs();g.clearRect(0,0,W,H)});
let t=0,cur=1,held=false,last=0,p=null,ink=rnd(0,360),base=rnd(0,360),pts=[[W/2,H/2]];
// Every puff gets its own size, pull, delay and lifespan from a smooth range, so there are no visible groups.
const dots=Array.from({length:1500},()=>{const u=Math.random();return{x:rnd(90,W-90),y:rnd(70,H-70),vx:0,vy:0,tx:W/2,ty:H/2,
 s:6+46*u*u*u,k:.002+.009*Math.random(),lag:Math.random(),life:Math.random(),span:rnd(140,420),hue:null,off:rnd(-30,30),a:.17-.11*u}});
// Swirl made from four crossing waves. It only rotates the paint and never squeezes it into clumps.
const waves=Array.from({length:4},(_,i)=>{const dir=rnd(0,6.28),f=[.012,.019,.028,.041][i];return{a:Math.cos(dir)*f,b:Math.sin(dir)*f,w:rnd(-1.6,1.6),ph:rnd(0,6.28),amp:[1,.8,.6,.45][i],f}});
function shape(n){cur=n;const a=links[n];links.forEach(l=>l.classList.toggle('on',l==a));
 const ch=getComputedStyle(a.querySelector('i'),'::before').content.replace(/["']/g,'');
 const o=document.createElement('canvas');o.width=W;o.height=H;const c=o.getContext('2d');c.font='900 220px "Font Awesome 6 Free"';c.textAlign='center';c.textBaseline='middle';c.fillText(ch,W/2,H/2);
 const d=c.getImageData(0,0,W,H).data;pts=[];for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4)if(d[(y*W+x)*4+3]>128)pts.push([x,y]);
 if(!pts.length)pts=[[W/2,H/2]];
 for(const o2 of dots){const[x,y]=pts[Math.random()*pts.length|0];o2.tx=x+rnd(-2,2);o2.ty=y+rnd(-2,2);if(!still){o2.vx+=rnd(-2.2,2.2);o2.vy+=rnd(-2.6,1.4)}}
 base+=rnd(70,190);last=t}
links.forEach((a,n)=>{a.onpointerenter=a.onfocus=()=>{const again=held;held=true;if(n!=cur||again)shape(n)};a.onpointerleave=a.onblur=()=>{held=false;last=t}});
function move(e){const r=cv.getBoundingClientRect(),s=Math.min(r.width/W,r.height/VH),x=(e.clientX-r.left-(r.width-W*s)/2)/s,y=(e.clientY-r.top)/s+TOP;
 const dx=p?x-p.x:0,dy=p?y-p.y:0;p={x,y,dx,dy};ink+=Math.hypot(dx,dy)*rnd(0,1.6);if(Math.random()<.04)ink+=rnd(60,200)} // new ink colour as you move
cv.addEventListener('pointermove',move);cv.addEventListener('pointerdown',move);cv.addEventListener('pointerleave',()=>p=null);
// Dot look: a tight grid of small solid dots, like the portrait.
let gd=[];
function dotStep(){
 g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,W,H);
 while(gd.length<pts.length){const s=gd.length?gd[Math.random()*gd.length|0]:{x:W/2,y:H/2};gd.push({x:s.x,y:s.y,vx:0,vy:0,a:rnd(0,6.28),w:rnd(.008,.05),n:Math.random()})}
 gd.length=pts.length;
 const L=light()?44:68,grey=document.documentElement.dataset.shape=='grey';
 for(let i=0;i<gd.length;i++){const o=gd[i],[tx,ty]=pts[i];
  o.vx=(o.vx+(tx-o.x)*.07)*.78;o.vy=(o.vy+(ty-o.y)*.07)*.78;
  if(p){const dx=o.x-p.x,dy=o.y-p.y,d=Math.hypot(dx,dy)||1;if(d<70){const f=(1-d/70)**2*7;o.vx+=dx/d*f;o.vy+=dy/d*f}}
  o.x+=o.vx;o.y+=o.vy;
  // grey: every dot has its own shade and its own slow flicker, so no bands or sweeps form
  g.fillStyle=grey?`hsl(0,0%,${Math.round((light()?48:64)+(o.n-.5)*44+Math.sin(o.a+t*o.w)*22)}%)`:`hsl(${Math.round((base+(tx+ty)*.35+t*.4)/10)*10},75%,${L}%)`;g.beginPath();g.arc(o.x,o.y,1.75,0,7);g.fill()}}
function step(){t++;
 if(!held&&!still&&t-last>460)shape((cur+1)%links.length);
 if(document.documentElement.dataset.look=='dots'){dotStep();return}
 // m: 0 = free smoke, 1 = settled into the icon. It rises after a short rest and falls before the next change.
 const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const m=still?1:ease((t-last-45)/110)*(held?1:ease((460-(t-last))/60));
 g.globalCompositeOperation='destination-out';g.globalAlpha=1;g.fillStyle=still?'#000':`rgba(0,0,0,${.09+.09*m})`;g.fillRect(0,0,W,H); // slow fade, so paint lingers
 g.globalCompositeOperation=light()?'source-over':'screen'; // on paper the paint sits on top
 const T=t*.006;
 for(const o of dots){
  const f=still?1:ease(m*1.7-o.lag*.7); // puffs arrive one after another, not all together
  if(!still){let sx=0,sy=0;for(const w of waves){const c=Math.cos(w.a*o.x+w.b*o.y+w.w*T*2+w.ph)*w.amp;sx+=c*w.b/w.f;sy-=c*w.a/w.f}
   const u=.085*(1-.75*f);o.vx+=sx*u;o.vy+=sy*u-.01*(1-f);
   o.life+=1/o.span;
   if(o.life>=1){const[x,y]=pts[Math.random()*pts.length|0];o.life=0;o.tx=x+rnd(-3,3);o.ty=y+rnd(-3,3);o.x=o.tx+rnd(-45,45)*(1-.7*f);o.y=o.ty+rnd(-35,55)*(1-.7*f);o.vx=o.vy=0;o.hue=null}}
  const pull=o.k*(.35+.65*m)+.018*f;o.vx+=(o.tx-o.x)*pull;o.vy+=(o.ty-o.y)*pull;
  if(p){const dx=o.x-p.x,dy=o.y-p.y,d=Math.hypot(dx,dy);if(d<95){const q2=1-d/95;o.vx+=p.dx*q2*.12-dy*q2*.012;o.vy+=p.dy*q2*.12+dx*q2*.012;o.hue=ink+o.off}}
  const drag=.9-.12*f;o.vx*=drag;o.vy*=drag;o.x+=o.vx;o.y+=o.vy;
  const h=o.hue??base+o.off+85*Math.sin(o.x*.013+T*1.3)*Math.cos(o.y*.016-T);
  const fade=still?1:Math.min(1,Math.sin(Math.PI*o.life)*1.8),z=o.s*(1-.55*f*Math.min(1,o.s/22));
  // stretch each puff along its path, like a brush stroke
  const v=Math.hypot(o.vx,o.vy),st=1+Math.min(1.8,v*.45)*(1-.7*f),an=Math.atan2(o.vy,o.vx),cs=Math.cos(an),sn=Math.sin(an);
  g.setTransform(D*cs,D*sn,-D*sn,D*cs,D*o.x,D*o.y);g.globalAlpha=o.a*fade*(1+.6*f);
  g.drawImage(puff[((Math.round(h/10)%36)+36)%36],-z*st/2,-z/st**.5/2,z*st,z/st**.5)}
 g.setTransform(D,0,0,D,0,0);
 if(p){p.dx*=.9;p.dy*=.9}}
shape(1);
for(let i=+q.get('warm')||0;i>0;i--)step();
(function loop(){step();requestAnimationFrame(loop)})()})();
