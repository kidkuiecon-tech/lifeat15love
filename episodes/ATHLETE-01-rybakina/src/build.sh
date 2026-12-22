set -e; cd /home/claude/work/ep; D=$(python3 -c "import json;print(json.load(open('tl.json'))['dur'])"); N=$(python3 -c "print(round($D*30))"); H=$((N/2))
python3 film.py film 0 $H v1 & P1=$!; python3 film.py film $H $N v2 & P2=$!; wait $P1; wait $P2
printf "file v1.mp4\nfile v2.mp4\n" > l.txt; ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy silent.mp4
python3 mix.py
# v2 sound: clearer voice, effects -5 dB, about -12.6 LUFS
bash stems.sh "highpass=f=80,equalizer=f=250:t=q:w=1:g=-1.5,equalizer=f=3000:t=q:w=1:g=2.5,acompressor=threshold=-24dB:ratio=3:attack=8:release=120:makeup=2,loudnorm=I=-15:TP=-2:LRA=7" -25 -5 4 -12 new
ffmpeg -v error -y -i new_mix0.wav -af "volume=2.8dB,aresample=192000,alimiter=limit=0.8:attack=3:release=60:level=0,aresample=48000" mix2.wav
ffmpeg -v error -y -i silent.mp4 -i mix2.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart ATHLETE01_final.mp4
echo DONE
