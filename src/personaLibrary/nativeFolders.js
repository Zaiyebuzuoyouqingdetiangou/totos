import { sxT } from "../textTable.js?v=0.38.0";
import { h, icon } from "../shared/dom.js?v=0.38.0";
import { refreshPersonaList, personaAvatarUrl } from "../host/personaAdmin.js?v=0.38.0";
import { compareGroups, viewBy, setViewBy, currentCardName, UNGROUPED_LABEL, UNTAGGED_LABEL } from "./groups.js?v=0.38.0";
import { activeGroup, setActiveGroup } from "./nativeFilter.js?v=0.38.0";
const WORDS = { card: sxT("sGxc4w"), tag: sxT("ezSAmod-") };
const FACES = 3;
const noneLabel = () => (viewBy() === 'tag' ? UNTAGGED_LABEL : UNGROUPED_LABEL);
export function createFolders(repaint) {
    const back = h('button', { type: 'button', class: 'sx-native sx-native-back', hidden: true });
    const list = h('div', { class: 'sx-native sx-native-folders', hidden: true });
    const redraw = () => refreshPersonaList().then(repaint, repaint);
    const open = name => { setActiveGroup(name); redraw(); };
    back.addEventListener('click', () => open(null));
    function modes(by) {
        return h('div', { class: 'sx-native-seg', attrs: { role: 'group', 'aria-label': sxT("PpJ9n1JkJAQ") } }, Object.entries(WORDS).map(([key, text]) => {
            const node = h('button', { type: 'button', text, attrs: { 'aria-pressed': String(key === by) } });
            node.addEventListener('click', () => {
                if (key === viewBy())
                    return;
                setViewBy(key);
                setActiveGroup(null);
                redraw();
            });
            return node;
        }));
    }
    function row(name, ids, mine) {
        const faces = h('span', { class: 'sx-native-faces', attrs: { 'aria-hidden': 'true' } }, ids.slice(0, FACES).map(id => h('img', { src: personaAvatarUrl(id), alt: '', loading: 'lazy', decoding: 'async' })));
        const label = name || noneLabel();
        const node = h('button', { type: 'button', class: `sx-native-folder${mine ? ' sx-native-folder-mine' : ''}${name ? '' : ' sx-native-folder-none'}`, attrs: { 'aria-label': ("" + String(label) + sxT("X67") + String(ids.length) + sxT("z-LBnUOkVTf")) } }, faces, h('span', { class: 'sx-native-folder-name', text: label }), h('small', { text: String(ids.length) }), icon('right', 16));
        node.addEventListener('click', () => open(name));
        return node;
    }
    return {
        back,
        list,
        paint({ state, groups, other }) {
            list.hidden = state !== 'folders';
            back.hidden = state !== 'inside';
            if (state === 'inside') {
                const name = activeGroup();
                const count = groups.get(name)?.length || 0;
                back.replaceChildren(icon('back', 16), h('span', { text: sxT("uZJLyI") }), h('b', { text: name || noneLabel() }), h('small', { text: String(count) }));
                back.setAttribute('aria-label', (sxT("HC4CiSl-OARxi0tFJ2COMtz02LsM_4") + String(name || noneLabel()) + sxT("PFu2Hw") + String(count) + sxT("IhDWEjyH")));
            }
            if (state !== 'folders')
                return;
            const here = viewBy() === 'tag' ? '' : currentCardName();
            const names = [...groups.keys()].sort((a, b) => (here && a === here ? -1 : here && b === here ? 1 : compareGroups(a, b)));
            const rows = h('div', { class: 'sx-native-folder-list', attrs: { role: 'list' } }, names.map(name => row(name, groups.get(name), !!here && name === here)));
            if (other)
                list.replaceChildren(modes(viewBy()), rows);
            else
                list.replaceChildren(rows);
        },
        remove() {
            back.remove();
            list.remove();
        },
    };
}
