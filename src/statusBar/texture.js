import { sxT } from "../textTable.js?v=0.36.0";
const GRAIN = { [sxT("Kj4")]: 0.9, [sxT("Ys4")]: 0.5, [sxT("33Q")]: 0.2 };
const TILE = { [sxT("Kj4")]: 140, [sxT("Ys4")]: 170, [sxT("33Q")]: 230 };
const DIRECTIONS = [sxT("kaf"), sxT("Nmw"), sxT("jjw")];
const SHAPES = [sxT("drk"), sxT("Fp3NY4"), sxT("yJ33Bw"), sxT("CG4PY4"), sxT("IGYnqw")];
const RELIEF = { [sxT("0ZRcAy")]: [1.0, 0.14], [sxT("k7v")]: [1.6, 0.24], [sxT("P8s4z4")]: [2.6, 0.4] };
const EDGE = 6;
const SOFTEN = { [sxT("yJ33Bw")]: 1.2, [sxT("IGYnqw")]: 0.6, [sxT("Fp3NY4")]: 0.35, [sxT("drk")]: 0.25, [sxT("CG4PY4")]: 0.3 };
export function parseTexture(text) {
    const words = String(text || '').replace(/["']/g, '').split(new RegExp(sxT("M1fFeXW0JQEVerbORudoPB1_IfX16r2W"), "")).map(word => word.trim()).filter(Boolean);
    const pick = (list, fallback) => words.find(word => list.includes(word)) || fallback;
    const known = new Set([...Object.keys(GRAIN), ...DIRECTIONS, ...SHAPES, ...Object.keys(RELIEF), sxT("gaf")]);
    return {
        material: words.filter(word => !known.has(word)).join('').slice(0, 12),
        grain: pick(Object.keys(GRAIN), sxT("Ys4")),
        direction: words.includes(sxT("gaf")) ? sxT("Nmw") : pick(DIRECTIONS, sxT("kaf")),
        shape: pick(SHAPES, sxT("drk")),
        strength: pick(Object.keys(RELIEF), sxT("k7v")),
    };
}
function seedOf(text) {
    let hash = 2166136261;
    for (const char of String(text || ''))
        hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
    return (hash >>> 0) % 997 + 1;
}
function noiseShape(value) {
    const base = GRAIN[value.grain];
    let fx = base;
    let fy = base;
    let octaves = 3;
    let lift = 1;
    let stretch = 1;
    if (value.shape === sxT("yJ33Bw")) {
        fx = fy = base * 0.55;
        octaves = 5;
        lift = 1.3;
        stretch = 0.5;
    }
    if (value.shape === sxT("Fp3NY4")) {
        fx = fy = base * 1.1;
        octaves = 4;
        lift = 0.8;
        stretch = 0.35;
    }
    if (value.shape === sxT("IGYnqw")) {
        fx = fy = Math.max(base * 0.08, 0.03);
        octaves = 4;
        lift = 1.8;
    }
    if (value.shape === sxT("CG4PY4"))
        stretch = 0.03;
    if (value.direction === sxT("Nmw"))
        fx *= stretch;
    if (value.direction === sxT("jjw"))
        fy *= stretch;
    return { fx, fy, octaves, lift };
}
export function textureUrl(text) {
    const value = parseTexture(text);
    const size = TILE[value.grain];
    const [relief, weight] = RELIEF[value.strength];
    const shape = noiseShape(value);
    const least = 1.5 / size;
    const fx = Math.max(shape.fx, least).toFixed(3);
    const fy = Math.max(shape.fy, least).toFixed(3);
    const scale = Math.round(relief * shape.lift * 100) / 100;
    const blur = SOFTEN[value.shape];
    const seed = seedOf([value.material, value.grain, value.direction, value.shape, value.strength].join(' '));
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}'>`
        + `<filter id='f' filterUnits='userSpaceOnUse' x='-${EDGE}' y='-${EDGE}' width='${size + EDGE * 2}' height='${size + EDGE * 2}' color-interpolation-filters='sRGB'>`
        + `<feTurbulence x='0' y='0' width='${size}' height='${size}' type='fractalNoise' baseFrequency='${fx} ${fy}' numOctaves='${shape.octaves}' seed='${seed}' stitchTiles='stitch' result='n0'/>`
        + `<feTile in='n0' result='n'/>`
        + `<feColorMatrix in='n' type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0' result='h0'/>`
        + `<feGaussianBlur in='h0' stdDeviation='${blur}' result='h'/>`
        + `<feDiffuseLighting in='h' surfaceScale='${scale}' diffuseConstant='0.68' lighting-color='white' result='l'><feDistantLight azimuth='225' elevation='48'/></feDiffuseLighting>`
        + `<feColorMatrix in='l' type='matrix' values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0'/>`
        + `<feComponentTransfer><feFuncR type='discrete' tableValues='0 1'/><feFuncG type='discrete' tableValues='0 1'/><feFuncB type='discrete' tableValues='0 1'/><feFuncA type='table' tableValues='${weight} 0 ${weight}'/></feComponentTransfer>`
        + `</filter><rect width='${size}' height='${size}' filter='url(#f)'/></svg>`;
    return `url("data:image/svg+xml,${svg.replace(/[<>#]/g, char => ({ '<': '%3C', '>': '%3E', '#': '%23' })[char])}")`;
}
export function textureValue(value) {
    const text = String(value || '').trim();
    return !text || /^(?:none|initial|inherit|unset)$/i.test(text) || /url\(|var\(|gradient\(/i.test(text) ? text : textureUrl(text);
}
