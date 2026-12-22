import numpy as np,json,glob,subprocess,scipy.io.wavfile as w
from scipy.signal import butter,sosfilt,fftconvolve
W=json.load(open('tl.json'));CU=json.load(open('cues.json'));R=48000;D=W['dur'];N=int(D*R);SF=glob.glob('/root/.claude/skills/synced/*/sound-effects/sfx')[0]
rng=np.random.default_rng(11);seg={n:s for a,b,s,n,e in W['segs']};seg['end']=D
def T(x):
    for a,b,s,n,e in W['segs']:
        if a-.03<=x<=b+.03:return s+(x-a)*(e-s)/(b-a)
bp=lambda x,l,h,o=2:sosfilt(butter(o,[l,h],'band',fs=R,output='sos'),x);lp=lambda x,f,o=2:sosfilt(butter(o,f,fs=R,output='sos'),x);hp=lambda x,f:sosfilt(butter(2,f,'high',fs=R,output='sos'),x)
nz=lambda n:rng.normal(size=n);ax=lambda d:np.arange(int(d*R))/R;nm=lambda x:x/np.abs(x).max()
# ---------- original drum kit / synths
def tom(f,d=.5):t=ax(d);p=2*np.pi*(f*t+f*.55*.05*(1-np.exp(-t/.05)));return nm(np.sin(p)*np.exp(-t/(d*.32))+.35*lp(nz(len(t)),1400)*np.exp(-t/.02))
def kick():t=ax(.38);p=2*np.pi*(48*t+110*.035*(1-np.exp(-t/.035)));return nm(np.tanh(1.8*np.sin(p)*np.exp(-t/.13))+.25*nz(len(t))*np.exp(-t/.003))
def clap():t=ax(.25);e=sum(np.where(t>=d,np.exp(-(t-d)/(.008 if d<.02 else .07)),0) for d in(0,.011,.022));return nm(bp(nz(len(t)),900,4200)*e)
def hat(o=.03):t=ax(.12);return nm(hp(nz(len(t)),7500)*np.exp(-t/o))
def saw(f,d):t=ax(d);return sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,14))
def bass(f,d):x=saw(f,d);t=ax(d);return nm(np.tanh(2.2*lp(x,420+0*f))*np.minimum(1,t/.004)*np.exp(-t/(d*.9))*np.minimum(1,(d-t)/.02))
def stab(fs,d=.5):t=ax(d);x=sum(saw(f*q,d) for f in fs for q in(.996,1.004));return nm(np.tanh(lp(x,1900)*.5)*np.exp(-t/.16)*np.minimum(1,t/.003))
def pluck(f,d=.4):t=ax(d);return nm((np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t/.05)+.25*np.sin(8.03*np.pi*f*t)*np.exp(-t/.02))*np.exp(-t/.12))
mus=np.zeros(N+R*3);fx=np.zeros(N+R*3)
def put(b,x,t,g):
    i=int(t*R)
    if 0<=i<N:n=min(len(x),len(b)-i);b[i:i+n]+=x[:n]*g
