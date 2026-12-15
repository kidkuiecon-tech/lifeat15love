"""Prepare product pack images: flatten on white, trim, and for packs that show
athlete photos, keep only crops of the pack (logo / model name / string sample) so
no real person's face is reused. Usage: python3 prep_products.py RAW_DIR OUT_DIR"""
import sys, glob, os
from PIL import Image, ImageChops
raw, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
# crops as fractions (x0,y0,x1,y1); several crops are stacked vertically
FACE_CROPS = {
 '01': [(0.08,0.02,0.92,0.40),(0.08,0.42,0.42,0.82)],
 '06': [(0.03,0.0,0.97,0.27),(0.03,0.27,0.645,0.39),(0.03,0.56,0.62,0.86)],
 '07': [(0.03,0.0,0.97,0.27),(0.03,0.27,0.645,0.39),(0.03,0.56,0.62,0.86)],
 '28': [(0.10,0.26,0.54,0.43),(0.55,0.455,0.95,0.525)],
 '29': [(0.0,0.17,0.46,0.37),(0.53,0.33,0.98,0.76)],
 '30': [(0.03,0.0,0.97,0.27),(0.03,0.27,0.60,0.40),(0.03,0.56,0.55,0.86)],
}
CENTERED = {k: FACE_CROPS.pop(k) for k in ('28','29')}
def flat(im):
    im = im.convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); return bg.convert('RGB')
def trim(im, pad=12):
    bg = Image.new('RGB', im.size, im.getpixel((2,2)))
    diff = ImageChops.difference(im, bg).convert('L').point(lambda v: 255 if v > 18 else 0)
    bb = diff.getbbox()
    if not bb: return im
    x0,y0,x1,y1 = bb
    return im.crop((max(0,x0-pad),max(0,y0-pad),min(im.width,x1+pad),min(im.height,y1+pad)))
for f in sorted(glob.glob(os.path.join(raw,'*.bin'))):
    name = os.path.basename(f)[:-4]; idx = name[:2]
    im = flat(Image.open(f))
    if idx in CENTERED:
        parts = [im.crop((int(a*im.width),int(b*im.height),int(c*im.width),int(d*im.height))) for a,b,c,d in CENTERED[idx]]
        W = max(p.width for p in parts); H = sum(p.height for p in parts) + 24*(len(parts)-1)
        can = Image.new('RGB',(W,H),'white'); y = 0
        for p in parts: can.paste(p,((W-p.width)//2,y)); y += p.height+24
        im = can
    elif idx in FACE_CROPS:
        parts = [im.crop((int(a*im.width),int(b*im.height),int(c*im.width),int(d*im.height))) for a,b,c,d in FACE_CROPS[idx]]
        # keep each crop at its original x position; stack downwards, closing gaps
        boxes = [(int(a*im.width),int(b*im.height)) for a,b,c,d in FACE_CROPS[idx]]
        x0 = min(b[0] for b in boxes); W = max(b[0]+p.width for b,p in zip(boxes,parts)) - x0
        ys = []; y = 0; prev_end = None
        for (bx,by),p in zip(boxes,parts):
            if prev_end is not None: y += 0 if abs(by-prev_end) < 0.02*im.height else 18
            ys.append(y); y += p.height; prev_end = by+p.height
        can = Image.new('RGB',(W,y),'white')
        for (bx,by),p,yy in zip(boxes,parts,ys): can.paste(p,(bx-x0,yy))
        im = can
    else:
        im = trim(im)
    im.thumbnail((900,900))
    im.save(os.path.join(out, name+'.jpg'), quality=90)
    print(name, im.size)
