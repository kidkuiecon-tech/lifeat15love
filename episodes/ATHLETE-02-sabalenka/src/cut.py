from rembg import remove,new_session
from PIL import Image
import glob,cv2,numpy as np
A='/home/claude/lifeat15love/episodes/ATHLETE-02-sabalenka/assets/'
s=new_session('isnet-general-use');L=['01','02','03','04','05','06','07','08','09','10','11','14','16']
for n in L:
    im=Image.open(glob.glob(A+n+'*')[0]).convert('RGB');o=cv2.cvtColor(np.array(remove(im,session=s)),cv2.COLOR_RGBA2BGRA)
    a=np.clip((o[...,3].astype(np.float32)-90)/145,0,1);k,l,st,_=cv2.connectedComponentsWithStats((a>.3).astype(np.uint8))
    m=cv2.dilate((l==1+np.argmax(st[1:,4])).astype(np.uint8),np.ones((5,5)));o[...,3]=(a*m*255).astype(np.uint8);cv2.imwrite(f'web/c{n}.png',o)
W=Image.new('RGB',(2100,1200),(40,200,220))
for i,n in enumerate(L):
    o=Image.open(f'web/c{n}.png');o.thumbnail((290,590));W.paste(o,((i%7)*300,(i//7)*600),o)
W.save('cuts.jpg')
