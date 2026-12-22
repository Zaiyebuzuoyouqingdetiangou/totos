import { sxT } from "../textTable.js?v=0.58.0";
import { readCardReferences } from "../reference/otherCard.js?v=0.58.0";
import { toContext } from "../relationship/store.js?v=0.58.0";
import { currentCardAvatar } from "../host/characters.js?v=0.58.0";
import { playInput } from "./pick.js?v=0.58.0";
export async function playCard(playAs, { tell = false } = {}) {
    const read = await readCardReferences(playAs.card, { chat: playAs.card === currentCardAvatar(), about: playAs.name });
    if (!read)
        throw new Error(sxT("o0mYVU12rsYfm8OQKs8dhIVUzIg8s50PL-d1onahomMn0mbO9wgfUy"));
    if (tell && read.dropped)
        globalThis.toastr?.info?.((sxT("XOk") + String(read.charName) + sxT("1tK8K-Pp2fusvhxAE4WTSozAtaf") + String(read.dropped) + sxT("k_F7juRRr3O8dEk0Zo6Mv_Bl") + String(playAs.name) + sxT("c5q7wTSyjYt9D3XK")), sxT("wHEst4"));
    return { charReferences: read.sources, relationshipContext: toContext(read.cardKey, read.sources) };
}
export async function playFields(who) {
    const { gender, ...play } = await playInput(who);
    const playAs = { ...play, card: currentCardAvatar() };
    return { playAs, ...(await playCard(playAs, { tell: true })), worldMode: 'reference', ...(gender ? { genderMode: gender } : {}) };
}
