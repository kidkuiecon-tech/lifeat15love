import numpy as np,json,glob,subprocess,scipy.io.wavfile as w
from scipy.signal import butter,sosfilt
R=48000;B=60/94;BAR=4*B;N=150*R
_,m=w.read('mus.wav');m=m.astype(float)/32768;_,vo=w.read('vo.wav');vo=vo.astype(float)
arr=[12,13,0,1,4,5,6,7,0,1,2,3,4,5,6,7,11,8,9,10,9,11,12,13,14,12,13,14,15,0,1,2,3,4,5,6,7,11,14,15,16,17,12,13,15,16,17,18,19,17,4,5,6,7,10,16,17,19,20,21]
mus=np.zeros((N+R*4,2));off=-.008;F=int(.012*R)
for i,s in enumerate(arr):
    n=int(round((i+1)*BAR*R))-int(round(i*BAR*R));a=int(round((s*BAR+off)*R))-F;y=np.zeros((n+2*F,2));src=np.arange(n+2*F)+a;ok=(src>=0)&(src<len(m));y[ok]=m[src[ok]]
    r=np.linspace(0,1,2*F)[:,None];y[:2*F]*=np.sqrt(r);y[-2*F:]*=np.sqrt(1-r)
    if s in(12,13,14):y*=1.9           # the piano section sits ~10 dB under the groove
    p=int(round(i*BAR*R))-F;q=max(0,-p);mus[p+q:p+len(y)]+=y[q:]
mus=mus[:N]
# duck: voice envelope, keep a pocket in the speech band
env=np.abs(vo[:N]);k=int(.02*R);e=np.sqrt(np.convolve(env**2,np.ones(k)/k,'same'));act=(e>.02).astype(float)
def smooth(x,up,dn):
    h=480;z=x[:len(x)//h*h].reshape(-1,h).max(1);o=np.zeros(len(z));c=0
    for i,v in enumerate(z):c+=(v-c)*(1-np.exp(-.01/(up if v>c else dn)));o[i]=c
    return np.interp(np.arange(len(x)),np.arange(len(o))*h,o)
g=smooth(act,.06,.35)
mid=sosfilt(butter(2,[500,4000],'band',fs=R,output='sos'),mus,axis=0)
mus=(mus-mid*.45*g[:,None])*(1-.87*g[:,None])
SF=glob.glob('/root/.claude/skills/synced/*/sound-effects/sfx')[0]
def ld(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32);return x/np.abs(x).max()
who,pop,imp=[ld(f'{SF}/kit/{k}.ogg') for k in('whoosh','pop','impact')]
rng=np.random.default_rng(5);t=np.arange(int(.22*R))/R
bn=np.sin(2*np.pi*(95*t+5*(1-np.exp(-t/.02))))*np.exp(-t/.05)+.35*sosfilt(butter(2,[500,2600],'band',fs=R,output='sos'),rng.normal(size=len(t)))*np.exp(-t/.008);bn/=np.abs(bn).max()
t2=np.arange(int(.12*R))/R;sq=np.sin(2*np.pi*(1500*t2+2600*t2**2))*np.sin(np.pi*t2/.12)**2  # sneaker squeak
fx=np.zeros(N+R*2)
def put(x,at,g):
    i=int(at*R)
    if 0<=i<N:fx[i:i+len(x)]+=x*g
C=json.load(open('cues.json'))
for i,s in enumerate(C):s['end']=(C[i+1]['t']-(.5 if C[i+1]['w']=='legs' else 0)) if i+1<len(C) else 149
for s in C:
    if s['w']=='legs':
        put(imp,s['t']-.42,.40);put(sq,s['t']-.40,.05);put(bn,s['t']-.2,.6);put(who,s['t']-.05-np.argmax(np.abs(who))/R+.15,.34)
    if s['w']=='smash':put(who,s['t']-np.argmax(np.abs(who))/R,.28);put(imp,s['t'],.38)
    last=-9
    for at,f in sorted(s['an']):
        if at<.05 or at-last<.12:continue
        if f=='pop':put(pop,at,.13);last=at
        if f=='stamp' and s['w']!='fade':put(imp,at+.1,.2);last=at
    for a,z in s['db']:
        z=min(z,s['end'])
        for k in range(int(np.ceil(a/B-1e-6)),int(z/B)+1):
            if k*B<z:put(bn,k*B,.34 if s['t']<1 else .22)
w.write('bed.wav',R,(mus*.45+fx[:N,None]*.45*(1-.5*g[:,None])).astype(np.float32));w.write('vo2.wav',R,vo[:N].astype(np.float32))
