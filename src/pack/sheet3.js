import { sxT } from "../textTable.js?v=0.82.0";
import { L as h } from "./idle.js?v=0.82.0";
import { o as openSheet } from "./panel.js?v=0.82.0";
import { L as LOOKS, B as resolvedTheme, D as setLookChoice, T as THEME_CHOICES, E as setThemeChoice, F as lookChoice, G as themeChoice, I as hostTheme } from "./ball.js?v=0.82.0";
import "./boot.js?v=0.82.0";
import "./chat.js?v=0.82.0";
function openLookSheet(onChange) {
    return openSheet(sxT("yEkaQo6L"), () => {
        const looks = LOOKS.map(([key, name]) => {
            const pic = h('span', { class: 'sx-root sx-hue-pic', dataset: { sxSample: '1', sxTheme: resolvedTheme(), ...(key === 'jin' ? {} : { sxLook: key }) }, attrs: { 'aria-hidden': 'true' } }, h('i', { class: 'sx-hue-bar' }), h('i', { class: 'sx-hue-card' }), h('i', { class: 'sx-hue-btn' }));
            return { key, node: h('button', { type: 'button', class: 'sx-hue', attrs: { role: 'radio' }, on: { click: () => { setLookChoice(key); paint(); } } }, pic, h('b', { text: name })) };
        });
        const themes = THEME_CHOICES.map(([key, name]) => ({ key, node: h('button', { type: 'button', text: name, on: { click: () => { setThemeChoice(key); paint(); } } }) }));
        const note = h('p', { class: 'sx-note sx-hue-note' });
        function paint(first) {
            for (const { key, node } of looks)
                node.setAttribute('aria-checked', String(key === lookChoice()));
            for (const { key, node } of themes)
                node.setAttribute('aria-pressed', String(key === themeChoice()));
            note.textContent = themeChoice() === 'host' ? (sxT("Lhkm7HnuUt-hzbSuloFRkvWEfsRVhUnBu932mS2AvzB7qfhBT4-Ara_n") + String(hostTheme() === 'light' ? sxT("bGHvm4") : sxT("kGHvm4")) + sxT("4Kk")) : (sxT("rEl3OtJiEbH6rOTjNI-oMtz6eijTOsTD0F8") + String(themeChoice() === 'light' ? sxT("bGHvm4") : sxT("kGHvm4")) + sxT("4Kk"));
            if (first !== true)
                onChange?.();
        }
        paint(true);
        return [
            h('div', { class: 'sx-hues', attrs: { role: 'radiogroup', 'aria-label': sxT("o_0QEyNz") } }, looks.map(item => item.node)),
            h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("kGHZAy") } }, themes.map(item => item.node)),
            note,
        ];
    }, { className: 'sx-hue-sheet' });
}
export { openLookSheet };
