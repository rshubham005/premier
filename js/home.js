// Homepage: rooms carousel, city lights and the wipe-clean game
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- Rooms: edit the photos and wording here ----
const ROOMS=[['kitchen','Kitchens','Benchtops, splashbacks, sinks, stovetops and cupboard fronts.'],
 ['bathroom','Bathrooms','Showers, baths, tiles, toilets, vanities and mirrors.'],
 ['living','Living areas','Dusting, vacuuming, mopping and glass doors.'],
 ['bedroom','Bedrooms','Surfaces, skirting boards, mirrors and floors.'],
 ['office','Offices','Desks, shared surfaces, partitions, bins and floors.'],
 ['meeting','Meeting rooms','Tables, chairs, glass and floors.']];
// ---- Auto-scroll speed in pixels per second. Slower while the mouse is over the photos. ----
const SPEED=46,SLOW=14;
const track=document.getElementById('track'),play=document.getElementById('play');
const card=([f,h,t])=>`<figure><img src="images/room-${f}.jpg" alt="" width="760" height="760"></figure><h3>${h}</h3><p>${t}</p>`;
// the list is drawn twice so it can loop without a jump; the second copy is hidden from screen readers
track.innerHTML=ROOMS.map(r=>`<li>${card(r)}</li>`).join('')+ROOMS.map(r=>`<li aria-hidden="true">${card(r)}</li>`).join('');
const one=()=>track.children[1].offsetLeft-track.children[0].offsetLeft,lap=()=>one()*ROOMS.length;
let pos=0,speed=0,before=0,holdUntil=0,over=false,inView=false,off=calm;
const hold=ms=>holdUntil=Math.max(holdUntil,performance.now()+ms);
const wrap=()=>{const L=lap();if(track.scrollLeft>=L)track.scrollLeft-=L;pos=track.scrollLeft};
const tick=t=>{
 if(!inView)return;requestAnimationFrame(tick);
 const dt=Math.min(.05,(t-before)/1000);before=t;
 if(t<holdUntil||off||track.matches(':focus-visible')){speed=0;pos=track.scrollLeft;return}
 speed+=((over?SLOW:SPEED)-speed)*Math.min(1,dt*4);
 if(Math.abs(track.scrollLeft-pos)>2)wrap();
 pos+=speed*dt;const L=lap();if(pos>=L)pos-=L;track.scrollLeft=pos};
new IntersectionObserver(([x])=>{const was=inView;inView=x.isIntersecting;if(inView&&!was){before=performance.now();requestAnimationFrame(tick)}}).observe(track);
const hop=d=>{const L=lap();if(track.scrollLeft>=L)track.scrollLeft-=L;if(d<0&&track.scrollLeft<one())track.scrollLeft+=L;
 hold(1600);track.scrollBy({left:d*one(),behavior:calm?'auto':'smooth'})};
document.getElementById('prev').onclick=()=>hop(-1);document.getElementById('nextroom').onclick=()=>hop(1);
const label=()=>{play.classList.toggle('off',off);play.setAttribute('aria-label',off?'Start auto-scroll':'Pause auto-scroll')};label();
play.onclick=()=>{off=!off;label()};
track.addEventListener('pointerenter',e=>over=e.pointerType==='mouse');track.addEventListener('pointerleave',()=>over=false);
// a swipe or trackpad scroll takes over, then the carousel carries on from there
track.addEventListener('touchstart',()=>hold(6e4),{passive:true});
['touchend','touchcancel'].forEach(n=>track.addEventListener(n,()=>{holdUntil=0;hold(1800)},{passive:true}));
track.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))hold(1200)},{passive:true});
track.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();hop(e.key==='ArrowRight'?1:-1)}});
// city lights flicker on in the hero
const lc=document.getElementById('lights'),lx=lc.getContext('2d'),PTS=[[1187,448],[1361,402],[1336,494],[923,478],[1117,423],[894,471],[1025,488],[1036,368],[870,465],[972,459],[1200,365],[1204,382],[1009,455],[1049,488],[818,479],[974,485],[1242,424],[720,415],[1203,468],[1226,480],[1102,482],[963,479],[989,275],[1214,486],[890,368],[1057,423],[1213,470],[856,445],[820,468],[1343,494],[1111,485],[1270,485],[837,470],[1052,405],[1349,455],[1064,490],[988,300],[939,297],[932,288],[1320,482],[978,475],[1084,340],[1017,481],[702,443],[989,290],[1053,503],[1037,488],[1028,366],[960,462],[1074,341],[943,367],[922,485],[951,480],[1178,485],[1260,486],[1280,485],[1042,473],[974,341],[1191,483],[721,394],[942,483],[1012,486],[634,460],[692,443],[1240,487],[1030,455],[1023,453],[988,481],[796,325],[873,485]].map(([x,y],i)=>({x,y,p:i*2.4,s:.5+(i*7%10)/9}));
let lit=false,lastL=0;
const glow=t=>{if(!lit)return;requestAnimationFrame(glow);if(t-lastL<60)return;lastL=t;lx.clearRect(0,0,1370,850);
 PTS.forEach(q=>{const a=Math.max(0,Math.sin(t/1000*q.s+q.p));if(a<.15)return;const R=9,g=lx.createRadialGradient(q.x,q.y,0,q.x,q.y,R);g.addColorStop(0,`rgba(255,226,170,${a*.95})`);g.addColorStop(.3,`rgba(255,196,110,${a*.4})`);g.addColorStop(1,'rgba(255,180,90,0)');lx.fillStyle=g;lx.fillRect(q.x-R,q.y-R,2*R,2*R)})};
