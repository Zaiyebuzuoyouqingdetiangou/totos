import { sxT } from "../textTable.js?v=0.58.0";
import { fieldValue } from "../prompt/sections.js?v=0.58.0";
import { currentPersona, readPersona } from "../host/personas.js?v=0.58.0";
import { currentCharacter } from "../host/characters.js?v=0.58.0";
import { statusTextOf, shapeToSend } from "./shape.js?v=0.58.0";
export async function worldText() {
    const card = await currentCharacter();
    return card ? [card.name, card.description, card.scenario].filter(Boolean).join('\n') : '';
}
async function personaSource(persona) {
    const { readWholePersona } = await import("../personaTools/whole.js?v=0.58.0");
    return { kind: 'persona', id: persona.id, name: persona.name || '', text: (await readWholePersona(persona)).text };
}
export async function newSource({ chosen, text, typed, shape }) {
    let source;
    if (chosen || !text.trim()) {
        const persona = chosen ? await readPersona(chosen.id) : await currentPersona();
        if (!persona)
            throw new Error(chosen ? sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv") : sxT("zmrM6buafsIL1h4Ufs-sIJ-M79QuJp92O1czKdtYndtv3a4fxms50cxOM0O_vLplpIbJsozVDjhEYD-7"));
        source = await personaSource(persona);
    }
    else
        source = { kind: 'result', name: fieldValue(text, sxT("yYS1qI")), text: statusTextOf(text) };
    const sent = shapeToSend(typed, shape);
    return sent ? { ...source, shape: sent } : source;
}
export async function sourceAgain(job, { text, typed, shape }) {
    const kept = job.source || {};
    let source;
    if (kept.kind === 'persona' && kept.id) {
        const persona = await readPersona(kept.id);
        if (!persona)
            throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
        source = await personaSource(persona);
    }
    else {
        if (!text.trim())
            throw new Error(sxT("Hhbvfxdsk-6RCQJGnfmEnxRsHBzQ2688iVwMs_tNXsawAPa-d8v"));
        source = { kind: 'result', name: fieldValue(text, sxT("yYS1qI")), text: statusTextOf(text) };
    }
    const sent = kept.shape || shapeToSend(typed, shape);
    return sent ? { ...source, shape: sent } : source;
}
const count = n => ['', sxT("4L4"), sxT("tL4"), sxT("Ts4"), sxT("DgI")][n] || String(n);
export function statusLine(job, notice, stale) {
    const done = job.looks.filter(Boolean).length;
    if (job.page)
        return { text: (sxT("Aetnu7bXhn4") + String(job.page.name) + sxT("pl-e8153H27erw")), kind: '' };
    if (job.status === 'running') {
        const one = job.looks.length === 1 ? job.plan?.looks[0]?.name : '';
        return { text: job.step === 'revise' ? sxT("1YClSsribVf2dWJoU4qeqv0P") : job.step === 'plan' ? sxT("xUsScQ-I58jjLdevZBLbVzG8epP7MEfQe_IHW4") : one ? (sxT("Wue11rg9") + String(one) + sxT("PFu8CI")) : (sxT("BZTrty") + String(count(job.looks.length)) + sxT("XnQ1Skd774H3EcYJxyvdBv_g") + String(done) + " / " + String(job.looks.length)), kind: '' };
    }
    if (notice.text)
        return notice;
    if (job.fault)
        return { text: job.fault, kind: 'error' };
    if (job.status === 'error')
        return { text: job.error, kind: 'error' };
    if (!job.plan || stale)
        return { text: '', kind: '' };
    const drawing = job.drawing.findIndex(Boolean);
    if (drawing >= 0)
        return { text: (sxT("Wue11rg9") + String(job.plan.looks[drawing]?.name) + sxT("PFu8CI")), kind: '' };
    const failed = job.failed.map((text, i) => (text ? (sxT("XOk") + String(job.plan.looks[i]?.name) + sxT("sUarRabXCfQ")) : '')).filter(Boolean);
    return { text: failed.length ? ("" + String(failed.join(sxT("X67"))) + sxT("cMU-J8B-AVVJkbXK")) : job.looks.length === 1 ? (sxT("XOk") + String(job.plan.looks[0].name) + sxT("sULcg4z-pBk")) : ("" + String(count(job.looks.length)) + sxT("R_4e8M68rXt6bZfUUwZI9FJVAg1RtNFiCzh3lHMSlEQ")), kind: '' };
}
