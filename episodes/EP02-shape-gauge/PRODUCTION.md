# EP.02 · Production notes

Built with the same system as EP.01 (`../EP01-tennis-strings/PRODUCTION.md`): `src/timeline.js` is the edit, `src/index.html`
draws each frame, `src/render.py` renders stills / frames / video (audio mixed to `build/mix.wav` first, then muxed).

## What is new in EP.02

- Scene kinds for this episode: `twins`, `twinShapes`, `title`, `shapes4`, `hero` (pack + cross-section badge), `roughVsShape`,
  `twoPoints`, `ballBite` (side-view motion graphic), `snap` (front-view string bed: mains slide, snap back, spin arrow),
  `gaugePacks`, `gaugeLabel` (real label crops), `gaugeCircles` (true-ratio circles), `gaugeScale`, `thicker`, `checklist`, `summary`.
- Snapback motion is driven by `snapOffset(vo)` in `index.html` (slide 43.46–45.3 s, hold, snap back with overshoot 45.98–47.2 s,
  replay 51.0–52.7 s). Change those numbers if the VO is retimed.
- ChatGPT's 8 SVGs in `visuals/` were rebuilt in the Life at 15 Love look (Court Blue, Kanit/Anuphan, Ball Yellow strings, white cards).

## Rebuild

```bash
cd episodes/EP02-shape-gauge
python3 src/render.py stills 37.0 45.6 61.2     # check a few frames
python3 src/render.py frames && python3 src/render.py video
python3 src/cover.py && python3 src/make_srt.py
```

## Deliverables — `output/`

EP02_final.mp4 (1080×1920, ~101 s) · EP02_cover_9x16.jpg · EP02_cover_4x5.jpg · EP02_subtitles_th.srt · EP02_subtitles_en.srt · EP02_captions.md
