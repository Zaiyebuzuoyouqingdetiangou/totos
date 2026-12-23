import { sxT } from "../textTable.js?v=0.58.3";
import { h, iconButton } from "../shared/dom.js?v=0.58.3";
import { getJob, watchJob, startJob, stopJob, loadOutput } from "../generate/job.js?v=0.58.3";
import { nextInput } from "../generate/collectInput.js?v=0.58.3";
import { renderReading } from "./readingView.js?v=0.58.3";
import { fieldValue } from "../prompt/sections.js?v=0.58.3";
import { formatCount, errorText } from "../shared/text.js?v=0.58.3";
import { openMoreMenu, openRewriteSheet } from "./actions.js?v=0.58.3";
import { renderNav } from "../panel/nav.js?v=0.58.3";
import { renderNpcList } from "../npcBatch/view.js?v=0.58.3";
const STATUS_TEXT = {
    stopped: sxT("Sv88hSiIc127TeNevdbQgngyTeRgcCOxftv"),
    interrupted: sxT("-7_cFxrAaZatO596b9MeACi8MpnPL_VCoCpKT89V0W8ctbej10tGVYaFUb2vWv4-GbsZQI28aDQ"),
};
export function renderResultPage(api) {
    const title = h('h2', { text: sxT("T8TmWSjQ5fC") });
    const status = h('p', { class: 'sx-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const body = h('div', { class: 'sx-body' });
    const foot = h('footer', { class: 'sx-foot' });
    let stream = null;
    let streamText = null;
    let streamed = '';
    let shownOutput = null;
    let shownStatus = '';
    let editing = null;
    let frame = 0;
    let notice = { text: '', kind: '' };
    let footKey = '';
    let npcList = null;
    let npcPicked = 0;
    const say = (text, kind = '') => { notice = { text, kind }; paint(getJob()); };
    async function run(kind, extra = {}, scene = undefined) {
        notice = { text: '', kind: '' };
        try {
            const input = { ...(await nextInput(kind, getJob())), ...extra };
            if (scene === undefined) {
                await startJob(kind, input);
                return;
            }
            const { withScene } = await import("./rewriteScene.js?v=0.58.3");
            await startJob(kind, await withScene(input, scene), { scene: scene ? { text: scene.text } : null });
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    }
    function paintFoot(job) {
        const key = `${job.status}|${!!job.output.trim()}|${!!editing}|${job.target}|${npcPicked}|${!!npcList?.unfinished}`;
        if (key === footKey)
            return;
        footKey = key;
        if (editing) {
            const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("2ZHUfnqpLUa") });
            save.addEventListener('click', () => { const text = editing.value; editing = null; shownOutput = null; loadOutput(text, { symbol: job.symbol, task: getJob().task, edited: true }); });
            const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy") });
            cancel.addEventListener('click', () => { editing = null; shownOutput = null; paint(getJob()); });
            foot.replaceChildren(h('div', { class: 'sx-row-btns' }, cancel, save));
            return;
        }
        if (job.status === 'running') {
            const stop = h('button', { type: 'button', class: 'sx-btn', text: sxT("oelsI0rXCfQ") });
            stop.addEventListener('click', () => stopJob());
            const background = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("sNrad0rXCfQ") });
            background.addEventListener('click', () => api.close());
            foot.replaceChildren(h('div', { class: 'sx-row-btns' }, stop, background));
            return;
        }
        const has = !!job.output.trim();
        const cutOff = job.status === 'stopped' || job.status === 'interrupted' || (job.target === 'npc' && !!npcList?.unfinished);
        const next = cutOff ? h('button', { type: 'button', class: 'sx-btn', text: sxT("U8Ft3DrXCfQ"), disabled: !has }) : null;
        next?.addEventListener('click', () => run('continue'));
        const rewrite = h('button', { type: 'button', class: 'sx-btn', text: sxT("Vg8g4y"), disabled: !has });
        const npc = job.target === 'npc';
        rewrite.addEventListener('click', async () => {
            if (npc) {
                openRewriteSheet(instruction => run('rewrite', { rewriteInstruction: instruction }), { placeholder: sxT("ic9JV0EchETiLYNRa3N62uAR9AMZHCewYDQD_kDeKnYCD8_Wq0CQ_Bt5rOAAgjpRSaS2ep7ucB4I0HoofclsBe0yOPrLIw") });
                return;
            }
            try {
                const { openRewrite } = await import("./rewriteScene.js?v=0.58.3");
                await openRewrite((instruction, scene) => run('rewrite', { rewriteInstruction: instruction }, scene));
            }
            catch (error) {
                say(errorText(error), 'error');
            }
        });
        const char = job.target === 'char';
        const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: npc ? (sxT("Sp7hdlT--n07D3G_") + String(npcPicked) + sxT("IhDWEjyH")) : char ? sxT("_uh5zXT1") : sxT("MSxqdvOkVTf"), disabled: !has || (npc && !npcPicked) });
        write.addEventListener('click', async () => {
            if (npc) {
                (await import("../npcBatch/sheet.js?v=0.58.3")).openNpcSheet(npcList?.chosen() || [], say);
                return;
            }
            if (char) {
                (await import("../charCard/sheet.js?v=0.58.3")).openCardSheet(getJob().output, say);
                return;
            }
            const { openWriteSheet } = await import("../personaWrite/sheet.js?v=0.58.3");
            openWriteSheet(getJob().output, say, getJob().task);
        });
        foot.replaceChildren(h('div', { class: 'sx-row-btns' }, next, rewrite, write));
    }
    function paintBody(job) {
        if (editing)
            return;
        if (job.status === 'running') {
            if (!stream) {
                stream = h('pre', { class: 'sx-stream' });
                streamText = document.createTextNode('');
                stream.append(streamText);
                streamed = '';
                body.replaceChildren(stream);
                shownOutput = null;
            }
            const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 80;
            if (job.output.startsWith(streamed))
                streamText.appendData(job.output.slice(streamed.length));
            else
                streamText.data = job.output;
            streamed = job.output;
            if (nearBottom)
                body.scrollTop = body.scrollHeight;
            return;
        }
        stream = null;
        streamText = null;
        streamed = '';
        if (shownOutput === job.output)
            return;
        shownOutput = job.output;
        if (!job.output.trim()) {
            body.replaceChildren(h('p', { class: 'sx-empty', text: sxT("2mpR2f5wUfPrV7kdOYGp9BdntmEWplLo") }));
            return;
        }
        npcList = job.target === 'npc' ? renderNpcList(job.output, count => { npcPicked = count; paintFoot(getJob()); }) : null;
        body.replaceChildren(npcList ? npcList.node : renderReading(job.output));
        if (shownStatus === 'running')
            body.scrollTop = 0;
        if (job.startedAt && job.target === 'user')
            showClash(job);
    }
    async function showClash(job) {
        try {
            const { clashCard } = await import("../personaClash/card.js?v=0.58.3");
            const card = clashCard(job, instruction => run('rewrite', { rewriteInstruction: instruction }));
            if (card && !editing && shownOutput === job.output && !body.querySelector('.sx-clash'))
                body.prepend(card);
        }
        catch { }
    }
    function paint(job) {
        frame = 0;
        if (job.target === 'npc')
            title.textContent = 'NPC';
        else if (job.status !== 'running' || shownStatus !== 'running' || title.textContent === sxT("T8TmWSjQ5fC"))
            title.textContent = fieldValue(job.output, sxT("yYS1qI")) || sxT("T8TmWSjQ5fC");
        if (job.status === 'running') {
            status.textContent = (sxT("GQ4zp6qC74H3EcYJRW-Nvv_g") + String(formatCount(job.text.length)) + sxT("v_cnTw"));
            status.dataset.kind = '';
        }
        else if (job.status === 'error') {
            status.textContent = job.error;
            status.dataset.kind = 'error';
        }
        else if (notice.text) {
            status.textContent = notice.text;
            status.dataset.kind = notice.kind;
        }
        else {
            status.textContent = [STATUS_TEXT[job.status], job.status === 'interrupted' ? job.error : ''].filter(Boolean).join(' ');
            status.dataset.kind = '';
        }
        paintBody(job);
        paintFoot(job);
        for (const tab of tabs)
            tab.button.hidden = tab.key !== 'persona' && job.target !== 'user' && !(tab.key === 'avatar' && job.target === 'char');
        tabs[0].button.textContent = job.target === 'npc' ? sxT("MSxJfAn4DBk") : sxT("HYfi8Rj6pCa");
        shownStatus = job.status;
    }
    const unwatch = watchJob(job => {
        if (job.status !== 'running') {
            clearTimeout(frame);
            paint(job);
            if (behavior && !behaviorPane.hidden)
                behavior.repaint();
            if (statusTab && !statusPane.hidden)
                statusTab.repaint();
            return;
        }
        notice = { text: '', kind: '' };
        if (!frame)
            frame = setTimeout(() => paint(getJob()), shownStatus === 'running' ? 200 : 0);
    });
    function startEditing() {
        const job = getJob();
        if (job.status === 'running' || !job.output.trim())
            return;
        editing = h('textarea', { class: 'sx-field sx-edit', value: job.output, attrs: { 'aria-label': sxT("4QGjJRj6pCa"), spellcheck: 'false' } });
        body.replaceChildren(editing);
        paintFoot(job);
        editing.focus();
    }
    const askPick = h('button', { type: 'button', class: 'sx-ask-pick', text: sxT("grlAi3oZNDAWDdue"), hidden: true });
    let picked = '';
    const onSelection = () => {
        const selection = document.getSelection();
        const text = selection && !selection.isCollapsed ? selection.toString().trim() : '';
        picked = text.length >= 2 && !editing && getJob().target !== 'npc' && body.contains(selection.anchorNode) && body.contains(selection.focusNode) ? text : '';
        askPick.hidden = !picked;
    };
    document.addEventListener('selectionchange', onSelection);
    askPick.addEventListener('pointerdown', event => event.preventDefault());
    askPick.addEventListener('click', () => {
        const quote = picked;
        document.getSelection()?.removeAllRanges();
        askPick.hidden = true;
        if (quote)
            api.openHelper?.({ quote });
    });
    const personaPane = h('div', { style: { display: 'contents' } }, status, body, foot);
    const behaviorPane = h('div', { style: { display: 'contents' }, hidden: true });
    const statusPane = h('div', { style: { display: 'contents' }, hidden: true });
    const avatarPane = h('div', { style: { display: 'contents' }, hidden: true });
    let behavior = null;
    let statusTab = null;
    let avatarTab = null;
    const tabs = [['persona', sxT("HYfi8Rj6pCa")], ['behavior', sxT("nvvtG-fWDxneuy")], ['status', sxT("rU_tDbeU")], ['avatar', sxT("tZpK4I")]].map(([key, label]) => {
        const button = h('button', { type: 'button', text: label, attrs: { role: 'tab', 'aria-selected': String(key === 'persona') } });
        button.addEventListener('click', () => showTab(key));
        return { key, button };
    });
    async function showTab(key) {
        for (const tab of tabs)
            tab.button.setAttribute('aria-selected', String(tab.key === key));
        personaPane.hidden = key !== 'persona';
        behaviorPane.hidden = key !== 'behavior';
        statusPane.hidden = key !== 'status';
        avatarPane.hidden = key !== 'avatar';
        if (key === 'behavior') {
            if (!behavior) {
                const { renderBehaviorTab } = await import("../behaviorBook/view.js?v=0.58.3");
                if (behavior)
                    return;
                behavior = renderBehaviorTab({ getProfile: () => getJob().output });
                behaviorPane.replaceChildren(behavior.status, behavior.body, behavior.foot);
            }
            behavior.repaint();
        }
        else if (key === 'status') {
            if (!statusTab) {
                const { renderStatusTab } = await import("../statusBar/tab.js?v=0.58.3");
                if (statusTab)
                    return;
                statusTab = renderStatusTab({ getProfile: () => getJob().output, onLeave: () => api.close() });
                statusPane.replaceChildren(...statusTab.nodes);
            }
            statusTab.repaint();
        }
        else if (key === 'avatar') {
            if (!avatarTab) {
                const { renderAvatarTab } = await import("../avatar/view.js?v=0.58.3");
                if (avatarTab)
                    return;
                avatarTab = renderAvatarTab({ getProfile: () => getJob().output, getTarget: () => getJob().target });
                avatarPane.replaceChildren(avatarTab.status, avatarTab.body, avatarTab.foot);
            }
            avatarTab.repaint();
        }
    }
    api.statusFor = async (persona) => { await showTab('status'); statusTab?.setPersona(persona); };
    api.avatarFor = async (persona) => { await showTab('avatar'); avatarTab?.setPersona(persona); };
    api.showResultTab = async (key) => { await showTab(key === 'cardbar' ? 'status' : key); if (key === 'cardbar')
        await statusTab?.show('card'); };
    const openMore = () => openMoreMenu({ getOutput: () => getJob().output, startEditing, say, continueWriting: () => run('continue') });
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, h('div', { class: 'sx-contents sx-only-narrow' }, renderNav(api, 'stage').nodes), h('header', { class: 'sx-head sx-only-wide' }, title, iconButton('more', sxT("QrjHUbrJO6JzqbbOetw8hvYBLSAd4_Z1"), openMore), iconButton('close', sxT("8YJxKy"), () => api.close())), h('div', { class: 'sx-tabs', attrs: { role: 'tablist' } }, tabs.map(tab => tab.button), iconButton('more', sxT("QrjHUbrJO6JzqbbOetw8hvYBLSAd4_Z1"), openMore, 'sx-only-narrow sx-tabs-end')), personaPane, behaviorPane, statusPane, avatarPane, askPick);
    paint(getJob());
    return { node, dispose() { unwatch(); behavior?.dispose(); statusTab?.dispose(); avatarTab?.dispose(); clearTimeout(frame); document.removeEventListener('selectionchange', onSelection); } };
}
