set -e; python3 mix.py
ffmpeg -v error -y -i vo2.wav -af "highpass=f=90,equalizer=f=220:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1:g=2,acompressor=threshold=-24dB:ratio=3:attack=8:release=120:makeup=2,loudnorm=I=-16:TP=-2:LRA=7,aresample=48000" -ac 2 v3.wav
ffmpeg -v error -y -i v3.wav -i bed.wav -filter_complex "[0][1]amix=inputs=2:normalize=0,afade=t=out:st=149.3:d=0.7" m0.wav
I=$(ffmpeg -hide_banner -i m0.wav -af ebur128 -f null - 2>&1 | grep -E "^ +I:" | tail -1 | awk '{print $2}'); G=$(python3 -c "print(-14.5-($I))"); echo I $I
ffmpeg -v error -y -i m0.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=0.8:attack=3:release=60:level=0,aresample=48000" mix.wav
for f in v3 bed mix; do ffmpeg -hide_banner -i $f.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):" | tail -2 | tr '\n' ' '; echo $f; done
python3 - <<'P'
import scipy.io.wavfile as w,numpy as np
_,v=w.read('v3.wav');_,b=w.read('bed.wav');v=v.astype(float)/(32768 if v.dtype==np.int16 else 1);v=v.mean(1);b=b.mean(1)
d=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);R=48000
for a,z in((5.2,17),(21,38),(44,56),(59,73),(77.5,88.4),(90,94),(97.8,101.8),(105,114.3),(115.2,120),(128.2,139)):print(a,'vo',round(d(v[int(a*R):int(z*R)])),'bed',round(d(b[int(a*R):int(z*R)])),end=' | ')
P
