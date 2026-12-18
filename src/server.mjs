import { createServer } from 'node:http';
import { gatewayHandler } from './web/api.mjs';
import model from '../fixtures/config.json' with { type:'json' };
import workload from '../fixtures/workload.json' with { type:'json' };

createServer(gatewayHandler(workload,model)).listen(Number(process.env.GATEWAY_PORT || 4195),'127.0.0.1');
