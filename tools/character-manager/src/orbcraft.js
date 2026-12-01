/* Shared Orbcraft extension. Frozen Warlock/Jester functions remain in the host.
 * All catalogue values come from rules/orbcraft/catalog.json.
 * CommonJS for tests/Combat Lab adapters; wrapped by build.py for offline use.
 */
'use strict';
let Engine=null,configuredRules=null;
const clone=x=>structuredClone(x), uid=()=>crypto.randomUUID();
const R=x=>Math.round((x+Number.EPSILON)*1e6)/1e6;
const sum=a=>a.reduce((s,x)=>s+x,0);
const nonneg=(v,label='value')=>{if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>1e9)throw Error('Invalid '+label);return v;};
const getE=()=>Engine||(typeof __require==='function'?__require('engine'):null);
function configure(e,rules=null){Engine=e;configuredRules=rules;}
function catalog(rules){if(!rules.orbcraft)throw Error('Orbcraft catalogue missing');return rules.orbcraft;}
function def(rules,id){const d=catalog(rules).components.find(x=>x.id===id);if(!d)throw Error('Unknown component '+id);return d;}
function rank(c,id){return Object.values(c.purchases||{}).filter(p=>p.kind==='upgrade'&&p.target==='orb-'+id).length;}
function unlocked(c){return !!c.crafts?.orbcraft?.enabled||Object.values(c.purchases||{}).some(p=>p.kind==='upgrade'&&p.target?.startsWith('orb-'));}
function migrate(c){
 if(!c.orbcraft)c.orbcraft={version:1,objects:{},templates:{},effects:{},log:[],bodilyHex:0,bioMaxLoss:0,tick:0,stock:{}};
 const o=c.orbcraft;if(o.version!==1)throw Error('Unsupported Orbcraft document version');
 o.objects??={};o.templates??={};o.effects??={};o.log??=[];o.bodilyHex??=0;o.bioMaxLoss??=0;o.tick??=0;o.stock??={};
 return c;
}
function objects(c){return c.orbcraft?.objects||{};}
function obj(c,id){const x=objects(c)[id];if(!x)throw Error('Equipment identity not found');return x;}
function descendants(c,id,seen=new Set()){
 if(seen.has(id))throw Error('Circular or duplicate equipment reference');seen.add(id);
 const x=obj(c,id),out=[x];for(const child of x.children||[])out.push(...descendants(c,child,seen));return out;
}
function parents(c){const p={};for(const x of Object.values(objects(c)))for(const id of x.children||[]){if(p[id])throw Error('Component mounted more than once');p[id]=x.id;}return p;}
function rootOf(c,id){const p=parents(c),seen=new Set();while(p[id]){if(seen.has(id))throw Error('Circular equipment');seen.add(id);id=p[id];}return id;}
function ancestors(c,id){const p=parents(c),a=[];while(p[id]){id=p[id];a.push(id);}return a;}
function log(c,text){c.orbcraft.log.push({at:new Date().toISOString(),turn:c.combat?.turn||0,text});c.orbcraft.log=c.orbcraft.log.slice(-100);}
function childDefs(c,rules,x){return descendants(c,x.id).filter(v=>v.kind==='component').map(v=>({x:v,d:def(rules,v.catalogId)}));}
function has(c,rules,x,id){return childDefs(c,rules,x).some(v=>v.d.id===id&&v.x.hp>0);}
function localComponents(c,rules,x){return (x.children||[]).map(id=>obj(c,id)).filter(v=>v.kind==='component').map(v=>({x:v,d:def(rules,v.catalogId)}));}
function stat(c,rules,x){
 const d=def(rules,x.catalogId),q=x.quality,s=catalog(rules),t=s.tables,si=s.sizes.indexOf(x.size),sc=s.sizeScale[si],f=s.qualityFactor[q],cfg=effectiveConfig(c,rules,x),r=clone(d.rows[q]);
 if(!r)throw Error('Unavailable Quality for '+d.name);const ordinaryScale=sc/.25;
 for(const k of ['weight','stockKg','gemPrice','silverPrice','hours'])r[k]=R(r[k]*ordinaryScale);
 const mat=cfg.material||'Boughsteel',material=s.constructionMaterials.find(v=>v.id===mat),mi=material?[material.weight,material.sustained,material.burst]:null;
 if(d.category==='structure'){
  if(!mi)throw Error('Unsupported Structure material');const dm={standard:[1,1],heavy:[2,.5],dynamic:[.5,2]}[cfg.design||'standard'];if(!dm)throw Error('Unknown Structure design');
  r.weight=t.structureWeight[si]*mi[0];r.sustained=t.structureLoad[si]*f*mi[1]*dm[0];r.burst=t.structureLoad[si]*f*mi[2]*dm[1];r.hp=Math.max(1,Math.floor(25*f*sc));
  const spine=cfg.spine||1;if(![.65,.8,.9,1,1.25,1.5,2].includes(spine))throw Error('Invalid structural member modifier');for(const k of ['weight','sustained','burst'])r[k]*=spine;
  if(cfg.sharedBody){r.weight=Math.max(0,r.weight-t.structureWeight[si]*mi[0]);if(spine===1){r.gemPrice=0;r.silverPrice=0;r.stockKg=0;r.hours=0;}}
 }
 if(d.category==='frame'){
  const m=material?[material.frameHP,material.weight]:null,dm={standard:[1,1],reinforced:[1.5,2],fortress:[2.5,4]}[cfg.design||'standard'];
  if(!m||!dm)throw Error('Unknown Frame material/design');r.hp=Math.floor(t.frameHP[q]*t.frameSizeHP[si]*m[0]*dm[0]);r.weight=.5*t.structureWeight[si]*f*m[1]*dm[1];
 }
 if(['structure','frame'].includes(d.category)&&material){r.stockKg*=material.weight;if(mat==='Skyvein'){r.inertialWeight=r.weight;r.gravityWeight=cfg.skyveinFed?r.weight*material.gravity:r.weight;}}
 if(d.category==='supply'||d.id==='hex-cell'){
  for(const k of ['capacity','discharge','recharge'])if(r[k]!=null)r[k]*=ordinaryScale;
  if(d.id==='codex'){
   const design={standard:[1,1,1],reservoir:[2,.5,.75],pulse:[.75,3,.75],rapid:[.75,1,3]}[cfg.design||'standard'];if(!design)throw Error('Invalid Codex design');
   ['capacity','discharge','recharge'].forEach((k,i)=>r[k]*=design[i]);if(cfg.color&&cfg.color!=='any')r.capacity*=1.5;
   if(cfg.chamber){r.weight*=1.25;r.discharge*=.9;}
  }
  if(d.id==='capacitor')r.discharge=r.capacity;
  if(d.id==='hex-cell'){if(cfg.expansion&&cfg.compression)throw Error('Expansion and Compression exclude each other');if(cfg.expansion)r.capacity*=1.5;if(cfg.compression){r.capacity*=2;r.weight*=1.5;}}
 }
 if(d.id==='orb'){r.processing=Math.min(6,q+(cfg.accelerator?1:0));r.computationMultiplier=(cfg.parallel?1.5:1)*(cfg.accelerator?1.5:1);if(cfg.parallel){r.capacity*=2;r.weight*=2;}if(cfg.cipherlock)r.capacity=Math.floor(r.capacity*.75);}
 if(cfg.capacityRack&&['hardlight-screws','wire-emitter'].includes(d.id))r.capacity*=1.5;
 if(d.category==='plating'){
  const [material,cl]=d.roles,cf={light:.25,medium:.5,heavy:1}[cl],mw={boughsteel:1,adamantite:2.5,nullporcelain:.75}[material];r.weight=.5*t.structureWeight[si]*f*cf*mw;
  r.armor=material==='nullporcelain'?0:t.plating[material][cl][q];r.er=material==='nullporcelain'?t.plating[material][cl][q]:0;
 }
 if(d.category==='actuator'||d.category==='articulation'){
  const a=d.category==='actuator',dm={standard:[1,1,1,1],force:[2,3,3,3],lightweight:[.75,.5,.75,1],economical:[.75,1.5,1,.5],task:[2,2,2,2]}[cfg.design||'standard'];if(!dm||a&&cfg.design==='task')throw Error('Unsupported mechanical design');
  r[a?'STR':'DEX']=(a?t.actuatorSTR[q]*t.sizeSTR[si]:t.articulationDEX[q])*dm[0];
  r.weight=(a?t.actuatorWeight[q]:t.articulationWeight[q])*sc*dm[1];const load=(a?t.actuatorWeight[q]:t.articulationWeight[q])*sc*dm[2];
  r.mana=(a?t.actuatorMP[q]:t.articulationMP[q])*sc*dm[3];r.sustained=load*(a&&cfg.duty==='lifting'?2:1);r.burst=a?(cfg.duty==='lifting'?0:cfg.duty==='combat'?2:1)*load:0;
 }
 if(d.category==='propulsion'){
  const fam=t.propulsionFamilies[d.id],dm={standard:[1,1,1,1,1],racing:[1,2,2,2,2],hauling:[2,.75,2,2,1.5],endurance:[.75,.75,1.5,1,.5]}[cfg.design||'standard'];if(!dm)throw Error('Unknown propulsion design');
  r.torque=64*f*sc*fam[0]*dm[0];r.speed=20*f*fam[1]*dm[1];r.weight=12*f*sc*dm[2];r.mana=2*f*sc*fam[2]*dm[4];r.sustained=16*f*sc*fam[3]*dm[3];r.burst=16*f*sc*fam[4]*dm[3];
 }
 if(d.category==='cybernetic'){
  r.attributeBonus=d.attribute?t.attributes[q]:0;r.displacement=.01;r.chronicHex=q;r.mana=0;
  if(d.id==='wired-reflexes')r.initiative=q;
  if(d.id==='pain-editor')r.reserveCap=25*q;
  if(d.id==='heavy-dermal'||d.id==='light-dermal'){
   const material=cfg.material==='Adamantite'?'adamantite':'boughsteel',cl=cfg.class||'medium';if(!['light','medium','heavy'].includes(cl))throw Error('Choose dermal plating class');
   const fraction=d.id==='light-dermal'?.25:1;r.armor=t.plating[material][cl][q]*fraction;r.er=cfg.er?t.plating.nullporcelain[cfg.er][q]*fraction:0;
   if(d.id==='heavy-dermal'){
    const conventional=rules.equipmentCatalogue.find(p=>p.category==='armor'&&p.material==='Boughsteel'&&p.handling?.toLowerCase()===cl);r.weight=conventional?.weight[Math.min(q,5)-1]??(cl==='light'?6:cl==='medium'?12:20)*f;
    if(cfg.material==='Adamantite')r.weight*=2.5;if(cfg.er){const erc=rules.equipmentCatalogue.find(p=>p.category==='armor'&&p.material==='Boughsteel'&&p.handling?.toLowerCase()===cfg.er);r.weight+=(erc?.weight[Math.min(q,5)-1]??12*f)*.75;}
   }else r.weight=.25*(.5*4*f)*{light:.25,medium:.5,heavy:1}[cl]*(material==='adamantite'?2.5:1);
   if(cfg.er&&d.id==='light-dermal')r.weight+=.25*(.5*4*f)*{light:.25,medium:.5,heavy:1}[cfg.er]*.75;
  }
 }
 if(d.id==='barrier'){r.mana*=ordinaryScale;r.range=t.barrierRange[si];}
 if(isHardlight(d.id)){r.mana*=ordinaryScale;r.range=t.hardlightRange[si];}
 for(const k of Object.keys(r))if(typeof r[k]==='number')r[k]=R(r[k]);return r;
}
function makeComponent(c,rules,id,quality=1,size='handheld',config={},acquisition='owned'){
 migrate(c);const d=def(rules,id),s=catalog(rules);
 if(!Number.isInteger(quality)||!d.qualities.includes(quality)||!s.sizes.includes(size))throw Error('Illegal component Quality/size');
 if(acquisition==='shop'&&quality===6)throw Error('Mastercraft is not divine shop stock');
 if(acquisition==='craft'){
  if(rank(c,'fabrication')<Math.min(quality,5))throw Error('Matching Fabrication rank required');
  for(const [key,n] of Object.entries(d.requires)){const need=key===d.root?Math.max(n,Math.min(quality,5)):n;if(rank(c,key)<need)throw Error('Requires '+key+' '+need);}
  if(getE().calculate(c,rules).attributes.INT<s.tables.integrationINT[Math.min(quality,5)])throw Error('Crafting INT requirement not met');
  if(quality===6&&!config.anvilcantMaster)throw Error('Mastercraft VI requires actual matching Anvilcant V collaborator');
  if(id==='leywell')throw Error('Leywell manufacture belongs to qualified Centaur engineering; acquire reservoir separately');
 }
 const x={id:uid(),kind:'component',catalogId:id,quality,size,name:d.name,config:clone(config),hp:1,maxHPLoss:0,children:[],equipped:false,acquisition,materials:clone(['structure','frame'].includes(d.category)?{[config.material||'Boughsteel']:1}:d.materials)};
 const r=stat(c,rules,x);x.hp=r.hp;
 if(['codex','leywell','capacitor'].includes(id))x.pool={contents:{},spent:0,received:0,turn:0,expiresAt:null};
 if(id==='hex-cell')x.storedHex=0;
 if(id==='hardlight-screws'||id==='wire-emitter')x.deployed=0;
 if(d.category==='launcher')x.loaded=[];
 if(id==='prismind-host')x.mind=null;
 if(id==='autoinjector')x.loaded=[];
 if(id==='repair-kit')x.charges=5;
 if(acquisition==='craft'){
  const recipe=Object.fromEntries(Object.entries(x.materials).map(([k,v])=>[k,R(v*r.stockKg)]));
  for(const [key,n] of Object.entries(recipe))if((c.orbcraft.stock[key]||0)+1e-6<n)throw Error('Need '+n+' kg prepared '+key);
  for(const [key,n] of Object.entries(recipe))c.orbcraft.stock[key]=R(c.orbcraft.stock[key]-n);x.constructionHours=r.hours;
 }
 c.orbcraft.objects[x.id]=x;return x;
}
function makeContainer(c,rules,kind,name='New gadget',size='handheld',config={}){
 migrate(c);if(!['gadget','assembly'].includes(kind)||!catalog(rules).sizes.includes(size))throw Error('Invalid construction kind or size');
 const x={id:uid(),kind,name,size,children:[],config:clone(config),equipped:false,sources:{},operator:{mode:'manual',id:c.id},hp:null,maxHPLoss:0};c.orbcraft.objects[x.id]=x;return x;
}
function mount(c,rules,childId,parentId){
 const child=obj(c,childId),parent=obj(c,parentId);if(parent.kind==='component')throw Error('Mount into a gadget or assembly');
 if(child.id===parent.id||descendants(c,childId).some(x=>x.id===parent.id))throw Error('Circular equipment nesting');
 if(parents(c)[childId])throw Error('Unmount the existing parent before transfer');
 if(catalog(rules).sizes.indexOf(child.size)>catalog(rules).sizes.indexOf(parent.size))throw Error('Installed equipment is larger than its host');
 if(parent.kind==='gadget'&&child.kind!=='component')throw Error('Gadget contains components; nested gadgets belong to assemblies');
 if(child.kind==='component'){
  const d=def(rules,child.catalogId),local=localComponents(c,rules,parent);
  if(d.category==='submodule'&&!compatibleSubmodule(c,rules,parent,d.id))throw Error('Incompatible submodule; install its functional primary first');
  if(d.category==='submodule'){const candidates=submoduleTargets(c,rules,parent,d.id),target=child.config.targetId?candidates.find(v=>v.id===child.config.targetId):candidates.find(v=>v.quality===child.quality);if(!target||child.quality!==target.quality)throw Error('Submodule must match its target component Quality');if(local.some(v=>v.d.id===d.id&&(!v.x.config.targetId||v.x.config.targetId===target.id)))throw Error('Only one submodule of this type per target');child.config.targetId=target.id;const conflict={'expansion-chamber':'compression-chamber','compression-chamber':'expansion-chamber'}[d.id];if(conflict&&local.some(v=>v.d.id===conflict&&(!v.x.config.targetId||v.x.config.targetId===target.id)))throw Error('Expansion and Compression exclude each other');}
  if(d.category==='structure'&&local.some(y=>y.d.category==='structure'))throw Error('One Structure per construction');
  if(d.category==='frame'&&local.some(y=>y.d.category==='frame'))throw Error('One Frame per assembly');
 }
 parent.children.push(childId);child.equipped=false;
 const mounts=mountCount(c,rules,parent),cap=mountLimit(c,parent);if(mounts>cap){parent.children.pop();throw Error('Assembly functional Mount limit '+cap+' exceeded');}
 return parent;
}
function unmount(c,id){const p=parents(c)[id];if(p){const parent=obj(c,p);parent.children=parent.children.filter(x=>x!==id);}for(const x of Object.values(objects(c)))if(x.sources)for(const [key,ids] of Object.entries(x.sources))x.sources[key]=ids.filter(v=>v!==id);module.exports.pruneNetworks?.(c);return obj(c,id);}
function remove(c,id){if(parents(c)[id])throw Error('Unmount first');if(obj(c,id).children?.length)throw Error('Dismantle or unmount installed parts first');delete c.orbcraft.objects[id];}
function compatibleSubmodule(c,rules,x,id){
 return submoduleTargets(c,rules,x,id).length>0;
}
function isFunctional(d){return ['weapon','field','fabricator','launcher','implement'].includes(d.category);}
function mountCount(c,rules,x){return childDefs(c,rules,x).filter(v=>isFunctional(v.d)).length;}
function mountLimit(c,x){const rankN=x.config.fabricationRank??rank(c,'fabrication'),general=[0,1,2,4,8,16][Math.min(5,rankN)]||0,cap=x.size==='miniature'?2:x.config.form==='weapon'?4:x.config.form==='suit'?8:16;return Math.min(general,cap);}
function derived(c,rules,id,selectedPrimary=null){
 const x=obj(c,id);if(x.kind==='component'){const s=stat(c,rules,x);return {...s,hpMax:Math.max(0,s.hp-x.maxHPLoss),weight:s.weight,quality:x.quality};}
 const s=catalog(rules),t=s.tables,entries=childDefs(c,rules,x).map(v=>({...v,s:stat(c,rules,v.x)})),local=localComponents(c,rules,x).map(v=>({...v,s:stat(c,rules,v.x)}));
 const own=local.filter(v=>v.d.category==='structure'),fr=local.find(v=>v.d.category==='frame'),pr=local.find(v=>isFunctional(v.d)&&(!selectedPrimary||v.x.id===selectedPrimary)),ids=new Set(local.filter(v=>v.x.hp>0&&(!selectedPrimary||v.d.category!=='submodule'||!v.x.config.targetId||v.x.config.targetId===selectedPrimary||!local.some(p=>p.x.id===v.x.config.targetId&&isFunctional(p.d)))).map(v=>v.d.id));if(selectedPrimary&&!pr)throw Error('Selected functional component is not installed here');
 let weight=sum(entries.map(v=>v.s.weight)),hp=fr?.s.hp??Math.max(1,Math.floor(25*(pr?s.qualityFactor[pr.x.quality]:1))),offense=pr?.s.offense??0,defense=pr?.s.defense??0,utility=pr?.s.utility??0,range=pr?.s.range??0,accuracy=pr?.s.accuracy??0,mana=pr?.s.mana??0,magnitude=pr?.s.magnitude??0;
 const bodyHousings=descendants(c,x.id).filter(v=>v.kind!=='component'&&v.config.body&&!localComponents(c,rules,v).some(z=>z.d.id==='hardlight'));let bodyPrice=0;
 for(const housing of bodyHousings){const b=housing.config.body,physical=housing.config.physical||'standard',f={standard:[1,1],lightweight:[.75,.5],reinforced:[1.5,1.5]}[physical];weight+=(b.weight||0)*f[1];bodyPrice+=(b.price||0);}
 const factors={offense:1,defense:1,utility:1,mana:1};
 for(const [id,k] of [['offensive-amplifier','offense'],['defensive-amplifier','defense'],['utility-amplifier','utility']])if(ids.has(id)){factors[k]*=1.5;factors.mana*=1.5;}
 if(ids.has('high-output-regulator')||ids.has('amplifier')){for(const k of ['offense','defense','utility'])factors[k]*=1.5;factors.mana*=1.5;}
 if(ids.has('efficiency-regulator')||ids.has('economizer')){for(const k of ['offense','defense','utility'])factors[k]*=.9;factors.mana*=.75;}
 if(ids.has('focus-lens')){accuracy+=2;range*=.5;}if(ids.has('extended-field-lens')){range*=2;for(const k of ['offense','defense','utility'])factors[k]*=.75;}
 if(ids.has('strip-calibrator')){accuracy+=2;for(const k of ['offense','defense','utility'])factors[k]*=.75;}
 if(ids.has('collimator'))range*=1.5;if(ids.has('magnitude-lens'))magnitude=Math.min(5,magnitude+1);if(ids.has('screw-driver')){for(const k of ['offense','defense','utility'])factors[k]*=1.5;factors.mana*=1.5;}
 if(ids.has('screw-recycler')){factors.mana*=.75;for(const key of ['offense','defense','utility'])factors[key]*=.9;}
 if(ids.has('freefield-projector'))range=30;
 offense*=factors.offense;defense*=factors.defense;utility*=factors.utility;mana*=factors.mana;
 const plates=entries.filter(v=>v.d.category==='plating');let armor=Math.max(0,...plates.map(v=>v.s.armor||0)),er=Math.max(0,...plates.map(v=>v.s.er||0));
 const STR=Math.max(0,...entries.filter(v=>v.d.category==='actuator').map(v=>v.s.STR||0)),DEX=Math.max(0,...entries.filter(v=>v.d.category==='articulation'&&v.x.config.design!=='task').map(v=>v.s.DEX||0));
 const engines=entries.filter(v=>v.d.category==='propulsion'),engine=engines.find(v=>v.x.config.active!==false),torque=engine?.s.torque??0,speed=engine?.s.speed??0,burden=torque?weight/torque:0;
 const br=burden<=1?[1,Math.max(.5,burden),0,0]:burden<=1.25?[.8,1.25,-2,0]:burden<=1.5?[.65,1.5,-3,0]:burden<=1.75?[.55,1.75,-4,-2]:burden<=2?[.5,2,-6,-3]:[0,0,-8,-4];
 const mechanics=entries.filter(v=>['actuator','articulation'].includes(v.d.category)).concat(engine?[engine]:[]),sustained=sum(mechanics.map(v=>v.s.sustained)),burst=sum(mechanics.map(v=>Math.max(v.s.sustained,v.s.burst)));
 const supported=x.config.form==='cybernetic'?sum(entries.filter(v=>!['structure','cybernetic'].includes(v.d.category)).map(v=>v.s.weight)):(x.kind==='gadget'||x.config.form==='weapon')&&(x.config.body||pr?.d.category==='launcher')?sum(entries.filter(v=>v.d.category!=='structure'&&!(pr?.d.category==='launcher'&&v.x.id===pr.x.id)).map(v=>v.s.weight)):weight;
 const gravityDelta=sum(entries.map(v=>(v.s.gravityWeight??v.s.weight)-v.s.weight)),gravityWeight=Math.max(0,weight+gravityDelta),loadS=Math.max(0,supported+gravityDelta)+sustained,loadB=supported+burst,capacityS=own[0]?.s.sustained??0,capacityB=own[0]?.s.burst??0;
 const supply=entries.filter(v=>['codex','capacitor','leywell'].includes(v.d.id)),pools=supply.map(v=>({id:v.x.id,name:v.x.name,capacity:v.s.capacity,current:sum(Object.values(v.x.pool?.contents||{})),discharge:v.s.discharge,recharge:v.s.recharge,kind:v.d.id}));
 const quality=entries.length?sum(entries.filter(v=>v.d.category!=='submodule').map(v=>v.x.quality))/Math.max(1,entries.filter(v=>v.d.category!=='submodule').length):1;
 const hpMax=Math.max(0,hp-(fr?.x.maxHPLoss||0)-x.maxHPLoss),maxHP=fr?fr.x.hp:x.hp==null?hpMax:x.hp;
 return {id:x.id,name:x.name,weight:R(weight),gravityWeight:R(gravityWeight),inertialWeight:R(weight),hpMax:Math.floor(hpMax),hp:Math.min(maxHP,hpMax),quality:R(quality),offense:R(offense),defense:R(defense),utility:R(utility),range:R(range),accuracy:R(accuracy),mana:R(mana),magnitude,armor,er,STR,DEX,torque,speed:speed*br[0],designedSpeed:speed,burden,evasion:Math.min(10,Math.floor(DEX/20)+Math.min(5,Math.floor(speed/20)))+br[2],accuracyPenalty:br[3],flightPossible:!!engine&&['rotor','thrust','arcane-propulsion'].includes(engine.d.id)&&Math.max(0,gravityWeight)/(torque||1)<=1.5,operatingMP:R(sum(mechanics.map(v=>v.s.mana*(v===engine?br[1]:1)))),capacityS,capacityB,loadS:R(loadS),loadB:R(loadB),structureDC:S=>S<=1?null:S<=1.5?10:S<=2?15:Infinity,mounts:mountCount(c,rules,x),mountLimit:mountLimit(c,x),pools,entries,primary:pr?.d.id,primaryId:pr?.x.id,submodules:[...ids],factors,costGem:R(sum(entries.map(v=>v.s.gemPrice))+bodyPrice),costSilver:R(sum(entries.map(v=>v.s.silverPrice))+bodyPrice),stockKg:R(sum(entries.map(v=>v.s.stockKg))),hours:R(sum(entries.map(v=>v.s.hours))),integrationRequirement:t.integrationINT[Math.max(1,Math.min(5,Math.ceil(quality)))]};
}
function validation(c,rules,id=null){
 const errors=[];try{parents(c);for(const x of Object.values(objects(c)))if(!parents(c)[x.id])descendants(c,x.id);}catch(e){return [e.message];}
 const roots=id?[obj(c,id)]:Object.values(objects(c));for(const x of roots){
  if(x.kind==='component'){try{const st=stat(c,rules,x);if(x.hp<0||x.hp>Math.max(0,st.hp-x.maxHPLoss))errors.push(x.name+': illegal current HP');if(x.pool){const values=Object.values(x.pool.contents);if(values.some(v=>typeof v!=='number'||!Number.isFinite(v)||v<0)||sum(values)>(st.capacity||0)+1e-6)errors.push(x.name+': invalid mana contents');if(x.config.color&&x.config.color!=='any'&&Object.keys(x.pool.contents).some(k=>k!==x.config.color&&x.pool.contents[k]>0))errors.push(x.name+': affinity mismatch');}}catch(e){errors.push(e.message);}continue;}
  try{
   const d=derived(c,rules,x.id),local=localComponents(c,rules,x),all=childDefs(c,rules,obj(c,rootOf(c,x.id))),hasType=k=>all.some(v=>(v.d.id===k||v.d.category===k)&&v.x.hp>0),prim=local.filter(v=>isFunctional(v.d));
   if(x.kind==='gadget'&&prim.length!==1&&!local.some(v=>v.d.category==='cybernetic'))errors.push(x.name+': install exactly one functional primary');
   if(!local.some(v=>v.d.category==='structure'))errors.push(x.name+': Structure is required');
   if(x.kind==='assembly'&&['vehicle','personal','industrial'].includes(x.size)&&!local.some(v=>v.d.category==='frame'))errors.push(x.name+': Frame is required');
   if(d.mounts>d.mountLimit)errors.push(x.name+': functional Mount cap exceeded');
   for(const {x:p,d:pd} of prim){
    if(p.hp<=0)errors.push(x.name+': primary component destroyed');
    for(const req of pd.needs){const direct=x.config.directFeed&&['supply','hex-cell','hex-filter'].includes(req),okay=direct|| (req==='control'?['manual-controls','orb','transceiver','trigger'].some(hasType):req==='supply'?['codex','capacitor','leywell'].some(hasType):hasType(req));if(!okay)errors.push(x.name+': requires '+req);}
    if(pd.requiresBody&&!x.config.body)errors.push(x.name+': choose conventional weapon body');
    if(pd.allowedDelivery&&x.config.delivery&&!pd.allowedDelivery.includes(x.config.delivery))errors.push(x.name+': invalid delivery for '+pd.name);
    if(x.operator?.mode==='autonomous'&&!pd.automatic)errors.push(x.name+': Fabricators cannot be automated');
   }
   for(const {d:sub} of local.filter(v=>v.d.category==='submodule'))if(!compatibleSubmodule(c,rules,x,sub.id))errors.push(x.name+': incompatible '+sub.name);
   const structs=local.filter(v=>v.d.category==='structure');if(structs.some(v=>v.x.config.sharedBody)&&!x.config.body&&!local.some(v=>v.d.category==='launcher'))errors.push(x.name+': shared-body Structure requires actual weapon body');
   if(structs.some(v=>v.x.hp<=0))errors.push(x.name+': load-bearing Structure destroyed');
   if(d.capacityS&&d.loadS>d.capacityS)errors.push(x.name+': safety limiter blocks Sustained overload ('+R(d.loadS/d.capacityS*100)+'%)');
   if(d.capacityB&&d.loadB>d.capacityB)errors.push(x.name+': safety limiter blocks Burst overload ('+R(d.loadB/d.capacityB*100)+'%)');
  }catch(e){errors.push(x.name+': '+e.message);}
 }errors.push(...cyberneticIssues(c,rules));return errors;
}
function integration(capability,required,assisted=false){const i=required?capability/required:1;if(i<.25)return {ratio:i,performance:0,multiplier:Infinity};let performance=i<1?.5+.5*i:1,multiplier=i<=1?2**(4*(1-i)):Math.max(.25,1-.25*(i-1));if(assisted){performance=Math.max(0,1-2*(1-performance));multiplier*=.5;}return {ratio:i,performance,multiplier};}
function equipmentView(c,rules){
 if(!c.orbcraft)return c;const view=clone(c),o=objects(c),p=parents(c),active=Object.values(o).filter(x=>x.equipped&&!p[x.id]);
 for(const x of active){
  const d=derived(c,rules,x.id);let weight=d.gravityWeight??d.weight;
  if(x.kind==='component')continue;
  const entries=d.entries,cyber=entries.filter(v=>v.d.category==='cybernetic'&&v.x.hp>0),soft=x.config.softened&&d.submodules.includes('armor-softening');
  if(soft)weight-=sum(cyber.filter(v=>v.d.id==='heavy-dermal').map(v=>v.s.weight*.75));
  const handlingWeapon=x.config.form==='weapon'&&x.config.body?.governing==='DEX';
  view.equipment['orb-'+x.id]={id:'orb-'+x.id,name:x.name,weight:handlingWeapon?0:weight,quantity:1,equipped:true,category:'gadget',modifiers:{...(x.config.enchantment?.modifiers||{})},profileModifiers:{}};
  for(const v of cyber){const key='orb-'+v.x.id,mods={};if(v.d.attribute)mods[v.d.attribute]=v.s.attributeBonus;if(v.d.id==='wired-reflexes')mods.initiative=v.s.initiative;if(v.d.id==='synthetic-musculature'&&v.x.active){mods.damage=.5*v.s.attributeBonus;mods.physical=-2;}
   view.equipment[key]={id:key,name:v.d.name,weight:0,equipped:true,cybernetic:true,category:'cybernetic',modifiers:mods,profileModifiers:{}};
  }
 }return view;
}
function applyStats(c,rules,d){
 if(!c.orbcraft)return d;const p=parents(c),entries=Object.values(objects(c)).filter(x=>x.equipped&&!p[x.id]&&x.kind!=='component').flatMap(x=>derived(c,rules,x.id).entries.map(v=>({...v,host:x}))),cyber=entries.filter(v=>v.d.category==='cybernetic'&&v.x.hp>0);
 const loss=R(d.naturalHP*sum(cyber.map(v=>v.s.displacement)))+(c.orbcraft.bioMaxLoss||0);d.hp=Math.max(1,Math.floor(d.hp-loss));d.shimmer=c.hero?d.hp:0;d.orbcraft={bioLoss:loss,bodilyHex:c.orbcraft.bodilyHex,lightArmor:0,heavyArmor:0,softened:false};
 const bonusEND=sum(cyber.filter(v=>v.d.attribute==='END').map(v=>v.s.attributeBonus));if(bonusEND){const marginal=getE().naturalHP(d.attributes.END)-getE().naturalHP(Math.max(1,d.attributes.END-bonusEND));d.hp=Math.max(1,d.hp-marginal);d.shimmer=c.hero?d.hp:0;}
 const light=Math.max(0,...cyber.filter(v=>v.d.id==='light-dermal').map(v=>v.s.armor||0)),heavy=cyber.filter(v=>v.d.id==='heavy-dermal').map(v=>({...v,soft:v.host.config.softened&&has(c,rules,v.host,'armor-softening')})),heavyAR=Math.max(0,...heavy.filter(v=>!v.soft).map(v=>v.s.armor||0)),worn=sum(Object.values(c.equipment).filter(v=>v.equipped&&v.category==='armor').map(v=>(v.modifiers?.armor||0)+(v.profileModifiers?.armor||0)));
 d.stats.armor+=Math.max(0,heavyAR-worn)+light;d.stats.er+=Math.max(0,...cyber.map(v=>v.s.er||0));
 const projectionArmor=Math.max(0,...Object.values(objects(c)).filter(x=>x.kind!=='component'&&obj(c,rootOf(c,x.id)).equipped).flatMap(g=>localComponents(c,rules,g).filter(v=>v.d.id==='hardlight-armor'&&v.x.active).map(v=>hardlightArmor(c,rules,g,v.x.id))));d.stats.armor+=Math.max(0,projectionArmor-Math.max(worn,heavyAR));

 const chosen=heavy.find(v=>!v.soft&&v.s.armor>=worn&&(v.s.armor>worn||v.host.config.activePrimary==='dermal')&&v.s.armor===heavyAR);
 if(chosen&&has(c,rules,chosen.host,'deflecting-plating'))d.stats.evasion+=chosen.x.quality;
 d.capacity+=sum(cyber.filter(v=>v.d.id==='reinforced-skeleton').map(v=>v.s.attributeBonus));d.handlingBonus=sum(cyber.filter(v=>v.d.id==='lightweight-skeleton').map(v=>v.s.attributeBonus));
 d.stats.accuracy=getE().training(c,'accuracy');d.stats.agility=d.stats.evasion;d.stats.poise=Math.floor(d.attributes.STR/20)+d.stats.accuracy;
 const linked=activeGuardMachine(c);if(c.hero&&linked)d.shimmer=Math.max(d.hp,derived(c,rules,linked.id).hpMax);
 const painMax=Math.max(0,...cyber.filter(v=>v.d.id==='pain-editor').map(v=>Math.min(.25*d.hp,v.s.reserveCap)));d.shimmer=R(d.shimmer+painMax);d.orbcraft.painMax=R(painMax);
 d.orbcraft={...d.orbcraft,lightArmor:light,heavyArmor:heavyAR,softened:heavy.some(v=>v.soft)};return d;
}
function sourceCandidates(c,rules,gadget){
 const g=obj(c,gadget),p=parents(c),ids=new Set((g.kind==='assembly'?(g.children||[]).map(id=>obj(c,id)).filter(x=>x.kind==='component'):descendants(c,g.id)).map(x=>x.id));for(const a of ancestors(c,g.id)){for(const child of obj(c,a).children||[]){const v=obj(c,child);if(v.kind==='component')ids.add(v.id);}}
 return [...ids].map(id=>obj(c,id)).filter(x=>['codex','capacitor','leywell'].includes(x.catalogId)&&x.hp>0);
}
function assignSources(c,rules,gadget,ids){const g=obj(c,gadget),allowed=sourceCandidates(c,rules,gadget).map(x=>x.id);if(!Array.isArray(ids)||new Set(ids).size!==ids.length||ids.some(id=>!allowed.includes(id)))throw Error('Choose unique connected dedicated/shared sources');g.sources.default=[...ids];}
function tick(c){return c.orbcraft?.tick??c.combat?.turn??0;}
function poolAvailable(c,rules,x,color){const s=stat(c,rules,x),p=x.pool;if(!p)return 0;if(p.expiresAt!=null&&c.orbcraft.tick>=p.expiresAt)return 0;return Math.min(p.contents[color]||0,Math.max(0,(s.discharge||0)-(p.turn===tick(c)?p.spent:0)));}
function planPayment(c,rules,gadget,amount,color='neutral',componentId=null){
 nonneg(amount,'MP');const g=obj(c,gadget);
 if(g.config.directFeed){if(['moontouched','thornguard'].includes(c.race))throw Error('This race cannot directly spend natural body mana');const plan=[];let left=amount;for(const pool of Object.values(c.resources.mana).filter(p=>p.location==='body'&&(color==='any'||poolColor(p)===color))){const n=Math.min(left,pool.current);if(n>0){const problem=typeof __require==='function'?__require('jester').manaProblem(c,rules,pool.id,n):'';if(problem)throw Error(problem);plan.push({id:pool.id,color:poolColor(pool),amount:R(n),personal:true});left=R(left-n);}if(left<=1e-6)break;}if(left>1e-6)throw Error('Insufficient compatible personal mana');return plan;}
 const linked=module.exports.networkSources(c,rules,gadget,componentId),candidates=linked===undefined?sourceCandidates(c,rules,gadget):linked.map(key=>objects(c)[key]).filter(x=>x?.pool&&x.hp>0),assigned=g.sources?.[componentId]||g.sources?.default,srcs=linked!==undefined?candidates:assigned?.length?assigned.map(id=>candidates.find(x=>x.id===id)).filter(Boolean):candidates;let left=R(amount);const plan=[];
 for(const s of srcs){const colors=color==='any'?Object.keys(s.pool.contents):[color];for(const col of colors){const totalUsed=sum(plan.filter(p=>p.id===s.id).map(p=>p.amount)),remainingDischarge=Math.max(0,(stat(c,rules,s).discharge||0)-(s.pool.turn===tick(c)?s.pool.spent:0)-totalUsed),n=R(Math.min(left,s.pool.contents[col]||0,remainingDischarge,poolAvailable(c,rules,s,col)));if(n>0){plan.push({id:s.id,color:col,amount:n});left=R(left-n);}if(left<=1e-6)break;}if(left<=1e-6)break;}
 if(left>1e-6)throw Error('Insufficient compatible mana or source discharge ('+R(left)+' MP short)');return plan;
}
function poolColor(p){return ['red','blue','green','white','black'].includes(p.color)?p.color:'neutral';}
function authorize(c,rules,g){
 const root=obj(c,rootOf(c,g.id));if(!root.equipped)throw Error('Equip the construction first');
 if(g.hp===0||root.hp===0||root.kind==='assembly'&&derived(c,rules,root.id).hp<=0)throw Error('Destroyed equipment cannot operate');
 if(g.config.disabledUntil>tick(c)||root.config.disabledUntil>tick(c))throw Error('Machine inoperable this turn after instability');
 if(has(c,rules,root,'biocode')&&!(root.config.authorized||[c.id]).includes(g.operator?.id||c.id))throw Error('Biocoded operator not authorized');
}
function supportedModes(primary,submodules=[]){
 const modes={
  'omniwrench':['use','utility',...(submodules.includes('inspection-lens')?['inspect']:[])],
  'hardlight-screws':['use','utility','repair','retrieve'],
  'arcane-welder':['use','utility'],
  'fluxglue':['use','utility'],
  'wire-emitter':['use','utility','siphon','charged','repair','retrieve'],
  'magne-emitter':['utility',...(submodules.includes('magnetization-projector')?['magnetize']:[])],
  'tractor':['use','utility'],
  'repulsor':['use','utility','charge'],
  'barrier':['utility','sustain','use'],
  'hardlight':['use','utility','sustain'],
  'hardlight-armor':['utility','sustain'],
  'hardlight-shield':['utility','sustain'],
  'disruptor':['use','interference']
 };return modes[primary]||['use'];
}
function quote(c,rules,id,options={}){
 const g=obj(c,id),d=derived(c,rules,id,options.componentId),s=catalog(rules),t=s.tables,E=getE(),ch=E.calculate(c,rules),actions=options.actions??1,investment=options.investment??1,mag=options.magnitude??0,mode=options.mode||'use',primary=d.primary,color=options.color||g.config.affinity||'neutral',offensive=!['inspect','repair','transfer','retrieve','utility','magnetize','sustain','charge','activate-machine'].includes(mode),errors=[];
 if(![1,2].includes(actions))errors.push('Choose one or two actions');if(!Number.isInteger(mag)||mag<0||mag>d.magnitude)errors.push('Magnitude exceeds hardware');
 let mana=d.mana,raw=d.offense,defense=d.defense,utility=d.utility,accuracy=d.accuracy,range=d.range,ammo=0,wire=0,status=0,ap=0,kind='energy',extra={};
 const primaryObj=d.primaryId?obj(c,d.primaryId):null,pr=primaryObj?def(rules,primaryObj.catalogId):null,q=primaryObj?.quality||1;
 const operatorRoot=obj(c,rootOf(c,id)),operator=operatorRoot.kind==='assembly'?operatorRoot.operator:g.operator,operatorId=operator?.id||c.id,mind=operatorId===c.id?null:descendants(c,operatorRoot.id).map(x=>x.mind).find(m=>m?.identity===operatorId);
 if(operatorId!==c.id&&!mind)errors.push('Assigned living mind is not present in the hosting assembly');
 const trained=key=>mind?(mind.skills?.[key==='physical'||key==='magic'?'accuracy':key]||0):E.training(c,key);
 if(mind){ch.attributes={...ch.attributes,...mind.conventional};ch.attributes.INT=mind.conventional?.INT||10;}

 if(!pr)errors.push('This construction has no active primary');
 if(!supportedModes(primary,d.submodules).includes(mode))errors.push('This hardware does not support that operation');
 if(pr?.category==='fabricator'){
  if((mind?(mind.skills?.fabrication||0):rank(c,'fabrication'))<Math.min(q,5))errors.push('Fabrication '+Math.min(q,5)+' operating proficiency required');
  if(g.operator?.mode==='autonomous')errors.push('Fabricators cannot be automated');
  const ix=t.fabricationMP.indexOf(investment);if(ix<0)errors.push('Unsupported mana investment');const ratio=t.investment[Math.max(0,ix)],base=10+E.marginalSTR(ch.attributes.INT)+t.fabricatorImplement[q];
  raw=base*ratio*d.factors.offense;defense=base*ratio*d.factors.defense;utility=base*ratio*d.factors.utility;mana=investment*d.factors.mana;
  const surcharge=['fluxglue'].includes(primary)||mode==='magnetize'?2:0;if(surcharge&&mag>3)errors.push('Two-rank surcharge prohibits Magnitude 4 and 5');mana+=mag? t.magnitudeMP[Math.min(5,mag+surcharge)]:surcharge?t.magnitudeMP[2]:0;
  accuracy=(mind?Math.floor((ch.attributes.INT+ch.attributes.DEX)/20):ch.stats.magic-E.training(c,'magic'))+trained('accuracy')+(d.accuracy-s.accuracy[q]);
  if(primary==='hardlight-screws'){
   ammo=options.screws??1;if(!Number.isInteger(ammo)||ammo<1||ammo>4)errors.push('Use 1-4 screws per attack');const cap=primaryObj.deployed||0,capacity=stat(c,rules,primaryObj).capacity;if(cap+ammo>Math.floor(capacity))errors.push('Not enough undeployed screws');
   raw*=1+.25*(ammo-1);defense*=1+.25*(ammo-1);utility*=1+.25*(ammo-1);
  }
  if(primary==='wire-emitter'){
   wire=options.wire??5;if(!Number.isFinite(wire)||wire<0)errors.push('Invalid wire length');if((primaryObj.deployed||0)+wire>stat(c,rules,primaryObj).capacity)errors.push('Wire capacity exceeded');
   if(mode==='siphon')extra.siphon=R(utility/25);if(mode==='charged')status=.5*raw;
  }
  if(primary==='omniwrench'){kind=d.submodules.includes('hydraulic-jaws')?'piercing':'physical';const shape=rules.equipmentCatalogue.find(p=>p.category==='weapon'&&p.handling==='Light'&&p.modes?.some(m=>m.name.includes('Blunt'))),inherent=shape?.modes.find(m=>m.name.includes('Blunt')).damage[Math.min(5,q)-1]??.75*s.power[q];raw=(inherent+10+E.marginalSTR(ch.attributes.INT)+trained('damage'))*d.factors.offense;if(kind==='piercing')ap=Math.floor(raw*.5);extra.throwDistance=40*q;}
  if(primary==='arcane-welder'){kind='fire';status=raw;extra.burning=d.submodules.includes('red-projector')?.5*raw:0;if(extra.burning&&color!=='red')errors.push('Red projector requires red mana');}
  if(primary==='fluxglue'){status=1.5*raw;raw=0;extra.adhesiveHP=defense;extra.hardensAt=c.orbcraft.tick+10;}
  if(primary==='magne-emitter'&&!d.submodules.includes('freefield-projector')&&!options.connectedMetal)errors.push('Continuous metal connection required');
  if(mode==='inspect'){mana=.5;raw=0;if(!d.submodules.includes('inspection-lens'))errors.push('Inspection Lens required');}
  if(mode==='repair'){raw=0;extra.repairPower=utility;}
  if(mode==='retrieve'){mana=0;raw=0;ammo=0;wire=0;if(actions!==2)errors.push('Retrieval takes two actions');if((options.distance||0)>3*range)errors.push('Beyond retrieval range');}
 }
 const body=g.config.body;
 if(body&&['laser','plasma','sonic','vibrodrive','field-modulator','hardlight'].includes(primary)){
  let physicalFactor={lightweight:.75,standard:1,reinforced:1.5}[g.config.physical||'standard'];
  raw=(body.inherentDamage||0)*physicalFactor*d.factors.offense;ap=Math.floor((body.ap||0)*physicalFactor);accuracy=(mind?Math.floor((ch.attributes.STR+ch.attributes.DEX)/20):ch.stats.physical-E.training(c,'physical'))+trained('accuracy');range=body.range||range;
  if(primary==='vibrodrive'){const w=mind?(body.inherentDamage||0)+10+E.marginalSTR(ch.attributes.STR||0)+trained('damage'):E.weaponDamage(c,rules,body);raw=(body.inherentDamage||0)*physicalFactor+Math.max(0,w-(body.inherentDamage||0));kind='physical';if((primaryObj.attuned||[]).includes(options.target))ap*=2;}
  if(primary==='hardlight'){raw=E.weaponDamage(c,rules,body);ap=body.ap||0;kind='physical';if(g.config.delivery==='ranged')errors.push('Hardlight cannot launch detached projected ammunition');}
  if(primary==='sonic'){kind='physical';status=(g.config.resonator?1.5:.5)*d.offense;if(g.config.resonator)raw=0;}
  if(primary==='laser'){kind='energy';if(g.config.delivery!=='melee'&&(options.distance||0)>range*.5)raw*=.25;if((options.distance||0)>range)errors.push('Beyond laser maximum range');extra.sunder=Math.floor(ap*.5);}
  if(primary==='plasma'){extra.erMultiplier=2;extra.contactMaxHP=.1;}
  if(primary==='field-modulator'){
   const f=t.firearm[g.config.firearm||'pistol'];if(!f)errors.push('Unknown firearm configuration');else{raw=t.modulator[f[0]][q]*f[1]*d.factors.offense;mana*=f[2];range=f[4];extra.firingModes=f[5];const firing=options.firing||'single';if(!f[5].includes(firing))errors.push('Unsupported firing mode');if(firing==='burst'){mana*=3;accuracy+=2;}if(firing==='auto'){mana*=5;raw*=1.25;}if(['auto','burst'].includes(firing)&&actions!==2)errors.push('Burst/automatic requires Full Attack');}
  }
 }
 if(['tractor','repulsor'].includes(primary)){
  const si=s.sizes.indexOf(g.size),rated=t.tractorMagnitude[q][si];if(mag>rated)errors.push('Kinetic Magnitude beyond hardware');range=[30,60,90,120,150,180,210][q]*[.25,1,3,10,30][si];raw=0;mana=primary==='tractor'?t.tractorMP[mag]:t.repulsorMP[mag];
  const compensated=d.submodules.includes('recoil-control');if(compensated&&!options.anchored)errors.push('Full Recoil Control requires actual terrain anchoring');if(compensated)mana*=2;else if(ch.attributes.STR<t.tractorSTR[mag])errors.push('Uncompensated recoil STR '+t.tractorSTR[mag]+' required');
  extra.span=t.tractorSpan[mag]*(primary==='repulsor'?.5:1)*(options.density==='dense'?.25:options.density==='thin'?1:.5);if(options.detaching)extra.span*=.5;extra.distance=(primary==='repulsor'?80:20)*s.qualityFactor[q];kind='maneuver';accuracy=Math.floor((ch.attributes.INT+ch.attributes.DEX)/20)+trained('accuracy');extra.defense='10 + max(Agility, Poise) for grapple/pin/shove; actual capability required';
 }
 if(primary==='rupture'){const costs=[2,4,8,20],i=costs.indexOf(investment);if(i<0)errors.push('Rupture investment is 2/4/8/20');raw=d.offense*[1,1.5,2,3][Math.max(0,i)];mana=investment*d.factors.mana+(mag?t.magnitudeMP[mag]:0);}
 if(primary==='disruptor'){raw=mode==='interference'?0:1.5*d.offense;extra.barrierOnly=true;}
 if(primary==='neural-modulator'){raw=0;status=1.5*d.offense;extra.status=g.config.emotion||'fear';}
 if(primary==='barrier'){raw=0;status=0;extra.BR=d.defense;extra.mode=g.config.barrierMode||'kinetic';extra.noShieldHP=true;extra.oneWay=d.submodules.includes('collimator');if(d.submodules.includes('dual-field-emitter')){mana*=2;extra.mode='dual';}if(mode==='use'){accuracy=Math.floor((ch.attributes.INT+ch.attributes.DEX)/20)+trained('accuracy');extra.hostileAnchor='target rolls two d20, lower + Agility against 10 + actual Attack';}}
 if(isHardlight(primary)){mana*=({light:.75,medium:1,heavy:1.5}[g.config.projectionClass||'medium']);if(primaryObj.paidTurn===tick(c))mana=0;if(mode==='use'&&!primaryObj.active)errors.push('Activate the Hardlight projector set first');if(primary==='hardlight-shield')extra.shieldMaximum=hardlightShieldMax(c,rules,g,primaryObj.id);if(primary==='hardlight-armor')extra.armor=hardlightArmor(c,rules,g,primaryObj.id);}
 if(primary==='anima-projector'){
  const mind=d.entries.find(v=>v.d.id==='prismind-host')?.x.mind;if(!mind||mind.kind!=='animind')errors.push('Living Animind required');if(!investment)errors.push('Animinds cannot cantrip');if(!mind?.skills?.[options.spell||'spell'])errors.push('Animind must learn the chosen spell');
  raw=(10+E.marginalSTR(mind?.conventional?.INT||10)+t.fabricatorImplement[q])*(t.investment[Math.max(0,t.fabricationMP.indexOf(investment))]||1);mana=4*(investment+(mag?t.magnitudeMP[mag]:0));accuracy=Math.floor((mind?.conventional?.INT||10)/20)+(mind?.skills?.accuracy||0);
 }
 if(pr?.category==='launcher'){
  const gid=primaryObj.loaded?.[options.slot||0],gren=gid&&objects(c)[gid];if(!gren)errors.push('Load an actual grenade first');else{const p=grenadeProfile(c,rules,gren,options.variant);raw=p.damage;status=p.status;accuracy=p.accuracy;extra.grenade=p;extra.grenadeId=gren.id;}mana=0;
 }
 let intrinsic=raw;
 if(body&&['vibrodrive','hardlight'].includes(primary))intrinsic=(body.inherentDamage||0)*({lightweight:.75,standard:1,reinforced:1.5}[g.config.physical||'standard'])*d.factors.offense;
 if(body&&['laser','plasma','sonic','field-modulator'].includes(primary)&&!g.config.resonator)raw+=trained('damage');
 if(options.overcharge){if(options.payload)errors.push('Overcharge and special ammunition cannot stack');if(!['laser','plasma','sonic','vibrodrive','field-modulator','disruptor','neural-modulator'].includes(primary))errors.push('This function does not use generic native Overcharge');if(![1,2,3].includes(options.overcharge))errors.push('Invalid Overcharge');const m=[1,1.25,1.5,2][options.overcharge];raw+=intrinsic*(m-1);intrinsic*=m;mana=Math.max([0,2,4,8][options.overcharge],mana*[1,2,4,8][options.overcharge]);}
 if(options.payload){
  const grade=options.payloadGrade||1;if(![1,2,3,4].includes(grade))errors.push('Invalid payload grade');const mult=[0,.5,1,1.5,2][grade],ext=[0,4,8,16,32][grade];mana+=ext;
  if(g.config.directFeed)mana-=ext*.75;
  if(options.payload==='red')raw+=intrinsic*.25*mult;else if(options.payload==='blue')accuracy+=2*mult;else if(options.payload==='white')range*=1+.5*mult;else if(options.payload==='black'){raw+=intrinsic*.5*mult;extra.hexMultiplier=2;}else if(options.payload==='green'){extra.strainMultiplier=Math.max(0,1-.5*mult);}else if(options.payload==='healing'){raw=0;status=0;extra.healing=t.healing[q];mana=g.config.directFeed?2:8;}else errors.push('Unsupported ammunition payload');
 }
 const rootMachine=obj(c,rootOf(c,id)),machine=rootMachine.kind==='assembly'&&rootMachine.config.form!=='weapon'?derived(c,rules,rootMachine.id):null;
 const op=machine?rootMachine.operator||{mode:'manual'}:g.operator||{mode:'manual'},integrated=['occupied','remote','prismind'].includes(op.mode);let integ=integration(mind?(mind.integrationRatio||1)*(machine?.integrationRequirement||d.integrationRequirement):ch.attributes.INT,machine?.integrationRequirement||d.integrationRequirement,d.submodules.includes('assisted-controls')||machine?.submodules.includes('assisted-controls'));
 if(machine){
  if(body&&['vibrodrive','hardlight'].includes(primary)){const governing=body.governing==='DEX'?machine.DEX:body.governing==='Both'?10+E.marginalSTR(machine.STR)+machine.DEX:body.governing==='Either'?Math.max(10+E.marginalSTR(machine.STR),machine.DEX):10+E.marginalSTR(machine.STR);raw=(body.inherentDamage||0)*({lightweight:.75,standard:1,reinforced:1.5}[g.config.physical||'standard'])+governing+trained('damage');}
  if(body)accuracy=Math.floor((machine.STR+machine.DEX)/20)+trained('accuracy')+machine.accuracyPenalty;
  if(rootMachine.config.operatedTurn!==tick(c)){const overhead=op.mode==='autonomous'?autoCombatCost(c,rules,rootMachine.id):0;extra.machineMP=machine.operatingMP+overhead;mana+=extra.machineMP;}
 }
 if(integrated){if(integ.performance===0)errors.push('Below minimum Integration');raw*=integ.performance;defense*=integ.performance;utility*=integ.performance;mana*=integ.multiplier;if(op.mode==='occupied'&&machine)mana*=.5;}
 if(op.mode==='remote'){
  const root=obj(c,rootOf(c,id)),trans=childDefs(c,rules,root).find(v=>v.d.id==='transceiver');if(!trans)errors.push('Remote control requires transceiver');else if((options.distance||0)>[15,30,45,60,80,100,120][trans.x.quality]&&!options.directional)errors.push('Beyond local remote range; directional Line of Light required');
 }
 if(op.mode==='autonomous'){
  const root=obj(c,rootOf(c,id));if(!has(c,rules,root,'orb'))errors.push('Automation requires Orb');if(!pr?.automatic)errors.push('This device cannot automate');if(!root.config.activated)errors.push('Activate autonomous machine with one operator action first');
 }
 if(offensive&&actions===1)accuracy-=2;
 if(body&&!machine){if(body.governing==='DEX'&&d.weight>ch.attributes.DEX+(ch.handlingBonus||0))errors.push('Finished Handling exceeds DEX qualification');if(body.governing!=='DEX'&&ch.weight>ch.capacity)errors.push('Equipped Weight exceeds capacity');}
 if(options.distance!=null&&options.distance>range&&kind!=='maneuver'&&pr?.category!=='launcher'&&mode!=='retrieve')errors.push('Target beyond range');
 if(c.combat?.running){if((c.combat.actions||0)+actions>2)errors.push('Not enough actions');if(offensive&&c.combat.offensive)errors.push('One offensive attack per turn');}
 if(g.config.directFeed){const limit=Math.max(1,Math.floor(1+Math.max(ch.attributes.INT,ch.attributes.END)/10)),available=offensive&&actions===1?Math.max(1,Math.floor(limit/2)):limit;if(mana>available||c.combat?.running&&(c.combat.channel||0)+mana>limit)errors.push('Personal Channel Limit '+available+' exceeded; external hardware supply is separate');}
 try{authorize(c,rules,g);const rootId=rootOf(c,id),legal=validation(c,rules,id).concat(rootId!==id?validation(c,rules,rootId):[]);errors.push(...legal.filter(e=>!options.override||!e.includes('safety limiter')));
  if(options.override){const load=machine||d,ratio=Math.max(load.capacityS?load.loadS/load.capacityS:0,load.capacityB?load.loadB/load.capacityB:0),dc=ratio<=1?null:ratio<=1.5?10:ratio<=2?15:Infinity;if(dc!=null){if(!Number.isInteger(options.structureRoll)||options.structureRoll<1||options.structureRoll>20)errors.push('Supply actual flat Structure d20 for deliberate overload');else extra.structure={dc,roll:options.structureRoll,success:options.structureRoll>=dc};}}
 }catch(e){errors.push(e.message);}
 let payment=[];try{const payColor=options.payload?(options.payload==='healing'?'green':options.payload):color;payment=planPayment(c,rules,id,R(mana),payColor==='neutral'?'any':payColor,d.primaryId);}catch(e){errors.push(e.message);}
 return {id,options:{...options,actions,investment,magnitude:mag,mode,color},actions,offensive,mana:R(mana),raw:Math.floor(raw),defense:Math.floor(defense),utility:Math.floor(utility),accuracy:R(accuracy),range,ap,kind,status:Math.floor(status),ammo,wire,extra,integration:integ,payment,errors:[...new Set(errors)],legal:!errors.length};
}
function payment(c,rules,gadget,plan,multiplier=1){
 const amount=R(sum(plan.map(x=>x.amount)));for(const p of plan){if(p.personal){if(typeof __require==='function')__require('jester').pay(c,p.id,p.amount,rules);else c.resources.mana[p.id].current=R(c.resources.mana[p.id].current-p.amount);continue;}const x=obj(c,p.id);if(x.pool.turn!==tick(c)){x.pool.turn=tick(c);x.pool.spent=0;x.pool.received=0;}x.pool.contents[p.color]=R(x.pool.contents[p.color]-p.amount);x.pool.spent=R(x.pool.spent+p.amount);}
 const waste=module.exports.routeHex(c,rules,gadget,plan,multiplier);return {paid:amount,...waste};
}
function use(c,rules,id,options={}){
 const q=quote(c,rules,id,options);if(!q.legal)throw Error(q.errors.join('; '));const g=obj(c,id),d=derived(c,rules,id,options.componentId),primary=d.primaryId?obj(c,d.primaryId):null;
 const receipt=payment(c,rules,id,q.payment,q.extra.hexMultiplier||1);if(q.extra.machineMP)obj(c,rootOf(c,id)).config.operatedTurn=tick(c);
 if(d.primary==='repulsor'){if(q.options.mode==='charge')primary.chargedUntil=tick(c)+1;else if(q.options.mode==='use'&&primary.chargedUntil>=tick(c)){q.extra.knockdown=true;q.extra.knockdownDefense='d20 + applicable physical-control defense vs 10 + actual Attack, after successful displacement';delete primary.chargedUntil;}}
 if(q.extra.structure&&!q.extra.structure.success){const target=rootOf(c,id),sd=derived(c,rules,target);damage(c,rules,target,Math.ceil(sd.hpMax*.25));spendActions(c,q.actions,q.offensive);log(c,'Overload failed; action and MP spent, 25% intact frame HP lost.');return {...q,receipt,failed:true};}
 if(q.ammo)primary.deployed=(primary.deployed||0)+q.ammo;if(q.wire)primary.deployed=(primary.deployed||0)+q.wire;
 if(primary&&def(rules,primary.catalogId).category==='fabricator')obj(c,rootOf(c,id)).config.activeFabricator=id;
 if(primary&&(primary.catalogId==='barrier'||isHardlight(primary.catalogId))){primary.active=primary.catalogId!=='barrier'||!q.offensive||!!options.hit;primary.paidTurn=tick(c);if(primary.catalogId==='barrier')primary.target=options.target||c.id;}
 if(q.options.mode==='retrieve'){primary.deployed=0;for(const [key,e] of Object.entries(c.orbcraft.effects))if(e.primary===primary.id)delete c.orbcraft.effects[key];}
 if(q.extra.grenadeId){primary.loaded.splice(options.slot||0,1);obj(c,q.extra.grenadeId).consumed=true;}
 if(options.hit&&d.primary==='vibrodrive'&&options.target){const cap=has(c,rules,g,'orb')?catalog(rules).tables.vibroTargets[primary.quality]:1;primary.attuned=[...(primary.attuned||[]).filter(t=>t!==options.target),options.target].slice(-cap);}
 if(['fluxglue','magne-emitter','wire-emitter','hardlight-screws','barrier','hardlight'].includes(d.primary)&&q.options.mode!=='retrieve'){
  const key=uid();c.orbcraft.effects[key]={id:key,source:id,primary:primary.id,name:g.name,mode:q.options.mode,created:c.orbcraft.tick,expiresAt:d.primary==='magne-emitter'?c.orbcraft.tick+1:d.primary==='fluxglue'?null:c.orbcraft.tick+10,hardensAt:q.extra.hardensAt??null,requiresConnection:d.primary==='magne-emitter'&&!d.submodules.includes('freefield-projector'),hp:q.defense,screws:q.ammo,wire:q.wire,target:options.target||null};
 }
 spendActions(c,q.actions,q.offensive);if(q.payment.some(p=>p.personal)&&c.combat?.running)c.combat.channel=R((c.combat.channel||0)+q.mana);log(c,g.name+': '+q.options.mode+', '+q.mana+' MP, '+q.actions+' action(s).');return {...q,receipt};
}
function spendActions(c,n,offensive=false){c.combat??={turn:1,actions:0,offensive:false,start:true,running:false};if(c.combat.running){if(c.combat.actions+n>2||offensive&&c.combat.offensive)throw Error('Action budget exceeded');c.combat.actions+=n;c.combat.offensive||=offensive;c.combat.start=false;}}
function advance(c){migrate(c);const r=rulesFor(c),linked=activeGuardMachine(c);if(linked?.operator?.mode==='remote'&&(c.orbcraft.guardUntil??0)<tick(c)+1)linkMachine(c,r,null);c.orbcraft.tick++;for(const x of Object.values(objects(c)))if(x.pool?.expiresAt!=null&&c.orbcraft.tick>=x.pool.expiresAt){x.pool.contents={};x.pool.expiresAt=null;}for(const [id,e] of Object.entries(c.orbcraft.effects))if(e.expiresAt!=null&&e.expiresAt<=c.orbcraft.tick)delete c.orbcraft.effects[id];if(r){upkeepProjections(c,r);upkeepCybernetics(c,r);}}
function rulesFor(c){return configuredRules||(typeof window!=='undefined'?window.MYSTARIA_BUNDLED.rules:Engine?.rules);}
function activeGuardMachine(c){const id=c.orbcraft?.linkedMachine,x=id&&objects(c)[id];if(!x||!x.equipped)return null;if(x.operator?.mode==='remote'&&(c.orbcraft.guardUntil??0)<tick(c))return null;return x;}
function linkMachine(c,rules,id){
 const old=activeGuardMachine(c),before=getE().calculate(c,rules).shimmer,frac=before?Math.min(1,c.resources.shimmer/before):0;
 if(id){const x=obj(c,id);if(x.kind!=='assembly'||!['occupied','remote'].includes(x.operator?.mode))throw Error('Link an occupied or actively remote integrated machine');c.orbcraft.linkedMachine=id;c.orbcraft.guardUntil=tick(c)+1;const max=getE().calculate(c,rules).shimmer;c.resources.shimmer=Math.floor(max*frac);c.orbcraft.guardCapacity=max;}
 else{c.orbcraft.linkedMachine=null;const max=getE().calculate(c,rules).shimmer;c.resources.shimmer=Math.floor(max*frac);c.orbcraft.guardCapacity=max;}
 return c.resources.shimmer;
}
function operateMachine(c,rules,id,{activate=false,move=false,routine=false}={}){
 const x=obj(c,id),d=derived(c,rules,id);if(x.kind!=='assembly')throw Error('Choose a machine assembly');if(!x.equipped)throw Error('Equip or deploy the machine first');const errors=validation(c,rules,id);if(errors.length)throw Error(errors.join('; '));
 const mode=x.operator?.mode||'manual',operatorId=x.operator?.id||c.id,mind=operatorId===c.id?null:descendants(c,id).map(v=>v.mind).find(v=>v?.identity===operatorId);if(operatorId!==c.id&&!mind)throw Error('Assigned living mind is not present in the hosting assembly');if(mode==='prismind'&&!mind)throw Error('Assign a present singular living mind');if(mode==='autonomous'&&!has(c,rules,x,'orb'))throw Error('Autonomous control needs Orb');if(!activate&&!x.config.activated)throw Error('Activate machine first');
 const engine=d.entries.find(v=>v.d.category==='propulsion'&&v.x.config.active!==false),r=d.burden,bf=r<=1?Math.max(.5,r):r<=1.25?1.25:r<=1.5?1.5:r<=1.75?1.75:r<=2?2:0;
 let cost=routine?(engine?.s.mana||0)*bf:x.config.operatedTurn===tick(c)?0:d.operatingMP;if(mode==='autonomous'&&cost&&!routine)cost+=autoCombatCost(c,rules,id);if(['occupied','remote','prismind'].includes(mode)){const i=integration(mind?(mind.integrationRatio||1)*d.integrationRequirement:getE().calculate(c,rules).attributes.INT,d.integrationRequirement,has(c,rules,x,'assisted-controls'));if(!i.performance)throw Error('Minimum Integration not met');cost*=i.multiplier;if(mode==='occupied')cost*=.5;}
 const plan=planPayment(c,rules,id,R(cost),'any');spendActions(c,1);const receipt=payment(c,rules,id,plan);x.config.activated=true;x.config.operatedTurn=tick(c);if(c.hero&&['occupied','remote'].includes(mode))linkMachine(c,rules,id);log(c,x.name+': '+(activate?'activated':routine?'30-minute routine travel':'operated')+', '+R(cost)+' MP.');return {receipt,speed:d.speed,flightPossible:d.flightPossible,mode};
}
function refill(c,rules,id,amount,color='neutral',supply='recorded stock'){
 const x=obj(c,id),s=stat(c,rules,x);nonneg(amount,'mana amount');if(!x.pool)throw Error('Not a mana source');if(!['red','blue','green','white','black','neutral'].includes(color))throw Error('Invalid mana color');if(x.config.color&&x.config.color!=='any'&&x.config.color!==color)throw Error('Single-color core mismatch');if(amount+sum(Object.values(x.pool.contents))>s.capacity+1e-6)throw Error('Capacity exceeded');if(!supply)throw Error('Record actual external supply');
 if(x.catalogId==='capacitor')throw Error('Charge capacitors by transfer from a real source');x.pool.contents[color]=R((x.pool.contents[color]||0)+amount);log(c,'Recorded '+amount+' '+color+' MP from '+supply+' into '+x.name);
}
function transfer(c,rules,fromId,toId,amount,color='neutral'){
 nonneg(amount,'transfer amount');const from=obj(c,fromId),to=obj(c,toId),a=stat(c,rules,from),b=stat(c,rules,to);if(fromId===toId||!from.pool||!to.pool)throw Error('Choose two distinct mana sources');
 const spent=from.pool.turn===tick(c)?from.pool.spent:0,received=to.pool.turn===tick(c)?to.pool.received:0;if((from.pool.contents[color]||0)<amount||amount>a.discharge-spent)throw Error('Source mana/discharge exceeded');if(amount>(b.recharge??b.capacity)-received||sum(Object.values(to.pool.contents))+amount>b.capacity)throw Error('Target recharge/capacity exceeded');if(to.config.color&&to.config.color!=='any'&&to.config.color!==color)throw Error('Color mismatch');
 spendActions(c,1);if(from.pool.turn!==tick(c)){from.pool.spent=0;from.pool.received=0;from.pool.turn=tick(c);}if(to.pool.turn!==tick(c)){to.pool.spent=0;to.pool.received=0;to.pool.turn=tick(c);}from.pool.contents[color]=R(from.pool.contents[color]-amount);from.pool.spent=R(from.pool.spent+amount);to.pool.contents[color]=R((to.pool.contents[color]||0)+amount);to.pool.received=R(to.pool.received+amount);if(to.catalogId==='capacitor'&&to.pool.expiresAt==null)to.pool.expiresAt=c.orbcraft.tick+10;log(c,'Transferred '+amount+' MP, no new Hex.');
 if(to.catalogId==='codex'){const cells=childDefs(c,rules,obj(c,rootOf(c,toId))).filter(v=>v.d.id==='hex-cell'),released=sum(cells.map(v=>v.x.storedHex||0));for(const cell of cells)cell.x.storedHex=0;if(released){c.orbcraft.environmentalHex=R((c.orbcraft.environmentalHex||0)+Math.ceil(released));log(c,'Rapid recharge released '+released+' actual accumulated Hex at the receiving assembly.');}}
}
function grenadeProfile(c,rules,x,variant='standard'){
 const d=def(rules,x.catalogId),t=catalog(rules).tables,r=stat(c,rules,x),name=d.roles[1],power=catalog(rules).power[x.quality],area=t.grenadeRadius[x.quality]*(variant==='anti-armor'?.5:variant==='anti-infantry'?2:1),statusNames=['thunder','entanglement','flash','containment','frostburst'];
 const damage=['inferno','frostburst','ruin'].includes(name)?power:0,status=statusNames.includes(name)?1.5*power:name==='hex'?3*power:0;
 return {name:d.name,color:d.roles[0],power,damage,status,accuracy:r.accuracy,radius:area,mpBuilt:t.grenadeMP[x.quality],ap:variant==='anti-armor'?Math.floor(power*.25):0,armorMultiplier:variant==='anti-infantry'?2:1,halfOnDefend:variant==='anti-armor',healing:name==='lifeburst'?t.healing[x.quality]:0,wallHP:name==='stonewall'?power*2:0,wallAR:name==='stonewall'?Math.floor(power*.25):0,duration:name==='beacon'?100:['smoke','veil','counterwave','darkness'].includes(name)?3:null};
}
function loadGrenade(c,rules,launcherId,grenadeId){const l=obj(c,launcherId),g=obj(c,grenadeId),r=stat(c,rules,l);if(def(rules,l.catalogId).category!=='launcher'||def(rules,g.catalogId).category!=='grenade'||g.consumed)throw Error('Choose a real unused grenade');if(parents(c)[g.id]||Object.values(objects(c)).some(x=>x.loaded?.includes(g.id)))throw Error('Grenade already installed or loaded');if(l.loaded.length>=r.capacity)throw Error('Launcher full');spendActions(c,1);l.loaded.push(g.id);}
function toggleSoftening(c,rules,id){const g=obj(c,id);if(!has(c,rules,g,'heavy-dermal')||!has(c,rules,g,'armor-softening'))throw Error('Heavy dermal and Softening required');spendActions(c,1);g.config.softened=!g.config.softened;return g.config.softened;}
function damage(c,rules,id,amount){nonneg(amount,'damage');const x=obj(c,id);if(x.kind!=='component'){const frame=localComponents(c,rules,x).find(v=>v.d.category==='frame');if(frame)return damage(c,rules,frame.x.id,amount);}const d=derived(c,rules,id),before=x.hp??d.hpMax;x.hp=Math.max(0,before-amount);if(x.kind==='component'&&x.hp===0)x.destroyed=true;return {before,after:x.hp,crossedHalf:before>=d.hpMax*.5&&x.hp<d.hpMax*.5};}
function repair(c,rules,id,{amount,proficiency,kitQuality,kitSize,kitId,workshop=false,permanent=false,biological=false,nymbrin=false,parts=1}={}){
 const original=obj(c,id);if(original.kind!=='component'){const frame=localComponents(c,rules,original).find(v=>v.d.category==='frame');if(frame)return repair(c,rules,frame.x.id,{amount,proficiency,kitQuality,kitSize,kitId,workshop,permanent,biological,nymbrin,parts});}
 nonneg(amount,'repair HP');const x=obj(c,id),d=derived(c,rules,id),q=x.quality??Math.ceil(d.quality),size=x.size,si=catalog(rules).sizes.indexOf(size),ksi=catalog(rules).sizes.indexOf(kitSize||size);
 const kit=kitId?obj(c,kitId):null;if(!kit||kit.catalogId!=='repair-kit'||kit.charges<1)throw Error('Actual tracked repair-kit charge required');kitQuality=kit.quality;kitSize=kit.size;
 let effective=proficiency+(workshop?1:0)+(kitQuality>q?1:kitQuality-q)+(catalog(rules).sizes.indexOf(kitSize)<si?-1:0);if(effective<q-1)throw Error('Effective repair proficiency too low');if(parts<1)throw Error('Actual tier/scale repair kit charge required');if(permanent&&!workshop)throw Error('Permanent repair needs workshop');if(permanent&&c.combat?.running)throw Error('Workshop repair takes twenty ordinary repair times outside combat');if(biological&&permanent)throw Error('Workshop cannot restore sacrificed biological maximum HP');if(x.hp===0&&!nymbrin)throw Error('Destroyed component must be replaced; salvage materials only');
 const current=x.hp??d.hpMax,base=d.hpMax+(x.maxHPLoss||0),factor=effective>q?.25:effective===q?.5:.75;
 if(permanent||nymbrin){const restore=Math.min(amount,x.maxHPLoss||0);x.maxHPLoss=R((x.maxHPLoss||0)-restore);x.hp=Math.min(base-x.maxHPLoss,current+amount);}
 else{const gain=Math.floor(Math.min(amount,Math.max(0,(d.hpMax-current)/(1+factor)))),sacrifice=Math.ceil(gain*factor);x.maxHPLoss=R((x.maxHPLoss||0)+sacrifice);x.hp=Math.min(Math.max(0,base-x.maxHPLoss),current+gain);if(biological)c.orbcraft.bioMaxLoss=R((c.orbcraft.bioMaxLoss||0)+sacrifice);}
 kit.charges--;spendActions(c,2);
 log(c,'Repaired '+x.name+' using one repair-kit charge; '+(x.maxHPLoss||0)+' sacrificed maximum HP.');return {hp:x.hp,maxHPLoss:x.maxHPLoss,kitCharges:1,time:permanent?'20 turns with Fabricator; 200 minutes conventional':workshop?'1 turn with Fabricator; 10 minutes conventional':'1 turn with Fabricator; 10 minutes conventional'};
}
function salvage(c,rules,id,{destructive=false,nymbrin=false}={}){
 const x=obj(c,id);if(x.children?.length){if(destructive)throw Error('Dismantle intact modules before material recycling');const ids=[...x.children];for(const child of ids)unmount(c,child);return {intact:ids};}
 if(x.kind!=='component')throw Error('Empty housing has no tracked salvage recipe');if(x.hp>0&&!destructive)return {intact:[x.id]};const d=stat(c,rules,x),yieldRate=nymbrin?1:.5,materials=Object.fromEntries(Object.entries(def(rules,x.catalogId).materials).map(([k,v])=>[k,R(v*d.stockKg*yieldRate)]));unmount(c,id);delete c.orbcraft.objects[id];return {materials,yieldRate};
}
function template(c,id,name){migrate(c);const all=descendants(c,id),doc={id:uid(),name:name||obj(c,id).name,root:id,objects:clone(all)};c.orbcraft.templates[doc.id]=doc;return doc;}
function instantiate(c,rules,templateId,{acquisition='owned'}={}){
 const draft=clone(c),t=draft.orbcraft.templates[templateId];if(!t)throw Error('Template missing');if(!['owned','shop','craft'].includes(acquisition))throw Error('Choose acquisition method');const map={};
 for(const original of t.objects){let x;if(original.kind==='component'){x=makeComponent(draft,rules,original.catalogId,original.quality,original.size,original.config,acquisition);x.name=original.name;}else{x=makeContainer(draft,rules,original.kind,original.name,original.size,original.config);if(acquisition==='craft'&&x.config.body)consumeBodyStock(draft,rules,x.config.body,x.config.physical);}
  map[original.id]=x.id;x.operator=clone(original.operator||{mode:'manual',id:c.id});delete x.config.activated;delete x.config.operatedTurn;x.active=false;
 }
 for(const original of t.objects){const x=obj(draft,map[original.id]);x.children=original.children.map(id=>map[id]);if(x.config.targetId)x.config.targetId=map[x.config.targetId]||null;if(original.connections)x.connections=original.connections.map(e=>({...e,from:map[e.from],to:map[e.to]})).filter(e=>e.from&&e.to);if(original.sources)x.sources=Object.fromEntries(Object.entries(original.sources).map(([key,ids])=>[key,ids.map(id=>map[id]).filter(Boolean)]));}
 validateDocument(draft,rules);c.orbcraft=draft.orbcraft;const result=obj(c,map[t.root]);log(c,'Recorded '+acquisition+' template acquisition: '+result.name+'. New parts; empty supplies; no living minds.');return result;
}
function consumeBodyStock(c,rules,body,physical='standard'){
 if(rank(c,'fabrication')<body.quality||getE().calculate(c,rules).attributes.INT<catalog(rules).tables.integrationINT[body.quality])throw Error('Matching body manufacturing proficiency and INT required');const stock=(body.weight||0)*({standard:1,lightweight:.5,reinforced:1.5}[physical]||1);if((c.orbcraft.stock.Boughsteel||0)<stock)throw Error('Prepared Boughsteel required for actual conventional weapon body: '+stock+' kg');c.orbcraft.stock.Boughsteel=R(c.orbcraft.stock.Boughsteel-stock);
}
function validateDocument(c,rules){
 if(!c.orbcraft)return c;const o=c.orbcraft;if(o.version!==1||typeof o.objects!=='object'||Array.isArray(o.objects)||Object.keys(o.objects).length>512)throw Error('Invalid Orbcraft inventory');parents(c);const p=parents(c);for(const [id,x] of Object.entries(o.objects)){if(x.id!==id||!['component','gadget','assembly'].includes(x.kind)||typeof x.name!=='string'||!Array.isArray(x.children)||new Set(x.children).size!==x.children.length)throw Error('Invalid equipment graph');if(x.children.some(id=>!o.objects[id]))throw Error('Missing mounted equipment identity');if(x.hp!=null)nonneg(x.hp,'equipment HP');nonneg(x.maxHPLoss,'maximum HP loss');if(!p[id])descendants(c,id);if(x.kind==='component'){const r=stat(c,rules,x);if(x.hp>Math.max(0,r.hp-x.maxHPLoss)+1e-6)throw Error('HP exceeds intact maximum');if(x.pool){if(typeof x.pool.contents!=='object')throw Error('Invalid pool');for(const v of Object.values(x.pool.contents))nonneg(v,'pool');if(sum(Object.values(x.pool.contents))>r.capacity+1e-6)throw Error('Pool capacity exceeded');}}}
 // A graph made entirely of cycles has no roots: explicitly walk every object.
 const minds=new Set();for(const id of Object.keys(o.objects)){descendants(c,id);const x=o.objects[id];if(x.mind){if(minds.has(x.mind.identity)||!Number.isInteger(x.mind.intellect)||x.mind.intellect<1||x.mind.intellect>5||!['prismind','animind'].includes(x.mind.kind))throw Error('Invalid or duplicated singular mind');minds.add(x.mind.identity);}if(x.storedHex!=null)nonneg(x.storedHex,'stored Hex');if(x.deployed!=null)nonneg(x.deployed,'deployed hardware');if(x.charges!=null&&!Number.isInteger(x.charges)||x.charges<0)throw Error('Invalid repair kit charges');}
 nonneg(o.bioMaxLoss,'biological HP loss');nonneg(o.bodilyHex,'bodily Hex');module.exports.validateNetworks(c,rules);return c;
}
function actions(c,rules){const out=[];for(const host of Object.values(objects(c)).filter(x=>x.kind!=='component'&&obj(c,rootOf(c,x.id)).equipped)){for(const {x:part,d:definition} of localComponents(c,rules,host).filter(v=>isFunctional(v.d))){const d=derived(c,rules,host.id,part.id),q=quote(c,rules,host.id,{componentId:part.id,investment:d.primary==='rupture'?2:1,mode:supportedModes(d.primary,d.submodules)[0],anchored:true,connectedMetal:true});if(q.legal)out.push({id:host.id,componentId:part.id,name:host.name+' / '+part.name,primary:d.primary,quote:q});}}return out;}

