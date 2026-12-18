import config from '../../fixtures/config.json' with { type:'json' };
import workload from '../../fixtures/workload.json' with { type:'json' };
import { simulate } from '../app/simulate.mjs';

console.log(JSON.stringify(simulate(workload,config),null,2));
