import { sxT } from "../textTable.js?v=0.54.0";
import { getJob, startJob } from "../generate/job.js?v=0.54.0";
import { buildSlimInstruction, slimTarget, TASK_LIMITS } from "../prompt/core/lib/personaTasks.js?v=0.54.0";
import { readPersona, writePersonaDescription } from "../host/personas.js?v=0.54.0";
import { planSlim } from "../personaWrite/split.js?v=0.54.0";
import { addSectionsToBook } from "../personaWrite/book.js?v=0.54.0";
import { newBookName } from "../personaWrite/verse.js?v=0.54.0";
import { addBackup, backupFor } from "../personaWrite/backup.js?v=0.54.0";
import { writeIntoBook, undoWriteOf } from "../personaWrite/write.js?v=0.54.0";
import { speakerNames } from "../personaWrite/speakers.js?v=0.54.0";
import { formatCount } from "../shared/text.js?v=0.54.0";
import { taskInput } from "./taskInput.js?v=0.54.0";
import { snapPersona } from "../personaHistory/store.js?v=0.54.0";
export const SLIM_LIMITS = TASK_LIMITS;
export { slimTarget };
export async function slimPlan(personaId) {
    const persona = await readPersona(personaId);
    if (!persona)
        return null;
    const description = String(persona.description || '').trim();
    const plan = planSlim(description);
    const backup = await backupFor(persona.id);
    return {
        id: persona.id, name: persona.name, description, now: description.length, canSplit: plan.canSplit,
        keep: plan.canSplit ? plan.keepText.length : description.length, rest: plan.canSplit ? plan.rest : [],
        core: [...plan.keepText.matchAll(new RegExp(sxT("pYL8qFE3tUPh9Nx2ysA9d8POFy-3xcjBi-pLqLy3"), "gm"))].map(match => match[1]),
        book: persona.lorebook || newBookName(persona), undo: backup ? (backup.added ? 'slim' : 'write') : '',
    };
}
export async function slimBySplit(personaId) {
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const plan = planSlim(String(persona.description || '').trim(), { skip: speakerNames() });
    if (!plan.canSplit)
        throw new Error(sxT("0ONWiqgpDbj9-oB3LoFoMFvns82zIvQzS_vA04"));
    await snapPersona(persona.id, sxT("zJ7bV4"), { force: true });
    const book = persona.lorebook || newBookName(persona);
    const titles = await writeIntoBook(book, () => addSectionsToBook(book, plan.rest));
    await addBackup(persona, { added: { book, titles } });
    await writePersonaDescription(persona.id, plan.keepText, { lorebook: book });
    return (sxT("XOk") + String(persona.name) + sxT("vBPa1x3asdYMuXKKgeYJ64") + String(formatCount(plan.keepText.length)) + sxT("afTlhLGuRYDZDVYq") + String(plan.rest.length) + sxT("srBeEUvF4bmfXY2X8aG") + String(book) + sxT("PFuU8I"));
}
export async function startCondense(personaId, target) {
    if (getJob().status === 'running')
        throw new Error(sxT("YpvGGsN_qMrhfbqm0Aap8QdXW7dP5r0UAsdhsx0pEr7LAX4wd8v"));
    const persona = await readPersona(personaId);
    const description = String(persona?.description || '').trim();
    if (!description)
        throw new Error(sxT("hDBkJgwcO7g_KBxKCPXm-V55m2p2poH3I2_7EPVeyzhx62kG"));
    const limit = slimTarget(target);
    if (description.length <= limit)
        throw new Error((sxT("LXIhdElkmEkfzw") + String(formatCount(description.length)) + sxT("P6s3k7M2h-7D_w3RjLHJ64") + String(formatCount(limit)) + sxT("z-l1f-Rk8t4")));
    const task = { kind: 'slim', personaId: persona.id, personaName: persona.name, target: limit };
    const { input } = await taskInput(task, description);
    await startJob('rewrite', { ...input, previousOutput: description, rewriteInstruction: buildSlimInstruction({ target: limit }) }, { task });
}
export function undoSlim(personaId) {
    return undoWriteOf(personaId);
}