function educate(c,rules,hostId,{intellect,teacher,method='ordinary',skills={},template=null}){
 const host=obj(c,hostId),mind=host.mind;if(!mind)throw Error('A living mind must be born or transferred, not copied from a template');
 if(!Number.isInteger(intellect)||intellect<1||intellect>5)throw Error('Intellect is 1–5');
 if(method==='scan'&&(!mind.originalTemplate||teacher!==mind.originalTemplate))throw Error('Direct brain scan requires its original imprinted template');
 if(template&&mind.originalTemplate&&mind.originalTemplate!==template)throw Error('Original imprinted template cannot be replaced');
 if(template&&!mind.originalTemplate)mind.originalTemplate=template;
 for(const [key,v] of Object.entries(skills)){if(typeof v!=='number'||!Number.isFinite(v)||v<0)throw Error('Invalid learned skill');}
 if(teacher===c.id)mind.integrationRatio=getE().calculate(c,rules).attributes.INT/catalog(rules).tables.integrationINT[Math.min(5,host.quality)];mind.intellect=intellect;mind.skills=clone(skills);mind.memories.push({teacher,method,at:new Date().toISOString()});return mind;
}
function recordMind(c,rules,hostId,{identity=uid(),originalTemplate=null,actualLivingMind=false}={}){
 const host=obj(c,hostId);if(host.catalogId!=='prismind-host'||host.mind||!actualLivingMind)throw Error('Record a real singular living mind into an empty host');if(Object.values(objects(c)).some(x=>x.mind?.identity===identity))throw Error('Mind identity already exists');
 host.mind={identity,intellect:1,kind:'prismind',originalTemplate,caged:true,skills:{},memories:[],conventional:{INT:10,STR:0,DEX:0},fusionContributors:[],integrationRatio:1};return host.mind;
}
function transferMind(c,rules,fromId,toId,{escape=false,coilnet=false}={}){
 const from=obj(c,fromId),to=obj(c,toId);if(!from.mind||to.catalogId!=='prismind-host'||to.mind)throw Error('Transfer one existing mind into one empty compatible host');
 if(escape&&from.mind.kind!=='animind')throw Error('Only an Animind voluntarily escapes its cage');
 if(escape)from.mind.caged=false;spendActions(c,1);to.mind=from.mind;from.mind=null;log(c,(coilnet?'Coilnet':'Local')+' transfer of singular mind '+to.mind.identity);return to.mind;
}
function fuseMinds(c,rules,hostIds,targetTier){
 if(rank(c,'prismind-fusion')<1)throw Error('Prismind Fusion required');if(!Number.isInteger(targetTier)||targetTier<3||targetTier>5)throw Error('Tier II requires ordinary education');
 if(new Set(hostIds).size!==hostIds.length||hostIds.length<2)throw Error('Distinct contributing minds required');const hs=hostIds.map(id=>obj(c,id));
 if(hs.some(h=>!h.mind||h.mind.kind!=='prismind'||h.mind.intellect>targetTier-2))throw Error('Every contributor must be at least two tiers lower');
 const complexity=tier=>4**(tier-1),required=complexity(targetTier);if(sum(hs.map(h=>complexity(h.mind.intellect)))<required)throw Error('Insufficient fusion complexity');
 const minds=hs.map(h=>h.mind),merged=clone(minds[0]);merged.identity=uid();merged.intellect=targetTier;merged.fusionContributors=minds.map(m=>m.identity);merged.skills={};for(const m of minds)for(const [k,v] of Object.entries(m.skills))merged.skills[k]=Math.max(merged.skills[k]||0,v);for(const h of hs)h.mind=null;hs[0].mind=merged;log(c,'Fusion consumed '+minds.length+' singular contributors.');return merged;
}
function biologicalRepair(c,rules,gadgetId,{amount,requiredQuality=1,kitId}){
 const d=derived(c,rules,gadgetId);if(d.primary!=='wire-emitter')throw Error('Wirecraft required for biological repair');nonneg(amount,'repair amount');const kit=obj(c,kitId);if(kit.catalogId!=='repair-kit'||kit.charges<1)throw Error('Tracked repair-kit charge required');
 const effective=rank(c,'fabrication')+(kit.quality>requiredQuality?1:kit.quality-requiredQuality);if(effective<requiredQuality-1)throw Error('Biological repair proficiency too low');const fraction=effective>requiredQuality?.25:effective===requiredQuality?.5:.75,ch=getE().calculate(c,rules),gain=Math.floor(Math.min(amount,d.utility,Math.max(0,(ch.hp-c.resources.hp)/(1+fraction)))),loss=Math.ceil(gain*fraction);
 const q=quote(c,rules,gadgetId,{mode:'repair',actions:2,wire:0});if(!q.legal)throw Error(q.errors.join('; '));payment(c,rules,gadgetId,q.payment);spendActions(c,2);kit.charges--;c.orbcraft.bioMaxLoss+=loss;c.resources.hp+=gain;log(c,'Biological patch restored '+gain+' HP and sacrificed '+loss+' maximum HP.');return {gain,loss};
}
function fieldStrip(c,rules,toolId,targetId,{success=true,frameOpened=false,reassemble=false}={}){
 const tool=derived(c,rules,toolId),target=obj(c,targetId);if(tool.primary!=='omniwrench')throw Error('Omniwrench required');
 const parentId=parents(c)[targetId],host=parentId?obj(c,parentId):null,hostSize=host?.size||target.size;
 if(['vehicle','industrial'].includes(hostSize)&&!(host?.config.frameOpened||target.config.frameOpened||frameOpened))throw Error('Open vehicle frame through a successful maneuver first');
 if(target.catalogId==='codex'&&host&&childDefs(c,rules,host).some(v=>isFunctional(v.d)&&v.x.hp>0))throw Error('Exhaust installed gadgets and wielded weapons before removing machine Codex');
 const n=target.config.body?.handling==='Heavy'||target.config.twoHanded?2:1,q=quote(c,rules,toolId,{actions:n,mode:'utility'});if(!q.legal)throw Error(q.errors.join('; '));payment(c,rules,toolId,q.payment);spendActions(c,n);
 if(success){if(reassemble){const ids=target.config.disassembled||[];if(ids.some(id=>!objects(c)[id]||parents(c)[id]))throw Error('Missing or unavailable reassembly component');target.children=[...ids];delete target.config.disassembled;}else if(target.kind==='component')unmount(c,targetId);else{target.config.disassembled=[...target.children];for(const id of [...target.children])unmount(c,id);}}
 return {success,actions:n,accuracy:q.accuracy,power:q.utility};
}
function stability(c,rules,id,{roll,secondRoll=roll,confirmedCritical=false,crossedHalf=false}={}){
 const x=obj(c,id),d=derived(c,rules,id),codexes=d.entries.filter(v=>v.d.id==='codex');if(!confirmedCritical&&!crossedHalf||!codexes.length)return {required:false};
 const fill=sum(codexes.map(v=>sum(Object.values(v.x.pool.contents))))/sum(codexes.map(v=>v.s.capacity));if(fill<=.25)return {required:true,automatic:true,success:true};
 if(!Number.isInteger(roll)||roll<1||roll>20||!Number.isInteger(secondRoll)||secondRoll<1||secondRoll>20)throw Error('Supply actual d20 Stability roll(s)');
 const modifier=-4*(codexes.length-1)+2*codexes.filter(v=>effectiveConfig(c,rules,v.x).chamber).length,total=(fill>=.75?Math.min(roll,secondRoll):roll)+modifier,success=total>=10;
 if(!success){x.config.disabledUntil=tick(c)+1;for(const v of codexes)for(const key of Object.keys(v.x.pool.contents))v.x.pool.contents[key]=R(v.x.pool.contents[key]*.5);if(total<=0)damage(c,rules,id,Math.ceil(d.hpMax*.25));}
 return {required:true,success,total,modifier,disadvantage:fill>=.75,severe:total<=0};
}
function structureCheck(c,rules,id,{kind='sustained',roll,override=false}={}){
 const x=obj(c,id),d=derived(c,rules,id),capacity=kind==='burst'?d.capacityB:d.capacityS,demand=kind==='burst'?d.loadB:d.loadS,ratio=capacity?demand/capacity:Infinity,dc=ratio<=1?null:ratio<=1.5?10:ratio<=2?15:Infinity;
 if(dc==null)return {required:false,success:true};if(!override)throw Error('Safety limiter prevents overload; deliberate override required');if(!Number.isInteger(roll)||roll<1||roll>20)throw Error('Flat d20 roll required');const success=roll>=dc;if(!success)damage(c,rules,id,Math.ceil(d.hpMax*.25));return {required:true,success,dc,roll};
}
function isHardlight(id){return ['hardlight','hardlight-armor','hardlight-shield'].includes(id);}
function hardlightArmor(c,rules,g,componentId=null){const p=localComponents(c,rules,g).find(v=>v.d.id==='hardlight-armor'&&(!componentId||v.x.id===componentId));if(!p)return 0;const cl=g.config.projectionClass||'medium',shape=rules.equipmentCatalogue.find(x=>x.category==='armor'&&x.material==='Boughsteel'&&x.handling?.toLowerCase()===cl);return shape?.armor[Math.min(5,p.x.quality)-1]??catalog(rules).tables.plating.boughsteel[cl][p.x.quality];}

