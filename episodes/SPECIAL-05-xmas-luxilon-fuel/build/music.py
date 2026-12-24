import numpy as np,scipy.io.wavfile as w
sr=48000;q=.3125;T=37.5;o=np.zeros(int(T*sr)+sr*3);rng=np.random.default_rng(1)
def put(s,t):i=int(t*sr);s=s[:len(o)-i];o[i:i+len(s)]+=s
def bell(m,v,d=1.6):
 t=np.arange(int(d*sr))/sr;f=440*2**((m-69)/12);return v*(np.sin(2*np.pi*f*t)*np.exp(-3.2*t)+.35*np.sin(2*np.pi*2*f*t)*np.exp(-5*t)+.18*np.sin(2*np.pi*4.07*f*t)*np.exp(-11*t))*np.minimum(1,t/.003)
def jing(v):
 t=np.arange(int(.12*sr))/sr;return v*sum(np.sin(2*np.pi*f*t+rng.random()*6) for f in(5200,6350,7480,8900))*np.exp(-38*t)/4+v*.3*rng.normal(size=len(t))*np.exp(-60*t)
E,D,C,F,G=76,74,72,77,79
A=[(E,1),(E,1),(E,2),(E,1),(E,1),(E,2),(E,1),(G,1),(C,1.5),(D,.5),(E,4)]
B1=[(F,1),(F,1),(F,1.5),(F,.5),(F,1),(E,1),(E,1),(E,.5),(E,.5),(E,1),(D,1),(D,1),(E,1),(D,2),(G,2)]
B2=[(F,1),(F,1),(F,1.5),(F,.5),(F,1),(E,1),(E,1),(E,.5),(E,.5),(G,1),(G,1),(F,1),(D,1),(C,4)]
t=8
for m,d in A+B1+A+B2+A+B2+B2:put(bell(m,.3),t*q);put(bell(m-12,.1),t*q);t+=d
c={'C':(48,64,67),'F':(53,65,69),'G':(55,62,71),'D':(50,66,69)}
for i,k in enumerate(list('CCCCCFCDG')+list('CCCCFCGC')+list('CCCCFCGC')+list('FCGC')):
 b=i*4*q;put(bell(c[k][0],.28,1.2),b);put(bell(c[k][0]+7 if k!='G' else 50,.2,1),b+2*q)
 for z in(1,3):
  for n in c[k][1:]:put(bell(n,.07,.6),b+z*q)
for n in(48,64,67,72,84):put(bell(n,.16,2),36.25)
for i in range(116):put(jing(.09 if i%2==0 else .05),i*q)
o=o[:int(T*sr)];o[-sr//2:]*=np.linspace(1,0,sr//2);w.write('music.wav',sr,(o/abs(o).max()*.8*32767).astype('int16'))
