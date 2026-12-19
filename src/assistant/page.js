import { sxT } from "../textTable.js?v=0.51.2";
import { h, icon, iconButton, replace, revealNewest } from "../shared/dom.js?v=0.51.2";
import { tapTwice } from "../shared/tapTwice.js?v=0.51.2";
import { formatCount, errorText } from "../shared/text.js?v=0.51.2";
import { openSheet } from "../panel/sheet.js?v=0.51.2";
import { getJob, watchJob } from "../generate/job.js?v=0.51.2";
import { getSettings } from "../settings.js?v=0.51.2";
import { isCharMode, isNpcMode, watchTarget } from "../charCard/target.js?v=0.51.2";
import { openTargetPicker, targetShort } from "../charCard/targetPicker.js?v=0.51.2";
import { rabbitRow, renderEntry } from "./messageViews.js?v=0.51.2";
import { paintQuiz, paintPlan, paintWaiting, flatQuestions } from "./quizView.js?v=0.51.2";
import { getAssistant, watchAssistant, openAssistant, askQuiz, submitQuiz, sendMessage, retryLast, acceptPlan, answerAsk, undoEntry, stopThinking, toggleHandsOff, clearChat, rereadCard } from "./session.js?v=0.51.2";
const THINKING = { quiz: sxT("yq1QJjZkQBWaHw"), plan: sxT("LncYwwid6neDZ2Lo"), swap: sxT("WuHeDfjv"), chat: sxT("BZqzvI") };
const MAX_TEXT = 2000;
const whoNow = () => { const { modes } = getSettings(); return isNpcMode(modes) ? 'npc' : isCharMode(modes) ? 'char' : 'user'; };
const HINT = { user: sxT("1Hr1vGOXjBYBZkqJlVJP5y"), char: sxT("1Hr1vGOXjBYBZkqJzZsYEI"), npc: sxT("vQd9Bk3Xu7O3gbi-6XIe4jln") };
function hello(card) {
    const who = whoNow();
    if (!card.available)
        return (sxT("CpIzpuRRBLDwnFrJn-URk_68") + String(card.reason) + sxT("2RwgIeJujao0IVuSAWNiS-Zr") + String(HINT[who]) + sxT("4Kk"));
    if (who === 'npc')
        return (sxT("QXOOKjg9") + String(card.charName) + sxT("a6t7xNNTmRFBeuiHCnM8oKq0srjsv_t4FfAbn9yxlwhWgiBdtV3pfgsCCSX9dGkGg4H7iePqazkWT6X0Gz3FLiuh9PnXUXZc"));
    if (who === 'char')
        return (sxT("UmgObtjeUeYnD3ZK") + String(card.charName) + sxT("HKwYATVX_H0HuNj2MrMFDKaUeXZJFrY-Gn2iaKFZeOLu4lqvMh_iy2c7qfaYAEpMDomQ9d9_njaeNF-sxHf"));
    return (sxT("UmgObtjeUeYnD3ZK") + String(card.charName) + sxT("G7Ls427Z_JfABspUz5fB0KYvI590eaUL7n2J2QfOEoMNKW8jygfMCV5-PRQ3mRkGZgvzgTP0"));
}
export function renderAssistantPage(api, { docked = false } = {}) {
    const head = h('header', { class: 'sx-head sx-as-head' });
    const body = h('div', { class: 'sx-body sx-as-body' });
    const foot = h('footer', { class: 'sx-foot' });
    let view = 'chat';
    let quizIndex = 0;
    let writing = '';
    let problem = null;
    let scrolled = -1;
    let shown = '';
    let live = null;
    let jobLive = null;
    let painted = -1;
    let timer = 0;
    let frame = 0;
    let alive = true;
    let ready = false;
    const chips = h('div', { class: 'sx-as-chips' });
    const compose = h('div', { class: 'sx-as-compose' });
    const meta = h('p', { class: 'sx-as-meta' });
    const input = h('textarea', { class: 'sx-field sx-as-input', rows: 1, maxLength: MAX_TEXT, placeholder: sxT("1Hr1vGOXjBYBZkqJlVJP5y"), attrs: { 'aria-label': sxT("ZSSHFaKf3Wf") } });
    const fitInput = () => { input.style.height = 'auto'; input.style.height = `${Math.min(120, input.scrollHeight + 2)}px`; };
    function submitDraft() {
        const text = input.value;
        if (!text.trim() || getAssistant().status === 'thinking')
            return;
        input.value = '';
        fitInput();
        send(text);
    }
    input.addEventListener('input', fitInput);
    input.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229)
            return;
        if (window.matchMedia?.('(pointer: coarse)').matches)
            return;
        event.preventDefault();
        submitDraft();
    });
    const later = (fn, ms = 220) => { clearTimeout(timer); timer = setTimeout(() => { if (alive)
        fn(); }, ms); };
    const show = next => { clearTimeout(timer); view = next; shown = ''; paint(); };
    const liveText = snap => ("" + String(THINKING[snap.kind] || sxT("BZqzvI")) + sxT("afqVz9hR4YrZKlYq") + String(formatCount(snap.chars)) + sxT("v_cnTw"));
    async function startQuiz() {
        if (await askQuiz() && alive) {
            quizIndex = 0;
            show('quiz');
        }
    }
    function send(text) {
        const clean = String(text || '').trim();
        if (!clean || getAssistant().status === 'thinking')
            return;
        sendMessage(clean);
    }
    const act = {
        send, openQuiz: () => { quizIndex = getAssistant().record.quiz.submitted ? 0 : resumeAt(); show('quiz'); }, acceptPlan: () => acceptPlan(),
        answer: answerAsk, undo: undoEntry, showStage: () => api.showStage(),
        retry: kind => (kind === 'quiz' ? startQuiz() : retryLast(kind).then(ok => { if (ok && kind === 'plan' && alive && getAssistant().record.plan)
            show('plan'); })),
    };
    function resumeAt() {
        const quiz = getAssistant().record.quiz;
        const list = flatQuestions(quiz);
        const first = list.findIndex(item => !quiz.answers[`${item.c}-${item.q}`]);
        return first < 0 ? list.length : first;
    }
    function openMore() {
        openSheet(sxT("PYdvT4"), close => {
            const reread = h('button', { type: 'button', class: 'sx-btn', text: sxT("DDwaMQLE45v") });
            reread.addEventListener('click', () => { rereadCard(); close(); });
            const clear = h('button', { type: 'button', class: 'sx-btn', text: sxT("7p-u9k6F-2f") });
            clear.addEventListener('click', () => { if (tapTwice(clear, sxT("5prpO0i-mkcg_WWZ"))) {
                clearChat();
                close();
            } });
            return [h('div', { class: 'sx-menu' }, reread, clear)];
        });
    }
    function paintChatHead(snap) {
        const toggle = h('input', { type: 'checkbox', checked: snap.handsOff, attrs: { 'aria-label': sxT("Y8Yjv4") } });
        toggle.addEventListener('change', () => toggleHandsOff(toggle.checked));
        const { card } = snap;
        const sub = !ready ? '' : card.available ? `${card.charName} · ${card.bookCount ? (sxT("4Y-GgqRkwe4") + String(card.bookCount) + sxT("v_uozw")) : sxT("C1xSB1oP")}` : card.reason;
        const target = h('small', { class: 'sx-as-target' }, h('span', { text: targetShort(getSettings().modes) }), h('button', { type: 'button', class: 'sx-as-link', text: sxT("8mm"), on: { click: () => openTargetPicker() } }));
        replace(head, docked ? null : iconButton('back', sxT("KDRIq4"), () => api.go('main'), 'sx-back'), h('div', { class: 'sx-as-title' }, docked ? null : h('h2', { text: sxT("PYdvT4") }), h('small', { text: sub }), target), h('label', { class: 'sx-as-hands' }, h('span', { text: sxT("Y8Yjv4") }), h('span', { class: 'sx-switch' }, toggle, h('span'))), iconButton('more', sxT("QrjHUbrJROZYve5eVZWQmUiwRYnlYSGn"), openMore), docked ? null : iconButton('close', sxT("8YJxKy"), () => api.close()));
    }
    function paintChat(snap) {
        const { record, card } = snap;
        const busy = snap.status === 'thinking';
        const job = getJob();
        paintChatHead(snap);
        const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 120;
        const latestQuiz = [...record.log].reverse().find(item => item.quiz)?.id || '';
        const rows = record.log.map((entry, index) => renderEntry(entry, { record, busy, latestQuiz, isLast: index === record.log.length - 1 && !busy, act }));
        const last = record.log[record.log.length - 1];
        const newest = ready && record.log.length > painted && last && last.t !== 'me' ? rows[rows.length - 1] : null;
        if (ready)
            painted = record.log.length;
        if (!ready)
            rows.length = 0;
        else if (!record.log.length) {
            rows.push(rabbitRow(h('p', { class: 'sx-as-say', text: hello(card) })));
        }
        live = busy ? h('p', { class: 'sx-as-live', text: liveText(snap), attrs: { role: 'status' } }) : null;
        if (live)
            rows.push(rabbitRow(live));
        jobLive = job.status === 'running' ? h('span', { text: (sxT("7Am7h3x-rWh3P-Qu_P4S__bzcjiA24") + String(formatCount(job.text.length)) + sxT("v_cnTw")) }) : null;
        if (jobLive) {
            const see = h('button', { type: 'button', class: 'sx-as-link sx-only-narrow', text: sxT("efHHmFNK") });
            see.addEventListener('click', () => api.showStage());
            rows.push(h('div', { class: 'sx-as-done' }, jobLive, see));
        }
        body.replaceChildren(...rows.filter(Boolean));
        revealNewest(body, newest, nearBottom || busy);
        const unsent = !!record.quiz && !record.quiz.submitted && Object.keys(record.quiz.answers).length > 0;
        const working = busy || job.status === 'running';
        const quick = (working ? [[sxT("PhzB4w"), () => api.close()]] : [
            card.available && ready && whoNow() !== 'npc' ? [record.quiz ? sxT("5p7SJDi-XSQv4oLo") : sxT("L_K0YTNP"), event => { if (!unsent || tapTwice(event.currentTarget, sxT("3UHExUoraeIOnA0l7Fm9uv-JftDIcJRQBU4")))
                    startQuiz(); }] : null,
            [sxT("eZZObQiyDNthUaBb"), () => send(sxT("eZZObQiyDNthUaBb"))],
            job.output.trim() ? [sxT("ltZObr_72k9ZsS_A"), () => send(sxT("mvk-mzZo-E6wXYhqaRt1Ltq0dU4"))] : null,
        ]).filter(Boolean).map(([label, run]) => {
            const chip = h('button', { type: 'button', class: 'sx-as-chip', text: label });
            chip.addEventListener('click', run);
            return chip;
        });
        const go = busy
            ? h('button', { type: 'button', class: 'sx-as-send', dataset: { stop: 'true' }, attrs: { 'aria-label': sxT("xZcCBw"), title: sxT("xZcCBw") }, on: { click: () => stopThinking() } }, icon('stop'))
            : h('button', { type: 'button', class: 'sx-as-send', attrs: { 'aria-label': sxT("yHo5yI"), title: sxT("yHo5yI") }, on: { click: submitDraft } }, icon('up'));
        chips.replaceChildren(...quick);
        input.placeholder = HINT[whoNow()];
        compose.replaceChildren(input, go);
        meta.textContent = record.requests ? (sxT("vCO68KculACfzw") + String(record.requests) + sxT("z-LrIG0EQvy")) : '';
        if (chips.parentNode !== foot)
            foot.replaceChildren(chips, compose, meta);
        fitInput();
    }
    function paint() {
        frame = 0;
        if (!alive)
            return;
        const snap = getAssistant();
        const { record } = snap;
        if (view === 'quiz' && !record.quiz)
            view = 'chat';
        if (view === 'plan' && !record.plan && snap.kind !== 'plan')
            view = 'chat';
        const last = record.log[record.log.length - 1];
        const key = [ready, view, quizIndex, writing, snap.status, snap.kind, snap.handsOff, record.log.length, last?.id, record.log.filter(item => item.undone).length,
            record.log.filter(item => item.t === 'ask').map(item => item.state).join(), !!record.quiz?.submitted,
            record.plan?.id, !!record.quiz, record.requests, getJob().status, snap.card.cardKey, snap.card.available, getSettings().modes.targetMode, getSettings().modes.npcCount].join('|');
        if (key === shown) {
            if (live)
                live.textContent = liveText(snap);
            if (jobLive)
                jobLive.textContent = (sxT("7Am7h3x-rWh3P-Qu_P4S__bzcjiA24") + String(formatCount(getJob().text.length)) + sxT("v_cnTw"));
            return;
        }
        shown = key;
        head.dataset.view = view;
        const busy = snap.status === 'thinking';
        if (view === 'quiz' && snap.kind === 'plan') {
            live = paintWaiting({ head, body, foot, stop: stopThinking, background: () => api.close() }, liveText(snap));
            jobLive = null;
            return;
        }
        if (view === 'quiz') {
            live = null;
            jobLive = null;
            paintQuiz({
                head, body, foot, quiz: record.quiz, index: quizIndex, busy, later,
                get writing() { return writing; }, set writing(value) { writing = value; },
                get problem() { return problem; }, set problem(value) { problem = value; },
                go: index => { quizIndex = index; writing = ''; problem = null; show('quiz'); },
                leave: () => show('chat'),
                repaint: () => { shown = ''; paint(); },
                submit() {
                    try {
                        submitQuiz().then(ok => { if (alive)
                            show(ok && getAssistant().record.plan ? 'plan' : 'chat'); });
                        return '';
                    }
                    catch (error) {
                        return errorText(error);
                    }
                },
            });
            if (scrolled !== quizIndex) {
                scrolled = quizIndex;
                body.scrollTop = 0;
            }
            return;
        }
        if (view === 'plan' && record.plan) {
            live = null;
            jobLive = null;
            const say = record.log.find(item => item.planId === record.plan.id)?.text;
            paintPlan({ head, body, foot, plan: record.plan, say, busy, back: () => { quizIndex = record.quiz ? flatQuestions(record.quiz).length : 0; show(record.quiz ? 'quiz' : 'chat'); }, leave: () => show('chat'), accept: () => { acceptPlan(); show('chat'); } });
            body.scrollTop = 0;
            return;
        }
        scrolled = -1;
        paintChat(snap);
    }
    const schedule = () => { if (!frame)
        frame = setTimeout(paint, 120); };
    const unwatch = watchAssistant(schedule);
    const unwatchJob = watchJob(schedule);
    const unwatchTarget = watchTarget(schedule);
    paint();
    openAssistant().then(() => { ready = true; if (alive) {
        shown = '';
        paint();
    } });
    async function quiz(mode) {
        await openAssistant();
        if (!alive)
            return;
        ready = true;
        const snap = getAssistant();
        if (snap.record.quiz && !snap.record.quiz.submitted)
            act.openQuiz();
        else if (mode === 'start' && snap.status !== 'thinking')
            await startQuiz();
        else {
            shown = '';
            paint();
        }
    }
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, head, body, foot);
    return { node, quiz, dispose() { alive = false; unwatch(); unwatchJob(); unwatchTarget(); clearTimeout(timer); clearTimeout(frame); } };
}
