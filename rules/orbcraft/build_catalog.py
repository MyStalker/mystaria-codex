"""Compile the shared playable Orbcraft catalogue and its reference tables.

Approved profiles retain source attribution. New calibration is explicitly
provisional under the November 29 implementation brief.
"""
from pathlib import Path
import json,builtins

ROOT=Path(__file__).resolve().parents[2]
OUT=Path(__file__).parent
VERSION='2026-11-29.orbcraft.1'
SIZES=['miniature','handheld','personal','vehicle','industrial']
SIZE=[.1,.25,.5,1,4]
QF=[.5,1,1.5,2,2.5,3,3.5]
WQ=[.5,1,1.5,2,2.5,3,3]
POWER=[25,50,100,150,200,250,292]
ACCURACY=[1,2,4,6,8,10,12]
INT=[5,10,25,50,75,100,100]
COST=[5,10,30,500,4000,12500,25000]
STOCK=[.5,1,3,10,30,90,180]
TIME=[.5,1,2,8,24,72,144]
components=[]
skills=[]

def skill(id,name,description,root=None,ranks=5,cost=5,requires=None,unlocks=None):
 skills.append(dict(id=id,name=name,description=description,root=root,ranks=ranks,
  cost=cost,requires=requires or {},unlocks=unlocks or [],status='provisional purchase calibration; approved architecture'))

skill('fabrication','Fabrication','Manufacture matching-quality components, operate Fabricators, and integrate 1/2/4/8/16 functional gadgets. Purchased higher-quality parts may be mounted without manufacturing them.',unlocks=['construction','fabricators','repair'])
for id,name in [('fieldcraft','Fieldcraft'),('computation','Computation'),('transmission','Transmission'),('energetics','Energetics'),('cybernetics','Cybernetics')]:
 skill(id,name,'Unlock '+name.lower()+' technology of the purchased rank; ranks grant options and hardware qualification, never automatic Power.',unlocks=[id])
for id,name,root,rank,desc in [
 ('kinetic-engineering','Kinetic Engineering','fieldcraft',1,'Tractors, Repulsors and full recoil compensation.'),
 ('hardlight-engineering','Hardlight Engineering','fieldcraft',2,'Kinetic barriers and sustained equipment; no detached projectiles.'),
 ('magne-field','Magne-Field Research','fieldcraft',5,'Metal-connected fabrication, Freefield and Magnetization.'),
 ('prismind-interface','Prismind Interface','computation',3,'Host one singular living Prismind, imprint and cage it.'),
 ('prismind-fusion','Prismind Fusion','computation',4,'Eligible living fusion and template education; does not copy minds.'),
 ('anima-research','Anima Research','computation',5,'Rediscovered classified Animind technology and Anima Projectors; requires Prismind Interface.'),
 ('countersensors','Countersensor Engineering','transmission',2,'Modality-specific concealment, Counterwave and acoustic surveying.'),
 ('colored-engineering','Colored Engineering','energetics',2,'Matched-affinity cores, filters and specialized colored hardware.'),
 ('ordnance','Ordnance Engineering','energetics',2,'Purpose-built grenades, launchers, special ammunition and rupture emitters.'),
 ('wirecraft','Wirecraft','energetics',1,'Conductive wiring, mana networking, charged terrain and biological patch repair.'),
 ('advanced-surgery','Advanced Surgery','cybernetics',3,'Auxiliary hearts, pain editors and full neural reconstruction.'),
 ]:
 req={root:rank}
 if id=='anima-research':req['prismind-interface']=1
 skill(id,name,desc,root,1,5,req)
skill('aesthetic-engineering','Aesthetic Engineering','Optional 1 SP unlock; aesthetic scope follows Fabrication. Rank 1 surface changes, rank 2 articulated prosthetic appearance, rank 3 lifelike full-body reconstruction; ranks 4–5 finer detail. No functional racial abilities or Hex from mana-free aesthetics.',ranks=1,cost=1,requires={'fabrication':1},unlocks=['aesthetics'])

def add(id,name,category,root=None,rank=1,weight=.25,mp=0,range=None,power=False,
        minimum=1,requires=None,needs=None,materials=None,description='',automatic=True,
        remote=True,manual=True,stats=None,roles=None,cost=1,hex=0,attribute=None,
        body=False,allowed=None,operator=None,provisional=None):
 rows={}
 for q in builtins.range(minimum,7):
  row=dict(weight=weight*WQ[q],hp=max(1,int(25*QF[q])),mana=mp*QF[q],
   range=range*(q if q else .5) if range is not None else None,
   offense=POWER[q] if power else None,defense=POWER[q] if power else None,
   utility=POWER[q] if power else None,accuracy=ACCURACY[q] if power else None,
   armor=None,er=None,capacity=None,discharge=None,recharge=None,
   sustained=0,burst=0,hex=hex*QF[q],magnitude=max(0,min(5,q-1)) if power else None,
   damage=None,ap=None,STR=None,DEX=None,torque=None,speed=None,
   gemPrice=cost*COST[q],silverPrice=cost*COST[q],hours=TIME[q]*max(.25,cost),
   stockKg=weight*(STOCK[5]+.5*(STOCK[6]-STOCK[5]) if q==6 else STOCK[q]),craftINT=INT[min(q,5)])
  if stats:row.update({k:(v[q] if isinstance(v,list) else v) for k,v in stats.items()})
  rows[str(q)]=row
 req={root:rank} if root else {}
 req.update(requires or {})
 components.append(dict(id=id,name=name,category=category,root=root,qualities=list(builtins.range(minimum,7)),
  sizes=SIZES,requires=req,operatingRequires=operator or {},needs=needs or [],
  materials=materials or ({'Boughsteel':.4,'Springsteel':.25,'Glassweave':.25,'Focusing Gemstone':.1} if category in ['weapon','field','fabricator','implement'] else {'Boughsteel':.5,'Springsteel':.25,'Glassweave':.25}),
  description=description,automatic=automatic,remote=remote,manual=manual,
  roles=roles or [],attribute=attribute,requiresBody=body,allowedDelivery=allowed,
  rows=rows,mastercraft=True,nymbrin=True,enchantable=category not in ['submodule','supply','waste','controller','sensor'],
  actions=1,repairable=True,salvage='intact while HP > 0; destroyed parts recycle only',
  outputStatus='approved working profiles where cited; provisional completion elsewhere',
  provisionalFields=provisional or ['weight outside handheld','HP','recipes','prices','time','unprinted calibration'],
  source='40_Kobold_Technology_and_Orbcraft.md; November 29 implementation brief'))

