// Drawing helpers. Everything is a pure function of time so any frame can be rendered alone.
const cv=document.getElementById('c'),g=cv.getContext('2d',{alpha:false});
const F='#13284A',CB='#2459C9',CR='#FFFFFF',LM='#DDF247',LG='#DDF247',GR='#2459C9',HN='#F5C65A',W='#FFFFFF',MU='#4a5b7c',M2='rgba(255,255,255,.82)';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,p)=>a+(b-a)*p;
const eo=x=>1-Math.pow(1-cl(x),3),eio=x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const bk=x=>{x=cl(x);return 1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2)};
let T=0; const on=(t0,d=.5)=>cl((T-t0)/d), E=(t0,d=.5)=>eo(on(t0,d)), B=(t0,d=.55)=>bk(on(t0,d));
const out=(t1,d=.3)=>1-eio((T-t1)/d);
function A(a,fn){if(a<=.003)return;g.save();g.globalAlpha*=cl(a);fn();g.restore()}
function at(x,y,s,r,fn){g.save();g.translate(x,y);if(r)g.rotate(r);if(s!==1)g.scale(s,s);fn();g.restore()}
function font(sz,w=600,f='Kanit'){g.font=`${w} ${sz}px ${f}`}
function tx(s,x,y,sz,o={}){font(sz,o.w||700,o.f||'Kanit');g.textAlign=o.al||'center';g.textBaseline='alphabetic';g.fillStyle=o.c||CR;g.letterSpacing=(o.ls||0)+'px';
  if(o.max){const m=g.measureText(s).width;if(m>o.max)font(sz*o.max/m,o.w||700,o.f||'Kanit')} g.fillText(s,x,y);g.letterSpacing='0px'}
