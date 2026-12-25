import { sxT } from "../textTable.js?v=0.64.0";
import { C as getJob, bB as buildMoveInstruction, H as startJob } from "./chat.js?v=0.64.0";
import { r as readPersona } from "./idle.js?v=0.64.0";
import { readWholePersona } from "./whole.js?v=0.64.0";
import { taskInput } from "./taskInput.js?v=0.64.0";
import "./boot.js?v=0.64.0";
import "./panel.js?v=0.64.0";
import "./ball.js?v=0.64.0";
async function startMove({ persona, card, keepName, keepIdentity, relations, extra = '' }) {
    if (getJob().status === 'running')
        throw new Error(sxT("YpvGGsN_qMrhfbqm0Aap8QdXW7dP5r0UAsdhsx0pEr7LAX4wd8v"));
    const fresh = await readPersona(persona.id);
    if (!fresh)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const whole = await readWholePersona(fresh);
    if (!whole.text)
        throw new Error(sxT("mmWNtHzXgUmHEF0BSTKSoKeP1Cc6n9ZgJDLLJtuWL3CTm4"));
    const task = { kind: 'move', personaId: fresh.id, personaName: fresh.name, cardAvatar: card.avatar, cardName: card.name, relations };
    const { input, dropped } = await taskInput(task, whole.text);
    const rewriteInstruction = buildMoveInstruction({ cardName: card.name, keepName, keepIdentity, relations, extra });
    await startJob('rewrite', { ...input, previousOutput: whole.text, rewriteInstruction }, { task });
    return { dropped };
}
export { startMove };
