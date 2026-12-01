// Execute the actual downloaded HTML, including its untouched boot() call.
// Only browser services are supplied; no UI initialization or boot code is replaced.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const {load}=require('./harness.cjs'),{M,J,rules}=load();
const artifact=fs.readFileSync(path.join(__dirname,'../dist/Mystaria-Character-Manager-Orbcraft.html'),'utf8'),script=artifact.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1];
const examples=JSON.parse(fs.readFileSync(path.join(__dirname,'../examples/characters.json'),'utf8'));
function browser(saved=null){
 const nodes=new Map(),records=new Map(),storage=new Map(),listeners=new Map();
 const node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',className:'',style:{},dataset:{},open:false,showModal(){this.open=true;},close(){this.open=false;},setAttribute(){},querySelector(){return null;},querySelectorAll(){return [];}});return nodes.get(id);};
 const document={documentElement:{dataset:{}},querySelector:id=>['#app','#save-state','#toast','#modal','#modal-content'].includes(id)?node(id):null,getElementById(){return null;},addEventListener(type,handler){const list=listeners.get(type)||[];list.push(handler);listeners.set(type,list);}};
 const db={createObjectStore(){},transaction(){const tx={objectStore(){return {
  get(key){const request={};queueMicrotask(()=>{request.result=structuredClone(records.get(key));request.onsuccess?.();});return request;},
  put(value,key){records.set(key,structuredClone(value));queueMicrotask(()=>tx.oncomplete?.());}
 };}};return tx;}};
 const indexedDB={open(){const request={};queueMicrotask(()=>{request.result=db;request.onupgradeneeded?.();request.onsuccess?.();});return request;}};
 if(saved){records.set('mystaria-v1-offline-'+saved.id,{document:structuredClone(saved),base:null,revision:0,pending:false,localRevision:7,history:[]});storage.set('mystaria-selected-profile-v2',saved.id);storage.set('mystaria-profiles-v2',JSON.stringify([{id:saved.id,name:saved.name,race:saved.race}]));}
 const context=vm.createContext({window:{addEventListener(){},scrollTo(){}},document,indexedDB,localStorage:{getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value)},navigator:{locks:{request:async(key,fn)=>await fn()}},structuredClone,crypto:require('node:crypto').webcrypto,console,FormData,HTMLDetailsElement:class{},setTimeout:()=>1,setInterval:()=>1,clearInterval(){},clearTimeout(){},Event,URL,Blob});
 return {context,node,records,storage,listeners};
}
let passed=0;
async function test(name,fn){try{await fn();passed++;console.log('PASS',name);}catch(e){console.error('FAIL',name,e.stack);process.exitCode=1;}}
(async()=>{
 await test('Downloaded HTML boots a fresh device with the actual BrowserCache and boot order',async()=>{const b=browser();await vm.runInContext(script,b.context);const html=b.node('#app').innerHTML;assert.doesNotMatch(html,/chronicle could not open|before initialization/);assert.match(html,/Veridian/);assert.match(b.node('#save-state').textContent,/Saved on this device/);assert.ok(b.records.size);});
 for(const original of examples){
  await test('Downloaded HTML reopens saved '+original.name+' without replacing its state',async()=>{
   const saved=J.applyPlayRulings(M.importBackup(structuredClone(original),rules),rules);saved.name='Saved '+saved.name;saved.notes='Startup preservation sentinel';
   const expected=structuredClone(saved),b=browser(saved);await vm.runInContext(script,b.context);const html=b.node('#app').innerHTML;
   assert.doesNotMatch(html,/chronicle could not open|before initialization/);assert.ok(b.context.document.title.startsWith(saved.name));assert.match(b.node('#save-state').textContent,/Saved on this device/);assert.equal(b.storage.get('mystaria-selected-profile-v2'),saved.id);
   const actual=b.records.get('mystaria-v1-offline-'+saved.id).document;
   for(const field of ['id','name','notes','xpTotal','purchases','equipment','resources','wallet','orbcraft'])assert.deepEqual(JSON.parse(JSON.stringify(actual[field])),JSON.parse(JSON.stringify(expected[field])),field+' changed during startup');
  });
 }
 console.log(passed+' actual HTML startup checks passed');
})();
