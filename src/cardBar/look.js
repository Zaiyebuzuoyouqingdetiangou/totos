import { sxT } from "../textTable.js?v=0.58.0";
import { elementRange } from "../prompt/core/lib/statusBarClean.js?v=0.58.0";
import { prefixOf, scopeHtml, lookCss, wrapLook, cssForPage } from "../statusBar/template.js?v=0.58.0";
const MORE_CSS = '.P-sxbox [data-sxeach][data-e=""]{display:none!important}.P-sxbox .P-sx-row{margin:2px 0}.P-sxbox .P-sx-list{margin:6px 0}';
const css = (draw, code) => `${lookCss(draw, prefixOf(code))}${MORE_CSS.replace(/\.P-/g, `.${prefixOf(code)}-`)}`;
function repeatRows(html, list, l) {
    let out = html;
    for (let from = 0, guard = 0; guard < 4; guard += 1) {
        const range = elementRange(out, 'data-sxeach', list.name, from);
        if (!range)
            break;
        const one = out.slice(range[0], range[1]);
        const copies = Array.from({ length: list.max }, (_, r) => {
            const slot = name => `$<l${l}r${r + 1}${name}>`;
            const filled = one.replace(/\[\[([^\]]+)\]\]/g, (whole, text) => {
                const [book, name] = text.split('.');
                if (book !== list.name || !name)
                    return whole;
                if (name === sxT("XPG"))
                    return slot('k');
                const f = list.fields.findIndex(field => field.name === name);
                return f < 0 ? (name === sxT("T79") ? whole : '') : slot(`f${f + 1}`);
            });
            return filled.replace(/^<([a-zA-Z][\w:-]*)/, (_, tag) => `<${tag} data-e="${slot('k')}"`);
        }).join('');
        out = out.slice(0, range[0]) + copies + out.slice(range[1]);
        from = range[0] + copies.length;
    }
    return out;
}
export function assembleCard(draw, { code, plan, look = 0, open = true, style = false }) {
    const P = prefixOf(code);
    const slots = new Map([[sxT("p8Nr44"), '$<when>'], [sxT("tZpK4I"), `<img class="${P}-ava" src="$<face>" alt="">`], ...plan.vars.map((one, i) => [one.name, `$<v${i + 1}>`]), ...plan.lists.map((list, i) => [("" + String(list.name) + sxT("AuuVzw")), `$<l${i + 1}r1k>`])]);
    if (!plan.looks[look]?.face)
        slots.delete(sxT("tZpK4I"));
    const fill = html => plan.lists.reduce((text, list, i) => repeatRows(text, list, i + 1), scopeHtml(html, P)).replace(/\[\[([^\]]+)\]\]/g, (_, slot) => slots.get(slot) || '');
    return wrapLook({ P, attr: 'data-sxcard', code, css: style ? css(draw, code) : '', night: '$<night>', open, strip: fill(draw.strip), full: fill(draw.full) });
}
export const cardPageCss = (draw, code) => cssForPage(css(draw, code), code);
export function fillCard(text, source, replace) {
    return String(text).replace(new RegExp(source, 'gi'), (...args) => {
        const groups = args[args.length - 1];
        return replace.replace(/\$<([^>]+)>/g, (_, name) => (groups && groups[name]) || '');
    });
}
