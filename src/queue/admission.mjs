export function admit(event, active, waiting, config) {
    if (active.has(event.id)) return { accepted:false, reason:'duplicate' };
    if (event.deadline <= event.at) return { accepted:false, reason:'expired' };
    return { accepted:true };
}
