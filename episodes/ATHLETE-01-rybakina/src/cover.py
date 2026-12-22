from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport=dict(width=1080,height=1920));g.goto('file:///home/claude/work/ep/web/cover.html');g.wait_for_timeout(800);g.screenshot(path='EP01_Rybakina_Cover.jpg',type='jpeg',quality=95)
