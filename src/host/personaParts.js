import { sxT } from "../textTable.js?v=0.58.2";
import { readWorldBook } from "./worldInfo.js?v=0.58.2";
export async function personaParts(persona) {
    const parts = [];
    if (String(persona.description || '').trim())
        parts.push({ id: 'desc', title: sxT("HYfi8Hrb9WU"), text: persona.description });
    if (persona.lorebook) {
        const entries = (await readWorldBook(persona.lorebook)) || [];
        const usable = entries.filter(entry => entry.enabled && entry.content.trim());
        const ours = usable.filter(entry => entry.title.startsWith(sxT("qfljf8J4Cp4")));
        for (const entry of [...ours, ...usable.filter(entry => !ours.includes(entry))]) {
            parts.push({ id: `wb:${entry.uid}`, title: entry.title, text: entry.content, keys: entry.keys });
        }
    }
    return parts;
}
