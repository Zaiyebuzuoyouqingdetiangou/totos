import { sxT } from "../textTable.js?v=0.55.0";
import { h, icon } from "../shared/dom.js?v=0.55.0";
import { openSheet } from "../panel/sheet.js?v=0.55.0";
import { errorText } from "../shared/text.js?v=0.55.0";
import { VERSION } from "../settings.js?v=0.55.0";
import { NOTES } from "./notes.js?v=0.55.0";
import { checkUpdate, lastCheck, runUpdate, updatedFrom, markSeen, compareVersions } from "./check.js?v=0.55.0";
import { loadNewNotes } from "./remote.js?v=0.55.0";
import { pinnedAt } from "./state.js?v=0.55.0";
import { SINCE, previousVersion, goBack, returnLatest } from "./rollback.js?v=0.55.0";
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
        const pinned = pinnedAt();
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
            action.textContent = next === 'latest' ? (sxT("zRmX-M5viFK7Oy") + String(newest ? (sxT("T67") + String(newest) + sxT("Tz7")) : '')) : next === 'update' ? (newest ? (sxT("knvaM7p9we4") + String(newest)) : sxT("pk7Bzy")) : next === 'reload' ? sxT("QiCaM4dd4XC") : sxT("jnjqMGnwmfa");
            if (next === 'reload')
                back.hidden = true;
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
            if (!pinned)
                show(sxT("ocGkw_-roZPtY90nMAK-JSGM0ZeAd4mcQoUHW4"), 'ok');
            try {
                const notes = await loadNewNotes(pinned ? { ...lastCheck(), branch: pinned.home } : lastCheck() || {});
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
                if (mode === 'latest')
                    setMode('latest');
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
                if (mode === 'latest') {
                    show(sxT("FjqJ52gr3F3ZvBw7En0rPXOjUZHgXjsT"));
                    await returnLatest();
                    onChange?.();
                    show(sxT("uAWiiisfE8mOns_nq-hb3-mjEes3OEbXftv"), 'ok');
                    setMode('reload');
                    return;
                }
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
                setMode(error?.switched ? 'reload' : ['update', 'latest'].includes(mode) ? mode : 'check');
            }
        });
        const back = h('button', { type: 'button', class: 'sx-lib-del', text: sxT("Sz-FdMl3D-67Oy"), hidden: compareVersions(VERSION, SINCE) <= 0 });
        let target = null;
        back.addEventListener('click', async () => {
            back.disabled = action.disabled = true;
            try {
                if (!target) {
                    show(sxT("QnTHP5ozQ68FYpNDkwlELdhVY0dqof8tyaj1JNstkl40y4"));
                    target = await previousVersion();
                    if (target.version) {
                        show((sxT("SVL9uiqIwe4") + String(target.version) + sxT("wem2iqmUJdhxgDiVyda8dtc11NXmJf4cyxvA04")));
                        back.textContent = (sxT("GojLZVla") + String(target.version));
                    }
                    else {
                        show(sxT("8vXbjKGVRWQ_NOHIy__WCiK0qVf"));
                        back.hidden = true;
                    }
                }
                else {
                    show((sxT("W24hd1UZqBUfzw") + String(target.version) + "\u2026"));
                    await goBack(target);
                    onChange?.();
                    show((sxT("GojLZVla") + String(target.version) + sxT("apie6Urq01HHUNusYuCaHyR3H0NF_4")), 'ok');
                    setMode('reload');
                    return;
                }
            }
            catch (error) {
                show(errorText(error), 'error');
            }
            back.disabled = action.disabled = false;
        });
        const known = lastCheck();
        paintInstalled();
        if (pinned) {
            show((sxT("prZ2EwK5fUHprEnpIrEE4I") + String(pinned.from ? (sxT("eatsEVla") + String(pinned.from) + sxT("Tz7")) : '') + sxT("cD93lgVhpqnVUGjwwMk4Fv616tiF_4")));
            setMode('latest');
            readNew();
        }
        else if (known?.available) {
            setMode('update');
            readNew();
        }
        else {
            show(from ? (sxT("a_qsEVla") + String(from) + sxT("27-PWG5BSdffzw") + String(VERSION) + sxT("4Kk")) : '', 'ok');
            setMode('check');
        }
        return [
            h('div', { class: 'sx-ver-line' }, h('span', { text: sxT("OiHnd1J7xfC") }), h('b', { text: VERSION })),
            status, action, back, fresh, installed,
        ];
    }, { onClose() { alive = false; } });
}
