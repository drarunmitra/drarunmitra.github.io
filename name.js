// The name in small dots. The real heading stays in the page for screen readers and search.
(async()=>{const h=document.querySelector('header h1'),c=document.createElement('canvas'),g=c.getContext('2d'),PAD=24;
c.setAttribute('aria-hidden','true');h.append(c);
await document.fonts.load('700 80px "Bricolage Grotesque"');
let ink,dots=[],p=null,running=false,W=0,H=0;
function draw(){g.clearRect(0,0,W,H);let busy=!!p;g.fillStyle=ink;g.beginPath();
 for(const o of dots){if(p){const dx=o.x-p.x,dy=o.y-p.y,r=Math.hypot(dx,dy)||1;if(r<45){const f=(45-r)/22;o.vx+=dx/r*f;o.vy+=dy/r*f}}
  o.vx=(o.vx+(o.hx-o.x)*.04)*.85;o.vy=(o.vy+(o.hy-o.y)*.04)*.85;o.x+=o.vx;o.y+=o.vy;
  if(Math.abs(o.vx)+Math.abs(o.vy)>.05)busy=true;g.moveTo(o.x+o.r,o.y);g.arc(o.x,o.y,o.r,0,7)}
 g.fill();running=busy;if(busy)requestAnimationFrame(draw)}
function build(){ink=getComputedStyle(document.documentElement).getPropertyValue('--chalk').trim();const D=devicePixelRatio||1,cs=getComputedStyle(h),size=parseFloat(cs.fontSize),box=h.getBoundingClientRect();
 W=box.width+PAD*2;H=box.height+PAD*2;c.width=W*D;c.height=H*D;c.style.width=W+'px';c.style.height=H+'px';
 const o=document.createElement('canvas');o.width=Math.ceil(W);o.height=Math.ceil(H);const og=o.getContext('2d');og.font=`700 ${size}px ${cs.fontFamily}`;og.textBaseline='middle';
 h.querySelectorAll('span').forEach(s=>{const r=s.getBoundingClientRect();og.fillText(s.textContent,PAD,r.top-box.top+r.height/2+PAD)});
 const d=og.getImageData(0,0,o.width,o.height).data,step=Math.max(2.6,size/22);dots=[];
 for(let y=0;y<o.height;y+=step)for(let x=0;x<o.width;x+=step)if(d[((y|0)*o.width+(x|0))*4+3]>128)dots.push({hx:x,hy:y,x,y,vx:0,vy:0,r:step*.46});
 g.setTransform(D,0,0,D,0,0);draw()}
const wake=()=>{if(!running){running=true;requestAnimationFrame(draw)}};
c.onpointermove=c.onpointerdown=e=>{const r=c.getBoundingClientRect();p={x:e.clientX-r.left,y:e.clientY-r.top};wake()};
c.onpointerleave=c.onpointerup=()=>p=null;
addEventListener('resize',build);addEventListener('themechange',build);build()})();
