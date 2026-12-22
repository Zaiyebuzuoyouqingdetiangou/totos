import { sxT } from "../textTable.js?v=0.57.0";
import { h } from "../shared/dom.js?v=0.57.0";
import { openSheet, radioGroup } from "../panel/sheet.js?v=0.57.0";
import { getSettings, saveSettings } from "../settings.js?v=0.57.0";
import { countPicker } from "../npcBatch/count.js?v=0.57.0";
import { isCharMode, isNpcMode, notifyTarget } from "./target.js?v=0.57.0";
const CHOICES = Object.freeze([
    { value: 'user', title: sxT("jj4Xp912Si2NRD7-31MyWy"), sub: sxT("snbr5iBvybCcJzNlWxMnYj7f") },
    { value: 'char', title: sxT("ZjW4Ba125S2ORDa-31MyWy"), sub: sxT("m3rHqYbgjNayp0_vlKXDqvWEfsI4aWFqD9QKXuLnjEK-jOEKHMiHzyiq") },
    { value: 'npc', title: 'NPC', sub: sxT("Sc-6hWoiL8D7THWegzDfUwh1QVefczrxjBm") },
]);
export const targetShort = modes => (isNpcMode(modes) ? sxT("Sp7Jo7hR-B223qPq") : isCharMode(modes) ? sxT("GwYKTUFS6qvQuh-zPVG") : sxT("MSOE3poV95m"));
export function openTargetPicker(onDone) {
    const { modes } = getSettings();
    openSheet(sxT("BBKOKjO8"), close => {
        const finish = () => { close(); onDone?.(); };
        const { seg, own } = countPicker(modes, () => notifyTarget(), { unit: sxT("v_uaP4"), label: sxT("S4aoRShSBdI0uy") });
        const done = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("hHkkP4"), on: { click: finish } });
        const many = h('div', { class: 'sx-gd-own' }, h('p', { class: 'sx-note', text: sxT("S4aoRShSBdI0uy") }), seg, own, done);
        many.hidden = !isNpcMode(modes);
        const now = isNpcMode(modes) ? 'npc' : isCharMode(modes) ? 'char' : 'user';
        const group = radioGroup(sxT("BBKOKjO8"), CHOICES, now, value => {
            modes.targetMode = value;
            saveSettings();
            notifyTarget();
            many.hidden = value !== 'npc';
            if (value !== 'npc')
                finish();
        });
        return [group.node, many];
    });
}
