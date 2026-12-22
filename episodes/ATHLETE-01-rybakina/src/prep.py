import cv2,numpy as np,json,subprocess
# --- clean cutouts: harden soft halo fringe, keep the largest component
for n in ('01','02','05','07','08','12'):
    im=cv2.imread(f'cut{n}.png',-1); a=im[...,3].astype(np.float32)
    a=np.clip((a-90)/(235-90),0,1)
    k,l,st,_=cv2.connectedComponentsWithStats((a>.3).astype(np.uint8))
    big=1+np.argmax(st[1:,4]); m=cv2.dilate((l==big).astype(np.uint8),np.ones((5,5)))
    im[...,3]=(a*m*255).astype(np.uint8); cv2.imwrite(f'web/c{n}.png',im)
# --- timeline
segs=[('a',0,3.85,.35),('b',3.85,9.33,.35),('c1',9.33,13.41,.55),('c2',13.41,15.57,.2),('d',15.57,19.76,.55),('e',19.76,24.88,.55),('f',24.88,29.66,.55),('g',29.66,34.41,.55),('h1',34.41,37.57,.55),('h2',37.57,39.87,.15),('h3',39.87,41.74,.35),('i',41.74,45.28,.75),('i2',45.28,47.55,.15),('j',47.55,50.40,.4)]
off=[];c=0
for s in segs: c+=s[3]; off.append((s[1],s[2],c))
def T(x):
    for a,b,o in off:
        if a<=x<b: return round(x+o,3)
    return round(x+c,3)
EA=1.06;E0=round(T(50.39)+.42,3);Z=lambda x:round(E0+(x-.13)/EA,3);DUR=round((Z(8.17)+.60)*30)/30
caps=[(0,1.55,'เธอไม่จำเป็นต้องตะโกน'),(1.56,3.72,'เพื่อให้คนทั้งสนามหันมามอง'),(4.0,6.25,'นี่คือ Elena Rybakina'),(6.34,9.15,'ความนิ่งที่ทรงพลัง|ของวงการเทนนิสหญิง'),
(9.44,11.5,'นักเทนนิสตัวแทนคาซัคสถาน'),(11.52,13.36,'สูง 184 เซนติเมตร'),(13.43,15.5,'เริ่มเล่นเทนนิสตั้งแต่อายุ 5 ขวบ'),(15.65,19.68,'ปี 2019 เธอคว้าแชมป์ WTA|ครั้งแรกที่บูคาเรสต์'),
(19.85,22.72,'และในวัย 23 ปี|เธอได้แกรนด์สแลมแรก'),(22.74,24.8,'ที่ Wimbledon ปี 2022'),(24.96,27.55,'ปีถัดมา เธอเข้าชิง|Australian Open'),(27.6,29.64,'และคว้าแชมป์|Indian Wells กับ Rome'),
(29.67,32.98,'ปี 2025 คว้าแชมป์|WTA Finals'),(33.0,34.38,'โดยชนะทั้ง 5 แมตช์'),(34.5,37.54,'และปี 2026|เธอคว้าอีก 2 แกรนด์สแลม'),(37.6,39.85,'Australian Open และ US Open'),(39.9,41.68,'พร้อมปิดปีด้วยมือหนึ่งโลก'),
(41.86,43.74,'เสิร์ฟหนัก เกมบุกคม'),(43.78,45.25,'และความนิ่งที่เป็นเอกลักษณ์'),(45.35,47.5,'นี่แหละค่ะ เสน่ห์ของ Rybakina'),(47.6,48.5,'แล้วคุณล่ะคะ'),(48.52,50.36,'ชอบอะไรในเกมของเธอมากที่สุด')]
C=[(T(a),T(b),x) for a,b,x in caps]+[(E0,Z(3.1),'ช่วยบอกเราหน่อยนะคะ|ว่าอยากรู้ประวัติใครต่อ'),(Z(3.38),Z(4.72),'และถ้าชอบคอนเทนต์นี้'),(Z(4.78),Z(8.1),'อย่าลืมกดไลก์ กดแชร์|และกดติดตามกันด้วยนะคะ')]
json.dump(dict(caps=C,dur=DUR,off=off,last=c,E0=E0,z=[Z(v) for v in (3.38,5.1,5.72,6.92)]),open('tl.json','w'),ensure_ascii=False)
open('web/tl.js','w').write('window.TL='+json.dumps(dict(caps=C,dur=DUR,off=off,last=c,E0=E0,z=[Z(v) for v in (3.38,5.1,5.72,6.92)]),ensure_ascii=False))
ts=lambda s:'%02d:%02d:%02d,%03d'%(s//3600,s%3600//60,int(s%60),round(s%1*1000)%1000)
open('EP01_Rybakina_TH.srt','w').write('\n'.join(f"{i+1}\n{ts(a)} --> {ts(b)}\n{x.replace('|',chr(10))}\n" for i,(a,b,x) in enumerate(C)))
fc=''.join(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-.012:.3f}:d=0.012,adelay={int((a+o)*1000)}[s{i}];" for i,(a,b,o) in enumerate(off))
subprocess.run(['ffmpeg','-v','error','-y','-i','vo.wav','-i','end.mp3','-filter_complex',fc+f'[1:a]aresample=48000,aformat=channel_layouts=mono,atrim=0.13:8.2,asetpts=PTS-STARTPTS,afade=t=in:d=0.01,atempo={EA},adelay={int(E0*1000)}[e];'+''.join(f'[s{i}]' for i in range(len(off)))+f'[e]amix=inputs={len(off)+1}:normalize=0,apad=whole_dur={DUR},atrim=0:{DUR}[o]','-map','[o]','vo_tl.wav'])
print(DUR,E0,T(50.4))
