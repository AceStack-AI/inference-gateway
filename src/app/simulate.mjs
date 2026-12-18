import { clockFor } from '../load/clock.mjs';
import { admit } from '../queue/admission.mjs';
import { newWaitingQueue } from '../queue/waiting.mjs';
import { newWorkerSlots } from '../queue/slots.mjs';
import { timeline } from './timeline.mjs';
import { runTransitions } from './transitions.mjs';
import { measure } from '../metrics/report.mjs';

export function simulate(workload, config) {
    const { from, until }=clockFor(workload);
    const events=[...workload.events].sort((left,right)=>left.at-right.at);
    const active=new Map();
    const pending=newWaitingQueue();
    const workers=newWorkerSlots(config.workers);
    const trace=timeline();
    const transitions=runTransitions(active,pending,workers,trace,config);
    let cursor=0;
    for (let at=from;at<=until;at++) {
        while(events[cursor] && events[cursor].at<=at) {
            const event=events[cursor++];
            if (event.kind==='cancel') {
                transitions.cancel(event.id,at);
                continue;
            }
            const admission=admit(event,active,pending,config);
            if (!admission.accepted) {
                trace.add(at,event.id,'rejected',{ reason:admission.reason });
                continue;
            }
            const queued={...event, attempt:0,queueAt:at};
            active.set(queued.id,queued);
            pending.add(queued);
            trace.add(at,event.id,'queued');
        }
        transitions.execute(at);
    }
    const recorded=trace.read();
    return { events:recorded,metrics:measure(recorded) };
}
