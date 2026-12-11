import { sxT } from "../textTable.js?v=0.33.1";
import { h } from "../shared/dom.js?v=0.33.1";
import { openSheet, radioGroup } from "../panel/sheet.js?v=0.33.1";
import { getSettings, saveSettings } from "../settings.js?v=0.33.1";
import { planCard, saveAsCard } from "./save.js?v=0.33.1";
import { formatCount, errorText } from "../shared/text.js?v=0.33.1";
export function openCardSheet(output, say) {
    const settings = getSettings();
    const plan = planCard(output);
    openSheet(sxT("fq4MMdmWeXFFJI"), close => {
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const name = h('input', { class: 'sx-field', value: plan.name || '', maxLength: 60, placeholder: sxT("CHo1qI"), attrs: { 'aria-label': sxT("CHo1qI") } });
        const preview = h('div', { class: 'sx-split' });
        const chips = (sections, kind) => h('div', { class: 'sx-chips' }, sections.map(section => h('span', { class: 'sx-chip', dataset: { kind }, text: section.title })));
        const greeting = plan.greeting ? h('div', { class: 'sx-split-row' }, h('span', { text: sxT("GuN2ZWWW") }), h('div', { class: 'sx-chips' }, h('span', { class: 'sx-chip', dataset: { kind: 'rest' }, text: sxT("KX41G3ZvaFOMbw") }))) : null;
        const mode = radioGroup(sxT("HEV4EU2r"), [
            { value: 'full', title: sxT("sn7Gn-_yNLvFEStB"), sub: (sxT("FJ0uaI") + String(formatCount(plan.fullText.length)) + sxT("apJZ8frq8yvSU3n1QqXgiyjczjodL4")) },
            ...(plan.canSplit ? [{ value: 'split', title: sxT("C-P5JTputfsLHCei4OsJVhHkK5zkTU66G5dOCZxkvdf"), sub: (sxT("DJJaJFRQwe4") + String(formatCount(plan.coreText.length)) + sxT("k_F2SL9zRyn2EColB4vjYU_g") + String(plan.rest.length) + sxT("v_cczw")) }] : []),
        ], plan.canSplit && settings.write.mode === 'split' ? 'split' : 'full', paintPreview);
        function paintPreview() {
            const split = mode.value === 'split';
            preview.hidden = !split && !greeting;
            preview.replaceChildren(...(split ? [
                h('div', { class: 'sx-split-row' }, h('span', { text: sxT("VQOBVw") }), chips(plan.core, 'core')),
                h('div', { class: 'sx-split-row' }, h('span', { text: sxT("F5A71XBi") }), chips(plan.rest, 'rest')),
            ] : []), ...(greeting ? [greeting] : []));
        }
        paintPreview();
        const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("fq4MMdmWeXFFJI") });
        confirm.addEventListener('click', async () => {
            note.textContent = '';
            if (!name.value.trim()) {
                note.textContent = sxT("BnrJJD2-9Z5-yrXK");
                name.focus();
                return;
            }
            confirm.disabled = true;
            settings.write.mode = mode.value;
            saveSettings();
            try {
                const message = await saveAsCard({ output, name: name.value, mode: mode.value });
                close();
                say(message, 'ok');
            }
            catch (error) {
                note.textContent = errorText(error, sxT("FpgUfgOk8t4"));
                confirm.disabled = false;
            }
        });
        return [h('span', { class: 'sx-label', text: sxT("CHo1qI") }), name, h('span', { class: 'sx-label', text: sxT("HEV4EU2r") }), mode.node, preview, note, confirm];
    });
}
