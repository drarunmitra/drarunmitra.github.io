// Halftone portrait: one ink colour, like the name. Bigger dots carry more tone. Dots move away from the cursor.
(()=>{const c=document.querySelector('.portrait'),g=c.getContext('2d'),S=400,N=72,img=new Image();
const K=Math.round((c.clientWidth||220)*(devicePixelRatio||1));c.width=c.height=K;g.scale(K/S,K/S);
let dots=[],p=null,running=false,pix,ink;
function draw(){g.clearRect(0,0,S,S);let busy=!!p;g.fillStyle=ink;g.beginPath();
 for(const o of dots){if(p){const dx=o.x-p.x,dy=o.y-p.y,r=Math.hypot(dx,dy)||1;if(r<60){const f=((60-r)/60)**2*7;o.vx+=dx/r*f;o.vy+=dy/r*f}}
  o.vx=(o.vx+(o.hx-o.x)*.24)*.64;o.vy=(o.vy+(o.hy-o.y)*.24)*.64;o.x+=o.vx;o.y+=o.vy;
  if(Math.abs(o.vx)+Math.abs(o.vy)>.05)busy=true;g.moveTo(o.x+o.r,o.y);g.arc(o.x,o.y,o.r,0,7)}
 g.fill();running=busy;if(busy)requestAnimationFrame(draw)}
// On a dark page the dots are light, so bright areas get big dots. On a light page it is the reverse.
function build(){const light=document.documentElement.dataset.theme=='light',cell=S/N,row=cell*.866;dots=[];
 ink=getComputedStyle(document.documentElement).getPropertyValue('--chalk').trim();
 for(let j=0;j*row<S;j++)for(let i=0;i<N;i++){const x=(i+(j%2?1:.5))*cell,y=(j+.5)*row;if(x>=S||y>=S)continue;
  const k=((y|0)*S+(x|0))*4,a=pix[k+3]/255;if(a<.06)continue;const v=pix[k]/255,tone=light?1-v:v;
  dots.push({hx:x,hy:y,x,y,vx:0,vy:0,r:cell*(.1+.5*Math.pow(tone,light?1.05:1.8))*Math.sqrt(a)})}
 draw()}
const wake=()=>{if(!running){running=true;requestAnimationFrame(draw)}};
c.onpointermove=c.onpointerdown=e=>{const r=c.getBoundingClientRect();p={x:(e.clientX-r.left)*S/r.width,y:(e.clientY-r.top)*S/r.height};wake()};
c.onpointerleave=c.onpointerup=()=>p=null;
img.onload=()=>{const t=document.createElement('canvas');t.width=t.height=S;const tg=t.getContext('2d');tg.drawImage(img,0,0,S,S);pix=tg.getImageData(0,0,S,S).data;build();addEventListener('themechange',build)};
img.src=PHOTO_CUT})();
