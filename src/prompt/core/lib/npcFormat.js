import { sxT } from "../../../textTable.js?v=0.58.1";
export const NPC_COUNTS = Object.freeze([3, 5, 8]);
export const NPC_DEFAULT_COUNT = 5;
export const NPC_COUNT_RANGE = Object.freeze({ min: 1, max: 20 });
export function normalizeNpcCount(value) {
    const count = Math.floor(Number(value));
    if (!Number.isFinite(count) || count < NPC_COUNT_RANGE.min)
        return NPC_DEFAULT_COUNT;
    return Math.min(count, NPC_COUNT_RANGE.max);
}
export const NPC_FIELDS = Object.freeze([sxT("ZNY99JEpXC4"), sxT("aP8"), sxT("4N2v-RKn42y"), sxT("zQuTBI"), sxT("E2DdtdamvPzC7hWocOI"), sxT("TJORWbEChcU"), sxT("P1z_4_amnbD0QnL67Tv"), sxT("3SlkiTnn2NQ9SFqX"), sxT("qnchcr3nV6k"), sxT("tsAHSx7DQi4")]);
export const NPC_HIDDEN_FIELD = sxT("aP8");
const OPEN = /<char\s+name\s*=\s*(?:"([^"\n>]*)"|“([^”\n>]*)”|'([^'\n>]*)'|([^\s>]*))\s*>/gi;
const CLOSE = /<\/char\s*>/i;
const LABEL = new RegExp(sxT("Yg4fCuDX0ofsJpHh4-ZuHdKCpIbOyadOf7IYluinEaIukmzo-vJzgDC0rW_PvGOLcV8jqldQ_mgpcRsdRB0WdTi3yYq_OgBI3kHO-jvBxpEq5wChkL_p3KbB0jEZVtlqN_40KMJJaoZXlgocBwJcl8F3pcsk6NS-atOXKB7JGiAJCI2hCPfW5qBLJ317222fYoTiKL6S6ls1qlDm1fXVI6yaI1DLgCLs2JSfJfXlCyUDNYbDyHxg-KvkZuLUtlx7PLl8W9JKMzFatIRpoJOGNU9h"), "i");
export function looksLikeNpcBatch(text) {
    return /<char\s+name\s*=/i.test(String(text ?? ""));
}
export function cleanNpcName(value) {
    return String(value ?? "").replace(new RegExp(sxT("0e1_fAdl0pYPcpN0ReD7tW78L7f"), "g"), "").split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim().slice(0, 40);
}
export function parseNpcs(text) {
    const source = String(text ?? "");
    const opens = [...source.matchAll(OPEN)];
    return opens.map((match, index) => {
        const start = match.index + match[0].length;
        const limit = index + 1 < opens.length ? opens[index + 1].index : source.length;
        const rest = source.slice(start, limit);
        const close = rest.search(CLOSE);
        const inner = close >= 0 ? rest.slice(0, close) : rest;
        const fields = [];
        for (const line of inner.split("\n")) {
            const clean = line.trim();
            if (!clean)
                continue;
            const hit = clean.match(LABEL);
            if (hit)
                fields.push({ label: new RegExp(sxT("xuuvK4"), "").test(hit[1]) ? sxT("tsAHSx7DQi4") : hit[1], text: hit[2].trim() });
            else if (fields.length && fields[fields.length - 1].label)
                fields[fields.length - 1].text += clean;
            else
                fields.push({ label: "", text: clean });
        }
        const end = close >= 0 ? start + close + rest.slice(close).match(CLOSE)[0].length : limit;
        return { name: cleanNpcName(match[1] ?? match[2] ?? match[3] ?? match[4]), fields, complete: close >= 0, raw: source.slice(match.index, end).trim() };
    });
}
export function wholeNpcText(text) {
    return parseNpcs(text).filter((npc) => npc.complete).map((npc) => npc.raw).join("\n\n");
}
export function npcField(npc, label) {
    return npc?.fields?.find((field) => field.label === label)?.text || "";
}
export function npcEntry(npc, { name = npc.name } = {}) {
    const lines = npc.fields.filter((field) => field.label !== NPC_HIDDEN_FIELD).map((field) => (field.label ? ("" + String(field.label) + sxT("sE7") + String(field.text)) : field.text));
    return `<char name="${cleanNpcName(name)}">\n${lines.join("\n")}\n</char>`;
}
