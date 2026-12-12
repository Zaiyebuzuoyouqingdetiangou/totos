import { sxT } from "../textTable.js?v=0.36.0";
import { h, icon } from "../shared/dom.js?v=0.36.0";
import { refreshPersonaList } from "../host/personaAdmin.js?v=0.36.0";
import { compareGroups, viewBy, setViewBy, UNGROUPED_LABEL, UNTAGGED_LABEL } from "./groups.js?v=0.36.0";
import { activeGroup, setActiveGroup } from "./nativeFilter.js?v=0.36.0";
const WORDS = { card: sxT("sGxc4w"), tag: sxT("ezSAmod-") };
export function createGroupPicker() {
    const button = h('button', { type: 'button', class: 'sx-native sx-native-groups', attrs: { 'aria-expanded': 'false', 'aria-haspopup': 'listbox' } });
    const menu = h('div', { class: 'sx-native sx-native-menu', hidden: true, attrs: { role: 'listbox', 'aria-label': sxT("HYfi8gR9s6y") } });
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
    function modes(by) {
        return h('div', { class: 'sx-native-seg', attrs: { role: 'group', 'aria-label': sxT("PpJ9n1JkJAQ") } }, Object.entries(WORDS).map(([key, text]) => {
            const node = h('button', { type: 'button', text, attrs: { 'aria-pressed': String(key === by) } });
            node.addEventListener('click', () => {
                if (key === viewBy())
                    return;
                setViewBy(key);
                setActiveGroup(null);
                refreshPersonaList();
            });
            return node;
        }));
    }
    return {
        button,
        menu,
        paint(sizes, total, other) {
            const by = viewBy();
            const none = by === 'tag' ? UNTAGGED_LABEL : UNGROUPED_LABEL;
            const names = [...sizes.keys()].sort(compareGroups);
            button.hidden = names.length < 2 && !other;
            if (button.hidden)
                setOpen(false);
            const current = activeGroup();
            const label = current === null ? sxT("uZJLyI") : current || none;
            const count = current === null ? total : sizes.get(current) || 0;
            button.replaceChildren(h('span', { class: 'sx-native-groups-text', text: ("" + String(WORDS[by]) + sxT("sE7") + String(label)) }), h('small', { text: String(count) }), icon('down', 16));
            button.setAttribute('aria-label', ("" + String(WORDS[by]) + sxT("sE7") + String(label) + sxT("X67") + String(count) + sxT("v_uaP4")));
            menu.replaceChildren(modes(by), option(sxT("uZJLyI"), total, null), ...names.map(name => option(name || none, sizes.get(name), name)));
        },
        hide() {
            button.hidden = true;
            setOpen(false);
        },
        remove() {
            button.remove();
            menu.remove();
        },
    };
}