function hardlightShieldMax(c,rules,g,componentId=null){const p=localComponents(c,rules,g).find(v=>(v.d.id==='hardlight-shield'||v.d.id==='hardlight')&&(!componentId||v.x.id===componentId));if(!p)return 0;return Math.floor(catalog(rules).tables.frameHP[p.x.quality]/((g.config.projectionClass||'medium')==='heavy'?3:6));}

function projectionRate(c,rules,g,componentId=null){const d=derived(c,rules,g.id,componentId);let rate=d.mana;if(isHardlight(d.primary))rate*=({light:.75,medium:1,heavy:1.5}[g.config.projectionClass||'medium']);if(d.primary==='barrier'&&d.submodules.includes('dual-field-emitter'))rate*=2;return R(rate);}

function upkeepProjections(c,rules,onlyId=null){
 const receipts=[];for(const g of Object.values(objects(c)).filter(x=>x.kind!=='component'&&(!onlyId||x.id===onlyId)))for(const {x:p,d:definition} of localComponents(c,rules,g).filter(v=>v.d.id==='barrier'||isHardlight(v.d.id))){if(!p.active||!obj(c,rootOf(c,g.id)).equipped)continue;
  try{if(g.config.connection===false)throw Error('Projection path broken');if(p.paidTurn!==tick(c)){const plan=planPayment(c,rules,g.id,projectionRate(c,rules,g,p.id),'any',p.id);receipts.push(payment(c,rules,g.id,plan));p.paidTurn=tick(c);}if((p.catalogId==='hardlight-shield'||p.catalogId==='hardlight'&&g.config.shieldMode)&&p.renewedTurn!==tick(c)){p.projectedHP=hardlightShieldMax(c,rules,g,p.id);p.renewedTurn=tick(c);}}
  catch(e){p.active=false;log(c,g.name+' / '+p.name+' ended: '+e.message);}
 }return receipts;
}

