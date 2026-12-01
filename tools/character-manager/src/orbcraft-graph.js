'use strict';
// Connected construction model. Edges reference existing inventory identities.
module.exports=function createGraph(O,context={}){
 const round=n=>Math.round((n+Number.EPSILON)*1e6)/1e6;
 const sum=a=>a.reduce((s,n)=>s+n,0);
 const functions=new Set(['weapon','field','fabricator','launcher','implement']);
 const supplies=new Set(['codex','capacitor','leywell']);
 const parts=(c,id)=>O.descendants(c,id).filter(x=>x.kind==='component');
 const isFunction=(rules,x)=>x.kind==='component'&&functions.has(O.def(rules,x.catalogId).category);
 function materialOptions(rules,x){
  const category=O.def(rules,x.catalogId).category;
  if(!['frame','structure'].includes(category))return [];
  return O.catalog(rules).constructionMaterials.map(m=>({...m,description:m[category+'Description']||m.description}));
 }
 function graphEdges(c,rules,id){
  const root=O.obj(c,id),all=parts(c,id),ids=new Set(O.descendants(c,id).map(x=>x.id));
  if(Array.isArray(root.connections))return root.connections.filter(e=>ids.has(e.from)&&ids.has(e.to));
  const edges=[],sources=all.filter(x=>supplies.has(x.catalogId)),filters=all.filter(x=>x.catalogId==='hex-filter'),cells=all.filter(x=>x.catalogId==='hex-cell');
  for(const fn of all.filter(x=>isFunction(rules,x))){const parent=O.obj(c,O.parents(c)[fn.id]),assigned=parent.sources?.[fn.id]||parent.sources?.default,available=O.sourceCandidates(c,rules,parent.id);for(const source of available.filter(x=>!assigned?.length||assigned.includes(x.id)))edges.push({from:source.id,to:fn.id,type:'power'});}
  const best=filters.filter(x=>x.hp>0).sort((a,b)=>b.quality-a.quality)[0]||filters[0];
  if(best)for(const source of sources)edges.push({from:source.id,to:best.id,type:'waste'});
  for(const filter of filters)for(const cell of cells)edges.push({from:filter.id,to:cell.id,type:'waste'});
  return edges;
 }
 function validConnection(c,rules,id,from,to,type){
  const ids=new Set(O.descendants(c,id).map(x=>x.id));if(!ids.has(from)||!ids.has(to)||from===to)return false;
  const a=O.obj(c,from),b=O.obj(c,to);
  return type==='power'?supplies.has(a.catalogId)&&isFunction(rules,b):type==='waste'&&(supplies.has(a.catalogId)&&b.catalogId==='hex-filter'||a.catalogId==='hex-filter'&&b.catalogId==='hex-cell');
 }
 function setConnection(c,rules,id,from,to,type,connected=true){
  if(!validConnection(c,rules,id,from,to,type))throw Error('Choose a valid source, function, filter or waste-cell connection');
  const root=O.obj(c,id),edges=graphEdges(c,rules,id).filter(e=>!(e.from===from&&e.to===to&&e.type===type));
  if(connected)edges.push({from,to,type});root.connections=edges;return edges;
 }
 function networkSources(c,rules,id,componentId){
  const root=O.obj(c,O.rootOf(c,id));if(!Array.isArray(root.connections))return undefined;
  const target=componentId||O.derived(c,rules,id).primaryId;
  return graphEdges(c,rules,root.id).filter(e=>e.type==='power'&&e.to===target).map(e=>e.from);
 }
 function pruneNetworks(c){for(const root of Object.values(O.objects(c)).filter(x=>Array.isArray(x.connections))){const ids=new Set(O.descendants(c,root.id).map(x=>x.id));root.connections=root.connections.filter(e=>ids.has(e.from)&&ids.has(e.to));}}
 function validateNetworks(c,rules){for(const root of Object.values(O.objects(c)).filter(x=>x.connections!=null)){if(!Array.isArray(root.connections)||root.connections.length>2048)throw Error('Invalid connection graph');const keys=new Set();for(const edge of root.connections){const key=[edge.from,edge.to,edge.type].join(':');if(keys.has(key)||!validConnection(c,rules,root.id,edge.from,edge.to,edge.type))throw Error('Invalid, duplicate or dangling component connection');keys.add(key);}}}
 function routeHex(c,rules,id,plan,multiplier=1){
  const root=O.obj(c,O.rootOf(c,id)),all=parts(c,root.id),edges=graphEdges(c,rules,root.id);let captured=0,total=0;
  for(const payment of plan){const waste=payment.amount*multiplier;total+=waste;
   const source=O.objects(c)[payment.id],quality=source?.quality||Math.ceil(O.derived(c,rules,id).quality);
   const filters=all.filter(x=>x.catalogId==='hex-filter'&&x.hp>0&&(payment.personal||edges.some(e=>e.type==='waste'&&e.from===payment.id&&e.to===x.id))).sort((a,b)=>b.quality-a.quality);
   // Route each waste particle once; parallel paths add capacity, not particles.
   let rawRemaining=waste;
   for(const filter of filters){const fraction=Math.min(1,Math.max(0,1-(quality-filter.quality)/3));if(!fraction)continue;const cells=all.filter(x=>x.catalogId==='hex-cell'&&x.hp>0&&edges.some(e=>e.type==='waste'&&e.from===filter.id&&e.to===x.id)),free=sum(cells.map(x=>Math.max(0,O.stat(c,rules,x).capacity-(x.storedHex||0))));if(!free)continue;const handled=Math.min(rawRemaining,free/fraction);let remaining=handled*fraction;
    for(const cell of cells){const free=Math.max(0,O.stat(c,rules,cell).capacity-(cell.storedHex||0)),n=Math.min(free,remaining);cell.storedHex=round((cell.storedHex||0)+n);captured+=n;remaining-=n;if(remaining<=1e-9)break;}rawRemaining-=handled;if(rawRemaining<=1e-9)break;
   }
  }
  const escaped=Math.max(0,Math.ceil(total-captured-1e-9));c.orbcraft.environmentalHex=round((c.orbcraft.environmentalHex||0)+escaped);return {captured:round(captured),escaped};
 }
 function deleteConstruction(c,id,{keepParts=false,rules=null}={}){
  const root=O.obj(c,id),all=O.descendants(c,id),removed=keepParts?[id]:all.map(x=>x.id);
  O.unmount(c,id);if(keepParts)for(const child of [...root.children])O.unmount(c,child);
  for(const key of removed)delete c.orbcraft.objects[key];
  for(const x of Object.values(O.objects(c)))if(x.sources)for(const key of Object.keys(x.sources))x.sources[key]=x.sources[key].filter(v=>!removed.includes(v));
  if(removed.includes(c.orbcraft.linkedMachine))c.orbcraft.linkedMachine=null;
  pruneNetworks(c);if(rules&&context.calculate){const d=context.calculate(c,rules);c.resources.hp=Math.min(c.resources.hp,d.hp);c.resources.shimmer=Math.min(c.resources.shimmer,d.shimmer);}return {removed,kept:keepParts?all.slice(1).map(x=>x.id):[],refunded:0};
 }
 function installGraphPart(c,rules,id,partId){
  const host=O.obj(c,id),part=O.obj(c,partId),prior=host.kind,inner=part.kind!=='component'&&Array.isArray(part.connections)?graphEdges(c,rules,part.id):null;
  if(host.kind==='gadget'&&(part.kind!=='component'||isFunction(rules,part)&&host.children.some(key=>isFunction(rules,O.obj(c,key)))))host.kind='assembly';
  try{O.mount(c,rules,partId,id);}catch(e){host.kind=prior;throw e;}
  if(inner){const root=O.obj(c,O.rootOf(c,id)),ids=new Set(O.descendants(c,partId).map(x=>x.id)),merged=graphEdges(c,rules,root.id).filter(e=>!ids.has(e.from)&&!ids.has(e.to)).concat(inner);root.connections=merged;}
  if(Array.isArray(O.obj(c,O.rootOf(c,id)).connections)){
   const root=O.obj(c,O.rootOf(c,id)),all=parts(c,root.id);
   if(isFunction(rules,part))for(const source of all.filter(x=>supplies.has(x.catalogId)))setConnection(c,rules,root.id,source.id,part.id,'power');
  }
  return host;
 }
 function graphIssues(c,rules,id){
  const root=O.obj(c,id),d=O.derived(c,rules,id),all=parts(c,id),edges=graphEdges(c,rules,id),issues=[];
  const add=(code,message,action,severity='blocked')=>issues.push({code,message,action,severity});
  const first=key=>all.find(x=>x.catalogId===key),action=(kind,componentId,category)=>({kind,componentId,parentId:id,category});
  if(root.config.form==='weapon'&&!root.config.body)add('body','Choose a weapon body before this weapon can function.',action('configure',id));
  if(!first('frame')&&['personal','vehicle','industrial'].includes(root.size)&&root.kind==='assembly')add('frame','Missing Frame: install an HP-bearing body for this machine.',action('add',null,'frame'));
  if(!root.children.some(key=>O.objects(c)[key]?.catalogId==='structure'))add('structure','Missing Structure: the parts have no load-bearing support.',action('add',null,'structure'));
  if(!all.some(x=>isFunction(rules,x)))add('function','Missing primary function: add what this construction should do.',action('add',null,'function'));
  const sources=all.filter(x=>supplies.has(x.catalogId)&&x.hp>0),filters=all.filter(x=>x.catalogId==='hex-filter'&&x.hp>0),cells=all.filter(x=>x.catalogId==='hex-cell'&&x.hp>0);
  if(!sources.length)add('supply',root.config.directFeed?'Suggested: a Codex provides a separate hardware mana supply.':'No mana supply: install a Codex, capacitor or compatible reservoir.',action('add',null,'supply'),root.config.directFeed?'suggestion':'blocked');
  if(!filters.length)add('filter','Missing Hex Filter: operating waste will escape.',action('add',null,'waste'),'suggestion');
  if(!cells.length)add('cell','Missing Hex-Cell: there is no safe storage for captured waste.',action('add',null,'waste'),'suggestion');
  for(const source of sources)if(filters.length&&!edges.some(e=>e.type==='waste'&&e.from===source.id&&filters.some(f=>f.id===e.to)))add('filter-link-'+source.id,source.name+' is not connected to a Hex Filter. Its waste will escape.',action('connect',source.id),'suggestion');
  for(const filter of filters)if(!edges.some(e=>e.type==='waste'&&e.from===filter.id&&cells.some(cell=>cell.id===e.to)))add('cell-link-'+filter.id,filter.name+' has no connected Hex-Cell.',action('connect',filter.id),'suggestion');
  if(d.loadS>d.capacityS&&d.capacityS>0||d.loadB>d.capacityB&&d.capacityB>0)add('load','Machine cannot function: its Structure cannot support the installed load. Increase Structure capacity or reduce Weight/demand.',action('configure',first('structure')?.id||id));
  if(d.torque&&d.burden>2)add('torque','Machine cannot move: its actual Weight exceeds the drive’s carrying force.',action('configure',all.find(x=>O.def(rules,x.catalogId).category==='propulsion')?.id||id));
  for(const part of all.filter(x=>isFunction(rules,x))){const parent=O.parents(c)[part.id],pd=O.derived(c,rules,parent,part.id);
   try{const modes=O.supportedModes(part.catalogId,pd.submodules),q=O.quote(c,rules,parent,{componentId:part.id,actions:2,mode:modes.includes('utility')?'utility':modes[0],investment:part.catalogId==='rupture'?2:1});
    const connected=edges.filter(e=>e.type==='power'&&e.to===part.id).map(e=>O.objects(c)[e.from]).filter(x=>x?.pool&&x.hp>0);
    if(!O.obj(c,parent).config.directFeed&&q.mana>0){const stored=sum(connected.map(x=>sum(Object.values(x.pool.contents)))),available=sum(connected.map(x=>Math.min(sum(Object.values(x.pool.contents)),Math.max(0,O.stat(c,rules,x).discharge-(x.pool.turn===(c.orbcraft.tick||0)?x.pool.spent:0)))));
     if(!connected.length)add('power-link-'+part.id,part.name+' cannot function: connect a real mana source.',action(sources.length?'connect':'add',part.id,'supply'));
     else if(stored+1e-6<q.mana)add('mana-'+part.id,part.name+' cannot function: needs '+q.mana+' mana; its connected supplies hold '+round(stored)+'.',action('refill',connected[0].id));
     else if(available+1e-6<q.mana)add('discharge-'+part.id,part.name+' cannot function: needs '+q.mana+' mana this activation, but its sources can discharge only '+round(available)+'.',action('configure',connected[0].id));
    }
    for(const message of q.errors.filter(v=>!/Not enough actions|One offensive attack/.test(v))){if(/Insufficient compatible mana/.test(message)){if(!issues.some(v=>['mana-','discharge-','power-link-'].some(prefix=>v.code===prefix+part.id)))add('color-'+part.id,part.name+' cannot function: its connected sources lack compatible mana or the required color.',action('connect',part.id));continue;}const requirement=/requires (control|supply|hex-cell|hex-filter|orb|transceiver)/.exec(message),categories={control:'controller',supply:'supply','hex-cell':'waste','hex-filter':'waste',orb:'controller',transceiver:'controller'};add('operation-'+part.id+'-'+message,part.name+': '+message,requirement?action('add',null,categories[requirement[1]]):action('configure',part.id));}
   }catch(e){add('quote-'+part.id,part.name+': '+e.message,action('configure',part.id));}
  }
  if(first('hex-cell')&&cells.every(x=>(x.storedHex||0)>=O.stat(c,rules,x).capacity))add('hex-full','All Hex-Cells are full. Further waste will escape until capacity is freed or another cell is connected.',action('configure',cells[0].id),'suggestion');
  return issues;
 }
 function graphModel(c,rules,id){
  const root=O.obj(c,id),d=O.derived(c,rules,id),items=O.descendants(c,id),nodes=items.filter(x=>x.id!==id).map(x=>({...x,parent:O.parents(c)[x.id],category:x.kind==='component'?O.def(rules,x.catalogId).category:'gadget',statistics:x.kind==='component'?O.stat(c,rules,x):O.derived(c,rules,x.id),purpose:x.kind==='component'?O.componentPurpose(rules,x):'A complete mounted gadget or assembly. Its original parts, condition and resources are retained.'}));
  return {id,name:root.name,root,derived:d,nodes,edges:graphEdges(c,rules,id),issues:graphIssues(c,rules,id)};
 }
 return {materialOptions,graphEdges,setConnection,networkSources,pruneNetworks,validateNetworks,routeHex,deleteConstruction,installGraphPart,graphIssues,graphModel};
};