add('structure','Load-bearing Structure','structure','fabrication',weight=1,description='Separate load-bearing chassis. Boughsteel size Weight .1/1/4/16/64 and capacity 1/4/16/64/256, times Quality. Frame supplies HP independently.',materials={'Boughsteel':1},cost=.5)
add('repair-kit','Repair Kit','resource','fabrication',weight=.5,stats={'capacity':5},description='Five tracked charges of real prepared spare parts, sized and tiered for the target. Each repair consumes one charge; kits may be manufactured from actual scrap stock.',cost=1)
add('frame','HP-providing Frame','frame','fabrication',weight=.5,stats={'hp':[75,150,200,255,315,370,425]},description='Vehicle Boughsteel HP; size factors .05, 1/6, .5, 1, 4. Standard/Reinforced/Fortress HP ×1/1.5/2.5 and Weight ×1/2/4.',materials={'Boughsteel':1},cost=2)
add('codex','Codex','supply','energetics',weight=.5,stats={'capacity':[3.75,7.5,11.25,15,18.75,22.5,26.25],'discharge':[1.5,3,4.5,6,7.5,9,10.5],'recharge':[1.875,3.75,5.625,7.5,9.375,11.25,13.125]},materials={'Glassweave':.8,'Springsteel':.2},description='Shared multicolor capacity. Reservoir ×2/.5/.75, Pulse ×.75/3/.75, Rapid-cycle ×.75/1/3 capacity/discharge/recharge. Single-color core +50% capacity only.',cost=2)
add('capacitor','Capacitor','supply','energetics',weight=.75,stats={'capacity':[3.75,7.5,11.25,15,18.75,22.5,26.25]},materials={'Glassweave':.8,'Springsteel':.2},description='Stores actual transferred mana for one minute from initial charging. Whole capacity may discharge in one activation. No amplification or generated mana.',cost=2)
add('leywell','Centaur Leywell adapter','supply','energetics',rank=2,weight=2,stats={'capacity':[3.75,7.5,11.25,15,18.75,22.5,26.25],'discharge':[1.5,3,4.5,6,7.5,9,10.5],'recharge':[1.875,3.75,5.625,7.5,9.375,11.25,13.125]},materials={'Glassweave':.9,'Boughsteel':.1},description='Imported Centaur technology; Orbcraft mounts an existing reservoir. Adapter uses Codex-equivalent provisional ratings. Manufacturing the Leywell requires Anvilcant, never granted by this tree.',requires={'energetics':2},cost=2)
add('hex-cell','Hex-Cell','waste','energetics',weight=.5,stats={'capacity':[7.5,15,22.5,30,37.5,45,52.5]},materials={'Glassweave':.4,'Nullporcelain':.6},description='Capacity is twice equivalent standard Codex MP. One particle per actual operating MP; empty-cell refueling creates no fictitious waste.',cost=1)
add('hex-filter','Hex Filter','waste','energetics',weight=.25,materials={'Nullporcelain':1},description='Capture max(0,1−(highest connected source Quality−filter Quality)/3), capped at 1. Excess over Cell capacity escapes.',cost=.5)
add('orb','Orb','controller','computation',weight=.25,stats={'capacity':[1,1,2,4,8,16,32]},materials={'Glassweave':.5,'Springsteel':.5},description='Processing is Quality; Bandwidth 1/1/2/4/8/16/32. Consciousness and Intellect are separate. Passive storage needs no tracked memory units.',cost=2)
for id,name in [('manual-controls','Manual Controls'),('trigger','Mechanical / Sensor Trigger'),('assisted-controls','Assisted Controls'),('biocode','Biocoded Security')]:
 add(id,name,'controller','computation',weight=.1,description={'assisted-controls':'Halve Integration mana multiplier; double applicable output penalty. No hardware output increase.','biocode':'Authorized operator IDs required to operate; one action to reauthorize by current authorized operator.','trigger':'One preset sensed condition activates a supported prepared utility function, using normal owner action limits. No Fabricator automation.'}.get(id,'Direct operation using the living operator’s actions.'),cost=.25)