function activateProjectors(c,rules,id,{deactivate=false}={}){
 const draft=clone(c),contexts=[];for(const g of descendants(draft,id).filter(x=>x.kind!=='component'))for(const {x:p,d} of localComponents(draft,rules,g))if(isHardlight(d.id))contexts.push({g,p});if(!contexts.length)throw Error('No installed Hardlight projectors');spendActions(draft,1);
 for(const {g,p} of contexts){if(deactivate){p.active=false;continue;}const plan=p.paidTurn===tick(draft)?[]:planPayment(draft,rules,g.id,projectionRate(draft,rules,g,p.id),'any',p.id);payment(draft,rules,g.id,plan);p.active=true;p.paidTurn=tick(draft);if((p.catalogId==='hardlight-shield'||g.config.shieldMode)&&p.renewedTurn!==tick(draft)){p.projectedHP=hardlightShieldMax(draft,rules,g,p.id);p.renewedTurn=tick(draft);}}
 c.orbcraft=draft.orbcraft;c.combat=draft.combat;c.resources=draft.resources;return {activated:contexts.length,deactivate};
}

function interceptBarrier(c,rules,id,{damage:raw=0,buildup=0,type='physical',crosses=true,componentId=null}={}){
 nonneg(raw,'incoming damage');nonneg(buildup,'incoming buildup');const g=obj(c,id),d=derived(c,rules,id,componentId),p=obj(c,d.primaryId);if(d.primary!=='barrier'||!p.active||!crosses)return {damage:raw,buildup,intercepted:false};const mode=d.submodules.includes('dual-field-emitter')?'dual':g.config.barrierMode||'kinetic';if(mode!=='dual'&&(mode==='kinetic')!==(type==='physical'))return {damage:raw,buildup,intercepted:false};
 try{const plan=planPayment(c,rules,id,projectionRate(c,rules,g,componentId),'any',componentId),receipt=payment(c,rules,id,plan);return {damage:Math.max(0,raw-d.defense),buildup:Math.max(0,buildup-d.defense),BR:d.defense,receipt,intercepted:true};}catch(e){return {damage:raw,buildup,intercepted:false,reason:e.message};}
}
function blockHardlight(c,rules,id,amount,componentId=null){nonneg(amount,'blocked damage');const g=obj(c,id),d=derived(c,rules,id,componentId),p=obj(c,d.primaryId);if(!p.active||!(d.primary==='hardlight-shield'||d.primary==='hardlight'&&g.config.shieldMode))throw Error('Active Hardlight shield required');const blocked=Math.min(amount,p.projectedHP||0);p.projectedHP-=blocked;return {blocked,overflow:amount-blocked,remaining:p.projectedHP};}
function equippedCybers(c,rules){return Object.values(objects(c)).filter(x=>x.kind!=='component'&&x.equipped&&!parents(c)[x.id]).flatMap(g=>childDefs(c,rules,g).filter(v=>v.d.category==='cybernetic'&&v.x.hp>0).map(v=>({...v,host:g})));}
function cyberneticIssues(c,rules){const cs=equippedCybers(c,rules),seen=new Set(),issues=[];for(const {x,d} of cs){const key=d.id+(['replacement-limb','replacement-organ','sensory-augment'].includes(d.id)?':'+(x.config.anatomy||'unspecified'):'');if(seen.has(key))issues.push('Duplicate cybernetic anatomy: '+d.name);seen.add(key);}if(seen.has('reinforced-skeleton')&&seen.has('lightweight-skeleton'))issues.push('Reinforced and lightweight skeletons are anatomically exclusive');return issues;}
function activateCybernetic(c,rules,id,{active=true}={}){const x=obj(c,id),host=obj(c,parents(c)[id]);if(!['wired-reflexes','synthetic-musculature'].includes(x.catalogId)||x.catalogId==='wired-reflexes'&&x.quality<3)throw Error('This implant has no eligible powered mode');if(active){const plan=planPayment(c,rules,host.id,1,'any');spendActions(c,1);payment(c,rules,host.id,plan);}else spendActions(c,1);x.active=active;x.paidTurn=tick(c);return active;}
function upkeepCybernetics(c,rules){for(const v of equippedCybers(c,rules)){
 const x=v.x;if(x.active&&['wired-reflexes','synthetic-musculature'].includes(x.catalogId)&&x.paidTurn!==tick(c)){try{const plan=planPayment(c,rules,v.host.id,1,'any');payment(c,rules,v.host.id,plan);x.paidTurn=tick(c);}catch(e){x.active=false;log(c,x.name+' powered mode ended: '+e.message);}}
 if(x.catalogId==='auxiliary-heart'&&c.resources.hp<=0&&!x.recoveryUsed){x.recoveryRemaining=Math.max(1,6-x.quality);x.recoveryUsed=true;}
 if(x.catalogId==='auxiliary-heart'&&x.recoveryRemaining!=null){if(c.resources.hp>0){delete x.recoveryRemaining;continue;}x.recoveryRemaining--;if(x.recoveryRemaining<=0){const d=getE().calculate(c,rules);c.resources.hp=Math.max(1,Math.floor(d.hp*.05*x.quality));const id=uid();c.statuses[id]={id,name:'Prone',notes:'Auxiliary Heart revival; existing independent statuses remain.'};delete x.recoveryRemaining;log(c,'Auxiliary Heart revived the incapacitated living wearer.');}}
}}
function serviceCybernetics(c,rules,{actualRest=false}={}){if(c.combat?.running||!actualRest)throw Error('Actual qualifying rest/medical service outside combat required');for(const v of equippedCybers(c,rules)){v.x.recoveryUsed=false;delete v.x.recoveryRemaining;}getE().rest(c,rules,true);return getE().calculate(c,rules).shimmer;}
function mortalReserveDamage(c,rules,amount){if(c.hero||!c.orbcraft||amount>=0||!(getE().calculate(c,rules).orbcraft?.painMax>0))return false;let harm=-amount,ordinary=Math.min(c.resources.hp,harm);c.resources.hp-=ordinary;harm-=ordinary;if(harm>0)c.resources.shimmer=Math.max(0,c.resources.shimmer-harm);if(c.resources.hp===0&&c.resources.shimmer>0)c.resources.guard='active';return true;}
function loadAutoinjector(c,rules,id,potionId){const x=obj(c,id),p=c.equipment[potionId];if(x.catalogId!=='autoinjector'||!p||!(p.quantity??1))throw Error('Actual inventory potion required');if(x.loaded.length>=x.quality)throw Error('Autoinjector capacity exceeded');spendActions(c,1);x.loaded.push({id:uid(),inventoryId:potionId,name:p.name,profile:clone(p)});p.quantity=(p.quantity??1)-1;if(p.quantity===0)delete c.equipment[potionId];return x.loaded.length;}
function useAutoinjector(c,rules,id,{triggerSatisfied=false}={}){const x=obj(c,id);if(x.catalogId!=='autoinjector'||!x.loaded.length||!triggerSatisfied)throw Error('A loaded potion and actual programmed medical trigger are required');spendActions(c,1);const dose=x.loaded.shift();log(c,'Autoinjector consumed '+dose.name+'; apply its actual potion effect and ordinary Toxicity.');return dose;}
function exportEngineering(c,rules,id){
 const root=obj(c,id),all=descendants(c,id),components=all.filter(x=>x.kind==='component'),map=Object.fromEntries(all.map((x,i)=>[x.id,'o'+i])),actor='operator',provenance={status:'working_candidate',source:catalog(rules).version};
 const pools=components.filter(x=>x.pool||x.catalogId==='hex-cell').map(x=>{const s=stat(c,rules,x),hex=x.catalogId==='hex-cell';return {id:'p'+map[x.id],owner:actor,kind:hex?'hex_cell':x.catalogId==='leywell'?'leywell':x.catalogId==='capacitor'?'capacitor':'codex',unit:hex?'Hex':'MP',capacity:s.capacity,discharge:hex?s.capacity:s.discharge||0,recharge:hex?s.capacity:s.recharge??s.capacity,colors:hex?['neutral']:x.config.color&&x.config.color!=='any'?[x.config.color]:['red','blue','green','white','black','neutral'],contents:hex?[{color:'neutral',amount:x.storedHex||0}]:Object.entries(x.pool.contents).filter(([,amount])=>amount>0).map(([color,amount])=>({color,amount})),provenance};});
 const d=derived(c,rules,id),cs=components.map(x=>{const s=stat(c,rules,x);return {id:map[x.id],material:x.config.material||Object.keys(def(rules,x.catalogId).materials)[0],quality:x.quality,size:x.size,classification:def(rules,x.catalogId).category,finished_weight:s.weight,stock_consumed:s.stockKg,abstract_cost:s.gemPrice,ratings:Object.entries(s).filter(([k,v])=>typeof v==='number'&&['hp','sustained','burst','offense','defense','utility','armor','er'].includes(k)).map(([name,value])=>({name,value})),provenance};});
 for(const x of all.filter(x=>x.kind!=='component'&&x.config.body)){const b=x.config.body,f={standard:1,lightweight:.5,reinforced:1.5}[x.config.physical||'standard'];cs.push({id:'body'+map[x.id],material:b.material||'Boughsteel',quality:b.quality,size:x.size,classification:'weapon_body',finished_weight:R(b.weight*f),stock_consumed:R(b.weight*f),abstract_cost:b.price||0,ratings:[{name:'inherent_damage',value:b.inherentDamage||0}],provenance});}
 return {config_version:1,mode:'numerical',entities:[{id:actor,team:'A',kind:'biological',hero:!!c.hero,controller:{mode:'self',entity:actor},pool_ids:pools.map(p=>p.id)}],components:cs,assemblies:[{id:'build',owner:actor,governing:root.config.form==='weapon'?'handling':'installed',component_ids:cs.map(x=>x.id),composite_component_ids:cs.filter(x=>!['submodule','supply','waste','controller','sensor'].includes(x.classification)).map(x=>x.id),modules:[{id:'root',component_ids:cs.map(x=>x.id),children:[]}],connections:[],context:[{name:'mounts',value:d.mounts},{name:'mount_limit',value:d.mountLimit}],requirements:[{name:'mounts',expression:{op:'le',args:[{ref:'owner.mounts'},{ref:'owner.mount_limit'}]},provenance}]}],pools,transactions:[]};
}

