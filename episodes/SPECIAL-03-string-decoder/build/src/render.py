import sys,base64,subprocess,time
from playwright.sync_api import sync_playwright
import os;R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
X='--xmas' in sys.argv
if X: sys.argv.remove('--xmas')
def page(p):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox','--disable-web-security']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('pageerror',lambda e:print('ERR',e)); pg.goto('file://'+R+'src/index.html'+('?xmas' if X else '')); pg.evaluate('window.ready'); return b,pg
grab=lambda pg,t,q=.95:base64.b64decode(pg.evaluate(f"(renderAt({t}),cv.toDataURL('image/jpeg',{q}).split(',')[1])"))
with sync_playwright() as p:
    b,pg=page(p)
    if sys.argv[1]=='stills':
        import cv2,numpy as np
        ts=[float(x) for x in sys.argv[3:]];ims=[]
        for t in ts:
            im=cv2.imdecode(np.frombuffer(grab(pg,t),np.uint8),1);cv2.putText(im,f'{t}',(20,60),0,1.6,(0,0,255),4);ims.append(cv2.resize(im,(405,720),interpolation=cv2.INTER_AREA))
        n=5; ims+= [np.zeros_like(ims[0])]*(-len(ims)%n)
        cv2.imwrite(sys.argv[2],np.vstack([np.hstack(ims[i:i+n]) for i in range(0,len(ims),n)]))
    elif sys.argv[1]=='covers':
        for f,t in (('SP03_cover_headline','true'),('SP03_cover_clean','false')): open(R+'out/'+f+('_xmas' if X else '')+'.jpg','wb').write(base64.b64decode(pg.evaluate(f'cover({t})')))
    else:
        a,z,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-crf','17','-threads','1','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',o],stdin=subprocess.PIPE)
        t0=time.time()
        for n in range(a,z):
            ff.stdin.write(grab(pg,round(n/30,5)))
            if (n-a)%300==0: print(n,round(time.time()-t0),flush=True)
        ff.stdin.close();ff.wait()
    b.close()
