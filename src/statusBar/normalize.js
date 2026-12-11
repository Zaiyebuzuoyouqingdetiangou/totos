import { sxT } from "../textTable.js?v=0.33.0";
import { STATUS_LINES, statusPages } from "../prompt/core/lib/statusBar.js?v=0.33.0";
const OPEN = new RegExp(sxT("EnOQCPu6sMeXnv7gcdT4jiI0c6yL33CCeBhj4YMfQPxLTugoNe01h2tu22iGh4eWrzVkk4BpquUAZVlRXj7iESf65GyaGbJOXMsYevDTs4t3stU9oQIhiI"), "i");
const CLOSE = new RegExp(sxT("Cw6r1hVyJ2XLv_RvfU5YgcYhzjnT6jNOLp0_snN5inwlIyajkhvDcGMGW5dZIIdF-gJ-WNj4ssVrA0-abqsUhDtRfO1Bo-jdNi9R8OuC0dTQzw"), "i");
const clean = value => String(value || '').replace(/["<>]/g, '').replace(new RegExp(sxT("gi2-fvDVVhNCcUtnjnVor39GYmf"), "g"), sxT("l67")).trim();
export function normalizeStatus(text, code, plan) {
    const source = String(text || '');
    const open = OPEN.exec(source);
    if (!open)
        return null;
    const from = open.index + open[0].length;
    const rest = source.slice(from);
    const close = CLOSE.exec(rest);
    const blank = /\r?\n[ \t]*\r?\n/.exec(rest);
    const bodyEnd = close ? close.index : blank ? blank.index : rest.length;
    const end = from + bodyEnd + (close ? close[0].length : 0);
    const names = new Map();
    for (const line of STATUS_LINES)
        for (const name of [line.label, ...line.also])
            names.set(name, line.label);
    for (const item of plan.items)
        names.set(item.name, item.name);
    const pages = statusPages(plan).map(page => page.name);
    for (const name of pages)
        names.set(name, name);
    const found = {};
    let current = '';
    for (const raw of rest.slice(0, bodyEnd).split(/\r?\n/)) {
        const line = raw.replace(/\*\*/g, '').replace(/^[\s>*•·-]+/, '').trim();
        if (!line)
            continue;
        const match = line.match(new RegExp(sxT("DkgX3EYFyS9f6TrjNOacujIZ6h85bkkRixWt5UAB791jAvlElb5qSuQA4eNhHMpvzR75sUJ8RvIucs41spV2II"), ""));
        if (match && names.has(match[1])) {
            current = names.get(match[1]);
            found[current] = match[2].trim();
        }
        else if (current === sxT("EGNjN4")) {
            found[sxT("EGNjN4")] = [found[sxT("EGNjN4")], line].filter(Boolean).join(sxT("l67"));
        }
    }
    if (!Object.values(found).some(Boolean))
        return null;
    for (const item of plan.items) {
        if (item.kind === sxT("NYa8X4") && found[item.name])
            found[item.name] = found[item.name].replace(/\d{1,4}/, n => String(Math.min(100, Number(n))));
    }
    const order = [sxT("p8Nr44"), sxT("6k2r44"), sxT("EGNjN4"), sxT("FJ99Tw"), sxT("8e8"), ...plan.items.map(item => item.name), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), ...pages];
    const lines = order.filter(name => found[name]).map(name => ("" + String(name) + sxT("sE7") + String(clean(found[name]))));
    const block = (sxT("N-ao0VELji4") + String(code) + ">\n" + String(lines.join('\n')) + sxT("uvXUz9gROtZMEBlq") + String(code) + ">");
    return `${source.slice(0, open.index)}${block}${source.slice(end)}`;
}
