import { sxT } from "../textTable.js?v=0.58.1";
import { h, icon, iconButton, appendAll, autoGrow } from "../shared/dom.js?v=0.58.1";
import { countActive } from "../relationship/store.js?v=0.58.1";
import { getSettings, saveSettingsLater, VERSION } from "../settings.js?v=0.58.1";
import { versionState } from "../update/state.js?v=0.58.1";
import { renderReferenceCard } from "../reference/card.js?v=0.58.1";
import { renderModeGroups } from "./modeGroups.js?v=0.58.1";
import { collectInput } from "../generate/collectInput.js?v=0.58.1";
import { getJob, startJob, stopJob, stopRevising, watchJob, loadOutput } from "../generate/job.js?v=0.58.1";
import { connectionSummary } from "../connection/payload.js?v=0.58.1";
import { currentPersona } from "../host/personas.js?v=0.58.1";
import { errorText } from "../shared/text.js?v=0.58.1";
import { MAX_INPUT_CHARS } from "../prompt/limits.js?v=0.58.1";
import { readUi, writeUi } from "../storage/uiState.js?v=0.58.1";
import { homeMode, modeSwitch } from "../guided/home.js?v=0.58.1";
import { renderNav } from "./nav.js?v=0.58.1";
import { targetInput, isNpcMode, isCharMode, watchTarget } from "../charCard/target.js?v=0.58.1";
import { playOn } from "../playAs/panelRow.js?v=0.58.1";
import { dropScene } from "../opening/panelRow.js?v=0.58.1";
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
    let referenceOn = false;
    const paintRelation = () => { relation.hidden = !referenceOn || isNpcMode(settings.modes); };
    const forOthers = () => isNpcMode(settings.modes) || isCharMode(settings.modes);
    const leaveRevising = (job = getJob()) => {
        if (!job.revising || job.status === 'running' || !forOthers())
            return false;
        stopRevising();
        return true;
    };
    const retarget = () => { paintRelation(); reference.retarget(); shownMode = null; if (!leaveRevising())
        paintFoot(); };
    const reference = renderReferenceCard(info => {
        const on = info.available && settings.reference.enabled;
        groupsHost.replaceChildren(...renderModeGroups({ hasCharacter: on, onTarget: retarget }).nodes);
        referenceOn = on;
        paintRelation();
        const active = on ? countActive(info.cardKey) : 0;
        relationMeta.textContent = active ? ("" + String(active) + sxT("z-LBnk6F42y")) : '';
        shownMode = null;
        paintFoot();
    });
    const unwatchTarget = watchTarget(from => {
        if (from === 'main' || !alive)
            return;
        groupsHost.replaceChildren(...renderModeGroups({ hasCharacter: referenceOn, onTarget: retarget }).nodes);
        retarget();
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
        const { readWholePersona } = await import("../personaTools/whole.js?v=0.58.1");
        const whole = await readWholePersona(persona);
        if (!loadOutput(whole.text, { revise: true })) {
            note.textContent = sxT("D6SxauvwrSA0ZG4zmRIpkI0yJjT6Y_IcPik6hgU3");
            return;
        }
        note.dataset.kind = 'ok';
        note.textContent = (sxT("pNRc8RFghn4") + String(persona.name || sxT("OiHndUOkVTf")) + sxT("PFuU8I"));
        symbol.focus();
    });
    const banner = h('div', { class: 'sx-update-bar', attrs: { role: 'status' } });
    function paintVersion() {
        nav.paintVersion();
        banner.hidden = !versionState().available || readUi('banner', BANNER_KEY) === VERSION;
        paintFooter();
    }
    const nav = renderNav(api, 'main', { onVersion: paintVersion });
    const openUpdates = async () => {
        const { openUpdateSheet } = await import("../update/sheet.js?v=0.58.1");
        openUpdateSheet(paintVersion);
    };
    const go = h('button', { type: 'button', class: 'sx-as-link', text: sxT("sdpUV_LK") });
    go.addEventListener('click', openUpdates);
    banner.append(h('span', { text: sxT("iw-w4_Q6nV8GT5ieS1w") }), go, iconButton('close', sxT("zOD3tXfJR8NpEFeXtwI"), () => { writeUi('banner', VERSION); paintVersion(); }));
    paintVersion();
    const checkTimer = setTimeout(async () => {
        try {
            const { checkUpdate } = await import("../update/check.js?v=0.58.1");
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
    const npc = () => isNpcMode(settings.modes);
    const draftKey = () => (getJob().revising ? 'reviseDraft' : npc() ? 'npcSymbol' : 'symbol');
    symbol.addEventListener('input', () => { settings[draftKey()] = symbol.value; saveSettingsLater(); });
    let shownMode = null;
    const byOpening = () => settings.opening.on && settings.reference.enabled && settings.modes.targetMode !== 'char' && !npc();
    function paintMode(job) {
        const many = npc() && !job.revising;
        const mode = `${job.revising}|${byOpening()}|${playOn(settings)}|${many}|${forOthers()}`;
        if (shownMode === mode)
            return;
        shownMode = mode;
        label.textContent = job.revising ? sxT("pJLeWxJkLUa") : many ? sxT("21Bn5Tfmljjl7bSZj1w") : sxT("aP8");
        symbol.placeholder = job.revising ? sxT("Is4ymG5PiYgyyF_Klw0I_yomtfKaEnNGKhNvS-DQwB7Tkfe8RRZgXz05") : many ? sxT("yxb2XMOo4ZzPFFCif_ODAwgksYh4Phh7w6aUu8sI8VWyxHvh2qlyW9_0DyqtkXqxhLMaDeq_YUs4LfHUp0vICPEHJfqPXxlY-HQ") : playOn(settings) ? sxT("TVEcxhm4-e1UAS48hG_Zk_7i9fJB0uUB2At8kR29R-2jfZCxMXvCfeDmsECzuI") : byOpening() ? sxT("tjxfVTOIP8LuoMqyHnhhbWGF5xZq0aaNmMS2xWeaLJYVw2jtRZlnT2nUNDhBL63nbbQ") : sxT("AQZHCxmK0mkDNJlSFsSy9d8Tm2p8KePh6GBtYvVTKzfr3-Wi");
        symbol.value = settings[draftKey()] || '';
        autoGrow(symbol);
        loadExisting.textContent = job.revising ? sxT("vt5YVftX9rvV2xqD_9VnrI") : sxT("K3G9Sq6omcpX2he9Ir547w");
        loadExisting.hidden = !job.revising && forOthers();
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
        leaveRevising();
        const job = getJob();
        const many = npc() && !job.revising;
        if (!symbol.value.trim() && !many && (job.revising || !(byOpening() || playOn(settings)))) {
            note.textContent = job.revising ? sxT("23eSSFjChU1VpmKRVrVZO4") : sxT("zsqFkEqCv7OkdEZntopuauDl");
            symbol.focus();
            return;
        }
        action.disabled = true;
        try {
            const input = await collectInput({ play: !job.revising });
            if (job.revising)
                await startJob('rewrite', { ...input, symbol: '', previousOutput: job.output, rewriteInstruction: symbol.value.trim() });
            else
                await startJob('generate', { ...dropScene({ ...input, ...targetInput(settings.modes) }), ...(many ? { symbol: symbol.value.trim() } : {}) });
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
        if (!leaveRevising(job))
            paintFoot(job);
    });
    if (!leaveRevising())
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
        const { renderGuided } = await import("../guided/view.js?v=0.58.1");
        if (mine !== loading || !alive)
            return;
        guided = renderGuided(api, { body: stepBody, foot: stepFoot, onFoot: used => { stepFootUsed = used; paintFooter(); } });
    }
    footer = h('footer', { class: 'sx-foot' }, banner, fullFoot, stepFoot);
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, nav.nodes, body, footer);
    paintHome();
    return { node, dispose() { alive = false; guided?.dispose(); unwatch(); unwatchTarget(); reference.dispose(); clearTimeout(checkTimer); } };
}
