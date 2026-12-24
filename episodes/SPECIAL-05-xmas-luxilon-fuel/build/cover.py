import cv2,os,numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));os.chdir(HERE)
from playwright.sync_api import sync_playwright
s=cv2.imread('scene.png');h=cv2.cvtColor(s,cv2.COLOR_BGR2HSV)
red=(((h[...,0]<9)|(h[...,0]>168))&(h[...,1]>110)).astype(np.uint8)
n,L=cv2.connectedComponents(red);m=(L==L[10,900]).astype(np.uint8)
m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5)));m=cv2.dilate(m,np.ones((5,5)))
a=255-cv2.GaussianBlur(m*255,(0,0),1.3)
cv2.imwrite('scene_a.png',np.dstack([s,a]))
html='''<meta charset=utf8><style>
@font-face{font-family:K;src:url(fonts/Kanit-ExtraBold.ttf)}@font-face{font-family:A;src:url(fonts/Anuphan.ttf);font-weight:100 700}
*{margin:0}body{width:1080px;height:1920px;position:relative;overflow:hidden;color:#fff;background:linear-gradient(180deg,#0e1f3d 0,#13284A 420px,#23508c 1150px,#4f7fb5 1300px)}
body>*{position:absolute}
.t{white-space:nowrap;left:0;width:1080px;text-align:center;text-shadow:0 5px 24px #06121faa}
</style>
<canvas id=g width=1080 height=1920></canvas>
<img src=scene_a.png style="left:-70px;top:150px;width:1240px">
<svg width=1080 height=1920 style="left:0;top:0"><path d="M0 1405 C140 1362 330 1378 520 1412 S900 1450 1080 1392 V1700 H0Z" fill="#dbe9f4"/><path d="M0 1462 C220 1418 420 1440 640 1466 S960 1482 1080 1452 V1700 H0Z" fill="#fff"/></svg>
<div style="inset:0;background:linear-gradient(180deg,#14664d00 1495px,#14664daa 1545px,#14664d 1590px,#0b4535 1740px,#05271e 1920px)"></div>
<div style="left:330px;top:1395px;width:620px;height:70px;border-radius:50%;background:#1c335599;filter:blur(20px)"></div>
<img src=pkA.png style="left:205px;top:640px;width:850px;transform:rotate(5deg);filter:drop-shadow(0 18px 26px #0a1a3088)">
<canvas id=c width=1080 height=1920></canvas>
<div class=t style="top:212px;font:148px/1.2 K">X’Mas String</div>
<div class=t style="top:425px;left:375px;width:680px;font:122px/1.2 K;color:#DDF247;transform:rotate(-4deg)">Ho ho ho</div>
<div class=t style="top:1545px;font:124px/1.2 K;color:#DDF247">Luxilon Fuel 125</div>
<div class=t style="top:1700px;font:600 48px/1.4 A">เข้ากันกับ Wilson Defyer</div>
<canvas id=s width=1080 height=1920></canvas>
<script>const R=i=>{let v=Math.sin(i*127.1+3)*43758.5;return v-Math.floor(v)};
const q=s.getContext('2d');for(let i=0;i<150;i++){const X=R(i)*1080,Y=R(i+99)*1920,r=2+R(i+7)**2*8;if(Y>215&&Y<400||X>380&&Y>400&&Y<620||Y>1540&&Y<1780||X>300&&X<960&&Y>830&&Y<1330)continue;q.globalAlpha=.5+R(i+5)*.45;q.fillStyle='#fff';q.beginPath();q.arc(X,Y,r,0,7);q.fill()}
const I=n=>new Promise(r=>{const m=new Image();m.onload=()=>r(m);m.src=n});
window.ok=Promise.all(['s_rk.png','s_base.png','s_ball.png'].map(I)).then(m=>{const x=c.getContext('2d');x.save();x.translate(205,1520);x.fillStyle='#1c335544';x.beginPath();x.ellipse(0,0,120,12,0,0,7);x.fill();x.scale(.68,.68);x.translate(-300,-728);x.drawImage(m[0],0,0);x.drawImage(m[1],0,0);x.drawImage(m[2],477,232);x.restore()})
</script>'''
open('cover.html','w').write(html)
with sync_playwright() as p:
 b=p.chromium.launch();g=b.new_page(viewport={'width':1080,'height':1920});g.goto('file://'+HERE+'/cover.html');g.evaluate('Promise.all([window.ok,document.fonts.ready])');g.screenshot(path='cover.jpg',type='jpeg',quality=95)
