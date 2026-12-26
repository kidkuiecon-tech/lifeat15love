# EP.01 · Production notes (template for EP.02+)

Series: **Tennis Strings 101 | รู้เรื่องเอ็นเทนนิสใน 6 นาที** — 3 ตอนต่อเนื่อง: EP.1 เลือกประเภท → EP.2 เลือกรูปทรงและขนาด → EP.3 เลือกความตึงและเวลาเปลี่ยน. Header on screen: `TENNIS STRINGS 101 · EP.n/3`; the summary page teases the next episode.

## Deliverables — `output/`

| File | What |
|---|---|
| `EP01_final.mp4` | 1080×1920, 30 fps, H.264 + AAC, ~101 s, loudness −15 LUFS |
| `EP01_cover_9x16.jpg` | Reels / TikTok cover (Kanit) |
| `EP01_cover_4x5.jpg` | Same cover cropped for the IG profile grid |
| `EP01_subtitles_th.srt` / `EP01_subtitles_en.srt` | Thai / English subtitles timed to the VO |
| `EP01_captions.md` | FB / IG long caption, TikTok short caption, English caption |

Credits and rights status: `CREDITS.md`.

## Look (Life at 15 Love)

- Court Blue background (`#2459C9` → Night Navy `#13284A`) with faint court lines, Kanit headlines, Anuphan subtitles and body text.
- One colour per string group, also used on the summary table: 01 Synthetic Gut = Court Green, 02 Multifilament = Line White, 03 Natural Gut = Honey, 04 Polyester = Ball Yellow, Hybrid = Orchid Pink.
- Header on every graphic: `LIFE AT 15–LOVE` + `STRINGS 101 · EP.01` with a Ball Yellow progress line.
- Product packs always sit on equal white cards (same size per grid, no brand bigger than another); the model named in the VO gets a Ball Yellow ring.
- Safe zones: nothing important above y=180, subtitles at y≈1360–1560, nothing below y≈1620, grids pulled left of the TikTok button column.
- Ends on a summary table that holds ~13 s; at 89 s a Ball Yellow box + VO line says the string list is in the comments, with the CTA showing both handles: TikTok @lifeat15_love · FB/IG @lifeat15love.

## Pipeline

```
assets/products/   pack photos (prepared by src/prep_products.py: trimmed, athlete faces cropped out)
assets/broll/      9:16 B-roll cuts (list + in-points in broll_cuts.txt)
assets/music/      background track
assets/fonts/      Kanit, Anuphan
vo/                VO prompt (with ElevenLabs tags) and the generated take
src/timeline.js    THE edit: shots, on-screen copy, subtitle cues (all in VO seconds)
src/index.html     overlay renderer — renderAt(t) draws one frame (graphics, cards, subtitles)
src/render.py      stills / frames / video
src/cover.html     cover; src/cover.py renders it
src/make_srt.py    TH + EN .srt from timeline.js
```

Rebuild (needs google-chrome, python playwright, ffmpeg, node):

```bash
cd episodes/EP01-tennis-strings
python3 src/render.py stills 12.2 23.2 92.0   # check a few frames first
python3 src/render.py frames                  # ~2,900 transparent PNG frames → build/frames
python3 src/render.py video                   # B-roll track + overlay + VO + music → build/EP01_final.mp4
python3 src/cover.py && python3 src/make_srt.py
```

## Making EP.02

1. Copy this folder, rename, replace `narration_th.txt`.
2. Write `vo/vo_prompt_th.txt` (same text + emotion tags, brand names spelled the way they should sound, e.g. บาโบแลต), generate one take with voice “Think then talk”, `eleven_v4`, and check the credit estimate first.
3. Transcribe the take (faster-whisper `large-v3-turbo`, Thai, word timestamps) and put the cue times into `SUBS`; move shot boundaries in `SHOTS` to match.
4. Only use Mixkit clips whose page says `videoFree`; check the sport is tennis.
5. Render stills, look at them, then frames → video.

## Audio note

`render.py video` mixes the audio to `build/mix.wav` first and muxes it afterwards. Doing the mix inside the same ffmpeg graph as the PNG overlay dropped VO frames (voice skipped and ran ahead of the picture) in the first render. Always check the final file with ASR or by listening before delivery.

## Known follow-ups for EP.01

- Pack photos have no written licence (see `CREDITS.md`). Swap in brand media-kit images or your own photos of the packs before any paid or affiliate use.
- ASR heard “ลำไส้วัว” slightly unclearly in the VO (around 0:45). Worth a listen; if it bothers you, regenerate only that sentence.
