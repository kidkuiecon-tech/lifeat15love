import numpy as np,json,glob,subprocess,scipy.io.wavfile as w
from scipy.signal import butter,sosfilt
W=json.load(open('tl.json'));R=48000;D=W['dur'];N=int(D*R);S=glob.glob('/root/.claude/skills/synced/*/sound-effects/sfx')[0]
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).copy()
rng=np.random.default_rng(4)
def hit():   # original synthesized racquet-on-ball sound
    t=np.arange(int(.22*R))/R
    b=sosfilt(butter(2,[700,3800],'band',fs=R,output='sos'),rng.normal(size=len(t)))*np.exp(-t/.010)*.9
    m=sum(a*np.sin(2*np.pi*f*t)*np.exp(-t/d) for a,f,d in((.9,205,.045),(.6,410,.03),(.35,980,.016),(.2,1650,.01)))
    x=(b+m)*np.minimum(1,t/.0008);x/=abs(x).max();return np.stack([x,x],1)
norm=lambda x:x/np.abs(x).max()
who,pop,imp=[norm(load(f'{S}/kit/{k}.ogg')) for k in('whoosh','pop','impact')];tick=norm(load(sorted(glob.glob(S+'/tick/*'))[0]))
fx=np.zeros((N,2),np.float32)
def put(x,t,g):
    i=int(t*R)
    if 0<=i<N: n=min(len(x),N-i);fx[i:i+n]+=x[:n]*g
for s in json.load(open('cues.json')):
    if s['w']=='bounce': put(hit(),s['t'],.62)
    if s['w']=='slant': put(who,s['t']+.27-np.argmax(np.abs(who).max(1))/R,.26);put(hit(),s['t']+.02,.34)
    last=-9
    for t,f in sorted(s['an']):
        if t<0 or t-last<.1: continue
        if f=='pop':put(pop,t,.24);last=t
        if f=='stamp':put(imp,t+.05,.42);last=t
T=lambda x:next((x+c for a,b,c in W['off'] if a<=x<b),x)
for a,b in((11.55,12.75),(15.7,16.5),(25,25.5),(29.75,30.3),(34.7,35.7)):
    k=T(a)
    while k<T(b): put(tick,k,.10);k+=.085
m=load('../life.mp3');xf=int(1.2*R);r=np.linspace(0,1,xf)[:,None]**.5
mm=np.concatenate([m[:-xf],m[-xf:]*r[::-1]+m[:xf]*r,m[xf:]])[:N]*np.minimum(1,(D-np.arange(N)/R)/.9)[:,None]
w.write('fx.wav',R,fx);w.write('mus.wav',R,mm.astype(np.float32))
