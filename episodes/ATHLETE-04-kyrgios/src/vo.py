import numpy as np,json,subprocess,scipy.io.wavfile as W
R=48000
def ld(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
th,en,bb=ld('th.mp3'),ld('en.mp3'),ld('bb.mp3')
rms=lambda x:np.sqrt((x[np.abs(x)>.02]**2).mean())
bb*=rms(th[45*R:49*R])/rms(bb); en*=rms(th)/rms(en)
S=[(en,0,1.95,1.0-.355,'q1'),(th,0,12.52,5.5-.355,'a'),(th,12.52,14.5,18.23-.355,'n'),(th,14.5,32.88,21.0-.355,'g'),(th,32.88,39.27,44.1-.355,'r'),(th,39.27,44.98,50.85-.355,'r2'),(bb,0,5.3,58.9-.355,'h'),(th,49.31-.12,58.14,64.7-.355,'h2'),(th,58.16,69.3,77.7-.355,'k'),(th,69.5,74.0,89.9-.355,'k2'),(en,2.35,6.6,98.05-.355,'q2'),(th,74.05,83.48,105.35-.355,'u'),(th,83.48,88.86,115.4-.355,'u2'),(th,88.88,100.12,128.4-.355,'l')]
o=np.zeros(150*R)
for x,a,b,t,n in S:
    y=x[int(a*R):int(b*R)].copy();f=int(.015*R);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);i=int(t*R);o[i:i+len(y)]+=y
W.write('vo.wav',R,(o*.7/np.abs(o).max()).astype(np.float32))
json.dump([[a,b,t,n] for x,a,b,t,n in S],open('segs.json','w'))
