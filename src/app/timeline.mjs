export function timeline() {
    const events=[];
    return {
        add(at,id,kind,attributes={}) { events.push({at,id,kind,...attributes}); },
        read() { return events.map(event=>({...event})); },
    };
}
