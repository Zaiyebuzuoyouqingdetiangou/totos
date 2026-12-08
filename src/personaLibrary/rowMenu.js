import { sxT } from "../textTable.js?v=0.15.0";
import { h } from "../shared/dom.js?v=0.15.0";
import { openSheet } from "../panel/sheet.js?v=0.15.0";
import { tapTwice } from "../shared/tapTwice.js?v=0.15.0";
import { errorText } from "../shared/text.js?v=0.15.0";
import { setPersonaTitle, deletePersona, refreshPersonaList } from "../host/personaAdmin.js?v=0.15.0";
import { assignGroup, forgetPersona, resolveGroup, readFacts, UNGROUPED, UNGROUPED_LABEL } from "./groups.js?v=0.15.0";
export function openRowMenu(persona, { groupNames, cardName, inUse, onDone, api }) {
    const name = persona.name || sxT("WEHjZbW4");
    openSheet(name, close => {
        const before = resolveGroup(persona, readFacts());
        let chosen = before;
        const title = h('input', { class: 'sx-field', id: 'sx-lib-title', value: persona.title || '', maxLength: 60, placeholder: sxT("oNogSjA2YbIiREAn9TL6_icb") });
        const fresh = h('input', { class: 'sx-field', maxLength: 40, placeholder: sxT("Jcwndbx-HTJKDDtZooYuRJz0SjAk9y"), attrs: { 'aria-label': sxT("yelsJNNc6nH-y4Li") } });
        const names = [...new Set([cardName, ...groupNames].filter(Boolean))];
        const picks = [...names, UNGROUPED].map(value => {
            const button = h('button', { type: 'button', class: 'sx-lib-chip', text: value || UNGROUPED_LABEL });
            button.addEventListener('click', () => { chosen = value; fresh.value = ''; mark(); });
            return { value, button };
        });
        function mark() {
            for (const { value, button } of picks)
                button.setAttribute('aria-pressed', String(!fresh.value.trim() && value === chosen));
        }
        fresh.addEventListener('input', mark);
        mark();
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("1eM0Tw") });
        save.addEventListener('click', async () => {
            save.disabled = true;
            try {
                const group = fresh.value.trim() || chosen;
                const changedTitle = title.value.trim() !== (persona.title || '');
                if (changedTitle)
                    await setPersonaTitle(persona.id, title.value);
                if (group !== before)
                    assignGroup(persona.id, group);
                if (changedTitle || group !== before)
                    await refreshPersonaList();
                close();
                onDone(changedTitle || group !== before ? (sxT("XOk") + String(name) + sxT("pl-qfuY9IdQBqw")) : '');
            }
            catch (error) {
                note.textContent = errorText(error);
                save.disabled = false;
            }
        });
        const remove = h('button', { type: 'button', class: 'sx-btn', text: sxT("anN9GYEdDNt8DdKN"), disabled: inUse });
        remove.addEventListener('click', async () => {
            if (!tapTwice(remove, sxT("xHeCy93X7LruTdejvxR1vkfK")))
                return;
            remove.disabled = true;
            try {
                await deletePersona(persona.id);
                forgetPersona(persona.id);
                await refreshPersonaList();
                close();
                onDone((sxT("pNW7dKeIhn4") + String(name) + sxT("PFuU8I")));
            }
            catch (error) {
                note.textContent = errorText(error);
                remove.disabled = false;
            }
        });
        const helper = (text, load) => {
            const button = h('button', { type: 'button', class: 'sx-btn', text });
            button.addEventListener('click', async () => {
                button.disabled = true;
                try {
                    const open = await load();
                    close();
                    open(persona, { onDone, api });
                }
                catch (error) {
                    note.textContent = errorText(error);
                    button.disabled = false;
                }
            });
            return button;
        };
        const helpers = h('div', { class: 'sx-lib-help' }, helper(sxT("KTUX-RxplfEFJI"), async () => (await import("../personaTools/moveSheet.js?v=0.15.0")).openMoveSheet), helper(sxT("zJ7bV4"), async () => (await import("../personaTools/slimSheet.js?v=0.15.0")).openSlimSheet), helper(sxT("2PeadKE3iBk"), async () => (await import("./linkSheet.js?v=0.15.0")).openLinkSheet));
        return [
            h('label', { class: 'sx-label', htmlFor: 'sx-lib-title', text: sxT("rYpLAI") }), title,
            h('span', { class: 'sx-label', text: sxT("rhbSY4") }),
            h('div', { class: 'sx-lib-picks', attrs: { role: 'group', 'aria-label': sxT("rhbSY4") } }, picks.map(pick => pick.button)), fresh,
            note, save,
            h('span', { class: 'sx-label', text: sxT("wC4Uf4VKEBcbiI") }), helpers,
            remove,
            inUse ? h('p', { class: 'sx-note', text: sxT("j8uSc_89cHoCqcfL6rgslNUWm2ShDTxwlTpNS7cI1cKVa2kG") }) : null,
        ];
    });
}
