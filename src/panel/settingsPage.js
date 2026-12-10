import { sxT } from "../textTable.js?v=0.24.1";
import { h, icon, iconButton } from "../shared/dom.js?v=0.24.1";
import { VERSION } from "../version.js?v=0.24.1";
import { versionState } from "../update/state.js?v=0.24.1";
import { connectionSummary } from "../connection/payload.js?v=0.24.1";
import { THEME_CHOICES, themeChoice, setThemeChoice, hostTheme } from "../appearance/theme.js?v=0.24.1";
import { radioGroup } from "./sheet.js?v=0.24.1";
export function renderSettingsPage(api) {
    const head = h('header', { class: 'sx-head' }, iconButton('back', sxT("KDRIq4"), () => api.back(), 'sx-back'), h('h2', { text: sxT("HL1wYw") }), h('span', { class: 'sx-head-gap' }), iconButton('close', sxT("8YJxKy"), () => api.close()));
    const summary = connectionSummary();
    const connection = h('button', { type: 'button', class: 'sx-card sx-link-row sx-set-row', on: { click: () => api.go('connection') } }, h('span', { class: 'sx-set-text' }, h('b', { text: summary.label }), h('small', { text: summary.ready ? (summary.model || sxT("S69rAUVpLXjrPPwluf4N84FTMRy")) : sxT("sozEVX9kMA1fITc0aRtTRpoMi1w"), dataset: { kind: summary.ready ? '' : 'error' } })), icon('right', 18));
    const theme = radioGroup(sxT("qhpUDy"), THEME_CHOICES.map(([value, title]) => ({
        value, title, sub: value === 'host' ? (sxT("dFej6858UdkMay") + String(hostTheme() === 'light' ? sxT("bGHvm4") : sxT("kGHvm4"))) : '',
    })), themeChoice(), value => setThemeChoice(value));
    const version = h('button', { type: 'button', class: 'sx-card sx-link-row sx-set-row', on: { click: openUpdates } });
    function paintVersion() {
        const state = versionState();
        const hint = state.available ? [h('i', { class: 'sx-ver-dot' }), sxT("PpQaMXJ7xfC")] : state.updated ? [sxT("k1yk0k5Bl_WjhI")] : [sxT("knvaMQeEhv8")];
        version.replaceChildren(h('span', { class: 'sx-set-text' }, h('b', { text: (sxT("7CSIZgla") + String(VERSION)) })), h('small', { class: 'sx-set-hint', dataset: { hot: String(state.available || state.updated) } }, hint), icon('right', 18));
    }
    async function openUpdates() {
        const { openUpdateSheet } = await import("../update/sheet.js?v=0.24.1");
        openUpdateSheet(paintVersion);
    }
    paintVersion();
    const section = (title, ...children) => h('section', { class: 'sx-set-group', attrs: { 'aria-label': title } }, h('h3', { class: 'sx-set-title', text: title }), children);
    const body = h('div', { class: 'sx-body sx-set-body' }, section(sxT("zfoLM1P3_EBP8I"), connection), section(sxT("qhpUDy"), theme.node), section(sxT("GX9cW1P3YF_Ua4"), version));
    return { node: h('div', { class: 'sx-page', style: { display: 'contents' } }, head, body), dispose() { } };
}
