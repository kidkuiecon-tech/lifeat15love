"""Render the cover: python3 src/cover.py  -> build/SP02TH_cover_9x16.jpg + build/SP02TH_cover_4x5.jpg"""
import asyncio, os
from playwright.async_api import async_playwright
from PIL import Image
EP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width': 1080, 'height': 1920})
        await pg.goto('file://' + os.path.join(EP, 'src', 'cover.html')); await pg.evaluate('document.fonts.ready')
        await pg.wait_for_timeout(300)
        png = os.path.join(EP, 'build', 'cover.png'); await pg.screenshot(path=png); await b.close()
    im = Image.open(png).convert('RGB')
    im.save(os.path.join(EP, 'build', 'SP02TH_cover_9x16.png'))
    im.save(os.path.join(EP, 'build', 'SP02TH_cover_9x16.jpg'), quality=93)
    im.crop((0, 285, 1080, 1635)).save(os.path.join(EP, 'build', 'SP02TH_cover_4x5.jpg'), quality=93)
    os.remove(png)
asyncio.run(main())
