import cv2,numpy as np,subprocess,sys,glob
from playwright.sync_api import sync_playwright
import os
HERE=os.path.dirname(os.path.abspath(__file__));os.chdir(HERE)
N='raw/coach_noon.mp4';FPS=30;TOT=37.5  # raw footage is not in the repo
# start,end,source,src time,speed
SEG=[(0,3,'N',1.1,1,-300),(3,6,'T',0,1),(6,8.6,'N',4.1,1,-300),(8.6,12.1,'I',0,1),(12.1,15.4,'B',0,1),(15.4,18.75,'N',6.9,1,-300),(18.75,21.7,'C',0,1),(21.7,24.85,'J',0,1),(24.85,28.1,'N',24.2,1,-300),(28.1,32.4,'T',0,1),(32.4,38,'N',10.25,1,-300)]
def rd(f,w,h):
 r=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','fps=30','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
 return np.frombuffer(r,np.uint8).reshape(-1,h,w,3)
FN=rd(N,720,1280)

RED=(191,31,43)
def put(img,sc,tx,ty):
 return cv2.warpAffine(img,np.float32([[sc,0,tx],[0,sc,ty]]),(1080,1920),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT,borderValue=(20,102,77))
def rgba(f):
 q=cv2.imread(f,-1);return q[...,2::-1].copy(),q[...,3]
PA=rgba('pkA.png');PB=rgba('pkB.png');BOK=cv2.cvtColor(cv2.imread('bok.png'),cv2.COLOR_BGR2RGB)
def pk(P_,sc,ang,cx,cy,u):
 b=cv2.warpAffine(BOK,np.float32([[1.04,0,-22-6*u],[0,1.04,-20]]),(1080,1920),borderMode=cv2.BORDER_REPLICATE)
 M=cv2.getRotationMatrix2D((565,565),ang,sc);M[0,2]+=cx-565;M[1,2]+=cy-565
 c=cv2.warpAffine(P_[0],M,(1080,1920),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);a=cv2.warpAffine(P_[1],M,(1080,1920),flags=cv2.INTER_LINEAR)
 s=cv2.resize(cv2.GaussianBlur(cv2.resize(a,(270,480)),(0,0),8),(1080,1920));s=cv2.warpAffine(s,np.float32([[1,0,12],[0,1,30]]),(1080,1920))
 b=(b.astype(np.uint16)*(255-(s.astype(np.uint16)*140//255))[...,None]//255)
 a=a[...,None].astype(np.uint16);return ((b*(255-a)+c.astype(np.uint16)*a)//255).astype(np.uint8)
def bg(t):
 sg=next(z for z in SEG if z[0]<=t<z[1]);a,b,k,s,v=sg[:5];u=t-a
 if k=='T':return np.full((1920,1080,3),RED,np.uint8)
 if k=='N':return put(FN[min(len(FN)-1,round((s+u*v)*30))],1.5,0,sg[5] if len(sg)>5 else 0)
 if k=='P':return put(FP[min(len(FP)-1,round((s+u*v)*30))],3,0,-215)
 if k=='I':e=1-(1-min(1,u/.7))**3;return pk(PA,.95+.008*u,-2.5+1.2*u/3.5,540,625-(1-e)*900,u)
 if k=='B':return pk(PB,1.3+.01*u,0,(565*1.3-130),170+565*1.3-4*u,u)
 if k=='C':return pk(PB,2.1+.02*u,0,565*2.1-530,565*2.1-500,u)
 return pk(PA,.93+.012*u,3-1.0*u/3,540,580,u)
def comp(b,o):
 if o.shape[2]==3:return o[...,::-1]
 al=o[...,3:].astype(np.uint16);return ((b.astype(np.uint16)*(255-al)+o[...,2::-1].astype(np.uint16)*al+127)//255).astype(np.uint8)
with sync_playwright() as p:
 br=p.chromium.launch();pg=br.new_page(viewport={'width':1080,'height':1920});pg.goto('file://'+HERE+'/full.html');pg.evaluate("Promise.all(['700 20px K','600 20px K','600 20px A','500 20px A'].map(f=>document.fonts.load(f,'กA')))")
 pg.evaluate('Promise.all([SC,SB,SR,BL].map(q=>q.decode()))') #IMGOK
 def ov(t,st=False):
  pg.evaluate(f'setT({t},{str(st).lower()})');return cv2.imdecode(np.frombuffer(pg.screenshot(type='png',omit_background=True),np.uint8),-1)
 def fr(t):return comp(bg(t),ov(t))
 def still():
  return comp(pk(PA,.86,-2,540,495,0),ov(9,True))
 if sys.argv[1]=='t':
  ts=[float(q) for q in sys.argv[2].split(',')];fs=[cv2.resize(fr(t),(400,711),interpolation=3) for t in ts]+[cv2.resize(still(),(400,711),interpolation=3)]
  while len(fs)%6:fs.append(np.zeros_like(fs[0]))
  cv2.imwrite('fc.jpg',cv2.cvtColor(np.vstack([np.hstack(fs[i:i+6]) for i in range(0,len(fs),6)]),cv2.COLOR_RGB2BGR),[1,92])
 else:
  w=int(sys.argv[2]);n=int(TOT*FPS);h=(n//2)
  if w==0:cv2.imwrite('poster.jpg',cv2.cvtColor(still(),cv2.COLOR_RGB2BGR),[1,95])
  e=subprocess.Popen(f"ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -c:v libx264 -crf 17 -preset veryfast -colorspace bt709 -color_primaries bt709 -color_trc bt709 part{w}.mp4".split(),stdin=subprocess.PIPE)
  for i in (range(h) if w==0 else range(h,n)):e.stdin.write(fr(i/FPS).tobytes())
  e.stdin.close();e.wait()
