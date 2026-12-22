set -e; cd /home/claude/work/ep2; python3 mix.py
bash stems.sh "highpass=f=90,equalizer=f=220:t=q:w=1:g=-2,equalizer=f=3500:t=q:w=1:g=2.5,acompressor=threshold=-24dB:ratio=3:attack=8:release=120:makeup=2,loudnorm=I=-15:TP=-2:LRA=7" -21 -6 5 -12 new
I=$(ffmpeg -hide_banner -i new_mix0.wav -af ebur128 -f null - 2>&1 | grep -E "^ +I:" | tail -1 | awk '{print $2}'); G=$(python3 -c "print(-12.4-($I))")
ffmpeg -v error -y -i new_mix0.wav -af "volume=${G}dB,aresample=192000,alimiter=limit=0.8:attack=3:release=60:level=0,aresample=48000" mix.wav
ffmpeg -v error -y -i silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart ${OUT:-ATHLETE02_final.mp4}; echo DONE
