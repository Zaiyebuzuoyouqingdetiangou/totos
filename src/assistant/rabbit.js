import { sxT } from "../textTable.js?v=0.23.2";
const SVG_NS = 'http://www.w3.org/2000/svg';
const W = 64;
const H = 52;
const EARS = '<path class="sx-rb-fill" d="M24 28C20 17 19 6 24.5 5.2C30 4.5 30.5 16 29.5 27"/><path class="sx-rb-fill" d="M35 27C34.5 16 36.5 6.5 42 7.5C47.5 8.5 45 18 40.5 28.5"/>'
    + '<path class="sx-rb-pink" d="M25.3 11C24.6 15 24.8 19.5 25.8 23.5M40.8 12.5C40 16 39.2 20 38.6 24" stroke-width="1.6"/>';
const PEEK = '<path class="sx-rb-fill" d="M11 50C11 34.5 20.5 26.5 32 26.5C43.5 26.5 53 34.5 53 50"/>'
    + '<path d="M18 50c0-4.2 6.5-4.2 6.5 0M39.5 50c0-4.2 6.5-4.2 6.5 0"/><path d="M21.25 47v1.4M42.75 47v1.4" stroke-width="1.3"/>';
const HEAD = '<path class="sx-rb-fill" d="M11 44C11 32.5 20.5 26.5 32 26.5C43.5 26.5 53 32.5 53 44C53 50 46 51.5 32 51.5C18 51.5 11 50 11 44Z"/>';
const FACE = '<path d="M29.2 43.4q1.4 1.5 2.8 0q1.4 1.5 2.8 0" stroke-width="1.6"/>'
    + '<ellipse class="sx-rb-blush" cx="20.5" cy="43.6" rx="2.7" ry="1.6"/><ellipse class="sx-rb-blush" cx="43.5" cy="43.6" rx="2.7" ry="1.6"/>';
const EYES = {
    rest: '<circle class="sx-rb-dot" cx="25" cy="39" r="2.1"/><circle class="sx-rb-dot" cx="39" cy="39" r="2.1"/>',
    think: '<path d="M22.6 39.2q2.4 2 4.8 0M36.6 39.2q2.4 2 4.8 0"/>',
    news: '<path d="M22.6 40q2.4-2.6 4.8 0M36.6 40q2.4-2.6 4.8 0"/>',
};
const BUBBLE = {
    think: '<rect class="sx-rb-fill" x="49" y="4" width="14" height="11" rx="5.5" stroke-width="1.6"/><circle class="sx-rb-dot" cx="52.6" cy="9.6" r="1.1"/><circle class="sx-rb-dot" cx="56" cy="9.6" r="1.1"/><circle class="sx-rb-dot" cx="59.4" cy="9.6" r="1.1"/>',
    news: '<rect class="sx-rb-fill" x="49" y="4" width="14" height="11" rx="5.5" stroke-width="1.6"/><path d="M56 6.8v3.4M56 12.4h.01" stroke-width="1.8"/>',
};
function svg(inner, { width, height, viewBox = `0 0 ${W} ${H}`, label = '' }) {
    const node = document.createElementNS(SVG_NS, 'svg');
    node.setAttribute('viewBox', viewBox);
    node.setAttribute('width', String(width));
    node.setAttribute('height', String(height));
    node.setAttribute('class', 'sx-rabbit');
    node.setAttribute('fill', 'none');
    node.setAttribute('stroke', 'currentColor');
    node.setAttribute('stroke-width', '2');
    node.setAttribute('stroke-linecap', 'round');
    node.setAttribute('stroke-linejoin', 'round');
    if (label) {
        node.setAttribute('role', 'img');
        node.setAttribute('aria-label', label);
    }
    else
        node.setAttribute('aria-hidden', 'true');
    node.innerHTML = inner;
    return node;
}
const body = (mood, shape, bubble = true) => EARS + shape + (EYES[mood] || EYES.rest) + FACE + (bubble ? BUBBLE[mood] || '' : '');
export function rabbitFace(size = 26) {
    return svg(body('rest', HEAD), { width: size, height: size * H / W });
}
export function rabbitPeek({ size = 40, side = 'bottom', mood = 'rest' } = {}) {
    if (side === 'bottom')
        return svg(body(mood, PEEK), { width: size, height: size * H / W });
    const right = side === 'right';
    const turn = right ? `translate(0 ${W}) rotate(-90)` : `translate(${H} 0) rotate(90)`;
    const bubble = BUBBLE[mood] ? `<g transform="translate(${right ? -48 : -12} ${right ? -3 : -4})">${BUBBLE[mood]}</g>` : '';
    return svg(`<g transform="${turn}">${body(mood, PEEK, false)}</g>${bubble}`, { width: size * H / W, height: size, viewBox: `0 0 ${H} ${W}` });
}
export function rabbitSurvey(ticks = 0, size = 56) {
    const done = Math.max(0, Math.min(3, ticks));
    const rows = [0, 1, 2].map(index => {
        const y = 60 + index * 9;
        const box = `<rect x="16" y="${y - 3.2}" width="6.4" height="6.4" rx="1.4" stroke-width="1.5"/>`;
        const tick = index < done ? `<path class="sx-rb-pink" d="M17.4 ${y}l1.6 1.7 3.2-3.6" stroke-width="1.7"/>` : '';
        return `${box}${tick}<path d="M26 ${y}h${index === 1 ? 14 : 20}" stroke-width="1.5"/>`;
    }).join('');
    const board = '<rect x="9" y="50" width="46" height="40" rx="4"/><rect x="26" y="46.5" width="12" height="6" rx="2" stroke-width="1.6"/>';
    return svg(body('rest', PEEK) + board + rows, { width: size, height: size * 92 / W, viewBox: `0 0 ${W} 92`, label: sxT("PYdvT4") });
}