add('transceiver','Cipherlight Transceiver','controller','transmission',weight=.25,range=100,stats={'range':[50,100,300,1000,3000,10000,30000],'capacity':[1,1,2,4,8,16,32]},description='Local integrated control 30/45/60/80/100 ft by I–V; longer control needs an actual directional Line of Light. Communication 1 MP/30 minutes.',mp=0,cost=1)
for id,name,ranges in [('magic-mirror','Magic Mirror',[30,60,120,240,480,960,1920]),('acoustic-sensor','Acoustic Sensor',[30,60,120,240,480,960,1920]),('mana-sensor','Mana Sensor',[5,10,20,40,80,160,320]),('physical-sensor','Physical Sensor',[0,0,0,0,0,0,0]),('speaker','Speaker',[30,60,120,240,480,960,1920])]:
 add(id,name,'sensor','transmission',weight=.25,stats={'range':ranges},description='Ordinary sensing/reproduction 1 MP per 30 minutes. Physical measurement needs contact/sample and a selected modality; Mana Sensor measures stored amount, cannot penetrate walls. Optical/acoustic ranges are provisional clear-path references.',cost=.5)

for id,name in [('omniwrench','Omniwrench'),('hardlight-screws','Hardlight Screws'),('arcane-welder','Arcane Welder'),('fluxglue','Fluxglue'),('wire-emitter','Wirecraft Emitter'),('magne-emitter','Magne-Field Emitter')]:
 minimum=5 if id=='magne-emitter' else 1
 ranges=[10]*7 if id not in ['hardlight-screws','fluxglue','wire-emitter'] else ([5,10,20,30,40,50,60] if id=='hardlight-screws' else [100]*7 if id=='fluxglue' else [30]*7)
 add(id,name,'fabricator','fabrication',weight=.75,mp=1,power=True,minimum=minimum,
  stats={'range':ranges,'capacity':([4,8,12,16,20,24,28] if id=='hardlight-screws' else [15,30,45,60,75,90,105] if id=='wire-emitter' else None)},
  requires={'magne-field':1} if minimum==5 else {'wirecraft':1} if id=='wire-emitter' else {},
  needs=['control','supply','hex-cell','hex-filter'],automatic=False,operator={'fabrication':'quality'},
  description={
   'omniwrench':'10 ft. INT replaces STR for manipulation. Light-weapon damage; half Repulsor throw distance. Field Strip: exhaust actual exposed equipment; one-hand disassembly/reassembly 1 action, two-hand 2. Open a vehicle frame first; resulting weak spot half AR, closed from outside in 1 action.',
   'hardlight-screws':'10 ft/Quality, finite occupied screws. Additional screws increase effect by +25% each, maximum 4 per attack provisionally. Rapid-fire distributes one attack; restraints and physical repair occupy stock. Recover eligible screws in 2 actions within 3× attack range.',
   'arcane-welder':'10 ft; distributes heat through material. Thermal attacks use Fire Resistance. Welding buildup at 1× makes equipment Junk for Accuracy/Evasion, 2× removes one item. Burning only with a red projector.',
   'fluxglue':'100 ft, adhesive HP = Defensive Power. Magnitude surcharge two ranks higher; ranks 4/5 unavailable. Active adhesive grapples contacting creatures; hardens after 1 minute, binding persists but safe to traverse.',
   'wire-emitter':'30 ft deployment, finite physical wire. Transfers mana, siphons on a failed magic defense, energizes terrain; compatible screw tethers. Biological repairs sacrifice maximum HP; ordinary healing restores that loss, workshops do not.',
   'magne-emitter':'Q5. 10 ft through continuous connected metal, metal has stone reshaping resistance. Temporary articulated constructs/armor/ER/Hex/environment protection end with sustain, area or connection.'}[id],cost=2)

for id,name,role in [('offensive-amplifier','Offensive Amplifier','offense'),('defensive-amplifier','Defensive Amplifier','defense'),('utility-amplifier','Utility Amplifier','utility'),('efficiency-regulator','Efficiency Regulator','efficiency'),('high-output-regulator','High-output Regulator','power'),('focus-lens','Focus Lens','accuracy'),('extended-field-lens','Extended Field Lens','range'),('magnitude-lens','Magnitude Lens','magnitude'),('strip-calibrator','Field Strip Calibrator','strip'),('hydraulic-jaws','Hydraulic Jaws','piercing'),('inspection-lens','Transparency Inspection Lens','inspection'),('capacity-rack','Screw Capacity Rack','capacity'),('screw-driver','Screw Power Driver','power'),('screw-recycler','Screw Efficiency Recycler','efficiency'),('tether-spool','Tether Spools','tethers'),('freefield-projector','Freefield Projector','freefield'),('magnetization-projector','Magnetization Projector','magnetization'),('red-projector','Red Mana Projector','burning')]:
 add(id,name,'submodule','fabrication',weight=.25,roles=[role],description={
  'offense':'Selected Power ×1.5; active MP ×1.5.', 'defense':'Selected Power ×1.5; active MP ×1.5.', 'utility':'Selected Power ×1.5; active MP ×1.5.',
  'efficiency':'Actual MP ×.75; all output Power ×.9.', 'power':'All Power ×1.5; MP ×1.5.',
  'accuracy':'+2 Accuracy; maximum range ×.5.', 'range':'Range ×2; all Power ×.75.',
  'magnitude':'+1 rated Magnitude to ordinary cap 5; MP area remains payable.',
  'strip':'+2 Field Strip Accuracy, all Power ×.75.', 'piercing':'Sunder/breach Piercing AP = floor(.5 Offensive Power).',
  'inspection':'1 action, .5 MP, inspect material within tool range without disassembly; no wall sight beyond affected object.',
  'capacity':'Screw/Wire capacity ×1.5.', 'tethers':'Each occupied screw anchors up to 10 ft of actual wire, charged through Wirecraft.',
  'freefield':'Magne-Field range 30 ft without continuous metal; sustain still required.',
  'magnetization':'1 action, utility MP plus area two ranks higher, max Magnitude 3. Affected matter is magnetically responsive for one minute.',
  'burning':'Requires red mana; Welder applies .5 Offensive Power Burning on landed attack.'}[role],cost=.5)

