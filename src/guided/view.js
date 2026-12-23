import { sxT } from "../textTable.js?v=0.58.2";
import { h, icon, autoGrow } from "../shared/dom.js?v=0.58.2";
import { errorText } from "../shared/text.js?v=0.58.2";
import { getContext } from "../host/context.js?v=0.58.2";
import { getJob, watchJob } from "../generate/job.js?v=0.58.2";
import { connectionSummary } from "../connection/payload.js?v=0.58.2";
import { getSettings } from "../settings.js?v=0.58.2";
import { watchTarget, isCharMode, isNpcMode } from "../charCard/target.js?v=0.58.2";
import { getGuided, watchGuided, setGuided, resetGuided, viewOf, stepNumber, claimQuizJob } from "./state.js?v=0.58.2";
import { cardHere } from "./run.js?v=0.58.2";
import { progress, ask } from "./parts.js?v=0.58.2";
import { sourcePage, sayPage, openingPage, pickPage, changePage } from "./steps.js?v=0.58.2";
import { playPage } from "../playAs/guidedPage.js?v=0.58.2";
import { quizPage, writingPage, failedPage, reviewPage, keepPage, usedPage, writtenText } from "./review.js?v=0.58.2";
const PAGES = { source: sourcePage, say: sayPage, opening: openingPage, play: playPage, pick: pickPage, change: changePage, quiz: quizPage, writing: writingPage, failed: failedPage, done: reviewPage, keep: keepPage, used: usedPage };
const TICKS = { source: 0, say: 1, opening: 1, play: 1, pick: 1, change: 1, quiz: 1, writing: 2, failed: 2, done: 3, keep: 3, used: 3 };
const NO_BACK = ['source', 'writing', 'used'];
function backFrom(view) {
    if (view === 'done' || view === 'failed')
        return { startedAt: 0 };
    if (view === 'quiz')
        return { quizSince: 0, step: 'source', source: '' };
    return { step: { change: 'pick', keep: 'change' }[view] || 'source' };
}
export function renderGuided(api, { body, foot, onFoot }) {
    let alive = true;
    let shown = '';
    let shownView = '';
    let live = null;
    let timer = 0;
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
    const connection = h('button', { type: 'button', class: 'sx-conn', on: { click: () => api.go('connection') } });
    const kit = {
        api,
        card: null,
        job: getJob(),
        alive: () => alive,
        repaint: () => paint(true),
        conn(action) {
            const summary = connectionSummary();
            connection.textContent = summary.ready ? `${summary.label}${summary.model ? ` · ${summary.model}` : ''}` : ("" + String(summary.label) + sxT("kiKHfvuVAUQpUrQPzOhIicogGTI"));
            connection.dataset.ready = String(summary.ready);
            return h('div', { class: 'sx-compose-row' }, connection, action);
        },
        async run(task, control) {
            note.textContent = '';
            if (control)
                control.disabled = true;
            try {
                await task();
            }
            catch (error) {
                if (alive)
                    note.textContent = errorText(error);
            }
            finally {
                if (control)
                    control.disabled = false;
            }
        },
    };
    function place(page, view) {
        const step = stepNumber(view);
        const top = NO_BACK.includes(view) ? null : h('div', { class: 'sx-gd-top' }, h('button', { type: 'button', class: 'sx-gd-back', on: { click: () => { note.textContent = ''; setGuided(backFrom(view)); } } }, icon('back', 18), h('span', { text: sxT("e5BQE1T5") })), h('span', { class: 'sx-quiz-count', text: `${step} / 3` }));
        if (view !== shownView)
            note.textContent = '';
        const hasFoot = !!page.foot?.length;
        body.replaceChildren(...[top, progress(step), ask(page.ask, TICKS[view]), ...(page.body || []), hasFoot ? null : note].filter(Boolean));
        foot.replaceChildren(...(hasFoot ? [note, ...page.foot] : []));
        onFoot(hasFoot);
        live = page.live || null;
        for (const area of body.querySelectorAll('textarea'))
            autoGrow(area);
        if (view !== shownView)
            body.closest('.sx-body')?.scrollTo?.(0, 0);
    }
    function paint(force = false) {
        clearTimeout(timer);
        timer = 0;
        if (!alive)
            return;
        const job = getJob();
        claimQuizJob(job);
        const snap = getGuided();
        const card = cardHere();
        const view = viewOf(snap, job);
        if (snap.card && snap.card !== (card?.avatar || '') && view !== 'writing') {
            resetGuided();
            return;
        }
        const { modes } = getSettings();
        const off = isNpcMode(modes) ? ['opening', 'play', 'existing', 'quiz'] : isCharMode(modes) ? ['opening', 'play', 'existing'] : [];
        if (off.includes(snap.source) && ['say', 'opening', 'play', 'pick', 'change', 'keep'].includes(view)) {
            setGuided({ step: 'source', source: '' });
            return;
        }
        kit.card = card;
        kit.job = job;
        const finished = view === 'done' || view === 'failed' ? `${job.status}|${job.startedAt}|${String(job.output || '').length}` : '';
        const key = [view, snap.source, snap.step, snap.personaId, snap.change, snap.used, card?.avatar, card?.name, modes.genderMode, modes.targetMode, modes.npcCount, finished].join('|');
        if (!force && key === shown) {
            if (live)
                live.textContent = writtenText(job);
            return;
        }
        shown = key;
        const before = shownView;
        place((PAGES[view] || sourcePage)(kit), view);
        shownView = view;
        if (before === 'writing' && view === 'done' && snap.last === 'quiz' && window.innerWidth < 900)
            api.closeHelper?.();
    }
    const schedule = () => { if (!timer)
        timer = setTimeout(() => paint(), 120); };
    const unwatchGuided = watchGuided(() => paint());
    const unwatchJob = watchJob(schedule);
    const unwatchTarget = watchTarget(schedule);
    const ctx = getContext();
    const chatType = ctx?.eventTypes?.CHAT_CHANGED;
    if (chatType)
        try {
            ctx.eventSource?.on?.(chatType, schedule);
        }
        catch { }
    paint(true);
    return {
        dispose() {
            alive = false;
            clearTimeout(timer);
            unwatchGuided();
            unwatchJob();
            unwatchTarget();
            if (chatType)
                try {
                    ctx.eventSource?.removeListener?.(chatType, schedule);
                }
                catch { }
        },
    };
}
