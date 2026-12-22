from rembg import remove,new_session
from PIL import Image
import cv2,numpy as np
im=Image.open('/mnt/user-data/uploads/3ce7519c-image.png').convert('RGB');print(im.size)
big=im.resize((1080,round(im.height*1080/im.width)),Image.LANCZOS)
o=np.array(remove(big,session=new_session('isnet-general-use')));a=np.clip((o[...,3].astype(np.float32)-90)/145,0,1)
H,W=a.shape;y,x=np.mgrid[0:H,0:W]
cols=np.where(a[2]>.5)[0];cx=(cols.min()+cols.max())/2;hw=(cols.max()-cols.min())/2+30
arc=26*(np.abs(x-cx)/hw)**2.2  # soften the photo's cropped hairline into a curve
a*=np.where((y<60)&(np.abs(x-cx)<hw+40),np.clip((y-arc)/4,0,1),1)
o[...,3]=(a*255).astype(np.uint8);cv2.imwrite('web/covcut.png',cv2.cvtColor(o,cv2.COLOR_RGBA2BGRA));big.save('web/covfull.jpg',quality=96);print(big.size,cx,hw)
