import json,subprocess,numpy as np
R=1.09
# name, old-time a,b (used by the picture cues), source, new a,b, gap before
P=[('a',0.02,2.98,'v',0.02,2.98,.2),
('b',3.12,6.4,'v',3.12,6.4,.25),('b_',6.5,9.05,'v',6.5,9.96,.05),
('c',9.33,12.12,'v',10.24,12.12,.35),('c2',12.2,16.45,'v',12.2,16.45,.15),
('d',16.8,23.15,'v',16.8,23.15,.35),
('N1',100,104.2,'y',0.1,4.62,.4),
('e1',23.45,25.52,'v',23.45,25.52,.3),('e2',25.65,30.95,'v',25.65,30.95,.12),
('f1',31.12,32.82,'v',31.12,32.82,.9),('f2',32.88,37.5,'v',32.88,37.5,.06),('N2',104.36,107.28,'y',4.82,8.09,.15),
('N3',107.55,111.55,'y',8.47,12.69,.35),('N4',111.82,114.77,'y',13.03,16.12,.15),('N4_',114.79,116.22,'y',16.12,17.70,.0),
('N5',116.52,119.5,'n',30.14,33.08,.4),('N5_',119.52,121.25,'n',33.14,35.02,.0),
('h1',41.32,44.18,'v',41.32,44.18,.45),('h2',44.22,46.36,'v',44.22,46.36,.12),('h3',46.46,54.34,'v',46.46,54.34,.12),
('i',54.53,61.12,'v',54.53,61.12,.4),('j',61.4,64.55,'v',61.4,64.55,.35),('k',64.7,67.64,'v',64.7,67.64,.15),('l',67.7,72.05,'v',67.7,72.05,.05)]
SRC=dict(v='vo2.mp3',y='yr.mp3',n='br.mp3')
S=[];t=0
for n,a,b,s,x,y,g in P:
    t+=g; d=(y-x)/R; S.append((a,b,round(t,3),n.rstrip('_') if not n.endswith('_') else n,round(t+d,3))); t+=d
DUR=round((t+.75)*30)/30
def T(x):
    for a,b,s,n,e in S:
        if a<=x<=b: return round(s+(x-a)*(e-s)/(b-a),3)
    raise ValueError(x)
