import { sxT } from "../textTable.js?v=0.13.2";
import { h } from "../shared/dom.js?v=0.13.2";
import { openSheet, radioGroup } from "../panel/sheet.js?v=0.13.2";
import { getSettings, saveSettings } from "../settings.js?v=0.13.2";
import { currentPersona } from "../host/personas.js?v=0.13.2";
import { planWrite } from "./split.js?v=0.13.2";
import { writePersona, undoInfo, undoLastWrite } from "./write.js?v=0.13.2";
import { formatCount, errorText } from "../shared/text.js?v=0.13.2";
import { tapTwice } from "../shared/tapTwice.js?v=0.13.2";
export function openWriteSheet(output, say) {
    const settings = getSettings();
    const plan = planWrite(output);
    const canSplit = plan.core.length > 0 && plan.rest.length > 0;
    openSheet(sxT("MSxqdvOkVTf"), close => {
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const preview = h('div', { class: 'sx-split' });
        const targetHost = h('div');
        const undoHost = h('div');
        let target = null;
        const mode = radioGroup(sxT("HEV4EU2r"), [
            { value: 'full', title: sxT("sn7Gn-_yNLz8DdKN"), sub: (sxT("FJ0uaI") + String(formatCount(plan.fullText.length)) + sxT("apJZ8frq8yvSU3n1QqXgiyjczjodL4")) },
            ...(canSplit ? [{ value: 'split', title: sxT("ZrB2Ep4nUfPrVrWu2YHwHqRKSQZW4OPf"), sub: (sxT("HYfi8FRQwe4") + String(formatCount(plan.coreText.length)) + sxT("k_F2SL9zRyn2EColB4vjYU_g") + String(plan.rest.length) + sxT("v_cczw")) }] : []),
        ], canSplit && settings.write.mode === 'split' ? 'split' : 'full', paintPreview);
        function chips(sections, kind) {
            return h('div', { class: 'sx-chips' }, sections.map(section => h('span', { class: 'sx-chip', dataset: { kind }, text: section.title })));
        }
        function paintPreview() {
            const split = mode.value === 'split';
            preview.hidden = !split;
            if (!split)
                return;
            preview.replaceChildren(h('div', { class: 'sx-split-row' }, h('span', { text: sxT("ei94Dw") }), chips(plan.core, 'core')), h('div', { class: 'sx-split-row' }, h('span', { text: sxT("F5A71XBi") }), chips(plan.rest, 'rest')));
        }
        paintPreview();
        currentPersona().then(async (persona) => {
            target = radioGroup(sxT("MSoadpOWHM7"), [
                ...(persona ? [{ value: 'current', title: (sxT("dKO_-Gl3JXQ4qw") + String(persona.name || sxT("WEHjZbW4")) + sxT("Xqk")), sub: sxT("Njmx2kxrd4qVevf2BZGydT35bnNnY8Hf") }] : []),
                { value: 'new', title: (sxT("LTZtfGl3JXQ4qw") + String(plan.name || sxT("76I2E_Fc")) + sxT("Xqk")), sub: '' },
            ], persona && settings.write.target !== 'new' ? 'current' : 'new');
            targetHost.replaceChildren(target.node);
            const undo = await undoInfo();
            if (!undo)
                return;
            const button = h('button', { type: 'button', class: 'sx-btn', text: (sxT("gXcDQ_7mzgMpNY_C8aG") + String(undo.persona.name) + sxT("Xqk")) });
            button.addEventListener('click', async () => {
                if (!tapTwice(button, sxT("5prpO0i-mk6sUQ2l")))
                    return;
                try {
                    const message = await undoLastWrite();
                    close();
                    say(message, 'ok');
                }
                catch (error) {
                    note.textContent = errorText(error);
                }
            });
            undoHost.replaceChildren(button);
        });
        const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("uQm48d6gq57") });
        confirm.addEventListener('click', async () => {
            if (!target)
                return;
            note.textContent = '';
            confirm.disabled = true;
            settings.write.target = target.value;
            settings.write.mode = mode.value;
            saveSettings();
            try {
                const message = await writePersona({ output, target: target.value, mode: mode.value, switchTo: settings.write.switchTo !== false });
                close();
                say(message, 'ok');
            }
            catch (error) {
                note.textContent = errorText(error, sxT("COnL-wZ251wBqw"));
                confirm.disabled = false;
            }
        });
        return [
            h('span', { class: 'sx-label', text: sxT("MSoadpOWHM7") }), targetHost,
            h('span', { class: 'sx-label', text: sxT("HEV4EU2r") }), mode.node,
            preview, note, confirm, undoHost,
        ];
    });
}
