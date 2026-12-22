from rembg import remove,new_session
from PIL import Image,ImageFilter
import glob
A='/home/claude/kidkuiecon-tech/lifeat15love/episodes/ATHLETE-01-rybakina/assets/'
s=new_session('isnet-general-use')
for n in ('01','02','04','05','07','08','11','12'):
    f=glob.glob(A+n+'*')[0]; im=Image.open(f).convert('RGB')
    o=remove(im,session=s,post_process_mask=False); o.save(f'cut{n}.png')
W=Image.new('RGB',(2000,1100),(230,120,60))
for i,n in enumerate(('01','02','04','05','07','08','11','12')):
    o=Image.open(f'cut{n}.png'); o.thumbnail((490,540)); W.paste(o,((i%4)*500,(i//4)*550),o)
W.save('cuts.jpg')
