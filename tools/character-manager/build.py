"""Build the complete offline manager by extending the existing functional sheet.
The bundled upstream HTML is unchanged and remains the regression baseline.
"""
from pathlib import Path
import json,re
ROOT=Path(__file__).resolve().parents[2]
HERE=Path(__file__).parent
BASE=HERE/'baseline.html'
html=BASE.read_text(encoding='utf-8')
script=re.findall(r'<script[^>]*>([\s\S]*?)</script>',html)[0]
bundle=json.loads(script.split('\nconst __modules')[0].removeprefix('window.MYSTARIA_BUNDLED=').rstrip(';\n'))
rules=bundle['rules'];rules['orbcraft']=json.loads((ROOT/'rules/orbcraft/catalog.json').read_text(encoding='utf-8'))
bundle['orbcraftUIRevision']='2026-11-29.graph.4'
rules['version']=rules['orbcraft']['version']
rules['trainingLabels']['accuracy']='Universal Accuracy'
examples=HERE/'examples/characters.json'
if examples.exists():bundle['orbcraftExamples']=json.loads(examples.read_text(encoding='utf-8'))
for s in rules['orbcraft']['skills']:
 rules['disciplines'].append(dict(id='orb-'+s['id'],name=s['name'],craft='orbcraft',scope='craft',orbcraft=True,orbRequires={'orb-'+k:v for k,v in s['requires'].items()},description=s['description'],source='42_Orbcraft_Playable_Catalogue_PROVISIONAL.md',ranks=[dict(name=s['name']+' '+str(i+1),cost=s['cost'],description=s['description']) for i in range(s['ranks'])]))
script='window.MYSTARIA_BUNDLED='+json.dumps(bundle,ensure_ascii=False,separators=(',',':'))+';\nconst __modules'+script.split('\nconst __modules',1)[1]
def replace(old,new,count=1):
 global script
 actual=script.count(old)
 if actual!=count:raise RuntimeError(f'Expected {count} matches, got {actual}: {old[:140]}')
 script=script.replace(old,new)
