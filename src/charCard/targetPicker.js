import { sxT } from "../textTable.js?v=0.51.2";
import { h } from "../shared/dom.js?v=0.51.2";
import { openSheet, radioGroup } from "../panel/sheet.js?v=0.51.2";
import { getSettings, saveSettings } from "../settings.js?v=0.51.2";
import { NPC_COUNTS, normalizeNpcCount } from "../prompt/core/lib/npcFormat.js?v=0.51.2";
import { isCharMode, isNpcMode, notifyTarget } from "./target.js?v=0.51.2";
const CHOICES = Object.freeze([
    { value: 'user', title: sxT("jj4Xp912Si2NRD7-31MyWy"), sub: sxT("snbr5iBvybCcJzNlWxMnYj7f") },
    { value: 'char', title: sxT("ZjW4Ba125S2ORDa-31MyWy"), sub: sxT("m3rHqYbgjNayp0_vlKXDqvWEfsI4aWFqD9QKXuLnjEK-jOEKHMiHzyiq") },
    { value: 'npc', title: sxT("CGSpb7hR-B223qPq"), sub: sxT("sFb3brDiXnHETgNjXzDfUwh1QVefczrxjBm") },
]);
export const targetShort = modes => (isNpcMode(modes) ? sxT("Sp7Jo7hR-B223qPq") : isCharMode(modes) ? sxT("GwYKTUFS6qvQuh-zPVG") : sxT("MSOE3poV95m"));
export function openTargetPicker(onDone) {
    const { modes } = getSettings();
    openSheet(sxT("BBKOKjO8"), close => {
        const finish = () => { close(); onDone?.(); };
        const counts = NPC_COUNTS.map(count => h('button', { type: 'button', text: ("" + String(count) + sxT("v_uaP4")) }));
        const paintCounts = () => counts.forEach((button, index) => button.setAttribute('aria-pressed', String(normalizeNpcCount(modes.npcCount) === NPC_COUNTS[index])));
        counts.forEach((button, index) => button.addEventListener('click', () => { modes.npcCount = NPC_COUNTS[index]; saveSettings(); paintCounts(); notifyTarget(); }));
        paintCounts();
        const done = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("hHkkP4"), on: { click: finish } });
        const many = h('div', { class: 'sx-gd-own' }, h('p', { class: 'sx-note', text: sxT("S4aoRShSBdI0uy") }), h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("S4aoRShSBdI0uy") } }, counts), done);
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
