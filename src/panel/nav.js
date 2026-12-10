import { sxT } from "../textTable.js?v=0.24.0";
import { h, iconButton } from "../shared/dom.js?v=0.24.0";
import { VERSION } from "../version.js?v=0.24.0";
import { versionState } from "../update/state.js?v=0.24.0";
const TABS = [['main', sxT("XtNdv4")], ['stage', sxT("yt9Wzw")], ['library', sxT("OswWCvOkVTf")], ['history', sxT("T8TmWUSEz5U")]];
const painters = new WeakMap();
export function renderNav(api, current, { onVersion } = {}) {
    const version = h('button', { type: 'button', class: 'sx-ver-tag', attrs: { 'aria-label': sxT("GX9cW1P3YF_Ua4") } });
    function paintVersion() {
        const state = versionState();
        const label = state.available ? sxT("PpQaMXJ7xfC") : state.updated ? sxT("k1yk0k5Bl_WjhI") : VERSION;
        version.replaceChildren(...(state.available ? [h('i', { class: 'sx-ver-dot' }), label] : [label]));
        version.dataset.hot = String(state.available || state.updated);
        version.title = state.available ? sxT("2G2bjyr5PsjuT0dn6T0gqj5T") : (sxT("SC_9Vgla") + String(VERSION));
    }
    version.addEventListener('click', async () => {
        const { openUpdateSheet } = await import("../update/sheet.js?v=0.24.0");
        openUpdateSheet(() => {
            for (const tag of document.querySelectorAll('.sx-ver-tag'))
                painters.get(tag)?.();
            onVersion?.();
        });
    });
    painters.set(version, paintVersion);
    paintVersion();
    const head = h('header', { class: 'sx-head' }, h('h2', { text: sxT("wHEst4") }), version, h('span', { class: 'sx-head-gap' }), iconButton('adjust', sxT("HL1wYw"), () => api.go('settings')), iconButton('close', sxT("8YJxKy"), () => api.close()));
    const tabs = h('nav', { class: 'sx-tabs sx-nav', attrs: { 'aria-label': sxT("rhlY2I") } }, TABS.map(([key, label]) => h('button', {
        type: 'button',
        text: label,
        class: key === 'stage' ? 'sx-only-narrow' : null,
        attrs: { 'aria-current': key === current ? 'page' : null },
        on: { click: () => (key === 'stage' ? api.showStage() : api.page?.() === key ? api.showSide() : api.go(key)) },
    })));
    return { nodes: [head, tabs], paintVersion };
}
