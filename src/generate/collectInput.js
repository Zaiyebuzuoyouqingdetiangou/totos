import { getSettings } from "../settings.js?v=0.13.1";
import { readCurrentReferences } from "../reference/currentCard.js?v=0.13.1";
import { toContext } from "../relationship/store.js?v=0.13.1";
import { specialPayload } from "../panel/specialWorld.js?v=0.13.1";
import { worldModeFor } from "../panel/modeOptions.js?v=0.13.1";
import { panelOpening } from "../opening/panelRow.js?v=0.13.1";
export async function collectInput({ forceReference = false } = {}) {
    const settings = getSettings();
    let sources = [];
    let relationshipContext = {};
    if (settings.reference.enabled || forceReference) {
        const info = await readCurrentReferences();
        sources = info.sources;
        relationshipContext = toContext(info.cardKey, sources);
    }
    const modes = { ...settings.modes, worldMode: worldModeFor(settings, sources.length > 0) };
    const opening = sources.length && !forceReference ? await panelOpening() : null;
    return { symbol: String(settings.symbol || '').trim(), ...modes, ...specialPayload(), charReferences: sources, relationshipContext, opening };
}
