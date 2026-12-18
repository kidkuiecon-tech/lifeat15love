"""Write build/SP02TH_subtitles_th.srt and build/SP02TH_subtitles_en.srt from src/timeline.js (SUBS + OFF).
Needs node (reads the same timeline the renderer uses)."""
import json, os, subprocess
EP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = ('global.window={};eval(require("fs").readFileSync(process.argv[1],"utf8"));'
      'process.stdout.write(JSON.stringify({off:window.OFF,subs:window.SUBS}))')
data = json.loads(subprocess.run(['node', '-e', JS, os.path.join(EP, 'src', 'timeline.js')],
                                 capture_output=True, text=True, check=True).stdout)
off, subs = data['off'], data['subs']

def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02d}:{m:02d}:{s:02d},{ms:03d}'

os.makedirs(os.path.join(EP, 'build'), exist_ok=True)
for lang, col in (('th', 2), ('en', 3)):
    with open(os.path.join(EP, 'build', f'SP02TH_subtitles_{lang}.srt'), 'w', encoding='utf-8') as f:
        for i, s in enumerate(subs, 1):
            f.write(f'{i}\n{ts(s[0] + off)} --> {ts(s[1] + off + 0.1)}\n{s[col].replace('|', chr(10))}\n\n')
print(len(subs), 'cues')
