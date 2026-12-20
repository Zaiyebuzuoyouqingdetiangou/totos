import { sxT } from "../textTable.js?v=0.52.1";
import { h, icon } from "../shared/dom.js?v=0.52.1";
import { TOOLS, askTool } from "./tools.js?v=0.52.1";
export function toolsRow(failed, onAsk) {
    const chip = h('button', { type: 'button', class: 'sx-as-chip sx-chat-tools', attrs: { 'aria-expanded': 'false', 'aria-label': (sxT("pKCqFFHDHuIL2I") + String(TOOLS.map(item => item.name).join(sxT("4qk")))) } });
    const grid = h('div', { class: 'sx-chat-toolgrid', hidden: true });
    let open = false;
    const set = value => {
        open = value;
        grid.hidden = !open;
        chip.setAttribute('aria-expanded', String(open));
        chip.replaceChildren(sxT("si0LfpFHrc7"), icon(open ? 'up' : 'down', 14));
    };
    chip.addEventListener('click', () => set(!open));
    grid.append(...TOOLS.map(info => {
        const button = h('button', { type: 'button', class: 'sx-btn sx-chat-tool' }, h('b', { text: info.name }), h('small', { text: info.note }));
        button.addEventListener('click', () => { set(false); if (info.ask)
            onAsk(info);
        else
            askTool(info.tool).catch(failed); });
        return button;
    }));
    set(false);
    return {
        chip,
        grid,
        paint(busy) { for (const button of grid.querySelectorAll('button'))
            button.disabled = busy; chip.disabled = busy; if (busy && open)
            set(false); },
        run: (tool, ask) => askTool(tool, ask).catch(failed),
    };
}
export const choiceLine = item => (item.choice ? h('p', { class: 'sx-chat-choice', text: item.choice }) : null);
export function keysView(item) {
    const list = words => h('span', { class: 'sx-chat-keys', text: words.length ? words.join(sxT("4qk")) : sxT("PIGrRl6OijU") });
    return [
        h('p', { class: 'sx-chat-where', text: (sxT("4xhB5XGnDnR4uLVzxlG") + String(item.where || sxT("F5A71XBi"))) }),
        h('div', { class: 'sx-chat-keybox' }, h('div', null, h('small', { text: sxT("MYxhzw") }), list(item.keys.before)), h('div', null, h('small', { text: sxT("NGNdv4") }), list(item.keys.after)), item.keys.why ? h('p', { class: 'sx-as-meta', text: item.keys.why }) : null),
    ];
}
