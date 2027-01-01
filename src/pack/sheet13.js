import { sxT } from "../textTable.js?v=0.82.0";
import { L as h } from "./idle.js?v=0.82.0";
import { o as openSheet } from "./panel.js?v=0.82.0";
import { m as restoreDraft } from "./boot.js?v=0.82.0";
import { Y as BACK_CHOICES, Z as setBack, _ as sightBack, $ as BACK_MAX, a0 as isOwnBack, a1 as tagRows, a2 as hideTag, a3 as cleanTag, a4 as sightSay } from "./ball.js?v=0.82.0";
import "./chat.js?v=0.82.0";
const label = back => (back ? String(back) : sxT("Pe0jtw"));
function backPart(onChange) {
    const presets = BACK_CHOICES.map(value => h('button', { type: 'button', text: label(value), on: { click: () => { setBack(value); paint(); } } }));
    const custom = h('button', { type: 'button', text: sxT("o1Kppv_A"), on: { click: () => { setBack(sightBack() || 12, true); paint(); } } });
    const input = h('input', { type: 'number', class: 'sx-field sx-num', attrs: { inputmode: 'numeric', min: '1', max: String(BACK_MAX), step: '1', 'aria-label': (sxT("zeh2VtLTcAD8k41wjXWgWy") + String(BACK_MAX) + sxT("Tz7")) } });
    const own = h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: (sxT("BXxp_IfH6gOGRd-zvka") + String(BACK_MAX) + sxT("Tz7")) }), input);
    input.addEventListener('change', () => { const wanted = Math.floor(Number(input.value)); setBack(input.value.trim() && Number.isFinite(wanted) ? Math.max(1, wanted) : sightBack(), true); paint(); });
    function paint() {
        presets.forEach((button, index) => button.setAttribute('aria-pressed', String(!isOwnBack() && sightBack() === BACK_CHOICES[index])));
        custom.setAttribute('aria-pressed', String(isOwnBack()));
        own.hidden = !isOwnBack();
        input.value = String(sightBack());
        onChange();
    }
    return { nodes: [h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("v2wG7MHjEmQqPHDceqG") } }, presets, custom), own], paint };
}
function tagPart(onChange) {
    const added = [];
    const list = h('div', { class: 'sx-sight-list' });
    const input = h('input', { type: 'text', class: 'sx-field', placeholder: sxT("tfbU8I7-XwOoU3JGwk_XeRqk0P2Wg4"), maxLength: 42, attrs: { 'aria-label': sxT("nFlDy3W4"), autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false' } });
    const add = h('button', { type: 'button', class: 'sx-btn', text: sxT("fZLmP4") });
    const note = h('p', { class: 'sx-sight-sub', hidden: true, attrs: { role: 'status' } });
    const say = text => { note.textContent = text; note.hidden = !text; };
    function paint() {
        list.replaceChildren(...tagRows(added).map(row => {
            const box = h('input', { type: 'checkbox', checked: row.on });
            box.addEventListener('change', () => {
                if (!hideTag(row.name, box.checked)) {
                    box.checked = !box.checked;
                    say(sxT("N0g0EDP5aFhEsbWuEHG2f7e6Pns7BgLo"));
                    return;
                }
                say(box.checked && row.body ? sxT("9K8xlJiShf6eVxIVcwSp2j4HrwFbsnJCwzETllZXbna") : '');
                if (!added.includes(row.name))
                    added.push(row.name);
                onChange();
            });
            return h('div', { class: 'sx-check' }, h('label', null, box, h('span', { text: row.name })), h('small', { text: row.body ? sxT("W2TmWxzaUu-2Jy") : row.count ? ("" + String(row.count) + sxT("v_uSTy")) : sxT("1VnGuzEiiUC"), dataset: row.body ? { body: 'true' } : {} }));
        }));
    }
    function submit() {
        const name = cleanTag(input.value);
        if (!name) {
            say(input.value.trim() ? sxT("O2hsVw8vpHvB9SbKu1V5NWI26-vO5oAnBzQh0yzc8rk6nid_Auo-FtcaC4QpSqkGC9J7OTP0") : sxT("BnrJJDstMtc-yrXK"));
            input.focus();
            return;
        }
        if (!hideTag(name, true)) {
            say(sxT("N0g0EDP5aFhEsbWuEHG2f7e6Pns7BgLo"));
            return;
        }
        added.push(name);
        input.value = '';
        say('');
        paint();
        onChange();
    }
    add.addEventListener('click', submit);
    input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.isComposing && event.keyCode !== 229) {
            event.preventDefault();
            submit();
        }
    });
    return { nodes: [list, h('div', { class: 'sx-sight-add' }, input, add), note], paint };
}
async function openSightSheet() {
    await restoreDraft();
    openSheet(sxT("pKCqFH-6JXtWoI"), () => {
        const where = h('span');
        const size = h('span');
        let turn = 0;
        async function paintNow() {
            const mine = ++turn;
            const now = await sightSay().catch(() => ({ where: sxT("0x5x5FfG1nKNzpqzOTv"), size: '' }));
            if (mine !== turn)
                return;
            where.textContent = now.where;
            size.textContent = now.size;
        }
        const back = backPart(paintNow);
        const tags = tagPart(paintNow);
        back.paint();
        tags.paint();
        return [
            h('h4', { class: 'sx-sight-title', text: sxT("v2wG7MHjEmQqPHDceqG") }), ...back.nodes,
            h('p', { class: 'sx-sight-now', attrs: { role: 'status' } }, where, size),
            h('h4', { class: 'sx-sight-title', text: sxT("zOVKTpQMPsx9XED37y7") }),
            h('p', { class: 'sx-sight-sub', text: sxT("z3aXVNj8ChlS1Mlfu80xfufesT_LglUxDvLd85dteeNbpl4VQ083PtENkNCy65T2mKw") }), ...tags.nodes,
        ];
    });
}
export { openSightSheet };
