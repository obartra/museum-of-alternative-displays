# plan.py ROUND SITES...  writes one phone for each visitor, each with a name of its own that says nothing about the site
import sys,json,random,os
R=sys.argv[1];sites=sys.argv[2:]
P=[('75',dict(view=[390,844])),('68',dict(view=[390,844],text='200%',blur=1.0)),('45',dict(view=[390,844])),('12',dict(view=[390,844])),('35k',dict(view=[1000,640],mobile=False,keyboard=True))]
OB=['flip-disc','magic-lantern','nixie-tube','neon-sign','mechanical-television','cathode-ray-tube','stereoscope','kinetic-mirror','peppers-ghost','news-zipper','eidophor','head-mounted','drone-show','braille-display','plasma-panel','swept-volume','vector-display','camera-obscura']
FIND={'neon-sign':'a neon sign','drone-show':'a show in the sky made by drones','camera-obscura':'the camera obscura','peppers-ghost':'a stage trick called Pepper\'s ghost','braille-display':'a braille display','magic-lantern':'the magic lantern','nixie-tube':'nixie tubes','stereoscope':'the stereoscope','lenticular':'a lenticular picture','numitron':'the numitron'}
import glob
used={os.path.basename(f)[:-5] for f in glob.glob('/home/claude/visit/cfg/*.json')}
rng=random.Random(R+'museum');names=iter([x for x in rng.sample('ash bay cove dale elm fern glen heath isle jade kelp lake moss nook oak pine quay reed sand tarn vale wren yew zinc birch cliff delta ember fjord grove haven inlet jetty knoll larch marsh north ochre pearl quartz ridge shale tide umber viola willow alder brook cedar dune flint gorse hazel iris junco koi lichen maple nectar orchid poppy rowan sorrel thistle tulip violet walnut yarrow zinnia bamboo cactus daisy fennel ginger hyssop ivy jasmine'.split(),70) if x not in used])
out=[]
for i,(who,ph) in enumerate(P):
    ob=rng.sample(OB,6);f=rng.choice([x for x in FIND if x not in ob]);order=rng.sample(range(1,10),9)
    for s in sites:
        b=f'http://127.0.0.1:5190/now/' if s=='now' else f'http://127.0.0.1:5190/{R}/{s}.html'
        home=b+('?gl=force' if s=='now' else '');piece=lambda x:f'{b}?gl=force#piece-{x}' if s=='now' else f'{b}#/hall/{x}' if s=='b' else f'{b}#/object/{x}'
        walk=lambda x:f'{b}?gl=force#walk-{x}' if s=='now' else f'{b}#/hall/{x}' if s=='b' else f'{b}#/walk/{x}'
        T=[('what is it','Someone sent you this. You have never seen it. Say in your own words what this place is and what you can do here. Do that in --see and --touch, and then use: done',home),
        ('from behind','You wonder what this thing looks like from behind. Find out.',piece(ob[0])),
        ('up close','You want to see one small part of this thing really well, as if with your nose against it, or see what is in it.',piece(ob[1])),
        ('in the dark','You wonder how this thing looks at night, when no daylight comes in. Find out.',piece(ob[2])),
        ('the one after','You have seen enough of this one. Go to the one that comes after it.',piece(ob[3])),
        ('find by name',f'A friend told you this museum has {FIND[f]}. You want to see it. Get to it.',home),
        ('walk a hall','You want to stroll through the rooms of this museum as on a real visit. Get in there and go past at least two things.',home),
        ('back to the start','You came in by the front page, the very first thing you saw in your first task. Get back there.',piece(ob[4])),
        ('language','Your cousin reads only Spanish and will use this phone next. Put the whole thing into Spanish.',home),
        ('leave the walk','You are strolling through the building and have had enough of it. Get out of the building.',walk(ob[5]))]
        n=next(names);tk=[dict(name=T[k][0],words=T[k][1],url=T[k][2]) for k in [0]+order]
        if s=='now':
            for t in tk:
                if t['name']=='leave the walk':t['pre']='#walk-start'
        json.dump(dict(ph,tasks=tk,site=s,round=R,who=who,find=f),open(f'/home/claude/visit/cfg/{n}.json','w'),indent=1);out.append((n,s,who))
json.dump(out,open(f'/home/claude/visit/{R}.json','w'));print(out)
