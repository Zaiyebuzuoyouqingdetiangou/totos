import { sxT } from "../textTable.js?v=0.86.1";
import { i as isPanelOpen, a as applyTheme, w as watchPanel, o as openPanel } from "./ball.js?v=0.86.1";
import { Y as getJob, a2 as watchJob, a5 as bringBack } from "./chat.js?v=0.86.1";
import { Y as formatCount, Z as noteFreeze } from "./idle.js?v=0.86.1";
import { t as toast, X as ensureStyle } from "./boot.js?v=0.86.1";
let pill = null;
let frame = 0;
let pendingDone = false;
let told = '';
let helper = null;
let helperPending = false;
let helperTold = false;
let target = 'stage';
const tasks = [];
let opener = null;
function show(text, state, where) {
    target = where;
    pill.textContent = text;
    pill.dataset.state = state;
    if (pill.dataset.open === 'true')
        return;
    pill.dataset.open = 'true';
    try {
        pill.showPopover?.();
    }
    catch { }
}
function hide() {
    if (!pill || pill.dataset.open !== 'true')
        return;
    pill.dataset.open = 'false';
    try {
        pill.hidePopover?.();
    }
    catch { }
}
function helperNews(snap) {
    const last = snap.record.log[snap.record.log.length - 1];
    if (last?.t === 'ask' && last.state === 'open')
        return [sxT("LpE8PW9z39hxulu_mKs6cSz1GlcrdgAJRvgNL0tt7H4Y3y"), 'done', sxT("dhTICd8sfZ3sqA1FxakVQ184YQY8K57YS4ndpeYKoEnC6WkG")];
    if (last?.t === 'note' && last.kind === 'error')
        return [sxT("sUP7x6lOletsQf9pOOnM4FMk-KqQzeHKg-jufMwClEQ"), 'error', sxT("qJdovee60v3orLW4ZhwvLq3h2gidwUADRDGoxhTKjb8Tm4")];
    return [sxT("S_jXCzK3fvPHGQBdex39ZmjehaLPfR9_0Ps13PJW"), 'done', sxT("OCaB8odPzTgIhvei1M41yLGp1AlCQe3oOdevo-ASbna")];
}
function waitingForYou(snap) {
    const last = snap.record.log[snap.record.log.length - 1];
    return last?.t === 'ask' && last.state === 'open';
}
function showHelperNews(snap) {
    const [text, state, message] = helperNews(snap);
    if (!helperTold) {
        helperTold = true;
        toast(state === 'error' ? 'warning' : 'success', message);
    }
    show(text, state, 'assistant');
}
function paint() {
    frame = 0;
    if (!pill)
        return;
    const job = getJob();
    if (isPanelOpen()) {
        pendingDone = false;
        helperPending = false;
        for (const task of tasks)
            task.news = '';
        hide();
        return;
    }
    if (job.status === 'running') {
        pendingDone = true;
        told = '';
        show((sxT("hQ9N1LwzNS1JR5J2csgJ64") + String(formatCount(job.text.length)) + sxT("v_cnTw")), 'running', 'stage');
        return;
    }
    const snap = helper?.get();
    if (snap?.status === 'thinking') {
        show((sxT("S_jXCzK3fvPHGQBdex0oZ0Bq2yfUx8qBfSA0brmb") + String(formatCount(snap.chars)) + sxT("v_cnTw")), 'running', 'assistant');
        return;
    }
    if (helperPending && waitingForYou(snap)) {
        showHelperNews(snap);
        return;
    }
    if (pendingDone) {
        if (told !== job.status) {
            told = job.status;
            if (job.status === 'done')
                toast('success', sxT("UzuTfs243A-Ihvei1M41yLGp1AlCQe3oOdnWL-ASbna"));
            else if (job.status === 'error' || job.status === 'interrupted')
                toast('warning', sxT("KQbdlOSIAIx-H0_Dwzvr8XgVACwEjzsn6ZBxzTTPVLu-Tj9vd8v"));
        }
        if (job.status === 'done') {
            show(sxT("oUBUouxYKvvELUse2UG0wtz6w8bM-bsVd6w"), 'done', 'stage');
            return;
        }
        if (job.status === 'error') {
            show(sxT("7CbyaQBVmzh3mxLVFv03Fw1jHWTyRRxunc4sVy"), 'error', 'stage');
            return;
        }
        if (job.status === 'interrupted' || job.status === 'stopped') {
            show(sxT("7CbyaQBVmzh3mwuvfX-Q-NUDHWTyRRxunc4sVy"), 'error', 'stage');
            return;
        }
    }
    if (helperPending) {
        showHelperNews(snap);
        return;
    }
    const busy = tasks.find(task => task.busy);
    if (busy) {
        const count = busy.state().count;
        show((sxT("dOAY0R_Hhh9fzw") + String(busy.texts.busy) + String(count ? (sxT("afqVz9hR4YrZKlYq") + String(formatCount(count)) + sxT("v_cnTw")) : '…')), 'running', busy.key);
        return;
    }
    const news = tasks.find(task => task.news);
    if (news) {
        show((sxT("dOAY0R_Hhh9fzw") + String(news.news === 'ok' ? news.texts.ok : news.texts.bad) + sxT("pYoNgB89rWIPwI")), news.news === 'ok' ? 'done' : 'error', news.key);
        return;
    }
    hide();
}
function schedule(busy) {
    if (!frame)
        frame = setTimeout(paint, busy ? 500 : 0);
}
function initPill(onOpen) {
    if (pill)
        return;
    opener = onOpen;
    pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'sx-root sx-pill';
    applyTheme(pill);
    pill.setAttribute('popover', 'manual');
    pill.dataset.open = 'false';
    pill.addEventListener('click', () => {
        pendingDone = false;
        helperPending = false;
        for (const task of tasks)
            if (task.key === target)
                task.news = '';
        hide();
        onOpen(target);
    });
    document.body.append(pill);
    watchJob(job => schedule(job.status === 'running'));
    watchPanel(() => paint());
}
function trackHelper(get, watch) {
    if (helper)
        return;
    helper = { get };
    let seen = get().record.log.length;
    watch(snap => {
        const grew = snap.record.log.length !== seen;
        seen = snap.record.log.length;
        if (!isPanelOpen() && (snap.status === 'thinking' || grew)) {
            if (!helperPending)
                helperTold = false;
            helperPending = true;
        }
        schedule(snap.status === 'thinking');
    });
}
function trackTask(task) {
    if (tasks.some(item => item.key === task.key))
        return;
    const entry = { ...task, busy: !!task.state().busy, news: '' };
    tasks.push(entry);
    task.watch(() => {
        const now = task.state();
        const finished = entry.busy && !now.busy;
        entry.busy = !!now.busy;
        if (finished && typeof now.ok === 'boolean' && !task.showing()) {
            entry.news = now.ok ? 'ok' : 'bad';
            toast(now.ok ? 'success' : 'warning', ("" + String(now.ok ? task.texts.ok : task.texts.bad) + sxT("cMEpOHEdAgVnkjXK")), () => { entry.news = ''; hide(); opener?.(entry.key); });
        }
        schedule(entry.busy);
    });
}
let first = true;
async function openFromEntry(view) {
    const began = performance.now();
    await ensureStyle();
    if (first) {
        first = false;
        initPill(where => (where === 'assistant' ? openPanel('side', 'assistant')
            : ['tidy', 'looks'].includes(where) ? openPanel('side', 'library', where)
                : openPanel('stage', 'main', where === 'stage' ? '' : where)));
        if ((await bringBack()).unfinished)
            view = 'stage';
    }
    await openPanel(view);
    const cost = performance.now() - began;
    if (cost > 500)
        noteFreeze(cost, sxT("OJu9FWEd0F8"));
}
const boot = Object.freeze(Object.defineProperty({
    __proto__: null,
    openFromEntry
}, Symbol.toStringTag, { value: 'Module' }));
export { trackTask as a, boot as b, trackHelper as t };
