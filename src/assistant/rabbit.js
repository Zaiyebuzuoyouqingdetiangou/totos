import { sxT } from "../textTable.js?v=0.11.0";
const SVG_NS = 'http://www.w3.org/2000/svg';
const SOLO = ['...kk..kk', '..kpk.kpRk', '..kpk.kprk', '..kprkkprk', '.kkrrrrrrkk', 'krrrrrrrrrRk', 'kreerrrrrrRk', 'kreerrrrrRRk', 'kbbrrrrrrRRk', '.kkrrrrrrRRRk', '..krrrrrrRRRk', '.krrrrrrRRRRk', '.krrkrrRRRRkrk', '..kkkkkkkkkk'];
const SURVEY = ['...kkkkkkk..................', 'kkkgggggggkkk....kk..kk.....', 'kFFGGGGGGGFFk...kpk.kpRk....', 'kFlllllllllFk...kpk.kprk....', 'kFllklqqqqlFkk..kprkkprk....', 'kFlllllllllFrr.kkrrrrrrkk...', 'kFlllllllllFkkkrrrrrrrrrRk..', 'kFllklqqlllFk.kreerrrrrrRk..', 'kFlllllllllFk.kreerrrrrRRk..', 'kFlllllllllFkkkbbrrrrrrRRk..', 'kFllklqqqqlFrr.kkrrrrrrRRRk.', 'kFlllllllllFkk..krrrrrrRRRk.', 'kFFFFFFFFFFFk..krrrrrrRRRRk.', 'kkkkkkkkkkkkk..krrkrrRRRRkrk', '................kkkkkkkkkk..'];
const TICKS = [[[6, 2], [3, 3], [5, 3], [4, 4]], [[6, 5], [3, 6], [5, 6], [4, 7]], [[6, 8], [3, 9], [5, 9], [4, 10]]];
function draw(rows, { scale, extra = [], label = '' }) {
    const width = Math.max(...rows.map(row => row.length));
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', `0 0 ${width} ${rows.length}`);
    svg.setAttribute('width', String(width * scale));
    svg.setAttribute('height', String(rows.length * scale));
    svg.setAttribute('shape-rendering', 'crispEdges');
    svg.setAttribute('class', 'sx-rabbit');
    if (label) {
        svg.setAttribute('role', 'img');
        svg.setAttribute('aria-label', label);
    }
    else
        svg.setAttribute('aria-hidden', 'true');
    const paths = new Map();
    const add = (letter, x, y, run) => paths.set(letter, `${paths.get(letter) || ''}M${x} ${y}h${run}v1h-${run}z`);
    rows.forEach((row, y) => {
        for (let x = 0; x < row.length;) {
            const letter = row[x];
            let run = 1;
            while (row[x + run] === letter)
                run += 1;
            if (letter !== '.')
                add(letter, x, y, run);
            x += run;
        }
    });
    for (const [x, y] of extra)
        add('x', x, y, 1);
    for (const [letter, d] of paths) {
        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('class', `sx-px-${letter.toLowerCase()}${letter === letter.toLowerCase() ? '' : '2'}`);
        path.setAttribute('d', d);
        svg.append(path);
    }
    return svg;
}
export function rabbitFace(scale = 2) {
    return draw(SOLO, { scale });
}
export function rabbitPeek(scale = 4) {
    return draw(SOLO.slice(0, 9), { scale });
}
export function rabbitSurvey(ticks = 0, scale = 4) {
    return draw(SURVEY, { scale, extra: TICKS.slice(0, Math.max(0, Math.min(3, ticks))).flat(), label: sxT("PYdvT4") });
}
