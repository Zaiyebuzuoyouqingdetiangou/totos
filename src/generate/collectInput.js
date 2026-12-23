import { sxT } from "../textTable.js?v=0.58.3";
import { getSettings } from "../settings.js?v=0.58.3";
import { readCurrentReferences } from "../reference/currentCard.js?v=0.58.3";
import { toContext } from "../relationship/store.js?v=0.58.3";
import { specialPayload } from "../panel/specialWorld.js?v=0.58.3";
import { worldModeFor } from "../panel/modeOptions.js?v=0.58.3";
import { panelOpening, dropScene } from "../opening/panelRow.js?v=0.58.3";
import { playOn } from "../playAs/panelRow.js?v=0.58.3";
import { targetOfJob, targetInput, isNpcMode } from "../charCard/target.js?v=0.58.3";
import { wholeNpcText } from "../prompt/core/lib/npcFormat.js?v=0.58.3";
export async function collectInput({ forceReference = false, play = true } = {}) {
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
    const input = { symbol: String(settings.symbol || '').trim(), ...modes, ...specialPayload(), charReferences: sources, relationshipContext, opening };
    if (play && !forceReference && sources.length && playOn(settings))
        Object.assign(input, await (await import("../playAs/panelRow.js?v=0.58.3")).panelPlay());
    return dropScene(input);
}
export async function freshInput(options) {
    const settings = getSettings();
    const input = dropScene({ ...(await collectInput(options)), ...targetInput(settings.modes) });
    return isNpcMode(settings.modes) ? { ...input, symbol: String(settings.npcSymbol || '').trim() } : input;
}
export async function nextInput(kind, job) {
    const filler = kind === 'continue' ? sxT("zYtT27jescj4VNrvnaEItw") : '';
    if (job.task) {
        const { taskInput } = await import("../personaTools/taskInput.js?v=0.58.3");
        const { input } = await taskInput(job.task, job.output);
        return { ...input, symbol: filler, previousOutput: job.output };
    }
    const input = await collectInput({ forceReference: !!job.carry, play: false });
    if (job.carry?.playAs)
        Object.assign(input, await (await import("../playAs/source.js?v=0.58.3")).playCard(job.carry.playAs));
    const symbol = job.revising ? filler : job.carry ? job.carry.symbol : (job.symbol || input.symbol);
    const next = { ...input, ...(job.carry || { opening: null, playAs: null }), ...targetOfJob(job), symbol, previousOutput: job.output };
    if (job.target === 'npc')
        Object.assign(next, { symbol: job.symbol || '', previousOutput: kind === 'continue' ? wholeNpcText(job.output) : job.output });
    return dropScene(next);
}
