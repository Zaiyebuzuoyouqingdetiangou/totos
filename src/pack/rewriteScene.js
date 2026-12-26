import { sxT } from "../textTable.js?v=0.68.0";
import { L as h } from "./idle.js?v=0.68.0";
import { b as currentCardAvatar, r as readGreetings, k as getJob } from "./chat.js?v=0.68.0";
import { af as openRewriteSheet, a1 as greetingPicker, ag as REWRITE_HINT } from "./panel.js?v=0.68.0";
import { a as OPENING_REWRITE } from "./opening.js?v=0.68.0";
import "./boot.js?v=0.68.0";
import "./ball.js?v=0.68.0";
const SCENE_HINT = sxT("o8pkOJtNsSoDhAm6Q7HjQ9_IXrtQERz_PUSetJUVeXeMPFWY9yeXlJlTFP3zdaJQWsi8Va0daDQ");
async function sceneFor(job = getJob()) {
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
async function openRewrite(onConfirm, { placeholder } = {}) {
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
async function withScene(input, scene) {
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
        const { collectInput } = await import("./panel.js?v=0.68.0").then(n => n.aJ);
        const card = await collectInput({ forceReference: true, template: false });
        Object.assign(input, { charReferences: card.charReferences, relationshipContext: card.relationshipContext });
    }
    return input;
}
export { openRewrite, sceneFor, withScene };
