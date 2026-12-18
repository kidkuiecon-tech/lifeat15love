# SPECIAL 02 · Thailand edition — production notes

Output: `output/SP02TH_final.mp4` 1080×1920, 30 fps. Cover `output/SP02TH_cover_9x16.png` (+ 4:5), SRT TH/EN, captions with store links in `output/SP02TH_captions.md`.

## Changes requested during production
- "ป้าขวัญคัดมาสิบคู่…" → "วันนี้คัดมาสิบคู่…" (narration_th.txt updated).
- Prices removed ("เอาราคาออก"): no baht figures on screen, in the summary, in the captions or in the voice. The three price lines were cut from the same voice take (`vo/splice.json`), no regeneration. The set vs. buy-two-packs labels stay. This overrides the line in CLAUDE.md that asks for prices on screen.
- Voice closing adds "ลิงก์ร้านอยู่ในแคปชัน", the comment question and like/share/follow, as in EP.1–3.

## Build
Same renderer as ../src (overlay HTML → Playwright frames → ffmpeg with separate audio mix). B-roll and fonts are read from ../assets.
```
python3 fetch_photos.py
python3 src/render.py frames && python3 src/render.py video
python3 src/make_srt.py && python3 src/cover.py
```
