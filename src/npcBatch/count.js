import { sxT } from "../textTable.js?v=0.58.1";
import { h } from "../shared/dom.js?v=0.58.1";
import { saveSettings } from "../settings.js?v=0.58.1";
import { NPC_COUNTS, NPC_COUNT_RANGE, normalizeNpcCount } from "../prompt/core/lib/npcFormat.js?v=0.58.1";
export const isSolo = modes => normalizeNpcCount(modes?.npcCount) === 1;
export function countPicker(modes, onChange, { unit = '', small = false, label = sxT("UZiaP4") } = {}) {
    const { min, max } = NPC_COUNT_RANGE;
    const count = () => normalizeNpcCount(modes.npcCount);
    const isOwn = () => !!modes.npcOwn || !NPC_COUNTS.includes(count());
    const presets = NPC_COUNTS.map(value => h('button', { type: 'button', text: `${value}${unit}` }));
    const custom = h('button', { type: 'button', text: sxT("o1Kppv_A") });
    const input = h('input', {
        type: 'number', class: 'sx-field sx-num',
        attrs: { inputmode: 'numeric', min: String(min), max: String(max), step: '1', 'aria-label': (sxT("MSO7drOki3U") + String(min) + sxT("lE7") + String(max) + sxT("Tz7")) },
    });
    const own = h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: (sxT("MSO7drOki3U") + String(min) + sxT("lE7") + String(max) + sxT("Tz7")) }), input);
    function paint() {
        presets.forEach((button, index) => button.setAttribute('aria-pressed', String(!isOwn() && count() === NPC_COUNTS[index])));
        custom.setAttribute('aria-pressed', String(isOwn()));
        own.hidden = !isOwn();
        input.value = String(count());
    }
    const set = (value, on) => { modes.npcCount = value; modes.npcOwn = on; saveSettings(); paint(); onChange(); };
    presets.forEach((button, index) => button.addEventListener('click', () => set(NPC_COUNTS[index], false)));
    custom.addEventListener('click', () => { if (!isOwn())
        set(count(), true); });
    input.addEventListener('change', () => {
        const wanted = Math.floor(Number(input.value));
        set(input.value.trim() && Number.isFinite(wanted) ? Math.min(max, Math.max(min, wanted)) : count(), true);
    });
    paint();
    return { seg: h('div', { class: small ? 'sx-seg sx-seg-small' : 'sx-seg', attrs: { role: 'group', 'aria-label': label } }, presets, custom), own };
}
