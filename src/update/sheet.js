import { sxT } from "../textTable.js?v=0.11.0";
import { h, icon } from "../shared/dom.js?v=0.11.0";
import { openSheet } from "../panel/sheet.js?v=0.11.0";
import { errorText } from "../shared/text.js?v=0.11.0";
import { VERSION } from "../settings.js?v=0.11.0";
import { NOTES } from "./notes.js?v=0.11.0";
import { checkUpdate, lastCheck, runUpdate, updatedFrom, markSeen, compareVersions } from "./check.js?v=0.11.0";
function noteCard(note, open, fresh) {
    return h('details', { class: 'sx-card sx-group sx-rule', open }, h('summary', null, h('span', { class: 'sx-group-title', text: note.version }), fresh ? h('span', { class: 'sx-chip', dataset: { kind: 'core' }, text: sxT("faf") }) : null, icon('right', 16)), h('ul', { class: 'sx-note-list' }, note.items.map(item => h('li', { text: item }))));
}
export function openUpdateSheet(onChange) {
    const from = updatedFrom();
    markSeen();
    onChange?.();
    openSheet(sxT("GX9cW1P3YF_Ua4"), () => {
        const status = h('p', { class: 'sx-note', attrs: { role: 'status' } });
        const action = h('button', { type: 'button', class: 'sx-btn' });
        let mode = 'check';
        function show(text, kind = '') {
            status.dataset.kind = kind;
            status.textContent = text;
        }
        function setMode(next) {
            mode = next;
            action.disabled = false;
            action.className = next === 'check' ? 'sx-btn' : 'sx-btn sx-btn-primary';
            action.textContent = next === 'update' ? sxT("pk7Bzy") : next === 'reload' ? sxT("QiCaM4dd4XC") : sxT("jnjqMGnwmfa");
        }
        action.addEventListener('click', async () => {
            if (mode === 'reload') {
                location.reload();
                return;
            }
            action.disabled = true;
            try {
                if (mode === 'update') {
                    show(sxT("GQ4zphjHIsEuTWbouwyisf0P"));
                    const changed = await runUpdate();
                    onChange?.();
                    if (changed) {
                        show(sxT("Z-VmLH0oE8mOns_nq-hb3-mjEes3OEbXftv"), 'ok');
                        setMode('reload');
                    }
                    else {
                        show(sxT("1kyEKLFHgvFtkGqJ8VhZO4"), 'ok');
                        setMode('check');
                    }
                    return;
                }
                show(sxT("W24hd55XAEkerw"));
                const result = await checkUpdate({ force: true });
                onChange?.();
                if (result.available) {
                    show(sxT("ko2XWlcJEFkBqw"), 'ok');
                    setMode('update');
                }
                else {
                    show(sxT("1kyEKLFHgvFtkGqJ8VhZO4"), 'ok');
                    setMode('check');
                }
            }
            catch (error) {
                show(errorText(error), 'error');
                setMode(mode === 'update' ? 'update' : 'check');
            }
        });
        const known = lastCheck();
        if (known?.available) {
            show(sxT("ko2XWlcJEFkBqw"), 'ok');
            setMode('update');
        }
        else {
            show(from ? (sxT("a_qsEVla") + String(from) + sxT("27-PWG5BSdffzw") + String(VERSION) + sxT("4Kk")) : '', 'ok');
            setMode('check');
        }
        return [
            h('div', { class: 'sx-ver-line' }, h('span', { text: sxT("OiHnd1J7xfC") }), h('b', { text: VERSION })),
            status, action,
            h('div', { class: 'sx-stack' }, NOTES.slice(0, 12).map((note, index) => noteCard(note, index === 0, !!from && compareVersions(note.version, from) > 0))),
        ];
    });
}
