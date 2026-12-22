import cv2,numpy as np
# original "jungle light": emerald glow crossed by soft leaf-like tiger-stripe shadows
def mk(fn,hi,lo,seed,amt):
    r=np.random.default_rng(seed);H,W=1920,1080;y,x=np.mgrid[0:H,0:W].astype(np.float32)
    g=np.exp(-(((x-620)/780)**2+((y-760)/1050)**2))[...,None]
    im=np.array(lo[::-1],np.float32)*(1-g)+np.array(hi[::-1],np.float32)*g
    sh=np.zeros((H,W),np.uint8)
    for k in range(17):
        cy=-250+k*140+r.integers(-25,25);side=k%2;L=r.integers(620,1050);th=r.integers(34,74);sl=r.uniform(.28,.42)*(1 if side else -1)
        t=np.linspace(0,1,40);xs=(t*L if not side else W-t*L);ys=cy+(-sl if not side else sl)*(t*L)*(1 if not side else 1)+60*t*t;w=th*np.sin(np.pi*np.clip(t*.9+.1,0,1))**.7
        cv2.fillPoly(sh,[np.concatenate([np.stack([xs,ys-w/2],1),np.stack([xs,ys+w/2],1)[::-1]]).astype(np.int32)],255,cv2.LINE_AA)
    s=cv2.GaussianBlur(sh,(0,0),11).astype(np.float32)[...,None]/255*amt
    im=im*(1-s)+np.array([9,15,8],np.float32)*s+r.normal(0,1.6,(H,W,1))
    cv2.imwrite(fn,np.clip(im,0,255).astype(np.uint8),[1,95])
mk('web/bg1.jpg',(24,132,104),(9,62,49),3,.62); mk('web/bg2.jpg',(14,84,66),(5,34,27),8,.72)