// Presentation helpers use the same live statistics as action/resource accounting.
function submoduleTargets(c,rules,host,id){
 const fabricators=['omniwrench','hardlight-screws','arcane-welder','fluxglue','wire-emitter','magne-emitter'];
 const weapons=['laser','plasma','sonic','vibrodrive','repulsor','tractor','barrier','hardlight','rupture','disruptor','neural-modulator','field-modulator'];
 const targets={
  'dual-field-emitter':['barrier'],'armor-softening':['heavy-dermal'],'deflecting-plating':['heavy-dermal'],
  'strip-calibrator':['omniwrench'],'hydraulic-jaws':['omniwrench'],'inspection-lens':['omniwrench'],
  'tether-spool':['hardlight-screws'],'screw-driver':['hardlight-screws'],'screw-recycler':['hardlight-screws'],
  'capacity-rack':['hardlight-screws','wire-emitter'],'freefield-projector':['magne-emitter'],
  'magnetization-projector':['magne-emitter'],'red-projector':['arcane-welder'],
  'counterwave':['sonic'],'signal-filter':['neural-modulator'],'recoil-control':['repulsor','tractor'],
  'holographic-projector':['barrier','hardlight'],'stabilizing-chamber':['codex'],
 };
 for(const key of ['offensive-amplifier','defensive-amplifier','utility-amplifier','efficiency-regulator','high-output-regulator','focus-lens','extended-field-lens','magnitude-lens'])targets[key]=fabricators;
 for(const key of ['amplifier','economizer','collimator','stabilizer','field-shaper'])targets[key]=weapons;
 for(const key of ['parallel-core','accelerator','memory-bank','logic-core','isolation-core','cipherlock'])targets[key]=['orb'];
 for(const key of ['expansion-chamber','compression-chamber','quick-cell','containment-seal','exhaust-vent','purge-valve','transfer-pump','weaponized-cell','flux-cell','emergency-containment'])targets[key]=['hex-cell'];
 return localComponents(c,rules,host).filter(v=>targets[id]?.includes(v.d.id)).map(v=>v.x);
}
function effectiveConfig(c,rules,x){
 const cfg={...(x.config||{})},parent=parents(c)[x.id];if(!parent)return cfg;
 const host=obj(c,parent),installed=localComponents(c,rules,host).filter(v=>v.d.category==='submodule'&&v.x.hp>0);
 for(const {x:module,d} of installed){
  const target=module.config.targetId||submoduleTargets(c,rules,host,d.id).find(v=>v.quality===module.quality)?.id;
  if(target!==x.id)continue;
  const flag={'stabilizing-chamber':'chamber','expansion-chamber':'expansion','compression-chamber':'compression','parallel-core':'parallel','accelerator':'accelerator','cipherlock':'cipherlock','capacity-rack':'capacityRack'}[d.id];
  if(flag)cfg[flag]=true;
 }
 return cfg;
}
function autoCombatCost(c,rules,id){
 const root=obj(c,id),orb=childDefs(c,rules,root).find(v=>v.d.id==='orb'&&v.x.hp>0);if(!orb)return catalog(rules).tables.autoCombatMP[1];const s=stat(c,rules,orb.x);return R(catalog(rules).tables.autoCombatMP[s.processing]*(s.computationMultiplier||1));
}
function designOptions(rules,x){
 const category=x.kind==='component'?def(rules,x.catalogId).category:'';
 const groups={
  structure:[['standard','Standard','Balanced capacity for steady loads and sudden forces.'],['heavy','Heavy-duty','Carry twice the steady load, but only half the normal sudden-force capacity.'],['dynamic','Dynamic','Withstand twice the sudden force, but only half the steady load.']],
  frame:[['standard','Standard','Normal durability and frame Weight.'],['reinforced','Reinforced','50% more frame HP for twice the frame Weight.'],['fortress','Fortress','150% more frame HP for four times the frame Weight.']],
  propulsion:[['standard','Standard','Balanced speed, carrying force and fuel use.'],['racing','Racer','Twice the designed speed; engine Weight, fuel use and steady operating load also double.'],['hauling','Hauler','Twice the carrying force at three-quarters speed; heavier and more fuel hungry.'],['endurance','Endurance','Half the fuel use, but three-quarters speed and carrying force; heavier engine.']],
  actuator:[['standard','Standard','Balanced mechanical strength, Weight and fuel.'],['force','Force','Twice the strength; three times the Weight, operating load and fuel.'],['lightweight','Lightweight','Half the Weight and three-quarters strength; ordinary fuel use.'],['economical','Economical','Half the fuel and three-quarters strength, but 50% more Weight.']],
  articulation:[['standard','Standard','Balanced mechanical dexterity, Weight and fuel.'],['force','Force','Twice the dexterity, with three times the Weight, operating load and fuel.'],['lightweight','Lightweight','Half the Weight and three-quarters dexterity.'],['economical','Economical','Half the fuel and three-quarters dexterity, but 50% more Weight.'],['task','Task-specialized','Twice the dexterity for one chosen task, at twice the Weight and fuel. Does not improve general machine DEX.']],
  codex:[['standard','Standard','Balanced storage, output and refilling.'],['reservoir','Reservoir','Store twice as much mana, release half as much each turn, and refill at three-quarters speed.'],['pulse','Pulse','Release three times as much mana per turn, with three-quarters storage and refilling.'],['rapid','Rapid-cycle','Refill three times as fast, with three-quarters storage and normal output.']],
 };
 return (groups[x.catalogId==='codex'?'codex':category]||[]).map(([id,label,description])=>({id,label,description}));
}
function configureComponent(c,rules,id,config){
 const x=obj(c,id);if(x.kind!=='component')throw Error('Choose a component');
 if(c.combat?.running)throw Error('Rebuild physical construction modes outside combat');
 const options=designOptions(rules,x);if(options.length&&config.design&&!options.some(v=>v.id===config.design))throw Error('Unsupported construction mode');
 if(def(rules,x.catalogId).category==='submodule'&&parents(c)[id]){const host=obj(c,parents(c)[id]),targets=submoduleTargets(c,rules,host,x.catalogId);if(!targets.some(v=>v.id===config.targetId&&v.quality===x.quality))throw Error('Choose a compatible target of matching Quality');if(localComponents(c,rules,host).some(v=>v.x.id!==id&&v.d.id===x.catalogId&&v.x.config.targetId===config.targetId))throw Error('Only one submodule of this type per target');}
 const before=x.config;x.config=clone(config);
 try{const s=stat(c,rules,x);if(x.pool&&sum(Object.values(x.pool.contents))>(s.capacity||0)+1e-6)throw Error('Transfer or spend excess stored mana before reducing capacity');x.hp=Math.min(x.hp,Math.max(0,s.hp-x.maxHPLoss));if(['frame','structure'].includes(def(rules,x.catalogId).category))x.materials={[config.material||'Boughsteel']:1};}
 catch(e){x.config=before;throw e;}
 return x;
}
function applyVehicleMode(c,rules,id,mode){
 const host=obj(c,id);if(host.kind!=='assembly')throw Error('Choose a vehicle assembly');
 if(!['standard','racing','hauling','endurance'].includes(mode))throw Error('Unsupported vehicle construction mode');
 if(c.combat?.running)throw Error('Rebuild vehicle construction modes outside combat');
 for(const {x,d} of localComponents(c,rules,host))if(d.category==='propulsion')configureComponent(c,rules,x.id,{...x.config,design:mode});
 host.config.vehicleMode=mode;return host;
}
function componentPurpose(rules,x){
 const d=def(rules,x.catalogId),id=d.id;
 const purpose={
  structure:'The supporting skeleton that holds the build together. It limits how much installed Weight and mechanical force the build can safely support.',
  frame:'The damage-bearing body of a vehicle or machine. Its HP determine how much damage the whole machine can survive.',
  codex:'A reusable mana tank. Storage is how much it holds; discharge is how much can leave in one turn; recharge is how quickly it can be refilled.',
  capacitor:'A short-lived burst battery. Charge it from actual mana; the stored charge expires after one minute.',
  leywell:'An adapter for an existing Centaur mana reservoir. It supplies mana without replacing the separate machine controls.',
  'hex-cell':'A waste tank for captured magical pollution. It fills when the connected equipment spends mana.',
  'hex-filter':'Directs generated magical waste into a Hex-Cell. A weak filter or full cell lets pollution escape.',
  orb:'The machine computer that can run supported automatic functions. It is not automatically a living mind.',
  'manual-controls':'Handles, switches and controls that let a living operator spend their own actions to use the device.',
  trigger:'A prepared physical or sensed condition can activate an eligible function. It still follows the normal action and power rules.',
  'assisted-controls':'Makes an integrated machine easier to power, but worsens the output penalty when its operator is underqualified.',
  biocode:'Restricts operation to the actual people recorded as authorized users.',
  transceiver:'Carries remote commands and communication. Long-distance control needs an actual clear transmission path.',
  'magic-mirror':'Gives the machine an optical view of its surroundings, like a camera.',
  'acoustic-sensor':'Lets the machine hear sound. Required for sound-based sensing and some Sonic/Vibro functions.',
  'mana-sensor':'Measures accessible stored magical energy. It does not see through walls.',
  'physical-sensor':'Measures a selected physical property through actual contact or a real sample.',speaker:'Reproduces sound and spoken messages.',
  omniwrench:'A projected tool for moving, manipulating and taking apart real objects. Its trained living operator provides the intelligence behind the work.',
  'hardlight-screws':'Deploys a finite supply of force anchors for fastening, restraining, fighting or repairs. Used screws remain occupied until recovered.',
  'arcane-welder':'Heats and joins real materials. Against equipment, enough welding buildup can spoil or remove the item.',
  fluxglue:'Projects temporary active adhesive that can catch and restrain things. It hardens after one minute and stops actively catching new passersby.',
  'wire-emitter':'Lays real conductive wire for mana connections, charged terrain, draining mana and emergency biological patching.',
  'magne-emitter':'Reshapes connected metal into temporary useful forms. Its creations need the continuing field and connection.',
  laser:'A focused energy weapon using a real weapon body. Ranged damage weakens with distance; a melee configuration also exists.',
  plasma:'A very hot contact or ranged weapon. Energy resistance is especially effective against its heat.',
  sonic:'Uses sound to harm or overwhelm a target. Sound needs a path; a Resonator configuration trades damage for stronger buildup.',
  vibrodrive:'An attached contact weapon that learns a target through a successful hit, then penetrates that same target more effectively.',
  repulsor:'Delivers a brief pushing impulse. It can launch something, but does not hold it afterward; collision damage needs a real collision.',
  tractor:'Grips, pulls, carries or restrains things at a distance. Its rated target size and the support for recoil limit what it can handle.',
  barrier:'Maintains a protective field that reduces eligible attacks crossing it. It spends mana each turn and for each attack it intercepts.',
  hardlight:'Maintains a solid projected melee weapon or shield. It needs continuing mana and cannot launch detached projected ammunition.',
  'hardlight-armor':'Projects a suit of protective armor while powered. It competes with other primary armor rather than adding another full armor layer.',
  'hardlight-shield':'Projects a shield with its own finite HP, renewed once each fueled turn. Blocking a hit does not add a separate mana charge.',
  rupture:'Creates a reusable powered blast. Its selected intensity and affected area determine the actual mana bill.',
  disruptor:'Damages or briefly interferes with eligible magical barriers and fields. It does not erase physical armor or existing injuries.',
  'neural-modulator':'Transmits a Fear or Anger effect through a real signal path. It causes emotional buildup rather than ordinary damage.',
  'field-modulator':'The permanent core of an Imperial firearm. Its configuration determines its damage, fuel cost and firing modes.',
  actuator:'The machine muscles. Supplies physical STR for force and lifting, with a matching burden on Structure and fuel.',
  articulation:'The machine joints and fine control. Supplies physical DEX without adding the creator’s physical attributes.',
  'wired-reflexes':'Improves the wearer’s reaction speed and initiative. Eligible powered modes need actual mana upkeep.',
  'reinforced-skeleton':'Strengthens the wearer’s skeleton and carrying ability. It cannot coexist with a lightweight replacement skeleton.',
  'lightweight-skeleton':'Reduces skeletal burden and improves handling qualification. It cannot coexist with a reinforced skeleton.',
  'cerebral-coprocessor':'Augments the wearer’s thinking ability through a real cybernetic interface.',
  'synthetic-musculature':'Augments physical strength. Its powered mode adds physical damage at an accuracy cost and requires fuel.',
  'auxiliary-heart':'Supports endurance and can revive a living incapacitated wearer once before qualifying medical service.',
  'pain-editor':'Adds a limited pain-tolerant reserve to the one shared reserve tracker. It does not make an ordinary mortal a Hero.',
  autoinjector:'Holds actual inventory potions and consumes one when the programmed medical trigger is met.',
  'replacement-limb':'A functional replacement for one recorded limb. It occupies that anatomy instead of supplying unlimited extra limbs.',
  'replacement-organ':'A functional replacement for one recorded organ, with the normal biological interface costs.',
  'sensory-augment':'Improves a selected real sense through an implanted interface.',
  'light-dermal':'Adds a smaller, always-installed layer of physical protection that can complement primary armor.',
  'heavy-dermal':'Provides full primary physical armor inside the wearer, with optional separate energy protection and real Weight.',
  'prismind-host':'Houses one actual singular living Prismind. Building a host does not create, duplicate or educate a living mind.',
  'anima-projector':'Allows a qualified hosted Animind to cast its own learned magic using external mana at four times the ordinary mana cost.',
  'repair-kit':'Prepared spare parts with five tracked repair charges. Repairing damage can sacrifice maximum HP until proper restoration.',
 };
 if(purpose[id])return purpose[id];
 if(d.category==='submodule')return submodulePurpose(id)||d.description;
 if(d.category==='propulsion')return ({rotary:'Wheels or rotary drive for ground travel.',articulated:'Powered legs for walking.',aquatic:'A drive for moving through water.',rotor:'Rotors for lift and flight.',thrust:'A thrust drive for rapid movement and supported flight.','arcane-propulsion':'Magical propulsion for supported movement and flight.'}[id]||'Moves the machine.')+' Torque is the carrying force; an overloaded machine slows down or cannot fly.';
 if(d.category==='plating')return d.roles[0]==='nullporcelain'?'A physical protective layer against energy attacks. It adds energy resistance and Weight rather than ordinary physical armor.':'A physical armor plate that reduces eligible incoming physical damage. Its material and thickness determine protection and Weight.';
 if(d.category==='launcher')return 'Carries and fires real single-use grenades. It changes range and readiness, not the grenade’s own damage or Accuracy.';
 if(d.category==='grenade')return 'A real single-use '+d.name.replace(' Grenade','').toLowerCase()+' payload. Its own printed Accuracy and effect do not scale from the thrower’s attributes. '+d.description;
 return d.description;
}
function submodulePurpose(id){return {
 'offensive-amplifier':'Makes a Fabricator’s offensive output 50% stronger; each use costs 50% more mana.',
 'defensive-amplifier':'Makes a Fabricator’s defensive output 50% stronger; each use costs 50% more mana.',
 'utility-amplifier':'Makes a Fabricator’s utility work 50% stronger; each use costs 50% more mana.',
 'efficiency-regulator':'Saves one-quarter of the mana per use, at the cost of one-tenth of all output strength.',
 'high-output-regulator':'Makes all Fabricator outputs 50% stronger and raises mana use by 50%.',
 'focus-lens':'Adds 2 to Accuracy, but halves reach.', 'extended-field-lens':'Doubles reach, but reduces all output strength by one-quarter.',
 'magnitude-lens':'Raises the rated affected-size limit by one step, up to 5. You still pay for the actual area.',
 'strip-calibrator':'Adds 2 to Field Strip Accuracy, but reduces other output strength by one-quarter.',
 'hydraulic-jaws':'Gives the Omniwrench a stronger piercing grip for breaching or sundering equipment.',
 'inspection-lens':'Lets the operator inspect the affected object’s material without dismantling it; costs one action and half a mana.',
 'capacity-rack':'Carries 50% more screws or wire. It does not create replacements for deployed stock.',
 'screw-driver':'Makes Screw output 50% stronger, using 50% more mana.',
 'screw-recycler':'Saves one-quarter of Screw mana use at the cost of one-tenth of output strength.',
 'tether-spool':'Lets occupied screws anchor real Wirecraft wire, up to ten feet per screw.',
 'freefield-projector':'Lets Magne-Field work out to thirty feet without a continuous metal path. Ongoing power is still required.',
 'magnetization-projector':'Temporarily makes affected matter magnetically responsive. Area costs two extra size steps; the largest two areas are unavailable.',
 'red-projector':'Lets a red-powered Welder inflict Burning on a landed attack.',
 'dual-field-emitter':'Lets a barrier stop both physical and energy attacks at once. Both upkeep and interception mana costs double.',
 amplifier:'Raises hardware output and mana use by 50%, with more applicable mechanical strain.',
 economizer:'Saves one-quarter of the mana per use at the cost of one-tenth of hardware output.',
 collimator:'Extends reach by 50%. On a barrier it also supports the approved one-way passage behavior.',
 stabilizer:'Reduces generated mechanical strain by one-quarter.',
 'field-shaper':'Allows supported beam, cone or radial output shapes. It does not automatically spare friends inside the area.',
 'recoil-control':'Adds a matched opposing emitter to support recoil. Field mana use doubles, and real supporting terrain is still required.',
 'stabilizing-chamber':'Improves the selected Codex’s Stability by 2. It becomes 25% heavier and releases 10% less mana each turn.',
 'expansion-chamber':'Gives the selected waste cell 50% more storage. Cannot share that cell with Compression.',
 'compression-chamber':'Doubles the selected waste cell’s storage and increases its Weight by 50%. Cannot share that cell with Expansion.',
 'quick-cell':'Allows a cell exchange in one action instead of two.',
 'containment-seal':'Slows stored-waste leakage: half-life sixty days rather than thirty.',
 'exhaust-vent':'Directs escaped pollution to the actual vent location. It moves the exposure instead of destroying the waste.',
 'purge-valve':'Allows one action to release chosen stored Hex into the actual surroundings.',
 'transfer-pump':'Allows one action to transfer up to five times Quality stored Hex into an actually connected cell with free space.',
 'weaponized-cell':'Lets an eligible attack deliver stored Hex, paying one mana per five Hex and observing its per-target limits.',
 'flux-cell':'Converts actual five-color mana, ten stored Hex and real water/carbon carrier into one Flux unit.',
 'emergency-containment':'Temporarily doubles cell storage for five turns after it first exceeds normal capacity; servicing is needed before another use.',
 'parallel-core':'Doubles the selected Orb’s parallel bandwidth and Weight. Independent combat computation costs 50% more mana.',
 accelerator:'Raises the selected Orb’s Processing by one, up to 6. Computation costs 50% more mana.',
 'memory-bank':'Stores archives and design templates. It cannot duplicate a living mind.',
 'logic-core':'Saves one-quarter of computation mana in one actually selected specialty; it does not give a general weapon Accuracy bonus.',
 'isolation-core':'Restricts network exchange. Physical insulation is still needed against nearby infiltration.',
 cipherlock:'Adds 2 to defensive hacking checks, at the cost of one-quarter of Orb bandwidth.',
 'holographic-projector':'Creates nonphysical images within the real field and computer limits, using one mana per minute.',
 counterwave:'Uses a sensor and Sonic Projector to cancel eligible noise and aid acoustic stealth, using one mana per minute.',
 'signal-filter':'Excludes selected friends or foes from Neural signals; it does not make unrelated area attacks selective.',
 'armor-softening':'One action switches Heavy Dermal armor into a lighter soft state. Physical armor and Deflecting protection stop; energy protection and interface costs remain.',
 'deflecting-plating':'Adds Quality to Agility while its associated dermal armor is the active primary physical armor.',
 }[id];}
