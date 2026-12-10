export function compareVersions(a, b) {
    const parse = value => String(value || '').split('.').map(part => parseInt(part, 10) || 0);
    const [left, right] = [parse(a), parse(b)];
    for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
        const delta = (left[index] || 0) - (right[index] || 0);
        if (delta)
            return delta;
    }
    return 0;
}
