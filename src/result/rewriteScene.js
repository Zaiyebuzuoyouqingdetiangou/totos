import { sxT } from "../textTable.js?v=0.49.0";
import { h } from "../shared/dom.js?v=0.49.0";
import { getJob } from "../generate/job.js?v=0.49.0";
import { readGreetings } from "../host/greetings.js?v=0.49.0";
import { currentCardAvatar } from "../host/characters.js?v=0.49.0";
import { greetingPicker } from "../opening/picker.js?v=0.49.0";
import { OPENING_REWRITE } from "../prompt/core/lib/opening.js?v=0.49.0";
import { openRewriteSheet, REWRITE_HINT } from "./actions.js?v=0.49.0";
const SCENE_HINT = sxT("o8pkOJtNsSoDhAm6Q7HjQ9_IXrtQERz_PUSetJUVeXeMPFWY9yeXlJlTFP3zdaJQWsi8Va0daDQ");
export async function sceneFor(job = getJob()) {
    if (job.target !== 'user')
        return null;
    if (job.task && (job.task.kind !== 'adapt' || job.task.cardAvatar !== currentCardAvatar()))
        return null;
    const info = await readGreetings().catch(() => null);
    if (!info?.list?.length)
        return null;
    const carriedText = String(job.task?.opening?.text || job.carry?.opening?.text || '');
    const carried = carriedText ? info.list.find(item => item.raw === carriedText)?.index ?? null : null;
    return { list: info.list, current: info.current, carried, carriedText };
}
export async function openRewrite(onConfirm, { placeholder } = {}) {
    const scene = await sceneFor();
    if (!scene) {
        openRewriteSheet(text => onConfirm(text, undefined), { placeholder });
        return;
    }
    let on = scene.carried !== null;
    const picker = greetingPicker({ list: scene.list, index: scene.carried ?? scene.current ?? scene.list[0].index, current: scene.current });
    const top = input => {
        const hold = h('div');
        const show = () => { hold.replaceChildren(on ? picker.node : ''); input.placeholder = on ? SCENE_HINT : (placeholder || REWRITE_HINT); };
        const box = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': sxT("M1G1fylUnUUja4") } });
        box.checked = on;
        box.addEventListener('change', () => { on = box.checked; show(); });
        show();
        return h('div', { class: 'sx-stack sx-rw-scene' }, h('label', { class: 'sx-switch-row' }, h('span', { text: sxT("M1G1fylUnUUja4") }), h('span', { class: 'sx-switch' }, box, h('span'))), h('p', { class: 'sx-quiz-hint', text: sxT("sSoIt3KxYh3ps5dpDTS3o9EHb06DRtkAWPI06X_ySa3wdy") }), hold);
    };
    openRewriteSheet(text => {
        if (!on) {
            onConfirm(text, null);
            return;
        }
        const picked = scene.list.find(item => item.index === picker.index());
        onConfirm(text, { text: picked.raw, adapt: picked.raw !== scene.carriedText });
    }, { placeholder: on ? SCENE_HINT : placeholder, top, canBeEmpty: () => on });
}
export async function withScene(input, scene) {
    if (!scene) {
        input.opening = null;
        return input;
    }
    input.opening = scene.adapt ? { text: scene.text, adapt: true } : { text: scene.text };
    if (!String(input.rewriteInstruction || '').trim())
        input.rewriteInstruction = OPENING_REWRITE;
    if (scene.adapt)
        input.worldMode = 'reference';
    if (!input.charReferences?.length) {
        const { collectInput } = await import("../generate/collectInput.js?v=0.49.0");
        const card = await collectInput({ forceReference: true });
        Object.assign(input, { charReferences: card.charReferences, relationshipContext: card.relationshipContext });
    }
    return input;
}