for id,name,root,mp in [('laser','Laser Emitter','energetics',.25),('plasma','Plasma Emitter','energetics',.25),('sonic','Sonic Projector','transmission',.25),('vibrodrive','Vibrodrive','energetics',.25),('repulsor','Repulsor','fieldcraft',1),('tractor','Tractor Beam','fieldcraft',2),('barrier','Kinetic Barrier','fieldcraft',2),('hardlight','Hardlight Projector','fieldcraft',1),('rupture','Rupture Emitter','energetics',.5),('disruptor','Disruptor','energetics',.5),('neural-modulator','Cipherlight Neural Modulator','transmission',.5),('field-modulator','Imperial Field Modulator','energetics',.25)]:
 needs=['control','supply','hex-cell','hex-filter']
 if id=='vibrodrive':needs+=['acoustic-sensor']
 if id=='neural-modulator':needs+=['transceiver','orb']
 req={'kinetic-engineering':1} if id in ['repulsor','tractor'] else {'hardlight-engineering':1} if id in ['hardlight','barrier'] else {'ordnance':1} if id=='rupture' else {}
 add(id,name,'weapon' if id not in ['tractor','barrier','hardlight'] else 'field',root,weight=.75,mp=mp,power=True,requires=req,needs=needs,body=id in ['laser','plasma','sonic','vibrodrive','field-modulator'],allowed=['melee','ranged'] if id in ['laser','plasma','sonic'] else ['melee'] if id=='vibrodrive' else None,
  stats={'range':[30,60,90,120,150,180,210],'mana':[.125,.25,.375,.5,.625,.75,.875] if mp==.25 else [v*mp for v in QF]},
  description={
   'laser':'Conventional-equivalent inherent budget. Energy damage, full within half ordinary range, quarter to ordinary maximum; melee exempt. Sunder half fixed Piercing AP. No STR/DEX damage added to ranged output.',
   'plasma':'Conventional-equivalent inherent output, energy damage, doubled applicable ER; landed contact additionally removes 10% current ordinary maximum HP, subject to lawful hit and contact.',
   'sonic':'Physical damage plus .5 hardware Power Sonic buildup; Resonator no damage and 1.5 Power buildup. Acoustic medium required. 0.5× scramble, 1× two PP, 2× Stun/Deafened.',
   'vibrodrive':'First landed contact attunes; later attacks against same target double fixed AP, never stacking. Local controller remembers one target; Orb permits Quality cap 1/1/1/2/3/4/5.',
   'repulsor':'Instant kinetic pulse; span half Tractor, launch 40/80/160/240/320/400/480 ft. Full compensation doubles MP and needs actual terrain anchoring. Collisions double ordinary raw collision only.',
   'tractor':'Rated Magnitude by size and Quality; one-minute activation. Opposed maneuver to grapple or pin, no extra hit roll. Mechanical recoil STR or full compensation.',
   'barrier':'Canonical Kinetic/Energy BR field, never shield HP. One action activates with first upkeep; pay same listed cost each active turn and eligible crossing attack. No grapple or movement prevention. Collimator makes a fixed one-way permeable wall.',
   'hardlight':'Weapon Projector: one supported conventional melee weapon or shield at a time. Separate armor/shield projectors use separate Mounts. One assembly action activates/reconfigures the set. Fixed per-round upkeep, no detached projectiles.',
   'rupture':'Hardware Power only. Intensity investment 2/4/8/20 MP gives ×1/1.5/2/3, plus legal area. Does not also stack native Overcharge.',
   'disruptor':'Breach eligible barrier for 1.5 Power, no spillover. Interference lasts one round on integrity contest. No physical/enchantment/Shimmer suppression.',
   'neural-modulator':'Fear or Anger fixed at manufacture; pure 1.5 Power buildup, no damage/Sleep/Charm. Actual Line of Light and security apply; universal 1×/2× status thresholds provisionally reconciled.',
   'field-modulator':'Permanent Matter Core; no ordinary ammo tracker. Light/Medium/Heavy inherent arrays apply once, then configuration. No conventional body damage added. Burst 3× MP/+2 hit; automatic 5× MP/+25% intrinsic or distributed Sweep.'}[id],cost=2)
for id,name in [('hardlight-armor','Hardlight Armor Projector'),('hardlight-shield','Hardlight Shield Projector')]:
 add(id,name,'field','fieldcraft',weight=.75,requires={'hardlight-engineering':1},needs=['control','supply','hex-cell','hex-filter'],description='Separate functional projector and Mount. Fixed upkeep = matched standard Codex capacity / 90, multiplied by Light .75 / Medium 1 / Heavy 1.5. Armor uses stronger applicable conventional-equivalent AR, never stacks full primary armor. Shield maximum HP Light/Medium H_generalist/6, Heavy H_generalist/3; renew once per own turn while fueled, never on mid-turn reshaping.',cost=2)
