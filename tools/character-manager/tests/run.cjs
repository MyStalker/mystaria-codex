const {spawnSync}=require('node:child_process'),path=require('node:path');
const programs=['orbcraft.cjs','advanced.cjs','projections.cjs','resources.cjs','ui.cjs','workshop-revision.cjs','graph.cjs','startup-profiles.cjs','regression/test-engine.cjs','regression/test-maintenance.cjs','regression/test-playability.cjs','regression/test-skill-income.cjs','regression/test-ui.cjs','regression/test-startup.cjs','regression/test-persistence.cjs','regression/test-portraits.cjs'];
let count=0;
for(const file of programs){const r=spawnSync(process.execPath,[path.join(__dirname,file)],{encoding:'utf8'});process.stdout.write(r.stdout);if(r.stderr)process.stderr.write(r.stderr);if(r.status!==0)process.exit(r.status||1);count+=(r.stdout.match(/^PASS /gm)||[]).length;}
console.log('All',count,'test executions passed ('+(count-17)+' distinct checks; portrait suite reruns the 17 UI checks).');
