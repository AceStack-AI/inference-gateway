export function p95(values) {
    if (!values.length) return null;
    const sorted=[...values].sort((a,b)=>a-b);
    return sorted[Math.ceil(sorted.length*.95)-1];
}
