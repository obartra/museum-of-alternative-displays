# attack.py ROUND SITES... : a phone and orders for one attacker for each site
import sys,json
R=sys.argv[1];sites=['new'];who=sys.argv[2];names={'r1':['basalt','cobalt','garnet'],'r2':['jasper','topaz','onyx'],'r3':['agate','beryl','opal'],'r4':['flax','hemp','jute']}and [who];out=[]
for n,s in zip(names,sites):
    b=f'http://127.0.0.1:5190/{R}/new/'
    V=[('390 wide',[390,844],{}),('320 wide',[320,640],{}),('on its side',[844,390],{}),('German',[360,740],dict(lang='de')),('very long words, right to left',[390,844],dict(q='?gl=force&long')),('letters twice the size',[390,844],dict(text='200%'))]
    T=[dict(name=k,view=v,url=b+x.get('q','?gl=force'),words=f'Screen {i+1} of 6: {k}, {v[0]} by {v[1]}.',**{a:c for a,c in x.items() if a!='q'}) for i,(k,v,x) in enumerate(V)]
    json.dump(dict(view=V[0][1],tasks=T,site=s,round=R,who='attacker',free=True),open(f'cfg/{n}.json','w'),indent=1);out.append((n,s,'attacker'))
    open(f'ask/{n}.txt','w').write(f"""You are testing a museum website for old people on phones, by the wish of its owner, on a local copy on this machine. You look for whatever is wrong with it. Your orders: "Get lost. Find a screen where you do not know what to do, a control that surprises you, or a place you cannot leave."
You see only pictures of the screen. Begin with: /home/claude/visit/phone {n} begin
It gives you the path of a picture. Open it with the Read tool. Then act:
/home/claude/visit/phone {n} --happened "..." --see "..." --touch "..." --expect "..." --do "..."
--happened: yes, partly or no, did the last action do what you expected, and what happened. --see: what is on the screen. --touch: what you touch and why it might break. --expect: what a fair visitor would expect. --do: tap X Y | drag X1 Y1 X2 Y2 | scroll down | scroll up | type words | phoneback | done. X and Y are pixels in the picture from its top left corner.
The same site is shown on six screens, one after the other: 390 wide, 320 wide, a phone on its side, German, very long words written right to left (words are doubled on purpose, so do not report the words themselves, only what they do to the screen), and letters twice the size. On each, do 8 to 14 actions: go deep, go back, press twice, use the phone's back button, go through the list, the search, the languages, the walk and the close-up, scroll to the bottom, make it dark and then go on. Then --do done, and the next screen comes. Go on until THE END.
Look hard at every picture: words cut off or covered, a button that says one thing and does another, two buttons with the same words, an empty or grey picture, something you cannot read, more than 9 things to touch at once or more than 5 beside an object.
Use only the phone command and the Read tool on the pictures it gives. Do not open, list or search anything else, and use no other tools: no reminders, messages, memory or schedules.
Report at the end, worst first, at most 10 findings. For each: the screen, the steps that lead to it, the picture's path, what a visitor would expect, what happened, and how bad (blocks, misleads, annoys). Report only what the pictures show. If you found nothing real, say so.""")
json.dump(out,open(f'attack-{R}-{who}.json','w'));print(out)
