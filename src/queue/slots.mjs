export function newWorkerSlots(limit) {
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > 20) throw new TypeError('Use one to twenty workers.');
    const jobs=new Map();
    return {
        add(job) { jobs.set(job.id,job); },
        remove(id) { return jobs.delete(id); },
        size() { return jobs.size; },
        available() { return jobs.size < limit; },
        due(at) { return [...jobs.values()].filter(job => job.readyAt <= at || job.deadline <= at); },
    };
}
