import sys,subprocess,json,http.server,threading,os
from playwright.sync_api import sync_playwright
W='/home/claude/film/web'
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=W,**k)
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q); threading.Thread(target=srv.serve_forever,daemon=True).start()
mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport=dict(width=1080,height=1920))
    pg.on('console',lambda m:print(m.text)); pg.on('pageerror',lambda e:print('ERR',e)); pg.on('response',lambda r:r.status>=400 and print(r.status,r.url))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/{os.environ.get("PG","index.html")}'); pg.wait_for_load_state('networkidle')
    pg.evaluate("Promise.all([...document.images].filter(i=>i.getAttribute('src')).map(i=>i.decode()).concat(document.fonts.load('700 50px An','ก'),document.fonts.load('50px Anton'),document.fonts.load('900 50px Kn'),document.fonts.load('700 50px Kn')))")
    if mode=='stills':
        if not os.environ.get('PG'): json.dump(pg.evaluate('CUES'),open('cues.json','w'))
        for t in sys.argv[2:]:
            if not os.environ.get('PG'): pg.evaluate(f'seek({t})')
            pg.screenshot(path=f'st/{float(t):06.2f}.jpg',type='jpeg',quality=90)
    else:
        a,z,o=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-g','30','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',o+'.mp4'],stdin=subprocess.PIPE)
        for f in range(a,z): pg.evaluate(f'seek({f/30})'); ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
        ff.stdin.close(); assert ff.wait()==0
    b.close()
