import { sxT } from "../textTable.js?v=0.58.0";
import { cardStart, cardValue, cardVarValue } from "../prompt/core/lib/cardBar.js?v=0.58.0";
const isBox = value => !!value && typeof value === 'object' && !Array.isArray(value);
const isNight = value => new RegExp(sxT("xcLkfTOwAS4"), "").test(String(value ?? ''));
export function tidyCard(plan, now, before) {
    const from = isBox(now) ? now : {};
    const last = isBox(before) ? before : {};
    const out = { ...from, [sxT("p8Nr44")]: cardValue(from[sxT("p8Nr44")] ?? last[sxT("p8Nr44")], 30), [sxT("EGNWTy")]: isNight(from[sxT("EGNWTy")] ?? last[sxT("EGNWTy")]) ? sxT("PlC") : sxT("p7f") };
    for (const one of plan.vars)
        out[one.name] = cardVarValue(one, from[one.name] ?? last[one.name] ?? one.start, last[one.name]);
    for (const list of plan.lists) {
        const was = isBox(last[list.name]) ? last[list.name] : {};
        const rows = isBox(from[list.name]) ? from[list.name] : was;
        const first = list.fields.find(field => field.kind === sxT("VNa")) || list.fields[0];
        out[list.name] = Object.fromEntries(Object.entries(rows).filter(([key]) => cardValue(key, 16)).slice(-list.max).map(([key, row]) => {
            const cells = isBox(row) ? row : { [first.name]: row };
            const old = isBox(was[key]) ? was[key] : {};
            return [key, { ...cells, ...Object.fromEntries(list.fields.map(field => [field.name, cardVarValue(field, cells[field.name] ?? old[field.name] ?? '', old[field.name])])) }];
        }));
    }
    return out;
}
export function cardBlock(plan, code, now, { look = 0, face = '' } = {}) {
    const lines = [(sxT("N-ao0VELji4") + String(code) + ">"), (sxT("bEW1SmUH") + String(now[sxT("p8Nr44")]) + sxT("l67") + String(now[sxT("EGNWTy")]))];
    if (plan.looks[look]?.face)
        lines.push((sxT("3uOPSaUH") + String(String(face).replace(new RegExp(sxT("JFPwdVIzGe23urI-3MW964"), "g"), ''))));
    for (const one of plan.vars)
        lines.push(("" + String(one.name) + sxT("sE7") + String(now[one.name])));
    for (const list of plan.lists)
        for (const [key, row] of Object.entries(now[list.name]))
            lines.push(("" + String(list.name) + sxT("sE7") + String([cardValue(key, 16), ...list.fields.map(field => row[field.name])].join(sxT("l67")))));
    return [...lines, (sxT("j7fCZQgJDE0Zzw") + String(code) + ">")].join('\n');
}
const escape = text => text.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
export function cardFindSource(code, plan, look = 0) {
    const eol = '[ \\t]*\\r?\\n\\s*';
    const cell = name => ("(?<" + String(name) + sxT("WB1tNtqOnMjSo1u6tO6bVztyE6PfWweTzVKqdn_LzNmN4w88"));
    const parts = [
        (sxT("N-ao0VELji4") + String(escape(code)) + sxT("q3zm6JRSAOBLPBsc6ka") + String(cell('when')) + sxT("SRBSNArOyvQBoVe6OO6bVBJydzsZWbuTagKEk_eLAND2J4a8") + String(eol)),
        ...(plan.looks[look]?.face ? [(sxT("LfX5z31RKHaFK7I_") + String(cell('face')) + String(eol) + ")?")] : []),
        ...plan.vars.map((one, i) => ("" + String(escape(one.name)) + sxT("sE7") + String(cell(`v${i + 1}`)) + String(eol))),
        ...plan.lists.flatMap((list, l) => Array.from({ length: list.max }, (_, r) => ("(?:" + String(escape(list.name)) + sxT("sE7") + String([cell(`l${l + 1}r${r + 1}k`), ...list.fields.map((_, f) => cell(`l${l + 1}r${r + 1}f${f + 1}`))].join(sxT("l67"))) + String(eol) + ")?"))),
        (sxT("xfTCz9gROtZMEBlq") + String(escape(code)) + ">"),
    ];
    return parts.join('');
}
export function cardSample(plan, code, { night = false, look = 0, face = '' } = {}) {
    const start = tidyCard(plan, { ...cardStart(plan), [sxT("EGNWTy")]: night ? sxT("PlC") : sxT("p7f") });
    if (!start[sxT("p8Nr44")])
        start[sxT("p8Nr44")] = night ? sxT("XZp2yy") : sxT("hnslTy");
    return cardBlock(plan, code, start, { look, face });
}
