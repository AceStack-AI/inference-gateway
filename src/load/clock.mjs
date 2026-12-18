export function clockFor(workload) {
    const { from = 0, until } = workload;
    if (!Number.isSafeInteger(from) || !Number.isSafeInteger(until) || from < 0 || until < from || until - from > 10000) {
        throw new TypeError('Use a bounded range of integer ticks.');
    }
    return { from, until };
}
