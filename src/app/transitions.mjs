import { completionFor } from '../adapter/model.mjs';
import { shouldRetry } from '../adapter/retries.mjs';

export function runTransitions(active, pending, workers, trace, config) {
    function finish(job, at, kind) {
        pending.remove(job.id);
        workers.remove(job.id);
        active.set(job.id,{...job, terminal:true});
        trace.add(at,job.id,kind,{ queueAt:job.queueAt, startedAt:job.startedAt, attempt:job.attempt });
    }

    return {
        cancel(id, at) {
            const job=active.get(id);
            if (!job || job.terminal) return;
            if (pending.remove(id)) finish(job,at,'cancelled');
        },
        execute(at) {
            for (const job of pending.expired(at)) finish(job,at,'expired');
            for (const job of workers.due(at)) {
                workers.remove(job.id);
                trace.add(at,job.id,'attempt_finished',{ queueAt:job.queueAt, startedAt:job.startedAt, attempt:job.attempt, outcome:job.outcome });
                if (job.deadline<=at) {
                    finish(job,at,'expired');
                } else if (shouldRetry(job,at,config)) {
                    const next={...job, attempt:job.attempt+1, queueAt:at};
                    active.set(job.id,next);
                    pending.add(next);
                    trace.add(at,job.id,'retry_queued',{ attempt:next.attempt });
                } else {
                    finish(job,at,job.outcome==='success'?'succeeded':'failed');
                }
            }
            while (workers.available() && pending.size()) {
                const started=completionFor(pending.shift(),at);
                active.set(started.id,started);
                workers.add(started);
                trace.add(at,started.id,'started',{ queueAt:started.queueAt, attempt:started.attempt });
            }
        },
    };
}
