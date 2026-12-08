import { sxT } from "../textTable.js?v=0.14.0";
import { h, icon } from "../shared/dom.js?v=0.14.0";
import { refreshPersonaList } from "../host/personaAdmin.js?v=0.14.0";
import { compareGroups, UNGROUPED_LABEL } from "./groups.js?v=0.14.0";
import { activeGroup, setActiveGroup } from "./nativeFilter.js?v=0.14.0";
export function createGroupPicker() {
    const button = h('button', { type: 'button', class: 'sx-native sx-native-groups', attrs: { 'aria-expanded': 'false', 'aria-haspopup': 'listbox' } });
    const menu = h('div', { class: 'sx-native sx-native-menu', hidden: true, attrs: { role: 'listbox', 'aria-label': sxT("HYfi8gR9nFk") } });
    let open = false;
    const setOpen = next => {
        open = next;
        menu.hidden = !next;
        button.setAttribute('aria-expanded', String(next));
    };
    button.addEventListener('click', () => {
        setOpen(!open);
        if (open)
            menu.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
    });
    menu.addEventListener('keydown', event => { if (event.key === 'Escape') {
        setOpen(false);
        button.focus();
    } });
    function option(label, count, value) {
        const node = h('button', { type: 'button', class: 'sx-native-option', attrs: { role: 'option', 'aria-selected': String(activeGroup() === value) } }, h('span', { text: label }), h('small', { text: String(count) }));
        node.addEventListener('click', () => {
            setOpen(false);
            if (activeGroup() === value)
                return;
            setActiveGroup(value);
            refreshPersonaList();
        });
        return node;
    }
    return {
        button,
        menu,
        paint(sizes, total) {
            const names = [...sizes.keys()].sort(compareGroups);
            button.hidden = names.length < 2;
            if (button.hidden)
                setOpen(false);
            const current = activeGroup();
            const label = current === null ? sxT("uZJLyI") : current || UNGROUPED_LABEL;
            const count = current === null ? total : sizes.get(current) || 0;
            button.replaceChildren(h('span', { class: 'sx-native-groups-text', text: (sxT("n_EvKmUH") + String(label)) }), h('small', { text: String(count) }), icon('down', 16));
            button.setAttribute('aria-label', (sxT("n_EvKmUH") + String(label) + sxT("X67") + String(count) + sxT("v_uaP4")));
            menu.replaceChildren(option(sxT("uZJLyI"), total, null), ...names.map(name => option(name || UNGROUPED_LABEL, sizes.get(name), name)));
        },
        remove() {
            button.remove();
            menu.remove();
        },
    };
}
