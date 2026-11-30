const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(require('path').join(__dirname,'../../dist/manager-script.js'),'utf8');
const boundary=script.indexOf('\nconst {ATTRS',script.indexOf("__modules['jester']"));
const context=vm.createContext({window:{},structuredClone,crypto:require('node:crypto').webcrypto,console});
vm.runInContext(script.slice(0,boundary)+'\nglobalThis.api={E:__require("engine"),M:__require("migrations"),bundle:window.MYSTARIA_BUNDLED};})();',context);
const {E,M,bundle}=context.api,rules=bundle.rules;
const plain=x=>JSON.parse(JSON.stringify(x));
const fresh=()=>M.importBackup(structuredClone(bundle.seed),rules);
let passed=0;
function test(name,fn){try{fn();passed++;console.log('PASS',name);}catch(e){console.error('FAIL',name,e.stack);process.exitCode=1;}}

test('Veridian starts with 18 SP and 6 TP from level one and her eight racial Skill',()=>{
 const c=fresh(),d=E.calculate(c,rules);
 assert.deepEqual(plain(d.skillIncome),{racial:8,allocated:0,total:8,tpRate:.5});
 assert.equal(d.earned.sp,18);assert.equal(d.earned.tp,6);
 assert.equal(d.available.sp,18);assert.equal(d.available.tp,6);
 assert.equal(d.available.stat,2);assert.equal(c.allocated.SKILL,0);
 assert.deepEqual(plain(c.grants),{sp:0,tp:0,stat:0,talent:0});
});
test('Starting income can buy discipline ranks and training through the ordinary ledgers',()=>{
 const c=fresh();
 for(const id of ['curtainwall','rag-doll','seamcraft'])E.buyUpgrade(c,rules,id);
 for(let n=0;n<5;n++)E.buyTraining(c,rules,'hp');
 const d=E.calculate(c,rules);
 assert.equal(d.available.sp,3);assert.equal(d.available.tp,0);
 assert.throws(()=>E.buyUpgrade(c,rules,'curtainwall'),/SP/);
 assert.throws(()=>E.buyTraining(c,rules,'hp'),/Training Points/);
});
test('Allocating and refunding Skill adjusts both budgets without issuing grants',()=>{
 const c=fresh();E.setAttributeInvestment(c,rules,'SKILL',2);
 let d=E.calculate(c,rules);assert.equal(d.earned.sp,22);assert.equal(d.earned.tp,7);assert.equal(d.available.stat,0);
 E.setAttributeInvestment(c,rules,'SKILL',0);d=E.calculate(c,rules);
 assert.equal(d.earned.sp,18);assert.equal(d.earned.tp,6);assert.equal(d.available.stat,2);
 assert.equal(c.grants.sp,0);assert.equal(c.grants.tp,0);
});
test('Racial multipliers, milestone increases and equipment Skill do not award income',()=>{
 const c=fresh();c.xpTotal=E.xpThreshold(5);const before=E.calculate(c,rules);
 c.rulings.races.serpentari=structuredClone(rules.races.serpentari);
 c.rulings.races.serpentari.multipliers.SKILL=1.25;
 c.equipment.skill={id:'skill',name:'Skill focus',equipped:true,statEnabled:true,modifiers:{SKILL:30}};
 c.effects.skill={id:'skill',active:true,modifiers:{SKILL:20}};
 const after=E.calculate(c,rules);assert.ok(after.attributes.SKILL>before.attributes.SKILL);
 assert.equal(after.earned.sp,26);assert.equal(after.earned.tp,14);
 assert.equal(after.earned.sp,before.earned.sp);assert.equal(after.earned.tp,before.earned.tp);
});
test('Racial Skill follows the current-level TP rate and floors the total once',()=>{
 const c=fresh();
 for(const [level,sp,tp] of [[10,36,24],[20,56,46],[25,66,58],[50,116,116],[75,166,170],[100,216,220]]){
  c.xpTotal=E.xpThreshold(level);const d=E.calculate(c,rules);assert.equal(d.earned.sp,sp);assert.equal(d.earned.tp,tp);
 }
 c.xpTotal=E.xpThreshold(20);c.allocated.SKILL=1;assert.equal(E.calculate(c,rules).earned.tp,47);
});
test('Repeated save and reload preserve spent receipts and never award Skill twice',()=>{
 let c=fresh();E.buyUpgrade(c,rules,'curtainwall');E.buyTraining(c,rules,'hp');
 const original=plain(c);for(let n=0;n<4;n++)c=M.importBackup(M.backup(c),rules);
 assert.deepEqual(plain(c),original);
 const d=E.calculate(c,rules);assert.equal(d.earned.sp,18);assert.equal(d.earned.tp,6);
 assert.equal(d.available.sp,13);assert.equal(d.available.tp,5);
});
test('An existing Warlock retains exceptional grants and receipts without duplicate migration',()=>{
 const old=structuredClone(bundle.profiles[1]),c=M.importBackup(old,rules);
 const before=E.calculate(c,rules),grants=plain(c.grants),purchases=plain(c.purchases);
 assert.deepEqual(plain(c.grants),plain(old.grants));assert.deepEqual(plain(c.purchases),plain(old.purchases));
 const copy=M.importBackup(M.backup(c),rules);
 assert.deepEqual(plain(copy.grants),grants);assert.deepEqual(plain(copy.purchases),purchases);
 assert.deepEqual(plain(E.calculate(copy,rules).earned),plain(before.earned));
});
test('Craft toggles share the same Skill income without additional awards',()=>{
 const c=fresh();c.crafts.warlock={enabled:true};
 assert.equal(E.calculate(c,rules).earned.sp,18);assert.equal(E.calculate(c,rules).earned.tp,6);
 c.crafts.warlock.enabled=false;c.crafts.jester.enabled=false;
 assert.equal(E.calculate(c,rules).earned.sp,18);assert.equal(E.calculate(c,rules).earned.tp,6);
});
test('Changing racial starting Skill adjusts entitlement without adding or spending stat points',()=>{
 const c=fresh();c.rulings.races.serpentari=structuredClone(rules.races.serpentari);
 c.rulings.races.serpentari.base.SKILL=10;
 let d=E.calculate(c,rules);assert.equal(d.earned.sp,22);assert.equal(d.earned.tp,7);assert.equal(d.available.stat,2);
 c.rulings.races.serpentari.base.SKILL=null;
 d=E.calculate(c,rules);assert.equal(d.earned.sp,2);assert.equal(d.earned.tp,2);assert.equal(d.available.stat,2);
});
test('The separate purchased-HP allowance still uses allocated Skill only',()=>{
 const c=fresh();c.xpTotal=E.xpThreshold(50);const before=E.calculate(c,rules).hpCap;
 c.rulings.races.serpentari=structuredClone(rules.races.serpentari);c.rulings.races.serpentari.base.SKILL=16;
 assert.equal(E.calculate(c,rules).hpCap,before);
 c.allocated.SKILL=3;assert.equal(E.calculate(c,rules).hpCap,before+3);
});
console.log(passed+' starting Skill income checks passed');
