import { sxT } from "../textTable.js?v=0.8.5";
import { getSettings } from "../settings.js?v=0.8.5";
import { readCurrentReferences } from "../reference/currentCard.js?v=0.8.5";
import { toContext } from "../relationship/store.js?v=0.8.5";
import { specialPayload } from "../panel/specialWorld.js?v=0.8.5";
export async function collectInput() {
    const settings = getSettings();
    let sources = [];
    let relationshipContext = {};
    if (settings.reference.enabled) {
        const info = await readCurrentReferences();
        sources = info.sources;
        relationshipContext = toContext(info.cardKey, sources);
    }
    const modes = { ...settings.modes };
    if (modes.worldMode === 'reference' && !sources.length) {
        throw new Error(sxT("1S2H7Ugx6tkRMnsowrdqp8epjxqVflbaIJH5QnrVm7b_JkoEI3CNHfxzmVIj3Wxhktr-R1BR3aqdebN_2UUD56c6gCrqYS8M5WicSvIw07K2vqhsvhwQhMPCU0Q"));
    }
    return { symbol: String(settings.symbol || '').trim(), ...modes, ...specialPayload(), charReferences: sources, relationshipContext };
}
