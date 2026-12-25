# Cut the plain studio background off the genuine packshots (pack artwork itself is not altered)
import cv2, numpy as np, glob, os, sys
P06=[(105,42),(383,39),(390,49),(398,39),(430,39),(434,43),(436,463),(432,467),(77,467),(73,463),(70,100)]
src=sys.argv[1]; out=sys.argv[2]
for f in sorted(glob.glob(src+'/P*')):
    k=os.path.basename(f)[:3]
    im=cv2.imread(f); h,w=im.shape[:2]
    mask=np.zeros((h+2,w+2),np.uint8)
    f_=im.astype(int); 
    if k=='P06':     # white pack on light grey: trace the outline
        poly=np.array(P06,np.int32); a0=np.zeros((h,w),np.uint8); cv2.fillPoly(a0,[poly],255,cv2.LINE_AA); mask[1:-1,1:-1]=255-a0
    else:
        bg=(f_.min(2)>=(252 if k in('P07','P10') else 244)).astype(np.uint8)
        n,l,st,_=cv2.connectedComponentsWithStats(bg,connectivity=4)
        edge=set(l[0])|set(l[-1])|set(l[:,0])|set(l[:,-1]); keep=np.zeros_like(bg)
        for i in range(1,n):
            hole=(k=='P08' and st[i,4]>400) or (k!='P07' and k!='P10' and st[i,4]>150 and st[i,1]<75) or (k in('P01','P05') and st[i,0]<90 and st[i,4]>150)
            if i in edge or hole: keep[l==i]=255
        mask[1:-1,1:-1]=keep
    a=255-mask[1:-1,1:-1]
    n,l,s,_=cv2.connectedComponentsWithStats((a>0).astype(np.uint8)); 
    a=np.where(l==1+np.argmax(s[1:,4]),255,0).astype(np.uint8)
    a=cv2.medianBlur(a,7); a=cv2.erode(a,np.ones((3,3),np.uint8),iterations=3 if k=='P07' else 1); a=cv2.GaussianBlur(a,(3,3),0)
    ys,xs=np.where(a>128); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    cv2.imwrite(f'{out}/{k}.png',np.dstack([im,a])[y0:y1,x0:x1]); print(k,(x1-x0,y1-y0))
