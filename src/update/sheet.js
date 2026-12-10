import { sxT } from "../textTable.js?v=0.25.1";
import { h, icon } from "../shared/dom.js?v=0.25.1";
import { openSheet } from "../panel/sheet.js?v=0.25.1";
import { errorText } from "../shared/text.js?v=0.25.1";
import { VERSION } from "../settings.js?v=0.25.1";
import { NOTES } from "./notes.js?v=0.25.1";
import { checkUpdate, lastCheck, runUpdate, updatedFrom, markSeen, compareVersions } from "./check.js?v=0.25.1";
import { loadNewNotes } from "./remote.js?v=0.25.1";
function noteCard(note, { open = false, chip = '', side = '' } = {}) {
    return h('details', { class: 'sx-card sx-group sx-rule', open }, h('summary', null, h('span', { class: 'sx-group-title', text: note.version }), chip ? h('span', { class: 'sx-chip', dataset: { kind: 'core' }, text: chip }) : null, side ? h('small', { class: 'sx-ver-side', text: side }) : null, icon('right', 16)), h('ul', { class: 'sx-note-list' }, note.items.map(item => h('li', { text: item }))));
}
export function openUpdateSheet(onChange) {
    const from = updatedFrom();
    markSeen();
    onChange?.();
    let alive = true;
    openSheet(sxT("GX9cW1P3YF_Ua4"), () => {
        const status = h('p', { class: 'sx-note', attrs: { role: 'status' } });
        const action = h('button', { type: 'button', class: 'sx-btn' });
        const fresh = h('div', { class: 'sx-stack sx-ver-list sx-ver-new', hidden: true });
        const installed = h('div', { class: 'sx-stack sx-ver-list' });
        let mode = 'check';
        let newest = '';
        let reading = false;
        function show(text, kind = '') {
            status.dataset.kind = kind;
            status.textContent = text;
        }
        function setMode(next) {
            mode = next;
            action.disabled = false;
            action.className = next === 'check' ? 'sx-btn' : 'sx-btn sx-btn-primary';
            action.textContent = next === 'update' ? (newest ? (sxT("knvaM7p9we4") + String(newest)) : sxT("pk7Bzy")) : next === 'reload' ? sxT("QiCaM4dd4XC") : sxT("jnjqMGnwmfa");
        }
        function paintInstalled() {
            installed.replaceChildren(...NOTES.slice(0, 12).map((note, index) => noteCard(note, {
                open: !newest && index === 0,
                chip: !!from && compareVersions(note.version, from) > 0 ? sxT("faf") : '',
                side: newest && note.version === VERSION ? sxT("yFiIZgDR") : '',
            })));
        }
        async function readNew() {
            if (reading)
                return;
            reading = true;
            show(sxT("ocGkw_-roZPtY90nMAK-JSGM0ZeAd4mcQoUHW4"), 'ok');
            try {
                const notes = await loadNewNotes(lastCheck() || {});
                if (!alive)
                    return;
                newest = notes[0].version;
                fresh.replaceChildren(...notes.map(note => noteCard(note, { open: true, chip: sxT("76M42V01") })));
                fresh.hidden = false;
                paintInstalled();
                if (mode === 'update') {
                    show((sxT("ko2XWlcJEFkfzw") + String(newest) + sxT("4Kk")), 'ok');
                    setMode('update');
                }
            }
            catch {
                if (alive && mode === 'update')
                    show(sxT("0GLhpulxO0cMHKbDdivoyUhDt1fvKYEwVWxfjpINda2IdcdVTXlfUy"), 'ok');
            }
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
                    readNew();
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
        paintInstalled();
        if (known?.available) {
            setMode('update');
            readNew();
        }
        else {
            show(from ? (sxT("a_qsEVla") + String(from) + sxT("27-PWG5BSdffzw") + String(VERSION) + sxT("4Kk")) : '', 'ok');
            setMode('check');
        }
        return [
            h('div', { class: 'sx-ver-line' }, h('span', { text: sxT("OiHnd1J7xfC") }), h('b', { text: VERSION })),
            status, action, fresh, installed,
        ];
    }, { onClose() { alive = false; } });
}
