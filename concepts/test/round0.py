# My own count of what a visitor can tap. This is NOT the scoreboard (npm run score), which does not exist yet.
from playwright.sync_api import sync_playwright
import json,sys
A=['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'];U='http://127.0.0.1:5173/'
C="""()=>{const v=[...document.querySelectorAll('a,button,select,input,summary,[role=button],[role=switch],canvas[tabindex]')].filter(e=>{const r=e.getBoundingClientRect();return e.checkVisibility({opacityProperty:true,visibilityProperty:true})&&!e.closest('[inert]')&&r.width>1&&r.height>1&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth});
return v.map(e=>{const r=e.getBoundingClientRect();return{tag:e.tagName.toLowerCase(),name:(e.getAttribute('aria-label')||e.innerText||e.id||'').trim().replace(/\\s+/g,' ').slice(0,60),word:(e.innerText||'').trim().length>1,w:Math.round(r.width),h:Math.round(r.height),dis:!!e.disabled}})}"""
O={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
    g=b.new_context(viewport=dict(width=390,height=844),device_scale_factor=2,is_mobile=True,has_touch=True).new_page();g.set_default_timeout(120000)
    def rec(n):
        r=g.evaluate(C);O[n]=r;m=[c for c in r if c['tag']!='canvas'];print(f"{n:16s} controls {len(m):3d} | under 48px {sum(c['w']<48 or c['h']<48 for c in m):3d} | no visible word {sum(not c['word'] for c in m):3d} | picture that takes a tap {len(r)-len(m)}",flush=True);g.screenshot(path=f'/home/claude/lab/r0-{n}.png')
    g.goto(U);g.wait_for_timeout(2500);rec('home')
    g.goto(U+'#hall-1');g.wait_for_timeout(2000);rec('hall')
    g.goto(U+'#index');g.wait_for_timeout(2000);rec('index')
    g.goto(U+'#piece-split-flap');g.wait_for_timeout(2500);rec('piece-still');s=g.locator('[data-act=start]')
    if s.count() and s.is_visible():s.click()
    g.wait_for_selector('canvas.is-live');g.wait_for_timeout(2500);rec('piece-live')
    g.goto(U+'#walk-split-flap');g.wait_for_timeout(2500);s=g.locator('#walk-start');rec('walk-door')
    if s.is_visible():s.click()
    g.wait_for_selector('.walk__gl.is-live');g.wait_for_timeout(4000);rec('walk');g.locator('#walk-look').click();g.wait_for_timeout(3500);rec('walk-near')
    b.close()
json.dump(O,open('/home/claude/lab/round0.json','w'),indent=1,ensure_ascii=False)
