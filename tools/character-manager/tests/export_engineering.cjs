const {load}=require('./harness.cjs'),{O,rules}=load(),fs=require('node:fs'),path=require('node:path');
const examples=JSON.parse(fs.readFileSync(path.join(__dirname,'../examples/characters.json'),'utf8'));
const payloads=examples.flatMap(c=>Object.values(O.objects(c)).filter(x=>x.equipped&&!O.parents(c)[x.id]).map(x=>{
 const configuration=O.exportEngineering(c,rules,x.id),all=O.descendants(c,x.id),map=Object.fromEntries(all.map((x,i)=>[x.id,'o'+i])),candidate=all.find(v=>v.kind==='gadget'&&O.derived(c,rules,v.id).primary),cell=all.find(v=>v.catalogId==='hex-cell');
 let expectedPaid=0;
 if(candidate){const d=O.derived(c,rules,candidate.id),q=O.quote(c,rules,candidate.id,{actions:2,investment:d.primary==='rupture'?2:1,mode:O.supportedModes(d.primary,d.submodules)[0],connectedMetal:true});if(q.legal){expectedPaid=q.mana;configuration.transactions=[{id:'operation',step:0,actor:'operator',reason:'validated example operating payment',operations:q.payment.map(p=>({kind:'consume',pool:'p'+map[p.id],color:p.color,amount:p.amount,waste:cell?[{pool:'p'+map[cell.id],color:'neutral',amount:p.amount}]:[]}))}];}}
 return {name:c.name,expectedPaid,expectedWeight:O.derived(c,rules,x.id).weight,configuration};
}));
fs.writeFileSync(path.join(__dirname,'../examples/engineering-inputs.json'),JSON.stringify(payloads,null,2));console.log('Exported',payloads.length,'native engineering-1 inputs');
