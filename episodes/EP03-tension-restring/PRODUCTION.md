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

## Revision: graphics aligned with EP.1–EP.2
- Finale summary now uses the EP.1/EP.2 summary layout: white title, SAVE chip, 4 numbered rows (yellow, honey, white, green), a series bar, then a yellow comment box that switches to the LIKE · SHARE · FOLLOW box.
- Tension dial redrawn in the EP.1 gauge style (thick Ball Yellow arc, white needle, หย่อน/ตึง labels).
- Crossing grid uses the EP.2 string-grid style (Ball Yellow strings in a white frame).
- "เริ่มลอง ที่เท่าไหร่?" title card gets a filled Ball Yellow ball graphic, and the "ยังไม่ขาด" check rows appear sooner, with the EP.2 tile colours.

## Revision: worked example for a different range
- New shot `otherRange` after "ไม้ตัวอย่างนี้ก็จะเป็น 48 ค่ะ": a racquet marked 50–60 lbs → (50 + 60) ÷ 2 = 55, poly 55 − 2 = 53, plus the general rule card (ค่ากลาง = (ต่ำสุด + สูงสุด) ÷ 2 · โพลี = ค่ากลาง − 2 lbs).
- Voice: one ElevenLabs insert (`vo/vo_th_insert_range_raw.mp3`, 102 credits). Its opening sentence was dropped to keep the clip under 2 minutes; the part from "เช่นไม้ระบุ…" (raw 4.60–15.14 s) is spliced in at vo 32.92 s with 0.30 s after it. Previous VO kept as `vo/vo_th_before_range_insert.wav`.
- Every later shot, subtitle and hard-coded cue moved by +10.84 s. End hold shortened to 2.9 s. Length about 1:58.
