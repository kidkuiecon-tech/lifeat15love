"""Original arrangement of two public-domain carols (Jingle Bells 1857, Deck the Halls trad.), synthesised here."""
import numpy as np,scipy.io.wavfile as w,os,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
sr=48000;T=float(sys.argv[1]);q=(T-2.0)/456;N=int(T*sr);o=np.zeros((2,N+sr*4));rng=np.random.default_rng(1)
def put(s,t,pan=0):
    i=int(t*sr);s=s[:max(0,o.shape[1]-i)];o[0,i:i+len(s)]+=s*(1-max(0,pan));o[1,i:i+len(s)]+=s*(1+min(0,pan))
hz=lambda m:440*2**((m-69)/12)
def bell(m,v,d=1.5):
    t=np.arange(int(d*sr))/sr;f=hz(m);return v*(np.sin(2*np.pi*f*t)*np.exp(-3*t)+.3*np.sin(4*np.pi*f*t)*np.exp(-5*t)+.12*np.sin(2*np.pi*4.07*f*t)*np.exp(-12*t))*np.minimum(1,t/.004)
def box(m,v,d=.9):
    t=np.arange(int(d*sr))/sr;f=hz(m);return v*(np.sin(2*np.pi*f*t)+.45*np.sin(6*np.pi*f*t)*np.exp(-9*t))*np.exp(-5*t)*np.minimum(1,t/.003)
def pad(m,v,d):
    t=np.arange(int(d*sr))/sr;f=hz(m);e=np.minimum(1,t/.25)*np.minimum(1,(d-t)/.3);return v*e*(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.004*t)+.2*np.sin(4*np.pi*f*t))
def bass(m,v,d=.7):
    t=np.arange(int(d*sr))/sr;f=hz(m);return v*(np.sin(2*np.pi*f*t)+.25*np.sin(4*np.pi*f*t))*np.exp(-4*t)*np.minimum(1,t/.006)
def jing(v):
    t=np.arange(int(.11*sr))/sr;return v*(sum(np.sin(2*np.pi*f*t+rng.random()*6) for f in(5200,6350,7480,8900))/4+.25*rng.normal(size=len(t)))*np.exp(-42*t)
g,a,b,C,D,E,F,Fs,G,A,H,C2=67,69,71,72,74,76,77,78,79,81,83,84
A1=[(E,1),(E,1),(E,2),(E,1),(E,1),(E,2),(E,1),(G,1),(C,1.5),(D,.5),(E,4)]
B1=[(F,1),(F,1),(F,1.5),(F,.5),(F,1),(E,1),(E,1),(E,.5),(E,.5),(E,1),(D,1),(D,1),(E,1),(D,2),(G,2)]
B2=[(F,1),(F,1),(F,1.5),(F,.5),(F,1),(E,1),(E,1),(E,.5),(E,.5),(G,1),(G,1),(F,1),(D,1),(C,4)]
cho=(A1+B1+A1+B2,'CCCCFCDGCCCCFCGC')
l=lambda *n:[(x,1) for x in n]
ver=(l(g,E,D,C)+[(g,3),(g,.5),(g,.5)]+l(g,E,D,C)+[(a,4)]+l(a,F,E,D)+[(b,4)]+l(G,G,F,D)+[(E,4)]+l(g,E,D,C)+[(g,4)]+l(g,E,D,C)+[(a,3),(a,1)]+l(a,F,E,D)+l(G,G,G,G)+l(A,G,F,D)+[(C,2),(G,2)],'CCCFFGGCCCCFFGGC')
d1=[(G,1.5),(F,.5),(E,1),(D,1)]+l(C,D,E,C)
dk=d1+[(D,.5),(E,.5),(F,.5),(D,.5),(E,1.5),(D,.5),(C,1),(b,1),(C,2)]
deck=(dk+dk+[(D,1.5),(E,.5),(F,1),(D,1),(E,1.5),(F,.5),(G,1),(D,1),(E,.5),(Fs,.5),(G,1),(A,.5),(H,.5),(C2,1),(H,1),(A,1),(G,2)]+d1+[(A,.5)]*4+[(G,1.5),(F,.5),(E,1),(D,1),(C,2)],'CCGCCCGCGCGGCCFC')
ch={'C':(48,60,64,67),'F':(41,60,65,69),'G':(43,59,62,67),'D':(50,62,66,69)}
t=8*q
for i in range(8): put(jing(.06 if i%2==0 else .035),i*q,.2)
for i,m in enumerate((G,E,C,E,G,E,D,g)): put(box(m,.16),i*q)
for k,(sec,lead) in enumerate(((cho,bell),(ver,box),(cho,bell),(deck,box),(cho,bell),(deck,box),(cho,bell))):
    mel,h=sec;assert abs(sum(d for _,d in mel)-64)<1e-6 and len(h)==16
    u=t
    for m,d in mel:
        put(lead(m,.26 if lead is bell else .3),u,-.12)
        if k%2==0: put(box(m-12,.08),u,.25)
        u+=d*q
    for i,c in enumerate(h):
        B=t+i*4*q;n=ch[c]
        put(bass(n[0],.3),B);put(bass(n[0]+(7 if n[0]<48 else -5),.2),B+2*q)
        for z in n[1:]: put(pad(z,.022,4*q+.25),B,.15)
        for z in(1,3):
            for m in n[1:]: put(box(m,.05,.4),B+z*q,.3)
        for z in range(4): put(jing(.05 if z%2==0 else .03),B+z*q,.35)
    t+=64*q
for m in(48,60,64,67,72,84): put(bell(m,.14,2.5),t)
# light room reverb
ir=np.zeros((2,int(1.1*sr)));tt=np.arange(ir.shape[1])/sr
for c in(0,1): ir[c]=rng.normal(size=ir.shape[1])*np.exp(-5.5*tt)*.012
from scipy.signal import fftconvolve
o=np.stack([o[c]+fftconvolve(o[c],ir[c])[:o.shape[1]] for c in(0,1)])[:,:N]
o[:,-int(1.2*sr):]*=np.linspace(1,0,int(1.2*sr));o/=abs(o).max()/.8
w.write(R+'vo/xmas_music.wav',sr,(o.T*32767).astype('int16'));print('music end',round(t,2),'of',T)
