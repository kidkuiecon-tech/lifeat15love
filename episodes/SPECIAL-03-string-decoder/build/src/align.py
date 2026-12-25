"""Align the narration phrases to the recorded VO (faster-whisper word times + character matching), snapped to silences."""
import json,sys,re,difflib,subprocess
from faster_whisper import WhisperModel
wav,out=sys.argv[1:3]
P=[l.rstrip('\n').split('\t') for l in open(__import__('os').path.join(__import__('os').path.dirname(__file__),'phrases.tsv')) if l.strip()]
norm=lambda s:re.sub(r'[\s,?\.]','',s)
import numpy as np
pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',wav,'-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=2)
class W: pass
segs=[]
for a,b in [(0,55.2),(55.2,103.2),(103.2,117.5),(117.5,999)]:   # chunked at silences so the recogniser never loops
    for s in m.transcribe(pcm[int(a*16000):int(b*16000)],language='th',word_timestamps=True,beam_size=5,condition_on_previous_text=False,initial_prompt='เอ็นเทนนิส โพลี มัลติฟิลาเมนต์ เส้นใย หน้าไม้ ผิวลื่น ปะทะ')[0]:
        x=W(); x.start=s.start+a; x.end=s.end+a; x.text=s.text; x.words=[]
        for w in s.words:
            y=W(); y.start=w.start+a; y.end=w.end+a; y.word=w.word; x.words.append(y)
        segs.append(x)
chars=[];times=[]
for s in segs:
    print(f'{s.start:.2f}-{s.end:.2f} {s.text}')
    for w in s.words:
        t=norm(w.word); n=max(1,len(t))
        for i,c in enumerate(t): chars.append(c); times.append(w.start+(w.end-w.start)*i/n)
ref=''.join(norm(p[1]) for p in P)
sm=difflib.SequenceMatcher(None,ref,''.join(chars),autojunk=False)
mp={}
for a,b,n in sm.get_matching_blocks():
    for i in range(n): mp[a+i]=times[b+i]
ks=sorted(mp); import numpy as np
f=lambda i: float(np.interp(i,ks,[mp[k] for k in ks]))
r=subprocess.run(['ffmpeg','-i',wav,'-af','silencedetect=n=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
sil=list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)],[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]))
res=[];k=0
for p in P:
    a=f(k); k+=len(norm(p[1])); res.append([p[0],a,p[2]])
for x in res:
    c=[e for s,e in sil if abs(e-x[1])<.45]
    x.append(bool(c)); 
    if c: x[1]=min(c,key=lambda e:abs(e-x[1]))
json.dump({'cues':res,'sil':sil},open(out,'w'),ensure_ascii=False,indent=0)
for x in res: print(x[0],round(x[1],2),'snap' if x[3] else '-----',x[2])