function describeComponent(c,rules,x){
 const d=def(rules,x.catalogId),s=stat(c,rules,x),options=designOptions(rules,x),design=options.find(v=>v.id===(x.config.design||'standard'));
 const details=[`Quality ${x.quality}; ${x.size}; ${R(s.weight)} Weight; ${R(x.hp)} of ${R(Math.max(0,s.hp-x.maxHPLoss))} HP.`];
 if(design)details.push(`${design.label}: ${design.description}`);
 if(d.category==='supply')details.push(`Holds ${R(s.capacity)} mana; can release ${R(s.discharge||0)} per turn${s.recharge!=null?` and accept ${R(s.recharge)} per turn`:''}.`);
 if(d.id==='hex-cell')details.push(`Currently holds ${R(x.storedHex||0)} of ${R(s.capacity)} Hex waste.`);
 if(d.id==='orb')details.push(`Processing ${s.processing}; bandwidth ${R(s.capacity)}.`);
 if(d.category==='propulsion')details.push(`Designed speed ${R(s.speed)} feet; carrying force ${R(s.torque)}; base engine use ${R(s.mana)} mana before actual load.`);
 if(s.STR!=null)details.push(`Supplies ${R(s.STR)} machine STR.`);if(s.DEX!=null)details.push(`Supplies ${R(s.DEX)} machine DEX${x.config.design==='task'?' for the selected task only':''}.`);
 if(s.armor>0)details.push(`Physical armor ${R(s.armor)}.`);if(s.er>0)details.push(`Energy resistance ${R(s.er)}.`);
 if(x.pool)details.push(`Actually filled with ${R(sum(Object.values(x.pool.contents)))} mana.`);
 if(x.deployed!=null)details.push(`${R(x.deployed)} of ${R(s.capacity)} ${d.id==='wire-emitter'?'feet of wire':'screws'} currently deployed.`);
 if(x.charges!=null)details.push(`${x.charges} repair charges remain.`);
 if(d.category==='submodule'){const target=x.config.targetId&&objects(c)[x.config.targetId];details.push(target?`Installed for ${target.name} (Quality ${target.quality}).`:'Requires a compatible part of matching Quality; mount it in that part’s gadget or assembly.');}
 return {name:x.name,purpose:componentPurpose(rules,x),details,rules:d.description,statistics:s,design:design?.label||null};
}
function describeConstruction(c,rules,id){
 const x=obj(c,id),d=derived(c,rules,id),all=descendants(c,id),capabilities=[],limits=[];
 for(const g of all.filter(v=>v.kind==='gadget')){
  const gd=derived(c,rules,g.id);if(!gd.primary)continue;const primary=obj(c,gd.primaryId);
  let text=`${g.name}: ${componentPurpose(rules,primary)}`;
  try{const modes=supportedModes(gd.primary,gd.submodules),q=quote(c,rules,g.id,{actions:2,mode:modes.includes('utility')?'utility':modes[0],investment:1});const values=[];if(q.range>0)values.push(`${R(q.range)}-foot reach`);if(q.raw>0)values.push(`${q.raw} raw damage`);if(q.status>0)values.push(`${q.status} buildup`);if(q.mana>0)values.push(`${q.mana} actual mana for this full-action preview`);if(values.length)text+=' Preview: '+values.join(', ')+'.';limits.push(...q.errors.map(message=>g.name+': '+message));}catch(e){limits.push(g.name+': '+e.message);}
  capabilities.push(text);
 }
 if(d.speed>0)capabilities.push(`Movement: ${R(d.speed)} feet at its current Weight, from a designed ${R(d.designedSpeed)} feet. ${d.flightPossible?'Its installed drive can currently support flight.':''} Mechanical operating fuel: ${R(d.operatingMP)} mana before operator/control modifiers.`);
 if(d.STR>0||d.DEX>0)capabilities.push(`Its own physical capabilities are STR ${R(d.STR)} and DEX ${R(d.DEX)}. The creator’s physical attributes are not added.`);
 if(d.armor>0||d.er>0)capabilities.push(`Protection: physical armor ${R(d.armor)}, energy resistance ${R(d.er)}. These apply to eligible damage through their ordinary rules.`);
 const support=all.filter(v=>v.kind==='component'&&['cybernetic','sensor','controller'].includes(def(rules,v.catalogId).category));
 for(const part of support){const s=stat(c,rules,part),definition=def(rules,part.catalogId);capabilities.push(`${part.name}: ${componentPurpose(rules,part)}${definition.attribute?` This part supplies +${s.attributeBonus} ${definition.attribute}.`:''}${s.armor>0?` Rated physical armor: ${R(s.armor)}, subject to its active layering rules.`:''}${s.er>0?` Rated energy resistance: ${R(s.er)}.`:''}${part.hp<=0?' This part is currently destroyed and cannot supply its function.':''}`);}
 if(x.kind==='assembly')capabilities.push(`Machine durability: ${R(d.hp)} of ${d.hpMax} HP. The supporting Structure carries ${R(d.loadS)} steady load against ${R(d.capacityS)} capacity, and ${R(d.loadB)} sudden load against ${R(d.capacityB)} capacity.`);
 if(d.pools.length)capabilities.push(`Connected storage: ${R(sum(d.pools.map(p=>p.current)))} actual mana out of ${R(sum(d.pools.map(p=>p.capacity)))} capacity across ${d.pools.length} separate source(s). Each keeps its own color and per-turn output limit.`);
 const subs=all.filter(v=>v.kind==='component'&&def(rules,v.catalogId).category==='submodule');for(const s of subs)capabilities.push(`${s.name}: ${componentPurpose(rules,s)}`);
 limits.push(...validation(c,rules,id));
 if(!x.equipped&&!parents(c)[x.id])limits.push('This construction is in inventory. Equip or deploy it before using its actions.');
 limits.push('Action previews use the current operator, installed parts and actual resources. Target size, paths, anchoring and hit results still need their real conditions.');
 return {title:x.name,intro:`${x.kind==='assembly'?'A combined machine':'A single-function gadget'} with ${all.filter(v=>v.kind==='component').length} individually tracked parts, weighing ${R(d.weight)}.`,capabilities,limits:[...new Set(limits)]};
}

