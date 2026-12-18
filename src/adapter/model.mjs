export function completionFor(job, at) {
    const step=job.plan[Math.min(job.attempt,job.plan.length-1)];
    return { ...job, readyAt:at+step.ticks, outcome:step.outcome, startedAt:at };
}
