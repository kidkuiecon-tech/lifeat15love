import base64,os
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
os.makedirs(R+'out/carousel',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files','--no-sandbox','--disable-web-security']);pg=b.new_page(viewport={'width':1080,'height':1350})
    pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file://'+R+'src/carousel.html');pg.evaluate('window.ready')
    for i in range(10): open(f'{R}out/carousel/SP03_carousel_{i+1:02d}.jpg','wb').write(base64.b64decode(pg.evaluate(f'slide({i})')))
    b.close()
