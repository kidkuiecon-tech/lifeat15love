"""Draft 2: splice the two added lines into the approved draft-1 take (nothing else is re-voiced)."""
import json,os,subprocess
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
d=json.load(open(R+'vo/raw_align.json')); old={c[0]:c[1] for c in d['cues']}
if not os.path.exists(R+'vo/raw.wav'): subprocess.run(['ffmpeg','-v','error','-y','-i',R+'vo/vo_raw.mp3','-ar','48000','-ac','1',R+'vo/raw.wav'],check=True)
new={'n11':6.43,'n12':8.80,'m51':12.51,'m52':15.90,'m53':17.41}
N,O,M='vo/d2_raw.mp3','vo/raw.wav','vo/d3_raw.mp3'
fuel={'f1':.14,'f2':1.59,'f3':4.19,'f4':6.57,'f5':8.46,'f6':10.60,'f7':14.02,'f8':16.95,'f9':20.18,'f10':23.20}   # draft 3: Luxilon Fuel
Q=old['q1']-.08
seg=[(O,0,75.62),(N,6.33,12.22),(O,75.62,85.56),(N,12.42,18.60),(O,85.56,131.787)]
f='';off=0;cue={};sil=[];lab=''
import re
def sl(F):
  r=subprocess.run(['ffmpeg','-i',R+F,'-af','silencedetect=n=-38dB:d=0.12','-f','null','-'],capture_output=True,text=True).stderr
  return list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)],[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]))
SI={N:sl(N),M:sl(M),O:d['sil']}; CU={N:new,M:fuel,O:{k:v for k,v in old.items() if k not in new}}; IX={O:0,N:1,M:2}
for i,(s,a,b) in enumerate(seg):
    g='volume=-0.5dB,' if s!=O else ''
    f+=f"[{IX[s]}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,{g}aresample=48000,afade=t=in:d=0.01,afade=t=out:st={b-a-.01:.3f}:d=0.01[s{i}];";lab+=f'[s{i}]'
    for k,t in CU[s].items():
        if a<=t<b: cue[k]=t-a+off
    sil+=[[max(p,a)-a+off,min(q,b)-a+off] for p,q in SI[s] if q>a and p<b]
    off+=b-a
subprocess.run(['ffmpeg','-v','error','-y','-i',R+O,'-i',R+N,'-i',R+M,'-filter_complex',f+f'{lab}concat=n={len(seg)}:v=0:a=1[a]','-map','[a]','-ac','1','-ar','48000',R+'vo/raw_d2.wav'],check=True)
P=[l.rstrip('\n').split('\t') for l in open(R+'src/phrases.tsv') if l.strip()]
json.dump({'cues':[[p[0],cue[p[0]],p[2]] for p in P],'sil':sorted(sil)},open(R+'vo/raw_align_d2.json','w'),ensure_ascii=False)
print(round(off,3))