caps=[(0.02,1.4,'“I’m not Sharapova!”'),(1.5,2.9,'“I’m Sabalenka!”'),(3.12,6.3,'นี่คือคำที่ Aryna Sabalenka|สวนกลับไปตอนเด็ก'),(6.5,9.0,'เมื่อมีคนบอกว่า|เธอคือ Sharapova คนต่อไป'),
(9.36,12.1,'ถ้า Rybakina คือ Ice Queen'),(12.22,14.4,'เธอคนนี้ก็คือ The Tigress'),(14.5,16.42,'แม่เสือสาวแห่งวงการเทนนิส'),
(16.84,19.7,'รอยสักเสือบนแขนซ้าย|ไม่ได้มีไว้แค่เท่'),(19.82,23.12,'แต่เตือนให้เธอดุดัน|สู้ทุกแต้ม และไม่ยอมแพ้'),(100.05,104.1,'ปี 2018 เธอคว้าแชมป์ WTA|ครั้งแรกที่ New Haven'),
(23.5,25.5,'แต่แม่เสือก็เคยเกือบถอดใจ'),(25.68,29.5,'ปี 2022 เธอเสิร์ฟ|ดับเบิลฟอลต์ถึง 428 ครั้ง'),(29.55,30.94,'จนเคยคิดจะเลิกเล่น'),(31.14,32.8,'แต่เธอเลือกรื้อลูกเสิร์ฟใหม่'),
(32.9,34.92,'แล้วปีถัดมา ก็ล้ม Rybakina'),(34.96,37.48,'คว้าแกรนด์สแลมแรก|ที่ Australian Open'),(104.4,107.25,'แถมปีเดียวกัน|ยังขึ้นเป็นมือหนึ่งของโลกครั้งแรก'),
(107.58,111.5,'ปี 2024 กวาดทั้ง|Australian Open และ US Open'),(111.85,114.75,'ปี 2025 ป้องกันแชมป์ US Open'),(114.8,116.2,'รวมเป็น 4 แกรนด์สแลม'),(116.55,119.45,'ปี 2026 เข้าชิง|อีก 2 แกรนด์สแลม'),(119.55,121.22,'แต่แพ้ Rybakina ทั้งคู่'),
(41.36,44.14,'พอออกนอกสนาม|แม่เสือคนนี้ขี้เล่นสุด ๆ'),(44.26,46.34,'เคยขอโทษ Wilson ที่ทำไม้พัง'),(46.5,49.45,'พอแพ้นัดชิง|Australian Open ปี 2025'),(49.52,52.02,'ก็ยังแซวทีมว่า|“เกลียดพวกคุณจริง ๆ”'),(52.1,54.32,'ก่อนจะขอบคุณ|และบอกรักทุกคน'),
(54.56,57.38,'พลังของ Sabalenka|ไม่ได้อยู่แค่ที่ลูกหวด'),(57.45,58.97,'แต่อยู่ที่กล้าเป็นตัวเอง'),(59.03,61.1,'กล้าพลาด|และกล้าลุกขึ้นมาใหม่'),(61.45,63.42,'Ice Queen หรือ The Tigress'),(63.5,64.53,'คุณอยู่ทีมไหนคะ'),
(64.74,67.6,'แล้วช่วยบอกเราหน่อยนะคะ|ว่าอยากรู้ประวัติใครต่อ'),(67.74,69.0,'และถ้าชอบคอนเทนต์นี้'),(69.05,72.0,'อย่าลืมกดไลก์ กดแชร์|และกดติดตามกันด้วยนะคะ')]
C=[(T(a),T(b),x) for a,b,x in caps]
assert all(C[i][1]<=C[i+1][0]+.001 for i in range(len(C)-1))
d=dict(caps=C,dur=DUR,R=R,segs=S)
if __name__=='__main__':
    json.dump(d,open('tl.json','w'),ensure_ascii=False)
    open('web/tl.js','w').write('window.TL='+json.dumps(d,ensure_ascii=False))
    ts=lambda s:'%02d:%02d:%02d,%03d'%(s//3600,s%3600//60,int(s%60),round(s%1*1000)%1000)
    open('ATHLETE02_subtitles_th.srt','w').write('\n'.join(f"{i+1}\n{ts(a)} --> {ts(b)}\n{x.replace('|',chr(10))}\n" for i,(a,b,x) in enumerate(C)))
    from scipy.signal import firwin2,fftconvolve
    SR=48000; mix=np.zeros(int(DUR*SR))
    rd=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ac','1','-ar','48000','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
    B=np.geomspace(140,9000,22);F=np.sqrt(B[:-1]*B[1:])
    def ltas(x):
        P=[np.abs(np.fft.rfft(x[i:i+4096]*np.hanning(4096)))**2 for i in range(0,len(x)-4096,2048) if np.sqrt((x[i:i+4096]**2).mean())>.012];P=np.mean(P,0);f=np.fft.rfftfreq(4096,1/SR)
        z=np.array([10*np.log10(P[(f>=a)&(f<c)].mean()+1e-12) for a,c in zip(B[:-1],B[1:])]);return z-z.mean()
    au={k:rd(f) for k,f in SRC.items()}; ref=ltas(au['v'])
    def match(x):   # tune the added lines to the approved main voice (tone only, pitch untouched)
        g=np.clip(ref-ltas(x),-6,6); g=np.convolve(np.pad(g,1,'edge'),[.25,.5,.25],'valid')
        h=firwin2(2049,np.r_[0,F,24000],10**(np.r_[g[0],g,g[-1]]/20),fs=SR); return fftconvolve(x,h,'same')
    au['y']=match(au['y']); n5=au['n'][int(30*SR):int(35.2*SR)]; au['n'][int(30*SR):int(35.2*SR)]=match(n5)
    for (n,a,b,s,x,y,g),(_,_,t0,_,t1) in zip(P,S):
        seg=au[s][int(x*SR):int(y*SR)]
        if n=='b_':   # close the breath before "คนต่อไป"; split the freed time before and after the sentence
            p,q=[au[s][int(u*SR):int(v*SR)].copy() for u,v in((6.5,8.93),(9.385,10.21))]; k=int(.02*SR)
            p[-k:]*=np.linspace(1,0,k); q[:k]*=np.linspace(0,1,k)
            seg=np.concatenate([np.zeros(int(.08*SR)),p,np.zeros(int(.02*SR)),q])
        raw=seg.astype(np.float32).tobytes()
        z=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','1','-i','-','-af',f'atempo={R}','-f','f32le','-'],input=raw,capture_output=True,check=True).stdout,np.float32).copy()
        act=z[np.abs(z)>.02]; z*=.13/np.sqrt((act**2).mean()); f=int(.01*SR); z[:f]*=np.linspace(0,1,f); z[-f:]*=np.linspace(1,0,f)
        i=int(t0*SR); mix[i:i+len(z)]+=z[:len(mix)-i]
    import scipy.io.wavfile as w; w.write('vo_tl.wav',SR,np.clip(mix,-1,1).astype(np.float32))
    print(DUR,[(n,s) for a,b,s,n,e in S])
