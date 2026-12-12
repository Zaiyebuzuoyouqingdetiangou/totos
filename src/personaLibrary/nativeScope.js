import { sxT } from "../textTable.js?v=0.39.0";
import { h } from "../shared/dom.js?v=0.39.0";
import { getContext } from "../host/context.js?v=0.39.0";
import { refreshPersonaList } from "../host/personaAdmin.js?v=0.39.0";
import { currentCardName } from "./groups.js?v=0.39.0";
import { scopeNow, setScope, setActiveGroup } from "./nativeFilter.js?v=0.39.0";
export function createScopeSwitch(repaint) {
    const card = h('button', { type: 'button' });
    const all = h('button', { type: 'button' });
    const node = h('div', { class: 'sx-native sx-native-seg sx-native-scope', hidden: true, attrs: { role: 'group', 'aria-label': sxT("5KgJdNx38Au2-I") } }, card, all);
    const go = value => {
        if (scopeNow() === value)
            return;
        setScope(value);
        setActiveGroup(null);
        refreshPersonaList().then(repaint, repaint);
    };
    card.addEventListener('click', () => go('card'));
    all.addEventListener('click', () => go('all'));
    let visible = false;
    let stale = false;
    let last = currentCardName();
    const reset = () => {
        if (!stale && scopeNow() === 'card')
            return;
        stale = false;
        setScope('card');
        setActiveGroup(null);
        refreshPersonaList().then(repaint, repaint);
    };
    const onChat = () => {
        const now = currentCardName();
        if (now === last)
            return;
        last = now;
        stale = true;
        if (visible)
            reset();
    };
    const ctx = getContext();
    const chatChanged = ctx?.eventTypes?.CHAT_CHANGED;
    if (chatChanged)
        try {
            ctx.eventSource?.on?.(chatChanged, onChat);
        }
        catch { }
    const page = document.getElementById('PersonaManagement') || document.getElementById('persona-management-block');
    const watcher = page && typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
        const now = entries.some(entry => entry.isIntersecting);
        if (now && !visible)
            reset();
        visible = now;
    }) : null;
    watcher?.observe(page);
    return {
        node,
        paint({ mine, total, shown }) {
            node.hidden = !shown;
            const scoped = scopeNow() === 'card';
            card.textContent = (sxT("1Ve7FRE3we4") + String(mine));
            all.textContent = (sxT("2uKINlla") + String(total));
            card.setAttribute('aria-pressed', String(scoped));
            all.setAttribute('aria-pressed', String(!scoped));
        },
        stop() {
            watcher?.disconnect();
            if (chatChanged)
                try {
                    ctx.eventSource?.removeListener?.(chatChanged, onChat);
                }
                catch { }
            node.remove();
        },
    };
}
