"""Raw VO -> paced VO (scene breaths added, no speed change) + timeline.js + Thai SRT"""
import json,subprocess
import os;R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
d=json.load(open(R+'vo/raw_align_d2.json')); cues=d['cues']; sil=d['sil']
LEAD,TAIL=.30,2.0
END=max(c[1] for c in cues)+1.18
gaps={'p1':.42,'s1':.42,'n1':.42,'m1':.42,'y1':.42,'n11':.2,'m51':.15,'q1':.42,'c1':.5,'c4':.25}
raw={c[0]:c[1] for c in cues}; raw['h1']=0.0
cuts=[]; off=LEAD; T={}; parts=[(0,None,LEAD)]
for c in cues:
    if c[0] in gaps:
        cut=raw[c[0]]-.05; parts[-1]=(parts[-1][0],cut,parts[-1][2]); off+=gaps[c[0]]; parts.append((cut,None,gaps[c[0]]))
    T[c[0]]=raw[c[0]]+off
parts[-1]=(parts[-1][0],END,parts[-1][2])
f='';lab=''
for i,(a,b,g) in enumerate(parts):
    n=b-a
    f+=f'[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={n-.012:.3f}:d=0.012,adelay={int(g*1000)}[p{i}];'; lab+=f'[p{i}]'
total=round((END+off+TAIL)*30)/30
f+=f'{lab}concat=n={len(parts)}:v=0:a=1,apad=whole_dur={total:.3f},loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000,atrim=0:{total:.3f}[a]'
subprocess.run(['ffmpeg','-v','error','-y','-i',R+'vo/raw_d2.wav','-filter_complex',f,'-map','[a]','-ac','2',R+'vo/vo_final.wav'],check=True)
def tr(x):   # raw -> final time
    o=0
    for a,b,g in parts:
        o+=g
        if x<=b: return x+o
    return x+o
subs=[]
for i,c in enumerate(cues):
    a=T[c[0]]; nxt=raw[cues[i+1][0]] if i+1<len(cues) else END
    e=[s for s,q in sil if nxt-.7<s<nxt+.02]
    b=tr(e[-1]-.0)+.12 if e else tr(nxt-.06)
    if i+1<len(cues): b=min(b,T[cues[i+1][0]]-.02)
    subs.append([round(a,3),round(b,3),c[2]])
open(R+'src/timeline.js','w').write('window.TOTAL=%s;\nwindow.C=%s;\nwindow.SUBS=%s;\n'%(total,json.dumps({k:round(v,3) for k,v in T.items()}),json.dumps(subs,ensure_ascii=False)))
ts=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t%3600//60,t%60,round(t%1*1000)%1000)
open(R+'out/SP03_subtitles_th.srt','w').write(''.join(f'{i}\n{ts(a)} --> {ts(b)}\n{s.replace("|",chr(10))}\n\n' for i,(a,b,s) in enumerate(subs,1)))
print(total,len(subs),min(b-a for a,b,_ in subs))
