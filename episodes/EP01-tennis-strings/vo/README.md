# VO

- `vo_prompt_th.txt` → `vo_th_raw.mp3` / `vo_th_main.wav`: main take (ElevenLabs "Think then talk", eleven_v4, ~686 credits)
- `vo_prompt_th_insert_list.txt` → `vo_th_insert_list_raw.mp3`: added line "list in the comments" (~33 credits)
- `vo_th.wav` = main take cut at 88.57 s + 0.30 s gap + insert (−1.4 dB to match) + 0.35 s gap + rest of main take.
  Everything after vo 88.57 s in `src/timeline.js` is shifted by +4.385 s.
