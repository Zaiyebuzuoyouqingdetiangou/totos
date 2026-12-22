import { sxT } from "../textTable.js?v=0.58.0";
import { h, icon } from "../shared/dom.js?v=0.58.0";
import { errorText } from "../shared/text.js?v=0.58.0";
import { loreCandidates, loreText, pickLorePerson } from "../avatar/lore.js?v=0.58.0";
import { guessGender, fitsToPlay } from "./person.js?v=0.58.0";
const NOT_FIT = sxT("9K8L6a_ch6woc7YSuIZQK0Ag7GvSzSJ4XCvEC_1Wbna");
const inside = who => (who.name && who.name !== who.title ? who.name : '');
const SEX = { female: sxT("CgC"), male: sxT("z3f") };
export async function playInput(who) {
    if (!who?.uid)
        throw new Error(sxT("WZGmma3Xs9xxcviDU4XnY_Dl"));
    const name = String(who.name || '').trim();
    if (!name)
        throw new Error(sxT("BUujivcyYurA_3JGExZKez6uH90F_4"));
    const text = await loreText(who);
    if (!fitsToPlay(text, inside({ ...who, name })))
        throw new Error(NOT_FIT);
    return { name, text, book: who.book, title: who.title, gender: guessGender(text, inside({ ...who, name })) };
}
function excerpt(text, sex) {
    const flat = text.replace(/[*#>`]+/g, '').replace(/\s*\n\s*/g, ' ').trim();
    const head = flat.length > 90 ? `${flat.slice(0, 90)}…` : flat;
    return sex && !new RegExp(sxT("AcF-hhMYrvzkL1hZmnArXdDWRAltv-I02ev"), "i").test(head) ? `${sex} · ${head}` : head;
}
export function whoPicker({ who, onChange }) {
    let now = who?.uid ? { ...who } : null;
    const label = h('b');
    const from = h('small');
    const open = h('button', { type: 'button', class: 'sx-own-pick sx-play-pick', attrs: { 'aria-label': sxT("fzSCj3O8") } }, h('span', null, label, from), icon('right', 18));
    const name = h('input', { class: 'sx-field', maxLength: 40, attrs: { 'aria-label': sxT("d6GUs0UvHbDYNReXtxw") } });
    const said = h('p', { class: 'sx-play-said' });
    const hint = h('small', { class: 'sx-op-follow', text: sxT("Ej0WciDnAdYypzWCsU4fZue8G_GB4wIjcBEZ4Ci_MZbNEGvSqrEzvZwd3rI") });
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
    const more = h('div', { class: 'sx-stack' }, h('label', { class: 'sx-play-name' }, h('span', { text: sxT("PHAnTw") }), name), said, hint);
    let turn = 0;
    async function paint() {
        label.textContent = now ? now.title : sxT("Xia154bkb9ouJvBS6XRpYjln");
        from.textContent = now ? now.book : '';
        more.hidden = !now;
        note.textContent = '';
        if (!now)
            return;
        if (document.activeElement !== name)
            name.value = now.name;
        const mine = ++turn;
        try {
            const text = await loreText(now);
            if (mine !== turn)
                return;
            said.textContent = excerpt(text, SEX[guessGender(text, inside(now))]);
            if (!fitsToPlay(text, inside(now)))
                note.textContent = NOT_FIT;
        }
        catch (error) {
            if (mine === turn) {
                said.textContent = '';
                note.textContent = errorText(error);
            }
        }
    }
    open.addEventListener('click', async () => {
        open.disabled = true;
        note.textContent = '';
        try {
            const found = await loreCandidates(content => fitsToPlay(content));
            const list = found.list.filter(item => !item.card);
            if (!list.length)
                throw new Error(found.available ? sxT("yKO98NL8EZaYrOoBmzjfg1ZBUJQM826Gftv") : found.reason);
            pickLorePerson({ list, current: now, onPick(item) {
                    now = { book: item.book, uid: item.uid, title: item.name, name: item.name };
                    name.value = item.name;
                    onChange({ ...now });
                    paint();
                } });
        }
        catch (error) {
            note.textContent = errorText(error);
        }
        open.disabled = false;
    });
    name.addEventListener('input', () => { if (!now)
        return; now.name = name.value.trim(); onChange({ ...now }); });
    name.addEventListener('change', paint);
    paint();
    return h('div', { class: 'sx-stack sx-play' }, open, note, more);
}
