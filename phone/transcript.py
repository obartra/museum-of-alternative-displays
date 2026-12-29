# transcript.py ROUND : one readable transcript for each visitor, for the scorer and for the record
import json,sys,os
R=sys.argv[1];os.makedirs(f'/home/claude/visit/transcripts/{R}',exist_ok=True)
brief=lambda s:{k:v for k,v in (s or {}).items() if v not in(None,[],'')}
for n,s,who in json.load(open(f'/home/claude/visit/{R}.json')):
    f=f'/home/claude/visit/logs/{n}.jsonl'
    if not os.path.exists(f):print('missing',n);continue
    o=[f'# Visitor {n} ({who})\n'];end=0
    for x in map(json.loads,open(f)):
        k=x['kind']
        if k=='task':o.append(f"\n## Task {x['i']}: {x['task']}\nAsked: {x['words']}\nFirst picture: {x['picture']}\nScreen truth: {json.dumps(brief(x['state']),ensure_ascii=False)}")
        elif k=='step':o.append(f"\n**Action {x['n']}**: `{x['do']}` hit [{x['hit'] or x['focus']}]\n- before it, said happened: {x['happened']}\n- sees: {x['see']}\n- would touch: {x['touch']}\n- expects: {x['expect']}\n- screen truth after: {json.dumps(brief(x['after']),ensure_ascii=False)}\n- picture after: {x['picture']}")
        elif k in('done','giveup'):o.append(f"\n**{k.upper()}** after {x['actions']} actions. {x['why']}\n- said happened: {x['happened']}\n- sees: {x['see']}\n- would touch: {x['touch']}\n- expects: {x['expect']}\n- screen truth at the end: {json.dumps(brief(x['state']),ensure_ascii=False)}");end+=1
        else:o.append(f"\n(test fault, not the site: {x['what'][:80]})")
    open(f'/home/claude/visit/transcripts/{R}/{n}.md','w').write('\n'.join(o)+'\n');print(n,who,'tasks ended',end)
