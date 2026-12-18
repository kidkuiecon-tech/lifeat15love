#!/usr/bin/env python3
"""EP01 renderer.

  python3 src/render.py stills 1.0 7.0 ...   -> build/stills/*.jpg (overlay composited on B-roll / black)
  python3 src/render.py frames               -> build/frames/%05d.png (transparent overlay layer, 30 fps)
  python3 src/render.py video                -> build/SP02WL_final.mp4 (B-roll track + overlay + VO + music)

Needs: google-chrome, playwright (python), ffmpeg. Timing lives in src/timeline.js.
"""
import json, os, subprocess, sys, asyncio, re
from playwright.async_api import async_playwright

EP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, BUILD, ASSETS = os.path.join(EP, 'src'), os.path.join(EP, 'build'), os.path.join(os.path.dirname(EP), 'assets')
FPS = 30
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')

def read_timeline():
    js = open(os.path.join(SRC, 'timeline.js'), encoding='utf-8').read()
    off = float(re.search(r'window\.OFF\s*=\s*([\d.]+)', js).group(1))
    end = float(re.search(r'window\.END\s*=\s*([\d.]+)', js).group(1))
    return off, end

async def open_page(pw):
    b = await pw.chromium.launch(executable_path=CHROME, args=['--allow-file-access-from-files', '--font-render-hinting=none'])
    pg = await b.new_page(viewport={'width': 1080, 'height': 1920}, device_scale_factor=1)
    await pg.goto('file://' + os.path.join(SRC, 'index.html'))
    await pg.evaluate('document.fonts.ready')
    # preload every product image once so decode never stalls a frame
    await pg.evaluate("""window.PRODUCTS && Promise.all(PRODUCTS.flatMap(p => p.items).map(p => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = p.img; })))""")
    return b, pg

async def frame(pg, t, last):
    info = await pg.evaluate(f'renderAt({t:.5f})')
    if info['shot'] != last:
        await pg.evaluate('allImages()')
        await pg.evaluate('document.fonts.ready')
    return info

async def stills(times):
    os.makedirs(os.path.join(BUILD, 'stills'), exist_ok=True)
    off, _ = read_timeline()
    async with async_playwright() as pw:
        b, pg = await open_page(pw)
        for t in times:
            info = await frame(pg, t, -1)
            ov = f'/tmp/ov_{t:.2f}.png'
            await pg.screenshot(path=ov, omit_background=True)
            out = os.path.join(BUILD, 'stills', f'still_{t:06.2f}.jpg')
            if info['broll']:
                # B-roll local time = t - shot start
                shot_start = await pg.evaluate(f'SHOTS[{info["shot"]}].a + OFF')
                lt = max(0, t - shot_start)
                bg = ['-ss', f'{lt:.3f}', '-i', os.path.join(ASSETS, 'broll', info['broll'] + '.mp4')]
            else:
                bg = ['-f', 'lavfi', '-i', 'color=black:s=1080x1920']
            subprocess.run(['ffmpeg', '-v', 'error', '-y', *bg, '-i', ov, '-filter_complex', '[0][1]overlay', '-frames:v', '1', '-q:v', '3', out], check=True)
            print(out, info)
        await b.close()

async def frames(start=0.0, stop=None):
    off, end = read_timeline()
    total = int(round((end + off) * FPS))
    d = os.path.join(BUILD, 'frames'); os.makedirs(d, exist_ok=True)
    shots = []
    async with async_playwright() as pw:
        b, pg = await open_page(pw)
        last = -1
        a = int(start * FPS); z = total if stop is None else int(stop * FPS)
        for n in range(a, z):
            t = n / FPS
            info = await frame(pg, t, last)
            if info['shot'] != last:
                shots.append({'frame': n, 'shot': info['shot'], 'broll': info['broll']}); last = info['shot']
            await pg.screenshot(path=os.path.join(d, f'{n:05d}.png'), omit_background=True)
            if n % 150 == 0: print('frame', n, '/', total, flush=True)
        await b.close()
    json.dump({'total': total, 'shots': shots}, open(os.path.join(BUILD, 'shots.json'), 'w'))

