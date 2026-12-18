export function shouldRetry(job, at, config) {
    return job.outcome==='provider_error' && job.attempt<config.retries && at<job.deadline;
}