add('dual-field-emitter','Dual-Field Emitter','submodule','fieldcraft',weight=.75,description='Barrier-only matched second Emitter. Both Kinetic and Energy modes simultaneously; double upkeep and each eligible crossing-attack cost. No extra functional Mount.',cost=1)
for id,name,range,weight,capacity in [('aux-launcher','Auxiliary Grenade Launcher',60,1.5,1),('grenade-launcher','Dedicated Grenade Launcher',120,4,1),('repeating-launcher','Repeating Grenade Launcher',90,7,4)]:
 add(id,name,'launcher','energetics',weight=weight,stats={'range':range,'capacity':capacity},requires={'ordnance':1},description='One action to fire one actually loaded grenade, one action to reload each slot. Launcher changes delivery only; payload has its own Accuracy, damage and area. Auxiliary consumes one functional Mount.',cost=2)

for id,name in [('amplifier','Amplifier'),('economizer','Economizer'),('collimator','Collimator'),('stabilizer','Stabilizer'),('field-shaper','Field Shaper'),('recoil-control','Full Recoil Control Emitter'),('stabilizing-chamber','Stabilizing Chamber'),('expansion-chamber','Hex Expansion Chamber'),('compression-chamber','Hex Compression Chamber'),('quick-cell','Quick Cell'),('containment-seal','Containment Seal'),('exhaust-vent','Exhaust Vent'),('purge-valve','Purge Valve'),('transfer-pump','Transfer Pump'),('weaponized-cell','Weaponized Cell'),('flux-cell','Flux Cell'),('emergency-containment','Emergency Containment'),('parallel-core','Parallel Core'),('accelerator','Orb Accelerator'),('memory-bank','Memory Bank'),('logic-core','Logic Core'),('isolation-core','Isolation Core'),('cipherlock','Cipherlock'),('holographic-projector','Holographic Projector'),('counterwave','Counterwave'),('signal-filter','Signal Filter')]:
 descriptions={
 'amplifier':'+50% hardware output, active MP and applicable Strain.', 'economizer':'−25% MP, −10% hardware output.',
 'collimator':'+50% range; not stacked with the same collimated profile.', 'stabilizer':'−25% generated mechanical Strain.',
 'field-shaper':'Choose supported beam/cone/radial pattern before action, no extra action; no target-selectivity.',
 'recoil-control':'One matched extra emitter, no extra Mount. Double field MP, remove recoil STR only with actual supporting terrain.',
 'stabilizing-chamber':'+2 Stability per Codex, +25% Codex Weight, −10% Discharge.',
 'expansion-chamber':'+50% Cell capacity; excludes Compression.', 'compression-chamber':'+100% Cell capacity, +50% Cell Weight; excludes Expansion.',
 'quick-cell':'Remove and install Cell in one action instead of two.', 'containment-seal':'Leakage half-life 60 days instead of 30.',
 'exhaust-vent':'Set exposure location to actual vent destination; no elimination of Hex.',
 'purge-valve':'1 action releases selected stored Hex at actual location.',
 'transfer-pump':'1 action transfers up to Quality×5 Hex to connected compatible Cell with free capacity.',
 'weaponized-cell':'Host attack may deliver up to min(5×Quality,5×paid MP) stored Hex; 1 MP per five Hex, one packet/target/turn.',
 'flux-cell':'5 MP (one each color) +10 Hex + actual water/carbon carrier makes one Flux unit; no additional conversion Hex.',
 'emergency-containment':'Temporarily doubles Cell capacity for five turns after normal capacity is crossed, once per serviced cell; removal never resets timer.',
 'parallel-core':'Orb Bandwidth ×2, Orb Weight ×2; independent combat computation +50% MP.',
 'accelerator':'Effective Processing +1 (cap 6), computation MP ×1.5.', 'memory-bank':'Stores ordinary archives and templates; no duplicate living minds.',
 'logic-core':'Select one actual domain; matching computation MP ×.75, no generic weapon Accuracy.',
 'isolation-core':'Restricted network exchange; cannot block 30-ft infiltration without real insulation.',
 'cipherlock':'+2 defending hacking check, Orb Bandwidth ×.75.',
 'holographic-projector':'1 MP/minute, nonphysical imagery bounded by field and Orb Processing.',
 'counterwave':'1 MP/minute, acoustic Stealth +2×Quality and canonical noise-class cancellation; needs sensor and Sonic Projector.',
 'signal-filter':'Choose friend/foe exclusions for Neural signals, not universal optical or physical area selectivity.'}
 add(id,name,'submodule','computation' if id in ['parallel-core','accelerator','memory-bank','logic-core','isolation-core','cipherlock'] else 'transmission' if id in ['counterwave','signal-filter'] else 'energetics',weight=.75 if id=='recoil-control' else .25,description=descriptions[id],cost=.5)