K,CL,H=kick(),clap(),hat();T1,T2,T3=tom(72),tom(98),tom(140,.35);B=60/132;S16=B/4
root=[41.2,41.2,49.0,55.0]
def drive(a,b,inten=1.,bassline=True):
    n=int(round((b-a)/S16))
    for k in range(n):
        t=a+k*S16;q=k%16;bar=(k//16)%4
        if q in(0,3,8,11):put(mus,K,t,.75*inten)
        if q in(4,12):put(mus,CL,t,.34*inten)
        if q in(6,7,14,15):put(mus,[T3,T2,T2,T1][[6,7,14,15].index(q)],t,.5*inten)
        if q in(2,10):put(mus,T1,t,.45*inten)
        put(mus,H,t,(.10 if q%4==2 else .05)*inten)
        if bassline and q in(0,3,6,8,11,14):put(mus,bass(root[bar]*(1 if q!=14 else 1.5),S16*1.7),t,.33*inten)
        if q==0 and bar%2==0:f=root[bar]*4;put(mus,stab([f,f*1.5,f*2]),t,.22*inten)
def play(a,b):
    sc=[329.6,415.3,493.9,554.4,659.3];pat=[0,None,2,None,4,2,None,3,None,2,0,None,2,None,1,None]
    for k in range(int(round((b-a)/S16))):
        t=a+k*S16;q=k%16;up=(k//16)%2
        if q in(0,6,8):put(mus,K,t,.5)
        if q in(4,12):put(mus,CL,t,.26)
        if q%2==0:put(mus,H,t,.06)
        if pat[q] is not None:put(mus,pluck(sc[pat[q]]*(1 if not up else 1.122)),t,.30)
        if q in(0,6,10):put(mus,bass([82.4,92.5][up],S16*1.5),t,.24)
def pad(a,b,fs,g):
    d=b-a+.5;t=ax(d);x=lp(sum(np.sin(2*np.pi*f*t+i)*(1+.3*np.sin(2*np.pi*.3*t+i)) for i,f in enumerate(fs)),1500);e=np.minimum(1,t/.5)*np.minimum(1,(d-t)/.5);put(mus,nm(x)*e,a,g)
drive(0,seg['c']-.35,1.0)
pad(seg['c']-.3,seg['c2'],[164.8,246.9,329.6,493.9],.16)                    # ice queen: stillness
drive(seg['c2']-.05,seg['e1']-.35,1.05)
pad(seg['e1']-.3,T(30.9),[41.2,61.7,65.4],.30)                              # doubt
k=seg['e1']
while k<T(27.0):put(mus,T1,k,.4);put(mus,T1,k+.22,.25);k+=.92               # heartbeat
drive(seg['f1']-.1,seg['f2']-.12,.8,False);drive(seg['f2']-.1,seg['N5']-.3,1.1)
pad(seg['N5']-.2,seg['h1']-.25,[110,164.8,196,246.9],.20)
for k in range(8):put(mus,K,seg['N5']+k*2*B/2*1.0,.35)
play(seg['h1']-.2,seg['i']-.25)
drive(seg['i']-.2,seg['k']-.25,1.1);play(seg['k']-.2,D-.75)
put(mus,K,D-.72,.9);put(mus,stab([164.8,246.9,329.6],.7),D-.72,.4)
ir=nz(int(.5*R))*np.exp(-ax(.5)/.12);mus=mus+.10*fftconvolve(mus,ir/np.sqrt((ir**2).sum()))[:len(mus)]
# ---------- effects
def load(f):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32);return nm(x)
def hit():
    t=ax(.22);b=bp(nz(len(t)),700,3800)*np.exp(-t/.010)*.9;m=sum(a*np.sin(2*np.pi*f*t)*np.exp(-t/d) for a,f,d in((1,190,.05),(.6,400,.03),(.35,980,.016),(.2,1650,.01)));return nm(b+m)
def slash():
    x=np.zeros(int(.42*R))
    for k in range(4):t=ax(.2);f=nz(len(t));y=(bp(f,2200,9000)*np.exp(-((t-.05)/.03)**2)+.5*bp(f,500,2000)*np.exp(-((t-.07)/.03)**2));i=int(k*.03*R);x[i:i+len(y)]+=y
    return nm(x)
def growl(d=1.0):   # original synthesized low growl, kept restrained
    t=ax(d);f0=78-26*t/d+4*np.sin(2*np.pi*5*t);ph=2*np.pi*np.cumsum(f0)/R;src=np.sign(np.sin(ph))*.5+nz(len(t))*.6;am=.55+.45*np.sin(2*np.pi*27*t+2*np.sin(2*np.pi*3*t))
    y=(bp(src,140,420)+.7*bp(src,550,1100)+.25*bp(src,1700,2600))*am;return nm(np.tanh(2*nm(y))*np.sin(np.pi*np.clip(t/d,0,1)**.6)**1.2)
def boom():t=ax(.9);return nm(np.sin(2*np.pi*(38*t+2.2*(1-np.exp(-t/.06))))*np.exp(-t/.28))
who,pop,imp=[load(f'{SF}/kit/{k}.ogg') for k in('whoosh','pop','impact')];SL,G,BM=slash(),growl(),boom()
for s in CU:
    if s['w']=='smash':put(fx,hit(),s['t'],.7);put(fx,BM,s['t'],.55);put(fx,who,s['t']-.02-np.argmax(np.abs(who))/R,.25)
    if s['w']=='claw':put(fx,SL,s['t'],.42);put(fx,BM,s['t']+.05,.35)
    last=-9
    for t,f in sorted(s['an']):
        if t<0 or t-last<.1:continue
        if f in('pop','wob'):put(fx,pop,t,.20);last=t
        if f=='stamp':put(fx,imp,t+.09,.40);last=t
        if f=='claw':put(fx,SL,t,.42)
put(fx,G,seg['c2']-.1,.34);put(fx,growl(.8),T(62.3),.26);put(fx,growl(.7),T(1.55)-.1,.2)
for k in range(34):put(fx,hit(),T(27.1)+.5+k*(T(29.3)-T(27.1))/34+rng.uniform(0,.02),.07+.08*rng.uniform())
t0=T(45.85);x=ax(.12);put(fx,nm(bp(nz(len(x)),1200,5000)*np.exp(-x/.008)+.6*np.sin(2*np.pi*310*x)*np.exp(-x/.02)),t0,.5)
def pan(x,ms):y=np.roll(x,int(ms*R/1000));return np.stack([x,.85*x+.15*y],1)[:N]
w.write('mus.wav',R,(pan(mus,9)/np.abs(mus).max()*.8).astype(np.float32));w.write('fx.wav',R,(pan(fx,0)/max(1,np.abs(fx).max())).astype(np.float32))
