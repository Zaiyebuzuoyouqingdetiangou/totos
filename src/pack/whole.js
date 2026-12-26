import { sxT } from "../textTable.js?v=0.67.2";
import { o as readWorldBook } from "./idle.js?v=0.67.2";
import "./boot.js?v=0.67.2";
const MARK = sxT("qfljf8J4Cp4");
async function readWholePersona(persona) {
    const description = String(persona?.description || '').trim();
    const moved = [];
    if (persona?.lorebook) {
        for (const entry of (await readWorldBook(persona.lorebook)) || []) {
            if (!entry.title.startsWith(MARK) || !entry.enabled || !entry.content.trim())
                continue;
            const title = entry.title.slice(MARK.length).trim();
            const body = entry.content.replace(new RegExp(sxT("UVaXMPt9ffIIKZCFiZL4j6JJptne5wZnlBQe0yqclrprnCBBiRdT_dBRQ3KAdHquTXV6rK1L"), ""), '').trim();
            if (title && body && !description.includes((sxT("7Ok") + String(title) + sxT("7qk"))))
                moved.push({ title, body });
        }
    }
    const text = [description, ...moved.map(section => (sxT("zcLPSbkDCn4") + String(section.title) + sxT("4FumaI") + String(section.body)))].filter(Boolean).join('\n\n');
    return { text, description, moved };
}
export { readWholePersona };
