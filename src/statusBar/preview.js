import { h } from "../shared/dom.js?v=0.58.1";
import { assembleLook } from "./template.js?v=0.58.1";
import { applyStatus } from "./render.js?v=0.58.1";
import { sampleBlock } from "./sample.js?v=0.58.1";
import { sxNav } from "./start.js?v=0.58.1";
export function frameCss() {
    const room = document.querySelector('#chat .mes .mes_text')?.clientWidth || 0;
    return `:host{display:block}.msg{font:14px/1.6 -apple-system,"PingFang SC","Noto Sans SC",sans-serif;padding:2px 0;margin:0 auto${room > 200 ? `;max-width:${Math.round(room)}px` : ''}}`;
}
const CODE = 'look';
export function renderPreview({ plan, draw, look, night, avatar = '', page = 1, onPick, onTod, onPage }) {
    const host = h('div', { class: 'sx-st-preview' });
    const names = plan.looks.map(item => item.name);
    const replace = assembleLook(draw, { code: CODE, look, open: true, tod: night ? 'night' : 'day', names, avatar });
    const html = applyStatus(sampleBlock(plan, CODE, { night }), { code: CODE, plan, replace }).trim();
    const root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    root.innerHTML = `<style>${frameCss()}</style><div class="msg">${html}</div>`;
    root.addEventListener('click', event => {
        const target = event.target instanceof Element ? event.target : null;
        if (target?.closest('[data-sxtod]')) {
            event.preventDefault();
            onTod?.();
            return;
        }
        const dot = target?.closest('[data-sxlook]');
        if (!dot) {
            if (sxNav(target))
                onPage?.(Number(root.querySelector('[data-sxto][data-sxon]')?.getAttribute('data-sxto')) || 1);
            return;
        }
        event.preventDefault();
        onPick?.(Number(dot.getAttribute('data-sxlook')));
    });
    const tab = page > 1 ? root.querySelector(`[data-sxto="${page}"]`) : null;
    if (tab)
        sxNav(tab);
    return host;
}
