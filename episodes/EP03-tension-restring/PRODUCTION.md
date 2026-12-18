# EP.03 · Production notes (series finale)

Same system as EP.01–02: `src/timeline.js` (edit), `src/index.html` (shared helpers) + `src/scenes.js` (this episode's scenes),
`src/render.py` (stills / frames / video; audio mixed to build/mix.wav then muxed), `src/cover.py` (PNG + JPG), `src/make_srt.py`.

Motion graphics from motion.md, rebuilt in the Life at 15 Love look (Court Blue / Ball Yellow / Kanit + Anuphan) instead of the
#091C38 / #71D7FC palette in motion.md, to stay consistent with EP.01–02:
- MG01 `range` + `startSplit`: dots slide from 45 and 55 to 50 with (45 + 55) ÷ 2, then 50 → 48 for poly (“แนวทางเริ่มลอง”).
- MG02 `dial`: tension dial 50 → 48 (ลูกสั้น), reset 50 → 52 (ลูกยาว); the active row lights up with the VO (`dialValue(vo)`).
- MG03 `cross` → `notch` → `stuck`: zoom into a crossing, side view of notches, fraying shown separately, then two mains pushed
  equally — one snaps back, the other stays offset. Labelled as a simulation.

Rebuild:
```bash
cd episodes/EP03-tension-restring
python3 src/render.py stills 12.5 42.6 70.5
python3 src/render.py frames && python3 src/render.py video
python3 src/cover.py && python3 src/make_srt.py
```
Output: `output/` — EP03_final.mp4 (1080×1920, 30 fps, 107.7 s), EP03_cover_9x16.png/.jpg, EP03_cover_4x5.jpg, EP03_subtitles_th/en.srt, EP03_captions.md
