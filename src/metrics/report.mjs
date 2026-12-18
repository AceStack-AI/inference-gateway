import { p95 } from './quantile.mjs';

export function measure(events) {
    const starts=events.filter(event=>event.kind==='started');
    const finishes=events.filter(event=>event.kind==='attempt_finished');
    const succeeded=finishes.filter(event=>event.outcome==='success');
    return {
        admitted:events.filter(event=>event.kind==='queued').length,
        rejected:events.filter(event=>event.kind==='rejected').length,
        cancelled:events.filter(event=>event.kind==='cancelled').length,
        expired:events.filter(event=>event.kind==='expired').length,
        completed:succeeded.length,
        computeP95:p95(finishes.map(event=>event.at-event.queueAt)),
        waitP95:p95(starts.map(event=>event.at-event.queueAt)),
    };
}
