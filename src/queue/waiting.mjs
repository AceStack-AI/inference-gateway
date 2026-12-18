export function newWaitingQueue() {
    const waiting=new Map();
    return {
        add(job) { waiting.set(job.id,job); },
        remove(id) { return waiting.delete(id); },
        shift() {
            const first=waiting.values().next().value;
            if (first) waiting.delete(first.id);
            return first;
        },
        size() { return waiting.size; },
        expired(at) { return [...waiting.values()].filter(job=>job.deadline<=at); },
    };
}
