set -e; cd /home/claude/work/ep2; D=$(python3 -c "import json;print(json.load(open('tl.json'))['dur'])"); N=$(python3 -c "print(round($D*30))"); H=$((N/2))
python3 film.py stills 1; python3 film.py film 0 $H v1 & P1=$!; python3 film.py film $H $N v2 & P2=$!; wait $P1; wait $P2
printf "file v1.mp4\nfile v2.mp4\n" > l.txt; ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy silent.mp4
bash audio.sh
