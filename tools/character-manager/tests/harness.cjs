const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
function load(options={}){
 const script=fs.readFileSync(path.join(__dirname,'../dist/manager-script.js'),'utf8');
 const boundary=script.indexOf('\nconst {ATTRS',script.indexOf("__modules['orbcraft']"));
 const nativeCrypto=require('node:crypto'),web=nativeCrypto.webcrypto;let counter=0;
 const deterministicUUID=()=>{const h=nativeCrypto.createHash('sha256').update(options.seed+':'+counter++).digest('hex');return h.slice(0,8)+'-'+h.slice(8,12)+'-4'+h.slice(13,16)+'-a'+h.slice(17,20)+'-'+h.slice(20,32);};
 const globals={window:{},structuredClone,crypto:options.seed?{randomUUID:deterministicUUID,getRandomValues:web.getRandomValues.bind(web)}:web,console};
 if(options.seed){const epoch=Date.UTC(2026,10,29,23);globals.Date=class extends Date{constructor(...args){super(...(args.length?args:[epoch]));}static now(){return epoch;}};}
 const context=vm.createContext(globals);
 vm.runInContext(script.slice(0,boundary)+'\nglobalThis.api={E:__require("engine"),J:__require("jester"),O:__require("orbcraft"),M:__require("migrations"),Q:__require("equipment"),P:__require("persistence"),bundle:window.MYSTARIA_BUNDLED};})();',context);
 return {...context.api,context,rules:context.api.bundle.rules};
}
module.exports={load};
