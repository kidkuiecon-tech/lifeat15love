from rembg import remove,new_session
from PIL import Image
import cv2,numpy as np
s=new_session('isnet-general-use')
for n,box in (('u1',None),('u3a',(150,30,392,415)),('u3b',(366,30,620,415)),('u4',None),('u5',None)):
    im=Image.open(f'web/{n[:2]}.jpg').convert('RGB')
    if box: im=im.crop(box)
    im=im.resize((im.width*2,im.height*2),Image.LANCZOS)
    o=np.array(remove(im,session=s));a=np.clip((o[...,3].astype(np.float32)-90)/145,0,1);o[...,3]=(a*255).astype(np.uint8)
    cv2.imwrite(f'web/c{n}.png',cv2.cvtColor(o,cv2.COLOR_RGBA2BGRA))
W=Image.new('RGB',(2500,900),(20,120,95));x=0
for n in('u1','u3a','u3b','u4','u5'):
    o=Image.open(f'web/c{n}.png');o.thumbnail((500,880));W.paste(o,(x,0),o);x+=500
W.save('cutu.jpg')