for id,name,cat in [('actuator','Actuator','actuator'),('articulation','Articulation','articulation'),('rotary','Rotary Propulsion','propulsion'),('articulated','Articulated Propulsion','propulsion'),('aquatic','Aquatic Propulsion','propulsion'),('rotor','Rotor Propulsion','propulsion'),('thrust','Thrust Propulsion','propulsion'),('arcane-propulsion','Arcane Field Propulsion','propulsion')]:
 add(id,name,cat,'fieldcraft',weight=3,needs=['control','supply','hex-cell','hex-filter'],description='Uses separate canonical vehicle subsystem table, size scaling and construction demands. Machines substitute hardware physical attributes for operator attributes.',cost=3)
for mat in ['boughsteel','adamantite','nullporcelain']:
 for cl in ['light','medium','heavy']:
  add('plating-'+mat+'-'+cl,mat.title()+' '+cl.title()+' Plating','plating','fabrication',weight=1,description='Independent passive '+('ER' if mat=='nullporcelain' else 'AR')+' with canonical plating table; one equivalent layer per defense, no active MP/Load. Size affects Weight only.',materials={mat.title():1},roles=[mat,cl],cost=2)

for id,name,attr,req in [('wired-reflexes','Wired Reflexes','DEX',{}),('reinforced-skeleton','Reinforced Skeleton','STR',{}),('lightweight-skeleton','Lightweight Skeleton','DEX',{}),('cerebral-coprocessor','Cerebral Coprocessor','INT',{}),('synthetic-musculature','Synthetic Musculature','STR',{}),('auxiliary-heart','Auxiliary Heart','END',{'advanced-surgery':1}),('pain-editor','Pain Editor',None,{'advanced-surgery':1}),('autoinjector','Medical Autoinjector',None,{}),('replacement-limb','Restorative Replacement Limb',None,{}),('replacement-organ','Restorative Replacement Organ',None,{}),('sensory-augment','Sensory Augment',None,{}),('light-dermal','Light Dermal Armor',None,{}),('heavy-dermal','Heavy Dermal Armor',None,{})]:
 add(id,name,'cybernetic','cybernetics',weight=.5,attribute=attr,requires=req,description={
 'wired-reflexes':'Mixed-ladder passive DEX +3/6/10/14/18/22 and Initiative +Quality. QIII perception acceleration 1 MP/round; no extra actions.',
 'reinforced-skeleton':'Passive STR and extra Weight qualification each equal Mixed bonus; incompatible with lightweight skeleton.',
 'lightweight-skeleton':'Passive DEX and extra Handling qualification each equal Mixed bonus; incompatible with reinforced skeleton.',
 'cerebral-coprocessor':'Passive INT; 1 action, 1 MP direct-interface hacking at 10/30/100/300/1000/3000 ft. Does not create a Prismind.',
 'synthetic-musculature':'Passive STR; active 1 MP/round, +50% own passive STR bonus for lifting/damage, −2 Accuracy; no initiative or extra action.',
 'auxiliary-heart':'Passive END. Once per serviced encounter, revive incapacitated living wearer after max(1,6−Quality) rounds to 5%×Quality max HP, prone. Dead creatures ineligible.',
 'pain-editor':'Limited extra reserve min(25% ordinary HP,25×Quality), extends existing Hero reserve; no mortal Shimmer Break. Refills after rest/medical service, not mode toggles.',
 'autoinjector':'Capacity Quality real potions; one action to load each. A programmed medical trigger administers one as the wearer’s prepared action; normal potion effects/Toxicity.',
 'replacement-limb':'Restores one ordinary limb. Interface incurs Hex, no free enhanced attribute or racial function.',
 'replacement-organ':'Restores one ordinary organ. Interface incurs Hex even without numerical enhancement.',
 'sensory-augment':'Hosts one actual sensor, no automatic universal perception; one interface Hex source.',
 'light-dermal':'Additive 25% equivalent machine plating AR/Weight, stacks with one primary armor; no Fragile.',
 'heavy-dermal':'Uses full primary machine plating and optional independent ER. Never Fragile, enchantable. Highest primary AR wins; all burdens remain. Deflecting bonus only when this is chosen active primary.'}[id],hex=1,cost=3)
add('armor-softening','Armor Softening','submodule','cybernetics',weight=.25,description='One action toggles. Soft state retains 25% dermal assembly Weight; suppresses its physical AR and conditional Deflecting. ER, compatible enchantments and Hex stay active.',cost=.5)
add('deflecting-plating','Deflecting Plating','submodule','fabrication',weight=.25,description='+Quality Agility only when associated primary armor is selected active. Equal primary AR permits choosing it.',cost=1)
add('prismind-host','Prismind Host Interface','controller','computation',rank=3,requires={'prismind-interface':1},weight=.25,needs=['orb'],description='One singular living mind with Cognum and Spiritum. Intellect 1 insect, 2 animal, 3 person, 4=100 and 5=200 noncombat INT. Only original template supports direct skill scanning.',cost=3)
add('anima-projector','Anima Projector','implement','computation',rank=5,minimum=5,requires={'anima-research':1},weight=.75,power=True,needs=['orb','prismind-host','supply'],description='Ordinary magical implement in hosting Orb. Animind requires learned magic, own conventional attributes and external mana, cannot cantrip, pays ×4 automation MP. Singular living entity may leave its cage and use compatible Coilnet.',cost=5)