if(!calm){const sky=new IntersectionObserver(([x])=>{const on=x.isIntersecting;if(on&&!lit){lit=true;requestAnimationFrame(glow)}else lit=on});sky.observe(lc)}
// wipe it clean
const stage=document.getElementById('stage'),gc=document.getElementById('grime'),gx=gc.getContext('2d',{willReadFrequently:true}),cloth=document.getElementById('cloth'),all=document.getElementById('wipeall'),dirt=new Image();
let at=null,busy=false,touched=false;
const tip=document.createElement('canvas');tip.width=tip.height=160;{const t=tip.getContext('2d'),g=t.createRadialGradient(80,80,30,80,80,80);g.addColorStop(0,'#000');g.addColorStop(.5,'#0009');g.addColorStop(1,'#0000');t.fillStyle=g;t.fillRect(0,0,160,160)}
const place=(x,y,a=0)=>{cloth.style.left=x/12.24+'%';cloth.style.top=y/8.16+'%';cloth.style.transform=`rotate(${a}deg)`};
const rub=(x,y)=>{const f=at||[x,y];gx.globalCompositeOperation='destination-out';const n=Math.max(1,Math.ceil(Math.hypot(x-f[0],y-f[1])/14));
 for(let i=1;i<=n;i++)gx.drawImage(tip,f[0]+(x-f[0])*i/n-80,f[1]+(y-f[1])*i/n-80);place(x,y,(x-f[0])*.5);at=[x,y]};
const done=()=>{stage.classList.add('clean');all.textContent='Make it messy again'};
const dirty=()=>{gx.globalCompositeOperation='source-over';gx.clearRect(0,0,1224,816);gx.drawImage(dirt,0,0,1224,816);at=null;[[90,170],[330,90],[250,330]].forEach(p=>rub(...p));at=null;stage.classList.remove('clean');all.textContent='Clean it all'};
const test=()=>{const d=gx.getImageData(0,0,1224,816).data;let n=0,c=0;for(let i=3;i<d.length;i+=4*97){n++;if(d[i]<40)c++}if(c/n>.8)done()};
const run=(pts,ms,then)=>{busy=true;at=null;const t0=performance.now();const f=t=>{if(!busy)return;const k=Math.min(1,Math.max(0,(t-t0)/ms))*(pts.length-1),i=Math.min(pts.length-2,Math.floor(k)),u=k-i,e=u*u*(3-2*u);
 rub(pts[i][0]+(pts[i+1][0]-pts[i][0])*e,pts[i][1]+(pts[i+1][1]-pts[i][1])*e);if(k<pts.length-1)requestAnimationFrame(f);else{busy=false;at=null;then&&then()}};requestAnimationFrame(f)};
const spot=e=>{const b=stage.getBoundingClientRect();return[(e.clientX-b.left)/b.width*1224,(e.clientY-b.top)/b.height*816]};
let down=false;
stage.addEventListener('pointerdown',e=>{busy=false;touched=true;down=true;at=null;rub(...spot(e));stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',e=>{if(busy)return;const p=spot(e);if(down)rub(...p);else if(e.pointerType==='mouse')place(...p)});
['pointerup','pointercancel'].forEach(n=>stage.addEventListener(n,()=>{if(down){down=false;at=null;test()}}));
all.onclick=()=>{touched=true;if(stage.classList.contains('clean')){busy=false;dirty();return}if(busy&&all.dataset.go)return;busy=false;if(calm)return done();
 all.dataset.go=1;const z=[];for(let i=0;i<8;i++)z.push([i%2?1200:20,40+i*105]);requestAnimationFrame(()=>run(z,2300,()=>{delete all.dataset.go;done()}))};
dirt.onload=()=>{dirty();if(calm)return;const peek=new IntersectionObserver(([x])=>{if(x.isIntersecting){peek.disconnect();setTimeout(()=>{if(!touched)run([[250,330],[620,180],[480,470],[860,330],[740,600]],2400)},350)}},{threshold:.45});peek.observe(stage)};
dirt.src='images/grime.webp';
}
