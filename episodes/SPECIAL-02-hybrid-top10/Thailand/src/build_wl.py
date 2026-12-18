"""Build vo_wl/vo_th.wav (main take + feel lines, tempo 1.04) and src/timeline.js from raw-take cue times."""
import soundfile as sf, numpy as np, json, subprocess, os
EP=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEMPO=1.04; OFF=0.4
main,sr=sf.read('/tmp/wl48.wav'); feel,_=sf.read('/tmp/feel48.wav')
def fade(x,n=480):
    x=x.copy(); x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n); return x
def rms(x): x=x[np.abs(x)>.01]; return np.sqrt(np.mean(x**2))
gain=rms(main[int(17*sr):int(30*sr)])/rms(feel)
# (name, source, raw start, raw end, gap before)
SEG=[('hook','m',0,9.20,0),('g1','m',12.95,17.30,.5),
 ('p01','m',17.30,20.40,.6),('f01','f',2.70,5.80,.25),
 ('p02','m',25.10,29.65,.6),('f02','f',5.90,8.75,.25),
 ('p03','m',29.75,32.95,.6),('f03','f',8.95,11.95,.25),
 ('g2','m',35.30,39.55,.8),('fgB','f',12.00,16.05,.25),
 ('p04','m',41.84,45.75,.6),('f04','f',16.10,18.55,.25),
 ('p05','m',45.78,51.60,.6),('f05','f',18.65,22.35,.25),
 ('p06','m',51.80,56.50,.6),('f06','f',22.45,25.10,.25),
 ('p07','m',61.40,66.40,2.0),('f07','f',25.15,27.65,.25),
 ('p08','m',66.45,70.85,.6),('f08','f',27.75,31.00,.25),
 ('p09','m',70.90,77.10,.6),('f09','f',31.10,34.90,.25),
 ('p10','m',77.15,84.00,.6),('f10','f',35.00,38.80,.25),
 ('close','m',84.00,92.30,.9)]
out=[];t=0;M={}
for n,src,a,b,g in SEG:
    out.append(np.zeros(int(g*sr))); t+=g
    x=(main if src=='m' else feel)[int(a*sr):int(b*sr)]
    if src=='f': x=x*gain
    x=fade(x); M[n]=(t,a); out.append(x); t+=len(x)/sr; M[n]=(M[n][0],a,t)
sf.write('/tmp/wl_pre.wav',np.concatenate(out),sr)
subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-i','/tmp/wl_pre.wav','-af',f'atempo={TEMPO}','-ar','48000',os.path.join(EP,'vo_wl','vo_th.wav')],check=True)
total=t/TEMPO
def T(n,raw=None):  # map raw time inside segment n (or its start) to final vo time
    s,a,e=M[n]; return round(((s if raw is None else s+raw-a))/TEMPO,2)