replace("const J=__require('jester'),view=J.equipmentView(c,rules),d=calculateBase(view,rules);", "const O=__require('orbcraft'),J=__require('jester'),view=J.equipmentView(O.equipmentView(c,rules),rules),d=calculateBase(view,rules);")
replace("if(craftEnabled(c,'jester')){d.stats.evasion+=c.jester?.movementDefense||0;if(c.jester?.mode==='needle')d.stats.movement*=.5;if(c.jester?.mode==='anatomy')d.stats.movement*=2;}\n return d;", "if(craftEnabled(c,'jester')){d.stats.evasion+=c.jester?.movementDefense||0;if(c.jester?.mode==='needle')d.stats.movement*=.5;if(c.jester?.mode==='anatomy')d.stats.movement*=2;}\n return O.applyStats(c,rules,d);")
replace("function upgradePolicy(c,def,index){const entry=def.ranks[index],override=", "function upgradePolicy(c,def,index){if(def.orbcraft)return {...def.ranks[index],provenance:'Orbcraft provisional purchase calibration'};const entry=def.ranks[index],override=")
replace("const TRAINING_KEYS=['physical'", "const TRAINING_KEYS=['accuracy','physical'")
replace("if(['physical','magic','evasion','initiative'].includes(key))", "if(['accuracy','physical','magic','evasion','initiative'].includes(key))")
replace("const n=rank(c,def.id),entry=def.ranks[n];", "for(const [key,n] of Object.entries(def.orbRequires||{}))if(rank(c,key)<n)return 'Requires '+key.replace('orb-','')+' '+n+'.';\n const n=rank(c,def.id),entry=def.ranks[n];")
replace("if(def.craft&&!craftEnabled(c,def.craft))return 'Acquire '+def.craft+' first.';", "if(def.craft&&!craftEnabled(c,def.craft)&&!(def.orbcraft&&def.id==='orb-fabrication'))return 'Acquire '+def.craft+' first.';")
replace("provenance:pol.provenance||'Repository rule'};c.purchases[p.id]=p;", "provenance:pol.provenance||'Repository rule'};c.purchases[p.id]=p;if(def.orbcraft){c.crafts.orbcraft={...c.crafts.orbcraft,enabled:true};__require('orbcraft').migrate(c);}")
replace("function applyBuilderRulings(c,rules){", "function applyBuilderRulings(c,rules){\n if(c.crafts?.orbcraft||c.orbcraft)__require('orbcraft').migrate(c);")
replace("if(JSON.stringify(c).length>4000000)", "if(c.orbcraft)__require('orbcraft').validateDocument(c,window.MYSTARIA_BUNDLED.rules);\n if(JSON.stringify(c).length>8000000)")
# Shared turn resets keep discharge and temporary hardware in the same action clock.
replace("function newTurn(c){", "function newTurn(c){if(c.orbcraft)__require('orbcraft').advance(c);")
replace("function changeHP(c,rules,amount){", "function changeHPBase(c,rules,amount){")
replace("function rest(c,rules,medical=false){", "function changeHP(c,rules,amount){if(__require('orbcraft').mortalReserveDamage(c,rules,amount))return;return changeHPBase(c,rules,amount);}\nfunction rest(c,rules,medical=false){")
# New engineering legality issues are visible without deleting unfinished designs.
start=script.index('function validation(c,rules){');end=script.index('function setShimmer',start)
segment=script[start:end].replace('return issues;', "if(c.orbcraft)issues.push(...__require('orbcraft').validation(c,rules).map((text,i)=>({id:'orbcraft-'+i,severity:'error',text})));return issues;")
script=script[:start]+segment+script[end:]
orb=(HERE/'src/orbcraft.js').read_text(encoding='utf-8')
graph=(HERE/'src/orbcraft-graph.js').read_text(encoding='utf-8')
wrapper="\n__modules['orbcraft-graph']=()=>{const module={exports:{}};\n"+graph+"\nreturn module.exports;};\n__modules['orbcraft']=()=>{\nconst module={exports:{}};\n"+orb+"\nreturn module.exports;\n};\n"
boundary=script.index('\nconst {ATTRS',script.index("__modules['portraits']"))
script=script[:boundary]+wrapper+script[boundary:]
ui=(HERE/'src/orbcraft-ui.js').read_text(encoding='utf-8')
ui+='\n'+(HERE/'src/orbcraft-workshop.js').read_text(encoding='utf-8')
ui+='\n'+(HERE/'src/orbcraft-graph-ui.js').read_text(encoding='utf-8')
replace("const $=s=>document.querySelector(s)", "const O=__require('orbcraft');\nconst $=s=>document.querySelector(s)")
replace("const nav=[...", "const nav=[['crafting','⚒','Crafting'],...")
replace("${tab==='jester'?jesterPage(d):", "${['crafting','orbcraft'].includes(tab)?orbcraftPage(d):tab==='jester'?jesterPage(d):")
replace("class=\"${tab===key?'active':''}\" ${tab===key?'aria-current=\"page\"':''}", "class=\"${tab===key?'active':''} ${key==='crafting'&&!O.unlocked(c)?'crafting-locked':''}\" ${key==='crafting'&&!O.unlocked(c)?'disabled aria-disabled=\"true\" title=\"Unlock Orbcraft to begin crafting\"':''} ${tab===key?'aria-current=\"page\"':''}")
replace("</nav><div class=\"side-foot\">", "</nav>${!O.unlocked(c)?btn('Unlock Orbcraft','orb-enable','','small orb-unlock'):''}<div class=\"side-foot\">")
replace("function sheet(d){", "function sheet(d){")
replace("panel('Abilities & racial traits',", "orbcraftSheet(d)+panel('Abilities & racial traits',")
replace("seed=J.applyPlayRulings(seed,rules);jesterRegisterActions();", "seed=J.applyPlayRulings(seed,rules);if(seed.crafts?.orbcraft)O.migrate(seed);jesterRegisterActions();orbcraftRegisterActions();")
replace("if(id==='j-quick-fabric-form')f.set", "if(id.startsWith('orb-')){await orbcraftSubmit(id,f,formEl);return;}\n   if(id==='j-quick-fabric-form')f.set")
replace("def.craft==='jester'?'Jestercraft':'Warlock'", "def.craft==='orbcraft'?'Orbcraft':def.craft==='jester'?'Jestercraft':'Warlock'")
# Orbcraft uses hardware ratings, not a spell-Craft channel/mastery record.
start=script.index('function craftPanel(d){');end=script.index('function jesterSummary',start)
script=script[:start]+"function craftPanel(d){return orbCraftPanel(d);}\n"+script[end:]
# Initialize extension state and helper constants before boot opens an existing
# profile and immediately renders its equipment. Functions alone are hoisted;
# let/const helpers placed after await boot() are still uninitialized then.
replace('await boot();',ui+'\nawait boot();')
html=re.sub(r'(<script[^>]*>)[\s\S]*?(</script>)',lambda m:m[1]+script+m[2],html,count=1)
css=(HERE/'src/orbcraft.css').read_text(encoding='utf-8')+'\n'+(HERE/'src/orbcraft-graph.css').read_text(encoding='utf-8')
html=html.replace('</style>',css+'\n</style>',1)
OUT=HERE/'dist';OUT.mkdir(exist_ok=True)
(OUT/'Mystaria-Character-Manager-Orbcraft.html').write_text(html,encoding='utf-8')
(OUT/'manager-script.js').write_text(script,encoding='utf-8')
print('Built',OUT/'Mystaria-Character-Manager-Orbcraft.html',len(html),'characters')
