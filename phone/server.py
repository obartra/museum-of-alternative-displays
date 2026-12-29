# One museum visitor's phone. Holds the browser, gives the next picture only against an answer, and writes everything down.
import sys,os,json,socket,time,signal,subprocess,io,random,re
from playwright.sync_api import sync_playwright
from PIL import Image,ImageFilter
sid=sys.argv[1];cfg=json.load(open(f'/home/claude/visit/cfg/{sid}.json'));SD=f'/home/claude/visit/shots/{sid}';os.makedirs(SD,exist_ok=True);LOG=f'/home/claude/visit/logs/{sid}.jsonl'
A=['--use-angle=swiftshader','--use-gl=angle','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox','--disable-dev-shm-usage']
def log(o):
    o['time']=round(time.time());open(LOG,'a').write(json.dumps(o,ensure_ascii=False)+'\n')
HIT="""([x,y])=>{const e=document.elementFromPoint(x,y);if(!e)return'nothing';const c=e.closest('a,button,select,input,summary,[role=button]');return c?'control: '+((c.innerText||c.getAttribute('aria-label')||c.placeholder||c.id||'').trim().replace(/\\s+/g,' ').slice(0,60)):(e.tagName=='CANVAS'||e.closest('.view,.m-view'))?'the picture itself':'no control ('+e.tagName.toLowerCase()+': '+(e.innerText||'').trim().slice(0,40)+')'}"""
FOC="()=>{const c=document.activeElement;return c&&c!==document.body?(c.innerText||c.getAttribute('aria-label')||c.placeholder||c.tagName).trim().replace(/\\s+/g,' ').slice(0,60):'nothing'}"
STATE="()=>window.museumState?window.museumState():{at:location.pathname+location.hash,day:document.documentElement.dataset.lights,lang:document.documentElement.lang,title:(document.querySelector('.m-sheet h1')||document.querySelector('.m-plate__name,h1'))?.innerText,oldClose:!!document.querySelector('.walk.is-near')||undefined,oldPressed:document.querySelector('.m-view')?undefined:[...document.querySelectorAll('[aria-pressed=true]')].map(e=>e.innerText||e.getAttribute('aria-label')),oldWalk:document.querySelector('.walk')?'in the walk':undefined,place:document.querySelector('.m-view')?(document.querySelector('.m-view--door')?'front page':document.querySelector('.m-view.is-up')?'up close to the object':'standing in the hall before the object'):'a page of words or a list',keyOnPicture:[...document.querySelectorAll('.m-chip')].filter(e=>e.checkVisibility()).map(e=>e.innerText.trim()).join(),closeUpWords:document.querySelector('.m-say')?.innerText.slice(0,80),keys:[...document.querySelectorAll('.m-dock .m-key')].filter(e=>e.checkVisibility()).map(e=>e.innerText.trim()).join(' | ')}"
LONG="addEventListener('DOMContentLoaded',()=>{if(!/[?&]long/.test(location.search))return;const f=()=>{document.documentElement.dir='rtl';for(const e of document.querySelectorAll('.m-key span,.m-chip span,.m-head,.m-plate__name,.m-hello h1,.m-hello p,.m-row span,.m-lead,.m-say'))for(const n of e.childNodes)if(n.nodeType==3&&n.textContent.trim()&&n.long!==n.textContent){const t=n.textContent;n.textContent=t+' '+t.slice(0,Math.ceil(t.length*.4)).trim();n.long=n.textContent}};new MutationObserver(f).observe(document.body,{childList:true,subtree:true,characterData:true});f()})"
with sync_playwright() as p:
    v=cfg['view'];mob=cfg.get('mobile',True)
    ctx=p.chromium.launch_persistent_context(f'/tmp/prof-{sid}',executable_path='/usr/bin/google-chrome',args=A,headless=True,viewport=dict(width=v[0],height=v[1]),is_mobile=mob,has_touch=mob,locale=cfg.get('locale','en-GB'))
    g=ctx.pages[0];g.set_default_timeout(60000)
    if cfg.get('text'):ctx.add_init_script("addEventListener('DOMContentLoaded',()=>{document.documentElement.style.setProperty('font-size','%s','important');dispatchEvent(new Event('resize'))})"%cfg['text'])
    ctx.add_init_script(LONG)
    pids=[int(x) for x in subprocess.run(['pgrep','-f',f'prof-{sid}( |$)'],capture_output=True,text=True).stdout.split() if int(x)!=os.getpid()]
    def hold(on):
        # between two looks the browser is stopped, so that several visitors can share this machine
        for q in subprocess.run(['pgrep','-f',f'/tmp/prof-{sid}'],capture_output=True,text=True).stdout.split():
            try:os.kill(int(q),signal.SIGSTOP if on else signal.SIGCONT)
            except Exception:pass
    n=0;ti=-1;steps=0;stop=False;last=''
    def settle(ms=900):
        g.wait_for_timeout(ms)
        try:g.wait_for_function("()=>!document.documentElement.dataset.busy&&!(document.querySelector('.walk__hint,.stage__hint')?.textContent||'').match(/loading|building|opening/i)",timeout=45000)
        except Exception:pass
        g.wait_for_timeout(700)
        # a person goes on watching until the scene has come to rest: a walk, a turn or a dusk is let finish
        a=None
        for _ in range(20):
            b_=Image.open(io.BytesIO(g.screenshot(timeout=90000))).convert('L').resize((26,56))
            if a is not None and sum(abs(x-y) for x,y in zip(a.getdata(),b_.getdata()))/(26*56)<0.9:break
            a=b_;g.wait_for_timeout(1000)
    def shot():
        global n
        n+=1;f=f'{SD}/{n:03d}.png';im=Image.open(io.BytesIO(g.screenshot(timeout=90000))).convert('RGB')
        if cfg.get('blur'):im=im.filter(ImageFilter.GaussianBlur(cfg['blur']))
        im.save(f);return f
    def begin(i):
        global ti,steps,last
        ti=i;steps=0;last='';T=cfg['tasks'][i]
        g.goto('about:blank');g.goto(T['url']);
        g.evaluate("l=>{try{localStorage.clear();if(l)localStorage.setItem('lang',l)}catch(e){}}",T.get('lang'))
        if T.get('view'):g.set_viewport_size(dict(width=T['view'][0],height=T['view'][1]));v[:]=T['view']
        g.goto('about:blank');g.goto(T['url'])
        if T.get('text'):g.add_style_tag(content='html{font-size:%s!important}'%T['text']);g.evaluate("dispatchEvent(new Event('resize'))")
        settle(1500)
        if T.get('pre'):
            q=g.locator(T['pre'])
            if q.is_visible():
                q.click();g.wait_for_selector('.walk__gl.is-live',timeout=90000);settle(2500)
        f=shot();log(dict(kind='task',i=i+1,task=T['name'],words=T['words'],picture=f,state=g.evaluate(STATE)))
        return f'TASK {i+1} of {len(cfg["tasks"])}: {T["words"]}\nLook at this picture: {f}'
    def act(m):
        global steps,last
        a=m['do'].strip();w=a.split();hit=None;before=g.evaluate(STATE)
        if w[0] in('done','giveup'):
            log(dict(kind=w[0],i=ti+1,task=cfg['tasks'][ti]['name'],**{k:m.get(k) for k in('happened','see','touch','expect')},why=a[len(w[0]):].strip(),actions=steps,state=before))
            if ti+1<len(cfg['tasks']):return begin(ti+1)
            return 'THE END. All tasks are over. Thank you. Stop here.'
        kb=cfg.get('keyboard');steps+=1
        if kb and w[0] in('tap','drag'):return 'You are using a keyboard only. Use: key Tab, key Shift+Tab, key Enter, key Space, key ArrowRight ..., type words.'
        if w[0]=='tap':
            x,y=float(w[1]),float(w[2]);hit=g.evaluate(HIT,[x,y]);(g.touchscreen.tap if mob else g.mouse.click)(x,y)
        elif w[0]=='drag':
            x1,y1,x2,y2=map(float,w[1:5]);hit=g.evaluate(HIT,[x1,y1]);c=ctx.new_cdp_session(g)
            if mob:
                c.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[dict(x=x1,y=y1)]))
                for k in range(1,13):c.send('Input.dispatchTouchEvent',dict(type='touchMove',touchPoints=[dict(x=x1+(x2-x1)*k/12,y=y1+(y2-y1)*k/12)]));g.wait_for_timeout(16)
                c.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
            else:
                g.mouse.move(x1,y1);g.mouse.down();g.mouse.move(x2,y2,steps=12);g.mouse.up()
        elif w[0]=='scroll':
            d=(1 if w[1]=='down' else -1)*int(v[1]*.6);g.evaluate('d=>window.scrollBy(0,d)',d)
        elif w[0]=='type':
            if mob and not g.evaluate("()=>!!document.activeElement?.matches('input,textarea')"):
                steps-=1;return 'There is no keyboard on the screen. On a phone it comes up when you touch a box to write in.'
            g.keyboard.type(a[5:].strip('"'))
        elif w[0]=='key':
            for _ in range(min(12,int(w[2]) if len(w)>2 else 1)):g.keyboard.press(w[1]);g.wait_for_timeout(120)
        elif w[0]=='phoneback':g.go_back() 
        else:steps-=1;return 'I do not know that. Use: tap X Y | drag X1 Y1 X2 Y2 | scroll down | scroll up | type words | key NAME | phoneback | done | giveup why'
        settle();last=g.url;fc=g.evaluate(FOC) if kb else None;f=shot();after=g.evaluate(STATE)
        log(dict(kind='step',i=ti+1,task=cfg['tasks'][ti]['name'],n=steps,**{k:m.get(k) for k in('happened','see','touch','expect')},do=a,hit=hit,focus=fc,before=before,after=after,picture=f))
        if steps>=14 and not cfg.get('free'):return f'Look at this picture: {f}\n(You have tried many times. If you would give up in real life, use: giveup why)'
        return f'(Your task is still: {cfg["tasks"][ti]["words"]})\nLook at this picture: {f}'
    S=f'/tmp/v-{sid}.sock'
    if os.path.exists(S):os.unlink(S)
    s=socket.socket(socket.AF_UNIX);s.bind(S);s.listen(1);s.settimeout(3600)
    while not stop:
        try:c,_=s.accept()
        except socket.timeout:break
        m=json.loads(c.makefile().readline());hold(False)
        try:r=begin(0) if m['cmd']=='begin' else act(m)
        except Exception as e:
            log(dict(kind='fault',what=str(e)[:400]))
            if 'crash' in str(e).lower() or 'closed' in str(e).lower():
                # this machine ran out of room: open the same page again
                try:
                    old=g;g=ctx.new_page();g.set_default_timeout(60000);old.close()
                except Exception:pass
                try:g.goto(last or cfg['tasks'][max(ti,0)]['url']);settle(1500)
                except Exception as e2:log(dict(kind='fault',what='again: '+str(e2)[:200]))
            r='The phone hiccuped (a fault of the test, not of the site). Try the same thing again.'
        if r.startswith('THE END'):stop=True
        else:hold(True)
        c.sendall((r+'\n').encode());c.close()
    hold(False);ctx.close()
