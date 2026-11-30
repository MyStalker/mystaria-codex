"""Run exported construction receipts in the unchanged existing engineering-1.
Usage: python verify_engineering.py PATH_TO_COMBAT_LAB
No service, queue, database or runtime settings are accessed.
"""
import json,sys
from pathlib import Path
sys.path.insert(0,str(Path(sys.argv[1]).resolve()))
from combat_lab.engineering import evaluate
HERE=Path(__file__).resolve().parent
inputs=json.loads((HERE.parent/'examples/engineering-inputs.json').read_text(encoding='utf-8'))
results=[]
for row in inputs:
 result=evaluate(row['configuration'])
 assert result['construction']['feasible'],row['name']
 assert result['resource_failures']==0,row['name']
 assert abs(result['construction']['physical_weight']-row['expectedWeight'])<1e-5,row['name']
 assert abs(result['resource_totals']['MP']['consumed']-row['expectedPaid'])<1e-5,row['name']
 results.append({'name':row['name'],'result':result})
 print('PASS native engineering-1',row['name'])
(HERE.parent/'examples/engineering-receipts.json').write_text(json.dumps(results,indent=2),encoding='utf-8')
print('Verified',len(results),'native construction/resource receipts')
