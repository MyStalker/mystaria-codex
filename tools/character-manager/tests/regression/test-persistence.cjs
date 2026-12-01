const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(require('path').join(__dirname,'../../dist/manager-script.js'),'utf8'),boundary=script.indexOf('\nconst {ATTRS',script.indexOf("__modules['jester']"));
const ctx=vm.createContext({window:{},structuredClone,crypto:require('node:crypto').webcrypto,console,clearInterval(){}});
vm.runInContext(script.slice(0,boundary)+'\nglobalThis.api={E:__require("engine"),J:__require("jester"),M:__require("migrations"),P:__require("persistence"),bundle:window.MYSTARIA_BUNDLED};})();',ctx);
const {E,J,M,P,bundle}=ctx.api,plain=x=>JSON.parse(JSON.stringify(x));
(async()=>{
 const cache=new P.MemoryCache(),seed=M.validateDocument(bundle.seed),lock=async fn=>await fn();
 const first=new P.CharacterStore({seed,cache,lock,key:'jester-test'});await first.open();
 await first.update(x=>{x.name='Edited Veridian';x.jester.settings.defensivePower=500;const id='partial';x.jester.stitches[id]={id,hp:17,maxHP:50,state:'worn',segments:[]};},'Preserve partial fabric');
 const second=new P.CharacterStore({seed,cache,lock,key:'jester-test'});await second.open();assert.deepEqual(plain(second.document),plain(first.document));assert.equal(second.document.jester.stitches.partial.hp,17);console.log('PASS Persistent cache reload keeps character and partial Stitch HP');
 const previous=JSON.stringify(second.document);await assert.rejects(()=>second.update(x=>{x.resources.hp=-1},'Invalid damage'));assert.equal(JSON.stringify(second.document),previous);assert.equal(JSON.stringify((await cache.get('jester-test')).document),previous);console.log('PASS Failed transactions leave prior device state unchanged');
 const warlock=M.validateDocument(bundle.profiles[1]),third=new P.CharacterStore({seed:warlock,cache,lock,key:'warlock-test'});await third.open();await third.update(x=>x.name='Separate Lillia');assert.equal(first.document.name,'Edited Veridian');await second.restore(seed);assert.equal(second.document.name,'Veridian');assert.equal(third.document.name,'Separate Lillia');assert.ok(second.envelope.history.some(h=>h.document.name==='Edited Veridian'));console.log('PASS Separate profile keys and restoration retain prior history');
 console.log('3 persistence checks passed');
})().catch(e=>{console.error(e);process.exitCode=1});