def E(n): return round(M[n][2]/TEMPO,2)
VO_END=round(total,2); END=round(VO_END+2.6,2)
shots=[
 dict(a=-0.4,b=T('g1')-0.2,k='intro',M=T('hook',6.0),C=T('hook',7.5)),
 dict(a=T('g1')-0.2,b=T('p01')-0.15,k='groupA'),
 dict(a=T('p01')-0.15,b=T('p02')-0.15,k='pair',p=0,M=T('p01',18.91),C=0,H=T('f01')),
 dict(a=T('p02')-0.15,b=T('p03')-0.15,k='pair',p=1,M=T('p02',28.55),C=0,H=T('f02')),
 dict(a=T('p03')-0.15,b=T('g2')-0.2,k='pair',p=2,M=T('p03',31.97),C=0,H=T('f03')),
 dict(a=T('g2')-0.2,b=T('p04')-0.15,k='groupB',chip=T('fgB')),
 dict(a=T('p04')-0.15,b=T('p05')-0.15,k='pair',p=3,M=0,C=T('p04',42.90),H=T('f04')),
 dict(a=T('p05')-0.15,b=T('p06')-0.15,k='pair',p=4,M=0,C=T('p05',47.05),H=T('f05')),
 dict(a=T('p06')-0.15,b=E('f06')+0.1,k='pair',p=5,M=0,C=T('p06',52.71),H=T('f06')),
 dict(a=E('f06')+0.1,b=T('p07')-0.15,k='broll',clip='B03',tag='สูตร 07–09',big='โพลี × โพลี',big2='ทั้งสองแนว'),
 dict(a=T('p07')-0.15,b=T('p08')-0.15,k='pair',p=6,M=T('p07',62.27),C=T('p07',64.51),H=T('f07')),
 dict(a=T('p08')-0.15,b=T('p09')-0.15,k='pair',p=7,M=T('p08',67.78),C=T('p08',69.46),H=T('f08')),
 dict(a=T('p09')-0.15,b=T('p10')-0.15,k='pair',p=8,M=0,C=T('p09',74.49),H=T('f09')),
 dict(a=T('p10')-0.15,b=T('close')-0.2,k='pair',p=9,M=T('p10',81.28),C=T('p10',82.54),H=T('f10')),
]
mid=round((T('close')-0.2+END)/2,2)
shots+= [dict(a=T('close')-0.2,b=mid,k='summary',page=0,ask=T('close',86.26)),dict(a=mid,b=END,k='summary',page=1,cta=mid+0.1)]
S=[ # (segment, raw start, raw end or None=segment end, th, en)
 ('hook',0,4.26,'ถ้ามีเอ็นแค่สองแบรนด์ Wilson กับ Luxilon|จะจับคู่ได้กี่แบบ?','With only two brands, Wilson and Luxilon, how many pairs can you make?'),
 ('hook',4.28,5.98,'วันนี้มีสิบสูตรค่ะ','Here are ten recipes.'),
 ('hook',6.0,9.1,'สีเขียวคือเส้นตั้ง|สีฟ้าคือเส้นนอนนะคะ','Green shows the mains, blue shows the crosses.'),
 ('g1',12.95,None,'สามคู่แรกใช้ Wilson Synthetic Gut Power|เป็นเส้นนอนเหมือนกัน','The first three all use Wilson Synthetic Gut Power in the crosses.'),
 ('p01',17.30,None,'คู่แรก ลอง Luxilon Element|เป็นเส้นตั้ง','Pair one: Luxilon Element in the mains.'),
 ('f01',2.70,None,'นุ่มสุดในกลุ่มนี้|แต่ยังคุมลูกได้ค่ะ','The softest of this group, with control.'),
 ('p02',25.10,None,'คู่สอง ถ้าชอบเอ็นผิวขรุขระ|เปลี่ยนเส้นตั้งเป็น ALU Power Rough','Pair two: for a textured string, switch the mains to ALU Power Rough.'),
 ('f02',5.90,None,'ผิวขรุขระช่วยกัดลูก เน้นสปิน','The texture grips the ball for spin.'),
 ('p03',29.75,None,'คู่สาม ถ้าเน้นคุมลูก|ลอง 4G Soft','Pair three: for control, try 4G Soft.'),
 ('f03',8.95,None,'คุมลูกได้มากสุดในกลุ่ม|แต่แรงส่งน้อย','The most control in the group, but less power.'),
 ('g2',35.30,None,'ถ้าอยากได้ฟีลนุ่มของมัลติ|ลองเอา Wilson Sensation ไว้แนวตั้ง','For a soft multifilament feel, put Wilson Sensation in the mains.'),
 ('fgB',12.00,None,'พอมัลติอยู่เส้นตั้ง|หน้าไม้จะนุ่ม และแรงส่งดีขึ้น','With multi in the mains, the stringbed feels softer with more power.'),
 ('p04',41.84,None,'คู่สี่ จับกับ Element|สำหรับคนที่อยากเริ่มจากสัมผัสนุ่ม','Pair four: with Element, to start from a soft feel.'),
 ('f04',16.10,None,'เป็นสูตรที่นุ่มที่สุดในสิบสูตรค่ะ','The softest of all ten.'),
 ('p05',45.78,48.0,'คู่ห้า จับกับ ALU Power Rough','Pair five: with ALU Power Rough.'),
 ('p05',48.03,None,'สังเกตว่าคราวนี้|เอ็นรัฟย้ายมาอยู่เส้นนอนแล้วค่ะ','Notice the rough string has moved to the crosses.'),
 ('f05',18.65,None,'ฟีลหลักยังนุ่มจาก Sensation|ส่วนเอ็นรัฟช่วยคุม','The feel stays soft from Sensation; the rough string adds control.'),
 ('p06',51.80,53.65,'คู่หก จับกับ 4G Soft','Pair six: with 4G Soft,'),
 ('p06',53.67,None,'ถ้าอยากลองปรับฟีล|ให้คุมลูกได้เข้ามือขึ้น','to tune the feel for more control.'),
 ('f06',22.45,None,'คุมลูกได้มากขึ้น แต่ยังสบายแขน','More control, still arm-friendly.'),
 ('p07',61.40,64.0,'คู่เจ็ด ใช้ ALU Power Rough|เป็นเส้นตั้ง','Pair seven: ALU Power Rough in the mains'),
 ('p07',64.02,None,'คู่กับ Wilson Revolve|เป็นเส้นนอน','with Wilson Revolve in the crosses.'),
 ('f07',25.15,None,'เส้นตั้งผิวขรุขระ เน้นสปินค่ะ','Textured mains, built for spin.'),
 ('p08',66.45,68.9,'คู่แปด สลับให้ Revolve|เป็นเส้นตั้ง','Pair eight: Revolve switches to the mains'),
 ('p08',68.92,None,'แล้วใส่ Element เป็นเส้นนอน','with Element in the crosses.'),
 ('f08',27.75,None,'Revolve ช่วยคุมลูก|Element ช่วยให้นุ่มลง','Revolve adds control; Element softens it.'),
 ('p09',70.90,73.5,'คู่เก้า เก็บ Revolve|ไว้แนวตั้งเหมือนเดิม','Pair nine: keep Revolve in the mains,'),
 ('p09',73.52,None,'เปลี่ยนเส้นนอนเป็น 4G Soft|ลองเทียบกับคู่แปดดูค่ะ','change the cross to 4G Soft and compare with pair eight.'),
 ('f09',31.10,None,'แน่นที่สุด แรงส่งต่ำ|แต่คุมลูกได้มากกว่าคู่แปด','The firmest, low power, more control than pair eight.'),
 ('p10',77.15,79.25,'คู่สิบ ถ้าอยากได้แบบซองเดียว','Pair ten: for a single pack,'),
 ('p10',79.27,None,'ลอง Wilson Duo Control|จับ 4G Rough คู่กับ NXT Control ค่ะ','try Wilson Duo Control: 4G Rough with NXT Control.'),
 ('f10',35.00,None,'ใส่ 4G Rough เป็นเส้นตั้ง|จะได้ทั้งสปินและฟีลค่ะ','With 4G Rough in the mains you get spin and feel.'),
 ('close',84.0,86.0,'เซฟคู่ที่ชอบไว้บอกช่างได้เลย','Save your favourite to show your stringer.'),
 ('close',86.26,87.9,'แล้วเพื่อน ๆ ใช้คู่ไหนกันอยู่คะ?','Which pair are you using?'),
 ('close',88.16,90.7,'ถ้าชอบคลิปนี้|อย่าลืมกดไลก์ กดแชร์',"If you liked this clip, don't forget to like and share"),
 ('close',90.72,None,'แล้วติดตามกันด้วยนะคะ','and follow along!')]
subs=[[T(n,a), (T(n,b) if b else E(n)), th, en] for n,a,b,th,en in S]
js='// SPECIAL 02 · Wilson × Luxilon (Thailand). Generated by src/build_wl.py. VO seconds; absolute = vo + OFF.\n'
js+=f'window.OFF = {OFF};\nwindow.VO_END = {VO_END};\nwindow.END = {END};\nwindow.EP_LABEL = \'TENNIS STRINGS 101 · SPECIAL\';\n'
js+='window.SHOTS = '+json.dumps([{k:(round(v,2) if isinstance(v,float) else v) for k,v in s.items()} for s in shots],ensure_ascii=False,indent=1)+';\n'
js+='window.SUBS = '+json.dumps(subs,ensure_ascii=False,indent=1)+';\n'
open(os.path.join(EP,'src','timeline.js'),'w').write(js)
print('VO_END',VO_END,'END',END,'video',END+OFF)