for color,names in [('red',['Inferno','Smoke','Thunder']),('blue',['Frostburst','Veil','Counterwave']),('green',['Lifeburst','Entanglement','Stonewall']),('white',['Containment','Flash','Beacon']),('black',['Ruin','Darkness','Hex'])]:
 for name in names:
  add('grenade-'+name.lower(),name+' Grenade','grenade','energetics',requires={'ordnance':1},weight=.25,power=True,stats={'range':30,'capacity':1,'mana':0},description='Self-contained single-use '+color+' payload. Printed fixed Accuracy, 30-ft hand throw; draw 1 action, throw 1 action. Hostile roll d20 + item Accuracy vs 10 + Agility. Grenade output never scales from thrower attributes/training.',cost=4,materials={'Glassweave':.5,'Nullporcelain':.25,'Boughsteel':.25},roles=[color,name.lower()])

barrier_br=[25,50,80,120,160,200,240]
barrier_mp=[.5,.75,1.25,1.75,2,2.5,3]
codex_mp=next(c for c in components if c['id']=='codex')['rows']
for component in components:
 for q,row in component['rows'].items():
  if component['id']=='barrier':
   row.update(offense=None,utility=None,defense=barrier_br[int(q)],mana=barrier_mp[int(q)],range=30)
  if component['id'] in ['hardlight','hardlight-armor','hardlight-shield']:
   row.update(mana=codex_mp[q]['capacity']/90,range=5)

data=dict(version=VERSION,canonCommit='453e52e483f7e78bd6be5047a0c4d5f7ac573899',
 status='playable provisional completion; existing author-approved profiles preserved',
 sizes=SIZES,sizeScale=SIZE,qualityFactor=QF,handheldWeightFactor=WQ,power=POWER,accuracy=ACCURACY,
 skills=skills,components=components,
 constructionMaterials=[
  dict(id='Boughsteel',name='Boughsteel',frameHP=1,weight=1,sustained=1,burst=1,description='Balanced standard construction.'),
  dict(id='Springsteel',name='Springsteel',frameHP=.8,weight=.8,sustained=1,burst=2,description='Lighter and less durable; strong tolerance for sudden structural forces.'),
  dict(id='Adamantite',name='Adamantite',frameHP=2,weight=2.5,sustained=2,burst=2,description='Twice the frame durability and structural capacity, at two-and-a-half times the material Weight.',frameDescription='Twice the Frame HP for 2.5 times its physical Weight. Changing the Frame alone does not add Structure capacity.',structureDescription='Twice the steady and sudden-force capacity for 2.5 times the Structure Weight.'),
  dict(id='Reprise Bronze',name='Reprise Bronze',frameHP=.75,weight=1,sustained=.75,burst=.75,description='Flexible construction with reduced durability/capacity. Purpose-built collapsing machinery is a separate design requirement.'),
  dict(id='Skyvein',name='Skyvein',frameHP=.6,weight=1,sustained=.75,burst=.75,gravity=-.5,provisional=True,description='Retains physical mass and inertia. Nourished material supplies negative gravitational Weight. Physical mass x1 and net gravity x-0.5 are provisional calibration; HP/capacity follow the approved material factors.',frameDescription='60% of reference Frame HP. Nourished material reduces gravitational burden, while physical inertia remains. Physical mass x1 and net gravity x-0.5 are explicitly provisional.',structureDescription='75% of reference steady and sudden-force capacity; nourished uplift does not erase inertia or supply automatic flight. Uplift calibration remains provisional.')],
 tables=dict(mounts=[0,1,2,4,8,16],magnitudeMP=[1,2,4,10,30,60],
  barrierRange=[10,30,60,90,5280],hardlightRange=[2.5,5,10,20,40],
  fabricationMP=[1,2,4,8,12,20],investment=[1,1.25,1.5,2,2.5,3],fabricatorImplement=[0,10,20,35,50,65,80],
  attributes=[0,3,6,10,14,18,22],integrationINT=INT,
  frameHP=[75,150,200,255,315,370,425],frameSizeHP=[.05,1/6,.5,1,4],
  structureWeight=[.1,1,4,16,64],structureLoad=[1,4,16,64,256],
  actuatorSTR=[6,12,30,50,70,90,110],actuatorWeight=[1.5,3,5,7,9,12,15],actuatorMP=[.5,1,1.5,2,3,4,5],
  articulationDEX=[6,12,25,45,60,80,95],articulationWeight=[1,2,3,4,6,8,10],articulationMP=[.5,1,1,2,2,3,4],
  sizeSTR=[.1,.25,.75,1,3],propulsionFamilies={'rotary':[1,1,1,1,0],'articulated':[.75,.75,1.5,1,1],'aquatic':[1.5,.75,1.25,1,0],'rotor':[.5,1.5,2,2,0],'thrust':[.5,2.5,3,1,2],'arcane-propulsion':[.75,2,2.5,1,2]},
  plating={'boughsteel':{'light':[5,10,22,40,52,65,78],'medium':[10,20,40,75,95,115,135],'heavy':[17,35,60,110,138,165,192]},'adamantite':{'light':[6,12,28,53,73,93,113],'medium':[13,27,54,100,135,169,203],'heavy':[21,42,74,139,184,244,304]},'nullporcelain':{'light':[22,45,55,65,75,85,95],'medium':[32,65,75,90,105,120,135],'heavy':[45,90,105,120,140,170,200]}},
  tractorMagnitude=[[0,0,0,1,2],[0,0,1,2,3],[0,1,1,2,3],[0,1,2,3,4],[1,2,2,3,4],[1,2,3,4,5],[1,2,3,4,5]],
  tractorSpan=[10,20,40,100,400,21120],tractorSTR=[10,20,40,80,160,320],tractorMP=[2,3,5,11,31,61],repulsorMP=[1,1,2.5,5,10,40],
  autoCombatMP=[2,4,6,8,10,12,13],vibroTargets=[1,1,1,2,3,4,5],
  modulator={'Light':[22,45,72,106,133,165,192],'Medium':[30,60,94,136,172,216,260],'Heavy':[37,75,119,169,214,269,324]},
  firearm={'pistol':['Light',1.15,.75,'handling',60,['single']],'compact-shotgun':['Light',1.4,1.25,'handling',45,['single','sweep']],'smg':['Light',1,.75,'handling',90,['single','burst','auto']],'assault-rifle':['Medium',1.15,1,'handling',120,['single','burst','auto']],'battle-rifle':['Medium',1.4,1.25,'weight',150,['single','burst']],'combat-shotgun':['Medium',1.5,1.25,'weight',60,['single','sweep']],'sniper-rifle':['Heavy',1.5,1.5,'handling',300,['single']],'minigun':['Heavy',1.1,.75,'weight',120,['auto']]},
  grenadeMP=[1,2,4,8,12,20,24],grenadeRadius=[5,5,10,10,15,20,20],healing=[20,40,85,135,175,225,265]),
 assumptions=[
  'New numeric completion is provisional, authorized by the implementation brief; it is not mislabelled as a prior approval.',
  'Exact fractional MP/Weight retained to 1e-6; printed damage, armor and HP floor once. Escaping whole Hex rounds upward only after the operation total.',
  'Quality VI requires relevant base V plus matching Anvilcant V; no Fabrication VI or extra Mounts. Shop acquisition disallows Mastercraft.',
  'Non-handheld ordinary components scale Weight, stock and cost from handheld by sizeScale/.25. Mechanical vehicle subsystem Weight/Load/MP use sizeScale. Canonical machine formulas override generic rows.',
  'Fabricator base output = INT marginal magical contribution plus implement contribution 10/20/35/50/65/80 at I–VI, then existing mana investment ladder. Hardware quality, not Fabrication rank, supplies implement contribution.',
  'Crafting INT references 10/25/50/75/100; manufacturing recipes stock multipliers 1/3/10/30/90, escalating hours and independent provisional Gem/Silver appraisals. These establish no currency exchange or ability to create divine Gem stock.',
  'Heavy dermal primary plating uses ordinary worn armor Weight of matching class/tier; optional ER adds independent .75× ordinary reference Weight. This aligns its burden with the user’s ordinary-armor balance objective. Light dermal retains quarter machine plating.',
  'Cybernetic interface daily bodily Hex = Quality; biological maximum HP displacement 1% per system, restorative implants included. Mana-free aesthetic alterations have neither. Natural END processes floor(natural END/10) chronic Hex/day, never augmented END.',
  'Unsupported tabletop geometry uses actual paths, reach and declared targets; no automated tactical adjudicator or automatic hit is claimed.'
 ])
