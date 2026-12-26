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

---
# Wilson × Luxilon edition (current) — SP02WL_*

Output: `output/SP02WL_final.mp4`, cover `SP02WL_cover_9x16.png` (+ 4:5), SRT TH/EN, `SP02WL_captions.md`. Older `SP02TH_*` files are the previous Thai-store edition, kept for history.

- Source: products.json, narration_th.txt, packshots/ (7 Wilson Thailand images), stringbed geometry from visuals/ (mains #DAFA52 green, crosses #6CDAFF blue, handle down).
- Voice: one ElevenLabs take (`vo_wl/vo_th_raw.mp3`, 700 credits). "ป้าขวัญมีสิบสูตร" → "วันนี้มีสิบสูตร" as in earlier editions; closing extended with like/share/follow.
- **No prices** at the user's request ("ไม่ต้องบอกราคา"): the three price lines were cut from the take (`vo_wl/splice.json`), and no baht figures appear on screen, in the summary or in captions. This overrides the price lines in CLAUDE.md.
- Pair 10: Wilson Thailand page showed Duo Control as Sold Out on 18 Dec 2026 (checked in the cloud browser); shown as a stock note. The Shopee listing could not be opened from the cloud browser, so its preorder price/status is not on screen; the caption only links it. The Shopee URL in products.json/README contains a pasted artefact ("; rewritten summary of …"); the captions use the clean URL.
- Layout: pairs 01–03 keep Synthetic Gut Power fixed in the right (crosses) slot; 04–06 keep Sensation fixed left (mains); 07–09 highlight Revolve moving from crosses to mains; the fixed string is drawn already in place while the changing direction is drawn in.

## Revision: spoken feel lines (SP02WL, 1:59.7)
- Added a voiced feel line after every pair plus "พอมัลติอยู่เส้นตั้ง…" before pairs 04–06: one ElevenLabs take `vo_wl/vo_feel_raw.mp3` (282 credits), spliced by `src/build_wl.py`, which also regenerates `src/timeline.js`.
- To stay under 2 minutes: gaps shortened, the spoken lines "แล้วเลือกเส้นนอนจากสามตัวนี้ค่ะ" and "สามคู่ถัดไปเป็นโพลีทั้งสองแนว…" plus the generated "เส้นตั้งคือนิสัยหลักของหน้าไม้" line were left out of the voice (still shown on screen), and the whole voice runs at atempo 1.04. Summary pages hold about 5 s each.
