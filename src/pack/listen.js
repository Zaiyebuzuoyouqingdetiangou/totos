import { m as restoreDraft, h as readUi, I as ensureStyle } from "./boot.js?v=0.80.1";
import { z as bringBack } from "./chat.js?v=0.80.1";
import { aF as openRadio, aG as openPanel } from "./panel.js?v=0.80.1";
import { t as tracks, w as whereNow } from "./playlist.js?v=0.80.1";
import "../textTable.js?v=0.80.1";
import "./idle.js?v=0.80.1";
import "./ball.js?v=0.80.1";
import "./store3.js?v=0.80.1";
async function pickTrack() {
    await restoreDraft();
    const all = await tracks();
    const last = readUi('radioLast');
    const at = last?.id ? await whereNow(all, last) : -1;
    return all[at] || all[0] || null;
}
async function listenNow(beforeOut) {
    await ensureStyle();
    const item = await pickTrack();
    if (!item)
        return false;
    await openRadio(item, beforeOut);
    return true;
}
async function writeOne() {
    await ensureStyle();
    await bringBack();
    await openPanel('stage', 'main', 'song');
}
export { listenNow, pickTrack, writeOne };
