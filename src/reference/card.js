import { sxT } from "../textTable.js?v=0.58.2";
import { h, icon, replace } from "../shared/dom.js?v=0.58.2";
import { getSettings, saveSettings } from "../settings.js?v=0.58.2";
import { readCurrentReferences } from "./currentCard.js?v=0.58.2";
import { renderOpeningRow } from "../opening/panelRow.js?v=0.58.2";
import { renderPlayRow } from "../playAs/panelRow.js?v=0.58.2";
import { isCharMode, isNpcMode } from "../charCard/target.js?v=0.58.2";
export function renderReferenceCard(onLoaded) {
    const settings = getSettings();
    const card = h('div', { class: 'sx-card' });
    let alive = true;
    const mine = h('div', { style: { display: 'contents' } });
    const retarget = () => { mine.hidden = isCharMode(settings.modes) || isNpcMode(settings.modes); };
    async function paint() {
        const info = await readCurrentReferences();
        if (!alive)
            return;
        onLoaded(info);
        if (!info.available) {
            card.replaceChildren(h('div', { class: 'sx-ref' }, h('span', { class: 'sx-ref-avatar', text: sxT("mSC"), attrs: { 'aria-hidden': 'true' } }), h('span', { class: 'sx-ref-text' }, h('span', { text: sxT("ftAXFML_-ZkyPoqX") }), h('small', { text: info.reason }))));
            return;
        }
        const on = settings.reference.enabled;
        const toggle = h('input', { type: 'checkbox', checked: on, attrs: { 'aria-label': sxT("ftAXFML_-ZkyPoqX") } });
        toggle.addEventListener('change', () => { settings.reference.enabled = toggle.checked; saveSettings(); paint(); });
        const usedBooks = info.books.filter(book => book.used).length;
        const summary = info.books.length ? (sxT("72LdvGh9nHtlcZSLg6AT8mK0taf") + String(usedBooks) + sxT("v_uozw")) : sxT("C1xSB1oP");
        replace(card, h('label', { class: 'sx-ref' }, h('span', { class: 'sx-ref-avatar', text: info.charName.slice(0, 1) || sxT("mSC"), attrs: { 'aria-hidden': 'true' } }), h('span', { class: 'sx-ref-text' }, h('span', { text: sxT("ftAXFML_-ZkyPoqX") }), h('small', { text: on ? `${info.charName} · ${summary}` : info.charName })), h('span', { class: 'sx-switch' }, toggle, h('span'))), on && info.books.map(book => {
            const box = h('input', { type: 'checkbox', checked: book.used });
            box.addEventListener('change', () => {
                const skipped = new Set(settings.reference.skippedBooks);
                if (box.checked)
                    skipped.delete(book.name);
                else
                    skipped.add(book.name);
                settings.reference.skippedBooks = [...skipped];
                saveSettings();
                paint();
            });
            const pick = h('button', { type: 'button', class: 'sx-check-more', disabled: !book.used || !book.count, attrs: { 'aria-label': ("" + String(book.name) + sxT("Qeypr0H1vaV9XZdeIyy")) } }, h('span', { text: book.usedCount === book.count ? ("" + String(book.count) + sxT("v_cczw")) : ("" + String(book.usedCount) + " / " + String(book.count) + sxT("v_cczw")) }), icon('right', 14));
            pick.addEventListener('click', async () => {
                const { openEntryPicker } = await import("./entryPicker.js?v=0.58.2");
                openEntryPicker(book, paint);
            });
            return h('div', { class: 'sx-check' }, h('label', null, box, h('span', { text: book.name })), pick);
        }));
        if (on) {
            const row = await renderOpeningRow(paint);
            if (!alive)
                return;
            replace(mine, [row, info.books.some(book => book.count) ? renderPlayRow(paint) : null]);
            retarget();
            card.append(mine);
        }
    }
    paint();
    return { node: card, retarget, dispose() { alive = false; } };
}
