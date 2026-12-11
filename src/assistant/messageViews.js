import { sxT } from "../textTable.js?v=0.33.1";
import { h, icon } from "../shared/dom.js?v=0.33.1";
import { tapTwice } from "../shared/tapTwice.js?v=0.33.1";
import { rabbitFace } from "./rabbit.js?v=0.33.1";
import { planRows } from "./actions.js?v=0.33.1";
function quizCount(quiz) {
    return quiz.chapters.reduce((sum, chapter) => sum + chapter.questions.length, 0);
}
export function rabbitRow(...children) {
    return h('div', { class: 'sx-as-ai' }, rabbitFace(), h('div', { class: 'sx-as-ai-body' }, children));
}
export function planTable(actions) {
    return h('dl', { class: 'sx-as-rows' }, planRows(actions).map(([label, value]) => h('div', null, h('dt', { text: label }), h('dd', { text: value }))));
}
function aiEntry(entry, ctx) {
    const { record, act } = ctx;
    const parts = [entry.text ? h('p', { class: 'sx-as-say', text: entry.text }) : null];
    if (entry.direction)
        parts.push(h('p', { class: 'sx-as-direction', text: entry.direction }));
    for (const direction of entry.directions || []) {
        const pick = h('button', { type: 'button', class: 'sx-btn', text: sxT("eTjOzg_i"), disabled: ctx.busy });
        pick.addEventListener('click', () => act.send((sxT("9B7tvrg9") + String(direction.title) + sxT("pl-e8Kl38Ey68w"))));
        parts.push(h('div', { class: 'sx-as-card' }, h('b', { text: direction.title }), h('p', { text: direction.pitch }), direction.why ? h('small', { text: direction.why }) : null, pick));
    }
    if (entry.quiz && record.quiz && ctx.latestQuiz === entry.id) {
        const started = Object.keys(record.quiz.answers).length > 0;
        const open = h('button', { type: 'button', class: record.quiz.submitted ? 'sx-btn' : 'sx-btn sx-btn-primary', text: record.quiz.submitted ? sxT("0zMCyRDU") : started ? sxT("qzZQ1Is-") : sxT("7ZRjTy") });
        open.addEventListener('click', () => act.openQuiz());
        parts.push(h('div', { class: 'sx-as-card sx-as-card-row' }, h('div', null, h('b', { text: (sxT("qFp7-K_Hhh9fzw") + String(quizCount(record.quiz)) + sxT("v_C02I")) }), h('small', { text: sxT("2d83ec1WkBqliRjjj_Mgi_ewr8nGOy") })), open));
    }
    if (entry.planId && record.plan?.id === entry.planId) {
        const use = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("tS0vgNupoBk"), disabled: ctx.busy });
        use.addEventListener('click', () => act.acceptPlan());
        parts.push(h('div', { class: 'sx-as-card' }, planTable(record.plan.actions), use));
    }
    if (ctx.isLast && entry.choices?.length) {
        parts.push(h('div', { class: 'sx-as-chips' }, entry.choices.map(choice => {
            const chip = h('button', { type: 'button', class: 'sx-as-chip', text: choice, disabled: ctx.busy });
            chip.addEventListener('click', () => act.send(choice));
            return chip;
        })));
    }
    return rabbitRow(parts);
}
function doneEntry(entry, ctx) {
    const row = h('div', { class: 'sx-as-done', dataset: { undone: String(!!entry.undone) } }, icon('check', 16), h('span', { text: entry.label }));
    if (entry.stage) {
        const see = h('button', { type: 'button', class: 'sx-as-link sx-only-narrow', text: sxT("efHHmFNK") });
        see.addEventListener('click', () => ctx.act.showStage());
        row.append(see);
    }
    if (entry.undone)
        row.append(h('small', { text: sxT("a_4fV8dT") }));
    else if (entry.undo) {
        const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4") });
        undo.addEventListener('click', () => { if (tapTwice(undo, sxT("0Sw60lpkwUf")))
            ctx.act.undo(entry.id); });
        row.append(undo);
    }
    return row;
}
const ASK_STATE = { yes: sxT("a_T7Zbej"), no: sxT("Su2rEy_7"), gone: sxT("4zsqVI_7") };
function askEntry(entry, ctx) {
    if (entry.state !== 'open')
        return h('div', { class: 'sx-as-done', dataset: { undone: String(entry.state !== 'yes') } }, h('span', { text: entry.label }), h('small', { text: ASK_STATE[entry.state] || '' }));
    const yes = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: entry.yes || sxT("cPC") });
    const no = h('button', { type: 'button', class: 'sx-btn', text: sxT("LZi1P4") });
    yes.addEventListener('click', () => { yes.disabled = true; no.disabled = true; ctx.act.answer(entry.id, true); });
    no.addEventListener('click', () => ctx.act.answer(entry.id, false));
    return h('div', { class: 'sx-as-card sx-as-ask' }, h('p', { text: entry.label }), h('div', { class: 'sx-row-btns' }, yes, no));
}
function noteEntry(entry, ctx) {
    const note = h('p', { class: 'sx-note sx-as-note', dataset: { kind: entry.kind || '' }, text: entry.text });
    if (!entry.retry || !ctx.isLast)
        return note;
    const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("0SOK8gpkwUf"), disabled: ctx.busy });
    again.addEventListener('click', () => ctx.act.retry(entry.retry));
    return h('div', { class: 'sx-as-retry' }, note, again);
}
export function renderEntry(entry, ctx) {
    if (entry.t === 'ai')
        return aiEntry(entry, ctx);
    if (entry.t === 'me')
        return h('div', { class: 'sx-as-me', text: entry.text });
    if (entry.t === 'done')
        return doneEntry(entry, ctx);
    if (entry.t === 'ask')
        return askEntry(entry, ctx);
    if (entry.t === 'note')
        return noteEntry(entry, ctx);
    return null;
}
