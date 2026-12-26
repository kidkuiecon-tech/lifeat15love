"""Render the IG carousel: python3 src/carousel.py -> output/carousel/EP01_carousel_01.jpg ... (1080x1350)"""
import asyncio, os
from playwright.async_api import async_playwright
EP = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(EP, 'output', 'carousel')
async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as pw:
        b = await pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width': 1080, 'height': 1350})
        await pg.goto('file://' + os.path.join(EP, 'src', 'index.html'))
        await pg.add_script_tag(path=os.path.join(EP, 'src', 'carousel.js'))
        await pg.evaluate('document.fonts.ready')
        n = await pg.evaluate('CAROUSEL_N')
        for i in range(n):
            await pg.evaluate(f'showSlide({i})'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(150)
            await pg.screenshot(path=os.path.join(OUT, f'EP01_carousel_{i+1:02d}.jpg'), type='jpeg', quality=93)
        await b.close()
asyncio.run(main())
