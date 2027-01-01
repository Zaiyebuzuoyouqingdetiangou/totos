import { sxT } from "../textTable.js?v=0.81.0";
import { L as h, M as iconButton, O as icon } from "./idle.js?v=0.81.0";
import { e as getSettings, d as saveDraft, V as VERSION } from "./boot.js?v=0.81.0";
import { r as radioGroup, aB as versionState } from "./panel.js?v=0.81.0";
import { q as connectionSummary } from "./chat.js?v=0.81.0";
import { K as lookLine } from "./ball.js?v=0.81.0";
import { s as switchRow } from "./parts.js?v=0.81.0";
import { B as BACKENDS, a as backendStatus } from "./backends.js?v=0.81.0";
function renderSettingsPage(api) {
    const head = h('header', { class: 'sx-head' }, iconButton('back', sxT("KDRIq4"), () => api.back(), 'sx-back'), h('h2', { text: sxT("HL1wYw") }), h('span', { class: 'sx-head-gap' }), iconButton('close', sxT("8YJxKy"), () => api.close()));
    const summary = connectionSummary();
    const connection = h('button', { type: 'button', class: 'sx-card sx-link-row sx-set-row', on: { click: () => api.go('connection') } }, h('span', { class: 'sx-set-text' }, h('b', { text: summary.label }), h('small', { text: summary.ready ? (summary.model || sxT("S69rAUVpLXjrPPwluf4N84FTMRy")) : sxT("sozEVX9kMA1fITc0aRtTRpoMi1w"), dataset: { kind: summary.ready ? '' : 'error' } })), icon('right', 18));
    const nowLook = h('small', { text: lookLine() });
    const look = h('button', { type: 'button', class: 'sx-card sx-link-row sx-set-row', on: { click: async () => (await import("./sheet3.js?v=0.81.0")).openLookSheet(() => { nowLook.textContent = lookLine(); }) } }, h('span', { class: 'sx-set-text' }, h('b', { text: sxT("yEkaQo6L") }), nowLook), icon('right', 18));
    const image = getSettings().image;
    const backends = radioGroup(sxT("AGqB-bOkL6a"), BACKENDS.map(([value, title]) => ({ value, title, sub: backendStatus(value).text })), image.backend, value => { image.backend = value; saveDraft('image'); });
    const formats = radioGroup(sxT("VqYU-B5QkvXq-I"), [
        { value: 'nai5-natural', title: sxT("eR2_bmkUJj1BYWDeDFTC7D6kkEE4EdjOls77by"), sub: sxT("3gIhSdeNlQMmdd0FUSxgICnAxviHi1aMKIS0-WShjgrqCeHYktcB0gccF6h97v1uGDZXoKAAFjrzBw") },
        { value: 'nai45-tags', title: sxT("6Apowfbqk0Ii3JfuhV4d_19wmyu0zy"), sub: sxT("um3PzBzpqA4u9c2gn3s8nub7PE94tLNSUetUhbbnCOHTV0KDqFCOy4LF-biDtJpOpnpq7QT8xKttWHrSZCwXyJ-z") },
    ], image.format, value => { image.format = value; saveDraft('image'); });
    const clash = getSettings().clash;
    const clashRow = switchRow(sxT("5UYuJvxJNqZRDD2bmOoCFoJvz0wELw"), clash.on !== false, on => { clash.on = on; saveDraft('clash'); });
    const flavorRow = h('button', { type: 'button', class: 'sx-card sx-link-row sx-set-row', on: { click: () => api.go('flavor') } }, h('span', { class: 'sx-set-text' }, h('b', { text: sxT("LHenSiBv0rWD0jdSQ2_BSWQf") }), h('small', { text: getSettings().flavor.on !== false ? sxT("sfw7oBxYKvvEL_NjTqWRAn5EyeYPOsTDbfm") : sxT("8Yh_tw") })), icon('right', 18));
    const version = h('button', { type: 'button', class: 'sx-card sx-link-row sx-set-row', on: { click: openUpdates } });
    function paintVersion() {
        const state = versionState();
        const hint = state.available ? [h('i', { class: 'sx-ver-dot' }), sxT("PpQaMXJ7xfC")] : state.updated ? [sxT("k1yk0k5Bl_WjhI")] : [sxT("knvaMQeEhv8")];
        version.replaceChildren(h('span', { class: 'sx-set-text' }, h('b', { text: (sxT("7CSIZgla") + String(VERSION)) })), h('small', { class: 'sx-set-hint', dataset: { hot: String(state.available || state.updated) } }, hint), icon('right', 18));
    }
    async function openUpdates() {
        const { openUpdateSheet } = await import("./sheet2.js?v=0.81.0");
        openUpdateSheet(paintVersion);
    }
    paintVersion();
    const trouble = h('button', { type: 'button', class: 'sx-card sx-link-row sx-set-row', on: { click: async () => (await import("./sheet14.js?v=0.81.0")).openTroubleSheet() } }, h('span', { class: 'sx-set-text' }, h('b', { text: sxT("LwqlZLCdfgrpZsnsBTa") }), h('small', { text: sxT("Im-6M1uPEKWuHVS07PKA-juct6MPksTnsZshr0bh3bgBsFCe4dI") })), icon('right', 18));
    const section = (title, ...children) => h('section', { class: 'sx-set-group', attrs: { 'aria-label': title } }, h('h3', { class: 'sx-set-title', text: title }), children);
    const body = h('div', { class: 'sx-body sx-set-body' }, section(sxT("zfoLM1P3_EBP8I"), connection), section(sxT("qhpUDy"), look), section(sxT("Xtt4q4"), h('p', { class: 'sx-set-sub', text: sxT("AGqB-bOkL6a") }), backends.node, h('p', { class: 'sx-set-sub', text: sxT("VqYU-B5QkvXq-I") }), formats.node), section(sxT("EkgzqI"), flavorRow), section(sxT("MSxJftFkhAw"), clashRow, h('p', { class: 'sx-set-sub', text: sxT("wRm_hE6tiPTQWygKg0ulRBb7gyLBP6DpcS4B3yuKkUwlHMFR5P03UKO1OnBv4SnbAj-sBVy5nVP63crSoUnm1Bus") })), section(sxT("GX9cW1P3YF_Ua4"), version), section(sxT("7pzsuscOTYVZ46oA"), trouble));
    return { node: h('div', { class: 'sx-page', style: { display: 'contents' } }, head, body), dispose() { } };
}
export { renderSettingsPage };
