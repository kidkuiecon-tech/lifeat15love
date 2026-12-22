import numpy as np,subprocess,sys
R=16000
def load(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32)
def f0(x):
    o=[];n=640
    for i in range(0,len(x)-n*2,320):
        s=x[i:i+n*2]*np.hanning(n*2)
        if np.sqrt((s**2).mean())<.012:continue
        a=np.fft.irfft(np.abs(np.fft.rfft(s,4096))**2)[:n];lo,hi=R//420,R//90;k=lo+np.argmax(a[lo:hi])
        if a[k]>.45*a[0]:o.append(R/k)
    return np.array(o)
def st(x):
    p=f0(x);X=np.abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/R);m=(f>80)&(f<7000);cen=(X[m]*f[m]).sum()/X[m].sum()
    return f"med {np.median(p):5.0f} p10 {np.percentile(p,10):4.0f} p90 {np.percentile(p,90):4.0f} centroid {cen:5.0f}"
if __name__=='__main__':
    e=load('../ep/vo2.mp3');print('EP01 all',st(e))
    for a,b in((0,3.85),(3.85,9.3),(9.4,15.5),(19.8,24.8),(34.5,41.7),(45.3,50.3)):print('  EP01',a,st(e[int(a*R):int(b*R)]))
    print('EP01 end',st(load('../ep/end.mp3')))
    from prep import segs
    v=load('vo2.mp3');t=load('tl.mp3');v1=load('vo1.mp3');print('EP02 t2',st(v));print('EP02 t1',st(v1))
    for n,a,b,g in segs:
        x=(t[int((a-100)*R):int((b-100)*R)] if a>=100 else v[int(a*R):int(b*R)]);print(f'{n:4}',st(x))