def video():
    off, end = read_timeline()
    meta = json.load(open(os.path.join(BUILD, 'shots.json')))
    total = meta['total']; shots = meta['shots']
    # 1) background track: B-roll for broll shots, black elsewhere
    inputs, parts = [], []
    for i, s in enumerate(shots):
        nxt = shots[i + 1]['frame'] if i + 1 < len(shots) else total
        dur = (nxt - s['frame']) / FPS
        if s['broll']:
            inputs += ['-i', os.path.join(ASSETS, 'broll', s['broll'] + '.mp4')]
            k = len(inputs) // 2 - 1
            parts.append(f'[{k}:v]tpad=stop_mode=clone:stop_duration=3,trim=duration={dur:.4f},setpts=PTS-STARTPTS,fps={FPS},format=yuv420p,setsar=1[p{i}]')
        else:
            parts.append(f'color=c=black:s=1080x1920:r={FPS}:d={dur:.4f},format=yuv420p,setsar=1[p{i}]')
    concat = ''.join(f'[p{i}]' for i in range(len(shots))) + f'concat=n={len(shots)}:v=1:a=0[bg]'
    bgtrack = os.path.join(BUILD, 'bg_track.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', ';'.join(parts + [concat]), '-map', '[bg]',
                    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', bgtrack], check=True)
    # 2) audio: VO delayed by OFF, music low with ducking under the VO, final loudness -15 LUFS
    vo = os.path.join(EP, 'vo_wl', 'vo_th.wav'); music = os.path.join(ASSETS, 'music', 'mixkit-473-talent-in-the-air.mp3')
    dur = total / FPS
    # Every branch is resampled to 48 kHz stereo BEFORE asplit/sidechain: mixing a 48k VO with a 44.1k
    # mp3 inside sidechaincompress made ffmpeg drop VO frames (voice skipped and ran ahead of the picture).
    fmt = 'aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo'
    afilter = (f'[1:a]{fmt},adelay={int(off*1000)}:all=1,apad=whole_dur={dur:.3f},asplit=2[vo][sc];'
               f'[2:a]{fmt},atrim=0:{dur:.3f},asetpts=PTS-STARTPTS,volume=0.22,afade=t=in:d=0.6,afade=t=out:st={dur-2.2:.3f}:d=2.2[m];'
               f'[m][sc]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[md];'
               f'[vo][md]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-15:TP=-1.5:LRA=11,aresample=48000[a]')
    # Step A: audio mixed on its own. Running it in the same filtergraph as the PNG overlay made ffmpeg
    # drop VO frames, so the voice skipped and ran ahead of the picture.
    mix = os.path.join(BUILD, 'mix.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', vo, '-i', music, '-filter_complex',
                    afilter.replace('[1:a]', '[0:a]').replace('[2:a]', '[1:a]').replace('[a]', ''),
                    '-t', f'{dur:.3f}', mix], check=True)
    # Step B: picture (B-roll track + overlay frames), then mux the finished audio.
    out = os.path.join(BUILD, 'SP02WL_final.mp4')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bgtrack, '-framerate', str(FPS), '-i', os.path.join(BUILD, 'frames', '%05d.png'),
                    '-i', mix, '-filter_complex', '[0:v][1:v]overlay=format=auto,format=yuv420p[v]',
                    '-map', '[v]', '-map', '2:a', '-t', f'{dur:.3f}', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
                    '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
    print(out)

if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'stills': asyncio.run(stills([float(x) for x in sys.argv[2:]]))
    elif cmd == 'frames': asyncio.run(frames(*[float(x) for x in sys.argv[2:]]))
    elif cmd == 'video': video()