module.exports={autoCombatCost,unlocked,submoduleTargets,effectiveConfig,designOptions,configureComponent,applyVehicleMode,componentPurpose,describeComponent,describeConstruction,configure,catalog,def,rank,consumeBodyStock,migrate,objects,obj,descendants,parents,rootOf,ancestors,stat,makeComponent,makeContainer,mount,unmount,remove,compatibleSubmodule,mountCount,mountLimit,derived,validation,integration,equipmentView,applyStats,sourceCandidates,assignSources,planPayment,quote,use,spendActions,advance,refill,transfer,grenadeProfile,loadGrenade,toggleSoftening,damage,repair,salvage,template,instantiate,validateDocument,actions,recordMind,educate,transferMind,fuseMinds,biologicalRepair,fieldStrip,stability,structureCheck,exportEngineering,supportedModes,linkMachine,operateMachine,activeGuardMachine,hardlightArmor,hardlightShieldMax,projectionRate,upkeepProjections,activateProjectors,interceptBarrier,blockHardlight,equippedCybers,cyberneticIssues,activateCybernetic,upkeepCybernetics,serviceCybernetics,mortalReserveDamage,loadAutoinjector,useAutoinjector};


Object.assign(module.exports,(typeof __require==='function'?__require('orbcraft-graph'):require('./orbcraft-graph.js'))(module.exports,{calculate:(c,rules)=>getE().calculate(c,rules)}));