OUT.mkdir(exist_ok=True)
(OUT/'catalog.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'Compiled {len(components)} components and {len(skills)} skills: {VERSION}')

if __name__=='__main__':
 lines=['# Orbcraft playable component reference','','Generated from `rules/orbcraft/catalog.json`. Existing approved working statistics are retained; numerical completion is **provisional**, authorized November 29. `—` means inapplicable, never an undefined playable value. Vehicle/structure/dermal special calculations are in the construction reference.','', '## Skills','', '| Skill | Ranks | SP/rank | Prerequisites | Unlock |','|---|---:|---:|---|---|']
 for s in skills:lines.append(f"| {s['name']} | {s['ranks']} | {s['cost']} | {json.dumps(s['requires'])} | {s['description']} |")
 lines+=['','## Component profiles','']
 for c in components:
  lines+=[f"### {c['name']}",'',c['description'],'',f"Category: {c['category']}; construct: {json.dumps(c['requires'])}, matching Fabrication and INT; operate: {json.dumps(c['operatingRequires']) or 'ordinary controls'}. Needs: {', '.join(c['needs']) or 'none'}. Manual/remote/autonomous: {c['manual']}/{c['remote']}/{c['automatic']}. Materials (prepared stock proportions): {json.dumps(c['materials'])}. Repairable; intact salvage; Mastercraft eligible; Nymbrin eligible; enchantable: {c['enchantable']}.",'','| Q | W | HP | MP | Range ft | O/D/U | Hit | Capacity | Discharge | Recharge | Gems | Silver | Stock kg | Hours |','|---|---:|---:|---:|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|']
  def f(v):return '—' if v is None else str(round(v,6)) if isinstance(v,float) else str(v)
  for q,r in c['rows'].items():lines.append('| '+' | '.join([q]+[f(r[k]) for k in ['weight','hp','mana','range']]+['/'.join(f(r[k]) for k in ['offense','defense','utility'])]+[f(r[k]) for k in ['accuracy','capacity','discharge','recharge','gemPrice','silverPrice','stockKg','hours']])+' |')
  lines+=['', 'Provisional completion fields: '+', '.join(c['provisionalFields'])+'.','']
 (ROOT/'42_Orbcraft_Playable_Catalogue_PROVISIONAL.md').write_text('\n'.join(lines),encoding='utf-8')
