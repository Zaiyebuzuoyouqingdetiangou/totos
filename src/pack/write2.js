import { sxT } from "../textTable.js?v=0.68.0";
import { X as currentPersona, a6 as bindCurrentLorebook } from "./idle.js?v=0.68.0";
import { ae as newBookName, a8 as writeMarkedEntries } from "./chat.js?v=0.68.0";
import { w as writeIntoBook } from "./write.js?v=0.68.0";
import "./boot.js?v=0.68.0";
import "./ball.js?v=0.68.0";
import "./personaLinks.js?v=0.68.0";
import "./panel.js?v=0.68.0";
import "./split.js?v=0.68.0";
import "./avatarPrompt.js?v=0.68.0";
const MARK = sxT("NszpYOvvGqvfUuTXc7G");
async function writeBehaviorBook(entries) {
    const list = Object.values(entries || {});
    if (!list.length)
        throw new Error(sxT("sDo7V9qecQtGdKJw65ajY_Dl"));
    const persona = await currentPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSAYIB9e_v9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const book = persona.lorebook || newBookName(persona);
    await writeIntoBook(book, () => writeMarkedEntries(book, MARK, list.map((entry, index) => ({
        title: entry.comment,
        content: entry.content,
        keys: entry.key,
        fields: { order: 300 + index, preventRecursion: true, excludeRecursion: true },
    }))));
    if (!persona.lorebook)
        await bindCurrentLorebook(book);
    return (sxT("pNIEdqFghn4") + String(persona.name || sxT("OiHndUOkVTf")) + sxT("c5q7wPT--n07D3ZK") + String(book) + sxT("sULGrIEgwe4") + String(list.length) + sxT("IhVnV3c9"));
}
export { writeBehaviorBook };
