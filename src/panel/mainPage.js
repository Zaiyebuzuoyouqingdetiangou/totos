import { sxT } from "../textTable.js?v=0.18.1";
import { h, icon, iconButton, appendAll, autoGrow } from "../shared/dom.js?v=0.18.1";
import { countActive } from "../relationship/store.js?v=0.18.1";
import { getSettings, saveSettingsLater, VERSION } from "../settings.js?v=0.18.1";
import { versionState } from "../update/state.js?v=0.18.1";
import { renderReferenceCard } from "../reference/card.js?v=0.18.1";
import { renderModeGroups } from "./modeGroups.js?v=0.18.1";
import { collectInput } from "../generate/collectInput.js?v=0.18.1";
import { getJob, startJob, stopJob, stopRevising, watchJob, loadOutput } from "../generate/job.js?v=0.18.1";
import { connectionSummary } from "../connection/payload.js?v=0.18.1";
import { currentPersona } from "../host/personas.js?v=0.18.1";
import { errorText } from "../shared/text.js?v=0.18.1";
import { MAX_INPUT_CHARS } from "../prompt/limits.js?v=0.18.1";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.18.1";
import { homeMode, modeSwitch } from "../guided/home.js?v=0.18.1";
const BANNER_KEY = 'totos_update_banner_v1';
export function renderMainPage(api) {
    const settings = getSettings();
    let alive = true;
    let footer = null;
    const body = h('div', { class: 'sx-body' });
    const groupsHost = h('div', { class: 'sx-stack' });
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
    const relationMeta = h('small');
    const relation = h('button', { type: 'button', class: 'sx-card sx-link-row', hidden: true, on: { click: () => api.go('relationship') } }, h('span', { text: sxT("cQkLuQe-6neOKi0E") }), relationMeta, icon('right', 16));
    const reference = renderReferenceCard(info => {
        const on = info.available && settings.reference.enabled;
        groupsHost.replaceChildren(...renderModeGroups({ hasCharacter: on }).nodes);
        relation.hidden = !on;
        const active = on ? countActive(info.cardKey) : 0;
        relationMeta.textContent = active ? ("" + String(active) + sxT("z-LBnk6F42y")) : '';
        shownMode = null;
        paintFoot();
    });
    const loadExisting = h('button', { type: 'button', class: 'sx-btn' });
    loadExisting.addEventListener('click', async () => {
        note.textContent = '';
        note.dataset.kind = 'error';
        if (getJob().revising) {
            stopRevising();
            return;
        }
        const persona = await currentPersona();
        if (!persona?.description.trim()) {
            note.textContent = sxT("LPX5DoEDTVjKBvSdcXgHZ9eyfsWVLFpF5YV0ZqDH18SgVvgBnyVVQsY5");
            return;
        }
        const { readWholePersona } = await import("../personaTools/whole.js?v=0.18.1");
        const whole = await readWholePersona(persona);
        if (!loadOutput(whole.text, { revise: true })) {
            note.textContent = sxT("D6SxauvwrSA0ZG4zmRIpkI0yJjT6Y_IcPik6hgU3");
            return;
        }
        note.dataset.kind = 'ok';
        note.textContent = (sxT("pNRc8RFghn4") + String(persona.name || sxT("OiHndUOkVTf")) + sxT("PFuU8I"));
        symbol.focus();
    });
    const version = h('button', { type: 'button', class: 'sx-ver-tag', attrs: { 'aria-label': sxT("GX9cW1P3YF_Ua4") } });
    const banner = h('div', { class: 'sx-update-bar', attrs: { role: 'status' } });
    const openUpdates = async () => {
        const { openUpdateSheet } = await import("../update/sheet.js?v=0.18.1");
        openUpdateSheet(paintVersion);
    };
    function paintVersion() {
        const state = versionState();
        const label = state.available ? sxT("PpQaMXJ7xfC") : state.updated ? sxT("k1yk0k5Bl_WjhI") : VERSION;
        version.replaceChildren(...(state.available ? [h('i', { class: 'sx-ver-dot' }), label] : [label]));
        version.dataset.hot = String(state.available || state.updated);
        version.title = state.available ? sxT("2G2bjyr5PsjuT0dn6T0gqj5T") : (sxT("SC_9Vgla") + String(VERSION));
        banner.hidden = !state.available || readLocal(BANNER_KEY) === VERSION;
        paintFooter();
    }
    version.addEventListener('click', openUpdates);
    const go = h('button', { type: 'button', class: 'sx-as-link', text: sxT("sdpUV_LK") });
    go.addEventListener('click', openUpdates);
    banner.append(h('span', { text: sxT("iw-w4_Q6nV8GT5ieS1w") }), go, iconButton('close', sxT("zOD3tXfJR8NpEFeXtwI"), () => { writeLocal(BANNER_KEY, VERSION); paintVersion(); }));
    paintVersion();
    const checkTimer = setTimeout(async () => {
        try {
            const { checkUpdate } = await import("../update/check.js?v=0.18.1");
            await checkUpdate();
            paintVersion();
        }
        catch { }
    }, 4000);
    const fullBody = h('div', { class: 'sx-contents' }, reference.node, relation, groupsHost, loadExisting);
    const stepBody = h('div', { class: 'sx-contents' });
    appendAll(body, [modeSwitch(() => paintHome()), fullBody, stepBody]);
    const symbol = h('textarea', { class: 'sx-field', id: 'sx-symbol', rows: 4, maxLength: MAX_INPUT_CHARS });
    symbol.addEventListener('input', () => autoGrow(symbol));
    const label = h('label', { class: 'sx-compose-label', htmlFor: 'sx-symbol' });
    const draftKey = () => (getJob().revising ? 'reviseDraft' : 'symbol');
    symbol.addEventListener('input', () => { settings[draftKey()] = symbol.value; saveSettingsLater(); });
    let shownMode = null;
    const byOpening = () => settings.opening.on && settings.reference.enabled;
    function paintMode(job) {
        const mode = `${job.revising}|${byOpening()}`;
        if (shownMode === mode)
            return;
        shownMode = mode;
        label.textContent = job.revising ? sxT("pJLeWxJkLUa") : sxT("aP8");
        symbol.placeholder = job.revising ? sxT("Is4ymG5PiYgyyF_Klw0I_yomtfKaEnNGKhNvS-DQwB7Tkfe8RRZgXz05") : byOpening() ? sxT("tjxfVTOIP8LuoMqyHnhhbWGF5xZq0aaNmMS2xWeaLJYVw2jtRZlnT2nUNDhBL63nbbQ") : sxT("AQZHCxmK0mkDNJlSFsSy9d8Tm2p8KePh6GBtYvVTKzfr3-Wi");
        symbol.value = settings[draftKey()] || '';
        autoGrow(symbol);
        loadExisting.textContent = job.revising ? sxT("vt5YVftX9rvV2xqD_9VnrI") : sxT("K3G9Sq6omcpX2he9Ir547w");
    }
    const connection = h('button', { type: 'button', class: 'sx-conn', on: { click: () => api.go('connection') } });
    const action = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
    function paintFoot(job = getJob()) {
        const summary = connectionSummary();
        connection.textContent = summary.ready ? `${summary.label}${summary.model ? ' · ' + summary.model : ''}` : ("" + String(summary.label) + sxT("kiKHfvuVAUQpUrQPzOhIicogGTI"));
        connection.dataset.ready = String(summary.ready);
        paintMode(job);
        action.textContent = job.status === 'running' ? sxT("xZcCBw") : job.revising ? sxT("PpJEJ3OkLUa") : sxT("XtNdv4");
    }
    action.addEventListener('click', async () => {
        if (getJob().status === 'running') {
            stopJob();
            return;
        }
        note.textContent = '';
        note.dataset.kind = 'error';
        const job = getJob();
        if (!symbol.value.trim() && (job.revising || !byOpening())) {
            note.textContent = job.revising ? sxT("23eSSFjChU1VpmKRVrVZO4") : sxT("zsqFkEqCv7OkdEZntopuauDl");
            symbol.focus();
            return;
        }
        action.disabled = true;
        try {
            const input = await collectInput();
            if (job.revising)
                await startJob('rewrite', { ...input, symbol: '', previousOutput: job.output, rewriteInstruction: symbol.value.trim() });
            else
                await startJob('generate', input);
            api.showStage();
        }
        catch (error) {
            note.textContent = errorText(error);
        }
        finally {
            action.disabled = false;
        }
    });
    let footKey = '';
    const unwatch = watchJob(job => {
        const key = `${job.status}|${job.revising}`;
        if (key === footKey)
            return;
        footKey = key;
        paintFoot(job);
    });
    paintFoot();
    const fullFoot = h('div', { class: 'sx-contents' }, h('div', { class: 'sx-compose-top' }, label), symbol, note, h('div', { class: 'sx-compose-row' }, connection, action));
    const stepFoot = h('div', { class: 'sx-contents' });
    let guided = null;
    let stepFootUsed = false;
    let loading = 0;
    function paintFooter() {
        if (footer)
            footer.hidden = homeMode() === 'step' && !stepFootUsed && banner.hidden;
    }
    async function paintHome() {
        const step = homeMode() === 'step';
        fullBody.hidden = step;
        fullFoot.hidden = step;
        stepBody.hidden = !step;
        stepFoot.hidden = !step;
        if (!step) {
            loading += 1;
            guided?.dispose();
            guided = null;
            stepBody.replaceChildren();
            stepFoot.replaceChildren();
            stepFootUsed = false;
            shownMode = null;
            paintFoot();
        }
        paintFooter();
        if (!step || guided)
            return;
        const mine = ++loading;
        const { renderGuided } = await import("../guided/view.js?v=0.18.1");
        if (mine !== loading || !alive)
            return;
        guided = renderGuided(api, { body: stepBody, foot: stepFoot, onFoot: used => { stepFootUsed = used; paintFooter(); } });
    }
    footer = h('footer', { class: 'sx-foot' }, banner, fullFoot, stepFoot);
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, h('header', { class: 'sx-head' }, h('h2', { text: sxT("wHEst4") }), version, h('span', { class: 'sx-head-gap' }), iconButton('people', sxT("qpCIgUOkVTf"), () => api.go('library')), iconButton('clock', sxT("9NJLdfSEz5U"), () => api.go('history')), iconButton('right', sxT("k1yf0o5tTCuwaI"), () => api.showStage(), 'sx-only-narrow'), iconButton('close', sxT("8YJxKy"), () => api.close())), body, footer);
    paintHome();
    return { node, dispose() { alive = false; guided?.dispose(); unwatch(); reference.dispose(); clearTimeout(checkTimer); } };
}