const an=(s,x,y,sz,o={})=>tx(s,x,y,sz,{f:'Anuphan',w:600,...o});
function up(s,x,y,sz,t0,o={}){const p=E(t0,.5);A(p*(o.a??1),()=>tx(s,x,y+(1-p)*46,sz,o))}
function rr(x,y,w,h,r,fill,st,lw=3){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
function ln(x1,y1,x2,y2,c,w,dash){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.setLineDash(dash||[]);g.stroke();g.setLineDash([])}
function ci(x,y,r,fill,st,lw=3){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
function arrow(x1,y1,x2,y2,c,w=8){const a=Math.atan2(y2-y1,x2-x1),h=w*2.6;ln(x1,y1,x2-Math.cos(a)*h*.7,y2-Math.sin(a)*h*.7,c,w);g.beginPath();g.moveTo(x2,y2);g.lineTo(x2-h*Math.cos(a-.5),y2-h*Math.sin(a-.5));g.lineTo(x2-h*Math.cos(a+.5),y2-h*Math.sin(a+.5));g.closePath();g.fillStyle=c;g.fill()}
function chip(s,x,y,sz,bg,c,o={}){font(sz,o.w||600);const w=g.measureText(s).width+sz*1.3,h=sz*1.75,L=o.al==='left'?x:x-w/2;rr(L,y-h/2,w,h,h/2,bg,o.st,3);tx(s,L+w/2,y+sz*.36,sz,{c,w:o.w||600});return w}
// genuine packshots: aspect kept, artwork untouched; soft drop shadow pre-rendered once
const PK={},CRD={P01:'luxilon.be',P02:'tennisexpress.com',P03:'templeducordage.com',P04:'racquets4u.com',P05:'merchantoftennis.com',P06:'holabirdsports.com',P07:'tecnifibre.com',P08:'baselinetennis.ph',P11:'allthingstennis.co.uk'};
async function loadPacks(){for(const k in CRD){const im=new Image();im.src='../packs/'+k+'.png';await im.decode();const s=1.35,m=60,o=document.createElement('canvas');o.width=im.width*s+m*2;o.height=im.height*s+m*2;const q=o.getContext('2d');q.imageSmoothingQuality='high';q.shadowColor='rgba(5,15,40,.42)';q.shadowBlur=34;q.shadowOffsetY=20;q.drawImage(im,m,m,im.width*s,im.height*s);PK[k]={o,w:im.width,h:im.height,s,m}}}
function pack(k,x,y,h,r=0,a=1,sc=1){const p=PK[k],f=h/p.h*sc;A(a,()=>at(x,y,f/p.s,r,()=>{g.imageSmoothingQuality='high';g.drawImage(p.o,-p.o.width/2,-p.o.height/2)}))}
const cred=(ks,x,y,c=M2)=>an('ภาพ: '+[].concat(ks).map(k=>CRD[k]).join(' · '),x,y,25,{c,w:500});
function ball(x,y,r,rot=0,a=1){A(a,()=>at(x,y,1,rot,()=>{const q=g.createRadialGradient(-r*.35,-r*.4,r*.1,0,0,r);q.addColorStop(0,'#eefb8a');q.addColorStop(.6,'#d3e84c');q.addColorStop(1,'#a5bd2c');ci(0,0,r,q);g.save();g.beginPath();g.arc(0,0,r,0,7);g.clip();g.strokeStyle='#fdfff2';g.lineWidth=r*.09;for(const s of[-1,1]){g.beginPath();g.arc(s*r*1.25,0,r*.92,0,7);g.stroke()}g.restore()}))}
// racquet with separate main / cross progress
function racquet(x,y,s,o={}){const m=o.m??1,c=o.c??1,mc=o.mc||LM,cc=o.cc||CR,fr=o.fr||'#E6EDFB',bed=o.bed||'#13284A';at(x,y,s,o.r||0,()=>{
  g.beginPath();g.moveTo(-100,352);g.quadraticCurveTo(-52,470,-30,552);g.moveTo(100,352);g.quadraticCurveTo(52,470,30,552);g.strokeStyle=fr;g.lineWidth=20;g.stroke();
  rr(-37,535,74,o.hl||190,14,fr);if(!o.nog)for(let i=0;i<((o.hl||190)-40)/28;i++)ln(-34,575+i*28,34,560+i*28,'rgba(19,40,74,.35)',3);
  g.beginPath();g.ellipse(0,0,300,382,0,0,7);g.fillStyle=bed;g.fill();
  g.save();g.beginPath();g.ellipse(0,0,296,378,0,0,7);g.clip();
  for(let i=0;i<12;i++){const yy=-352+i*64,p=cl(c*12-i);if(p>0)ln(-300,yy,-300+600*p,yy,cc,o.cw||8)}
  for(let i=0;i<11;i++){const xx=-260+i*52,p=cl(m*11-i);if(p>0)ln(xx,-385,xx,-385+770*p,mc,o.mw||9)}
  // weave: crosses pass over alternate mains
  if(m>=1&&c>0)for(let i=0;i<12;i++)for(let j=0;j<11;j++)if((i+j)%2&&cl(c*12-i)>j/11){const yy=-352+i*64,xx=-260+j*52;ln(xx-11,yy,xx+11,yy,cc,o.cw||8)}
  g.restore();
  g.beginPath();g.ellipse(0,0,306,388,0,0,7);g.strokeStyle=fr;g.lineWidth=24;g.stroke();
  g.beginPath();g.ellipse(0,0,311,393,0,3.5,5.4);g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=5;g.stroke()})}
function hex(x,y,r,p,fill,st,lw,rot=0){g.beginPath();for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,k=Math.PI/3,b=((a%k)+k)%k-k/2,R=r*mix(1,Math.cos(k/2)/Math.cos(b)*1.06,p);g.lineTo(x+R*Math.cos(a+rot),y+R*Math.sin(a+rot))}g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
const FIB=[];for(let q=-5;q<=5;q++)for(let r=-5;r<=5;r++){const x=(q+r/2)*2,y=r*Math.sqrt(3),d=Math.hypot(x,y);if(d<8.6)FIB.push([x,y,d])}FIB.sort((a,b)=>a[2]-b[2]);
function fibres(x,y,r,p,o={}){ci(x,y,r,o.bg||'#e7d4a5',o.st||'#aa8754',7);FIB.forEach((f,i)=>{const q=bk(cl(p*FIB.length*1.15-i,0,6)/6),sp=mix(1.9,1,eo(p));if(q>0)ci(x+f[0]*r*.097*sp,y+f[1]*r*.097*sp,r*.083*q,'#fbf6de','#b79961',2.5)})}
function mono(x,y,r,c1='#DDF247',c2='#c6dc33'){ci(x,y,r,c1,'#f1fb9f',9);ci(x,y,r*.82,c2)}
// backgrounds
function bg(d,seed=0){const q=g.createRadialGradient(d?330:760,360,60,540,820,1450);
  if(d){q.addColorStop(0,'#3069E0');q.addColorStop(.38,'#2459C9');q.addColorStop(.76,'#1A438F');q.addColorStop(1,'#13284A')}else{q.addColorStop(0,'#2A60D2');q.addColorStop(.32,'#1F4FB4');q.addColorStop(.7,'#173770');q.addColorStop(1,'#13284A')}
  g.fillStyle=q;g.fillRect(0,0,1080,1920);const m=Math.sin(T*.22+seed)*14;g.save();g.translate(m,0);g.strokeStyle='rgba(255,255,255,.10)';g.lineWidth=7;g.lineCap='butt';
  g.beginPath();g.moveTo(60,1990);g.lineTo(330,560);g.lineTo(750,560);g.lineTo(1020,1990);g.moveTo(215,1990);g.lineTo(405,560);g.moveTo(865,1990);g.lineTo(675,560);g.moveTo(290,1050);g.lineTo(790,1050);g.moveTo(540,1050);g.lineTo(540,1990);g.stroke();g.restore();if(XMAS)xBack()}
function header(dark,p){const c=CR;ball(88,212,15,T*1.2);if(XMAS)hat(88,202,17);tx('LIFE AT 15 LOVE',118,223,30,{al:'left',c,ls:3,w:600});tx('THE STRING DECODER',1000,221,25,{al:'right',c,ls:2,w:500});rr(80,248,920,5,3,'rgba(255,255,255,.26)');rr(80,248,920*cl(p),5,3,LM)}
function subs(){for(const s of SUBS){if(T>=s[0]-.02&&T<s[1]){const L=s[2].split('|');font(54,700,'Anuphan');const w=Math.min(940,Math.max(...L.map(l=>g.measureText(l).width))+76),lh=76,h=L.length*lh+34,cy=1486,p=E(s[0]-.02,.16);A(p,()=>{rr(540-w/2,cy-h/2,w,h,26,'rgba(19,40,74,.86)');L.forEach((l,i)=>an(l,540,cy-h/2+17+lh*i+55,54,{c:'#fff',w:700,max:880}))});return}}}
// transition: racquet strings close over the frame, then the next scene is behind them
function wipe(t0,col){const d=.62,x=(T-t0+d/2)/d;if(x<=0||x>=1)return;const n=9,w=1080/n;for(let i=0;i<n;i++){const dl=i/n*.32,a=eio((x-dl)/.36),b=eio((x-dl-.34)/.34);const top=1920*b,hh=1920*(a-b);if(hh>0){g.fillStyle=i%2?col:LG;if(i%2===0)g.fillStyle=col;g.fillRect(i*w-1,top,w+2,hh);g.fillStyle=LM;g.fillRect(i*w+w/2-2,top,4,hh)}}}
// string bed whose mains can slide sideways (snapback)
function bedAt(x,y,w,h,shift,o={}){g.save();g.beginPath();g.roundRect(x,y,w,h,34);g.fillStyle=F;g.fill();g.strokeStyle='#E6EDFB';g.lineWidth=5;g.stroke();g.clip();
  for(let i=0;i<8;i++){const yy=y+45+i*(h-90)/7;ln(x,yy,x+w,yy,'rgba(255,255,255,.5)',12)}
  for(let j=0;j<9;j++){const xx=x+60+j*(w-120)/8,d=Math.abs(j-4),am=shift*[1,.82,.45,.12,0][d];g.beginPath();g.moveTo(xx,y-10);g.bezierCurveTo(xx,y+h*.28,xx+am*1.25,y+h*.3,xx+am,y+h*.5);g.bezierCurveTo(xx+am*1.25,y+h*.7,xx,y+h*.72,xx,y+h+10);g.strokeStyle=d<3?LM:'#6f8bcb';g.lineWidth=d<3?17:13;g.stroke()}g.restore()}
// Coach Noon footage (231 frames, 30 fps, colours untouched)
const NOON=[];async function loadNoon(){for(let i=0;i<231;i++){const im=new Image();im.src='../noon/'+String(i).padStart(3,'0')+'.jpg';NOON.push(im)}await Promise.all(NOON.map(i=>i.decode()))}
function ngon(x,y,r,n,fill,st,lw){g.beginPath();for(let i=0;i<n;i++){const a=Math.PI*(2*i+1)/n;g.lineTo(x+r*Math.cos(a),y+r*Math.sin(a))}g.closePath();g.lineJoin='round';if(fill){g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
// ---------- Christmas edition (index.html?xmas): snow, fairy lights, tree and a complete Santa (both arms, racquet, ball)
const XMAS=location.search.includes('xmas'),XI={};async function loadXmas(){if(!XMAS)return;for(const n of['tree','s_base','s_rk','ball']){const i=new Image();i.src='../xmas/'+n+'.png';await i.decode();XI[n]=i}}
const rn=i=>{const v=Math.sin(i*127.1+3)*43758.5;return v-Math.floor(v)};
const FL=[...Array(150)].map((_,i)=>{const z=rn(i+7)**2;return{x:rn(i)*1120-20,o:rn(i+99),r:2+z*7,v:70+z*150,a:.4+rn(i+5)*.45,s:.5+rn(i+61)}});
function snow(from,to,al){g.save();g.fillStyle='#fff';for(let i=from;i<to;i++){const f=FL[i],y=(f.v*T+f.o*2000)%1980-30,x=f.x+24*Math.sin(T*f.s+i);const z=1-.68*cl((y-270)/60)*cl((1400-y)/60),h=f.a*al*z;g.globalAlpha=h;g.beginPath();g.arc(x,y,f.r,0,7);g.fill();if(f.r>5){g.globalAlpha=h*.25;g.beginPath();g.arc(x,y,f.r*1.7,0,7);g.fill()}}g.restore()}
const BC=['#DDF247','#ff5b60','#F5C65A','#4fd08a','#ffffff'];
function garland(){g.strokeStyle='rgba(19,40,74,.75)';g.lineWidth=5;const n=4,w=1080/n;for(let k=0;k<n;k++){g.beginPath();g.moveTo(k*w,52);g.quadraticCurveTo(k*w+w/2,150,(k+1)*w,52);g.stroke()}
  for(let i=0;i<20;i++){const p=(i%5+.5)/5,k=Math.floor(i/5),x=(k+p)*w,y=52+2*p*(1-p)*98,c=BC[i%5],o=.45+.55*Math.max(0,Math.sin(T*2.6+i*2.1));g.save();const q=g.createRadialGradient(x,y+15,2,x,y+15,38);q.addColorStop(0,c);q.addColorStop(1,'rgba(255,255,255,0)');g.globalAlpha=.5*o;g.fillStyle=q;g.fillRect(x-38,y-23,76,76);g.globalAlpha=1;g.fillStyle=F;g.fillRect(x-5,y-2,10,8);g.globalAlpha=.6+.4*o;g.fillStyle=c;g.beginPath();g.ellipse(x,y+17,9,13,0,0,7);g.fill();g.restore()}}
function hat(x,y,r){g.save();g.translate(x,y);g.fillStyle='#e23a33';g.beginPath();g.moveTo(-r*.95,0);g.quadraticCurveTo(-r*.3,-r*1.7,r*1.25,-r*.95);g.quadraticCurveTo(r*.7,-r*.7,r*.95,0);g.closePath();g.fill();rr(-r*1.1,-r*.22,r*2.2,r*.5,r*.25,'#fff');ci(r*1.3,-r*.9,r*.32,'#fff');g.restore()}
function xBack(){snow(0,105,.75);garland()}
function santa(X,Y,k){const w=T*Math.PI*.9,b=Math.sin(w*2)*.01;g.save();g.translate(X,Y);g.save();g.globalAlpha*=.2;g.fillStyle='#13284A';g.beginPath();g.ellipse(0,0,165*k,15*k,0,0,7);g.fill();g.restore();g.rotate(Math.sin(w)*.018);g.scale(k*(1-b),k*(1+b));g.translate(-300,-728);
  g.save();g.translate(118,352);g.rotate(Math.sin(w*2-.4)*.09);g.translate(-118,-352);g.drawImage(XI.s_rk,0,0,602,800);g.restore();g.drawImage(XI.s_base,0,0,602,800);
  const p=(T/1.6)%1,u=4*p*(1-p)*110;g.save();g.translate(521,306-u);g.rotate(T*2.4);g.drawImage(XI.ball,-44,-44,88,88);g.restore();g.restore()}
function xGround(){g.fillStyle='#dfeaf8';g.beginPath();g.moveTo(0,1742);g.bezierCurveTo(260,1700,420,1800,640,1796);g.bezierCurveTo(820,1794,930,1738,1080,1748);g.lineTo(1080,1920);g.lineTo(0,1920);g.fill();
  g.drawImage(XI.tree,0,1500,760*.3,1280*.3);g.fillStyle='#fbfdff';g.beginPath();g.moveTo(0,1850);g.bezierCurveTo(230,1822,420,1836,600,1832);g.bezierCurveTo(800,1828,930,1800,1080,1806);g.lineTo(1080,1920);g.lineTo(0,1920);g.fill();santa(925,1868,.36)}
function xFront(){snow(105,150,.8)}
