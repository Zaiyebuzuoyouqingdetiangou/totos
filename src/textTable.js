const A = "wOoxabLl8JihC6uc4qTX7rsPQtNYvzBAyK21mjDVkpSZUE_5IRWM930gGneHfFd-";
const K = 1032955845;
const R = [];
for (let i = 0; i < 64; i += 1) R[A.charCodeAt(i)] = i;
const cache = new Map();
function decode(e) {
    const units = Math.floor(e.length * 6 / 16);
    const codes = new Uint16Array(units);
    let s = (K ^ Math.imul(units, 0x9e3779b1)) >>> 0;
    if (!s) s = K;
    let acc = 0, bits = 0, low = -1, u = 0;
    for (let i = 0; i < e.length && u < units; i += 1) {
        acc = ((acc << 6) | R[e.charCodeAt(i)]) & 0xffffff;
        bits += 6;
        if (bits < 8) continue;
        bits -= 8;
        const byte = (acc >>> bits) & 255;
        if (low < 0) { low = byte; continue; }
        s = (s ^ (s << 13)) >>> 0; s = (s ^ (s >>> 17)) >>> 0; s = (s ^ (s << 5)) >>> 0;
        codes[u] = ((low | (byte << 8)) ^ s) & 0xffff;
        u += 1;
        low = -1;
    }
    let text = '';
    for (let k = 0; k < units; k += 8192) text += String.fromCharCode.apply(null, codes.subarray(k, k + 8192));
    return text;
}
export function sxT(e) {
    let v = cache.get(e);
    if (v === undefined) { v = decode(e); cache.set(e, v); }
    return v;
}
