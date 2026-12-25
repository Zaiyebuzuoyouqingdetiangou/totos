import { sxT } from "../textTable.js?v=0.61.0";
import { C as getJob, bg as buildAdaptInstruction, H as startJob } from "./chat.js?v=0.61.0";
import { r as readPersona } from "./idle.js?v=0.61.0";
import { readWholePersona } from "./whole.js?v=0.61.0";
import { taskInput } from "./taskInput.js?v=0.61.0";
import "./boot.js?v=0.61.0";
import "./panel.js?v=0.61.0";
import "./ball.js?v=0.61.0";
async function startAdapt({ persona, card, sameCard = false, extra = '', opening = null }) {
    if (getJob().status === 'running')
        throw new Error(sxT("YpvGGsN_qMrhfbqm0Aap8QdXW7dP5r0UAsdhsx0pEr7LAX4wd8v"));
    const scene = String(opening?.text || '').trim() ? { text: opening.text } : null;
    const rewriteInstruction = buildAdaptInstruction({ cardName: card?.name || '', sameCard, extra, opening: !!scene });
    const fresh = await readPersona(persona.id);
    if (!fresh)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const whole = await readWholePersona(fresh);
    if (!whole.text)
        throw new Error(sxT("mmWNtHzXgUmHEF0BSTKSoKeP1Cc6n9ZgJDLLJQNML3CTm4"));
    const task = { kind: 'adapt', personaId: fresh.id, personaName: fresh.name, cardAvatar: card?.avatar || '', cardName: card?.name || '', relations: 'card', ...(scene ? { opening: scene } : {}) };
    const { input, dropped } = await taskInput(task, whole.text);
    await startJob('rewrite', { ...input, previousOutput: whole.text, rewriteInstruction, ...(scene ? { opening: { ...scene, adapt: true } } : {}) }, { task });
    return { dropped };
}
export { startAdapt };
