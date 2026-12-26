import { sxT } from "../textTable.js?v=0.68.0";
import { L as h, e as errorText } from "./idle.js?v=0.68.0";
import { o as openSheet } from "./panel.js?v=0.68.0";
import { d as duplicatePersona } from "./copy.js?v=0.68.0";
import "./boot.js?v=0.68.0";
import "./chat.js?v=0.68.0";
import "./ball.js?v=0.68.0";
import "./write.js?v=0.68.0";
import "./personaLinks.js?v=0.68.0";
import "./split.js?v=0.68.0";
import "./avatarPrompt.js?v=0.68.0";
function openCopySheet(persona, { onDone }) {
    const name = persona.name || sxT("1VeBnUOkVTf");
    openSheet((sxT("HBo_Sjg9") + String(name) + sxT("PFuRHw")), close => {
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy"), on: { click: close } });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("PHSQ44") });
        go.addEventListener('click', async () => {
            go.disabled = cancel.disabled = true;
            go.textContent = sxT("AeNnf7R9OQ4");
            try {
                const made = await duplicatePersona(persona.id);
                close();
                onDone(made.book ? (sxT("vQM7Sx3asdYMuYON8aZjO4") + String(made.name) + sxT("q5ugvurRdqu1XgxoMR0Jx_Ck1C6a-UADnjq3JAu1dsUvm4") + String(made.book) + sxT("ce8IK9Pev1f_U3JGo2w2MRz78gsF_4")) : (sxT("vQM7Sx3asdYMuYON8aZjO4") + String(made.name) + sxT("1t1hSw5hP_BITtN0pv_WCoC8qVf")));
            }
            catch (error) {
                note.textContent = errorText(error);
                go.disabled = cancel.disabled = false;
                go.textContent = sxT("PHSQ44");
            }
        });
        const what = persona.lorebook
            ? (sxT("grlCcnmigQ35R-xo_mXcATLckDRqO_YA0Pk-tLD9ZTxDLk2lZMLT93nMhltz373n7g2VQABPlLQ") + String(persona.lorebook) + sxT("ThmP6iNztwcnF_CDCiqhve1j5EAWRnlm1NoFNo4o-RGY-6wTkvAEfKoV56IyRw-shZy-p4")) : sxT("qg-3mtwQunbJBsZ2wwcHV6jBBAb8OUJFqXO7j02LLB5SFNdf3q5eC0Y5");
        return [h('p', { class: 'sx-note sx-confirm-note', text: what }), note, h('div', { class: 'sx-row-btns' }, cancel, go)];
    });
}
export { openCopySheet };
