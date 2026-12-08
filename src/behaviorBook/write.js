import { sxT } from "../textTable.js?v=0.16.0";
import { currentPersona, bindCurrentLorebook } from "../host/personas.js?v=0.16.0";
import { writeMarkedEntries, freeBookName } from "../personaWrite/book.js?v=0.16.0";
import { refreshWorldListLater } from "../personaWrite/write.js?v=0.16.0";
const MARK = sxT("NszpYOvvGqvfUuTXc7G");
export async function writeBehaviorBook(entries) {
    const list = Object.values(entries || {});
    if (!list.length)
        throw new Error(sxT("sDo7V9qecQtGdKJw65ajY_Dl"));
    const persona = await currentPersona();
    if (!persona)
        throw new Error(sxT("nuPUfYSAYIB9e_v9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const book = persona.lorebook || freeBookName(persona.name);
    await writeMarkedEntries(book, MARK, list.map((entry, index) => ({
        title: entry.comment,
        content: entry.content,
        keys: entry.key,
        fields: { order: 300 + index, preventRecursion: true, excludeRecursion: true },
    })));
    if (!persona.lorebook) {
        await bindCurrentLorebook(book);
        refreshWorldListLater(book);
    }
    return (sxT("pNIEdqFghn4") + String(persona.name || sxT("OiHndUOkVTf")) + sxT("c5q7wPT--n07D3ZK") + String(book) + sxT("sULGrIEgwe4") + String(list.length) + sxT("IhVnV3c9"));
}
