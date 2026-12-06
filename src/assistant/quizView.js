import { sxT } from "../textTable.js?v=0.7.2";
import { h, iconButton } from "../shared/dom.js?v=0.7.2";
import { rabbitSurvey } from "./rabbit.js?v=0.7.2";
import { planTable } from "./messageViews.js?v=0.7.2";
import { setAnswer, setPreference, swapQuestion } from "./session.js?v=0.7.2";
const NUMERALS = [sxT("4L4"), sxT("ML4"), sxT("Ts4"), sxT("DgI"), sxT("3L4"), sxT("hPU"), sxT("404"), sxT("igU")];
export function flatQuestions(quiz) {
    const out = [];
    quiz.chapters.forEach((chapter, c) => chapter.questions.forEach((question, q) => out.push({ c, q, chapter, question })));
    return out;
}
function answered(answer) {
    return !!answer && (answer.free === true || !!String(answer.own || '').trim() || (answer.picks || []).length > 0);
}
function progressBar(total, at) {
    return h('div', { class: 'sx-quiz-bar', attrs: { role: 'progressbar', 'aria-valuemin': '1', 'aria-valuemax': String(total), 'aria-valuenow': String(at + 1) } }, Array.from({ length: total }, (_, index) => h('i', { dataset: { on: String(index <= at) } })));
}
function ask(ticks, text) {
    return h('div', { class: 'sx-quiz-ask' }, rabbitSurvey(ticks), h('p', { text }));
}
export function paintQuiz(view) {
    const { head, body, foot, quiz, index, busy } = view;
    const list = flatQuestions(quiz);
    const total = list.length + 1;
    const ticks = Math.min(3, Math.floor((index / list.length) * 3));
    const back = iconButton('back', index === 0 ? sxT("2NBadk6F-2f") : sxT("e5BQEUjv"), () => (index === 0 ? view.leave() : view.go(index - 1)), 'sx-back');
    const where = h('div', { class: 'sx-quiz-where' });
    const prevButton = () => {
        if (index === 0)
            return null;
        const prev = h('button', { type: 'button', class: 'sx-btn', text: sxT("e5BQEUjv") });
        prev.addEventListener('click', () => view.go(index - 1));
        return prev;
    };
    head.replaceChildren(back, where, h('span', { class: 'sx-quiz-count', text: `${index + 1} / ${total}` }));
    if (index >= list.length) {
        where.textContent = sxT("ykyHp09zRyn2EhNLU4Tyvn11");
        const input = h('textarea', { class: 'sx-field', rows: 5, maxLength: 600, value: quiz.preference || '', placeholder: sxT("21v8t2fmljVpNqeXtxw"), attrs: { 'aria-label': sxT("nKFBFhA5Yo_jOw") } });
        input.addEventListener('input', () => setPreference(input.value));
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const submit = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("FSgt4w"), disabled: busy });
        submit.addEventListener('click', () => { note.textContent = ''; const problem = view.submit(); if (problem)
            note.textContent = problem; });
        body.replaceChildren(progressBar(total, index), ask(3, sxT("eK93lIVypT8aKiEPLOQcu_TslVuyzy")), input, note);
        foot.replaceChildren(h('div', { class: 'sx-row-btns' }, prevButton(), submit));
        return;
    }
    const { c, q, chapter, question } = list[index];
    const key = `${c}-${q}`;
    where.textContent = (sxT("Yba") + String(NUMERALS[c] || c + 1) + sxT("EG_7SC9Dwe4") + String(chapter.title));
    const current = quiz.answers[key] || {};
    const picks = current.picks || [];
    let writing = view.writing === key || !!String(current.own || '').trim();
    const next = () => view.go(index + 1);
    const save = answer => { setAnswer(c, q, answer); };
    const options = h('div', { class: 'sx-quiz-options', attrs: { role: 'group', 'aria-label': question.text } }, question.options.map(option => {
        const on = picks.includes(option.label);
        const button = h('button', { type: 'button', class: 'sx-quiz-option', attrs: { 'aria-pressed': String(on) } }, h('b', { text: option.label }), option.hint ? h('span', { text: option.hint }) : null);
        button.addEventListener('click', () => {
            view.writing = '';
            if (question.max === 1) {
                save({ picks: [option.label] });
                view.repaint();
                view.later(next);
                return;
            }
            const set = on ? picks.filter(label => label !== option.label) : [...picks, option.label].slice(-question.max);
            save(set.length ? { picks: set } : null);
            view.repaint();
        });
        return button;
    }));
    const free = h('button', { type: 'button', class: 'sx-quiz-ghost', text: sxT("gP7ETw"), attrs: { 'aria-pressed': String(current.free === true) } });
    free.addEventListener('click', () => { view.writing = ''; save({ free: true }); view.repaint(); view.later(next); });
    const own = h('button', { type: 'button', class: 'sx-quiz-ghost', text: sxT("o1Kppv2r"), attrs: { 'aria-pressed': String(writing) } });
    own.addEventListener('click', () => { view.writing = writing ? '' : key; if (writing)
        save(null); view.repaint(); });
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' }, text: view.problem?.key === key ? view.problem.text : '' });
    const swap = h('button', { type: 'button', class: 'sx-quiz-ghost', text: busy ? sxT("yEkwQlWi") : sxT("yESQEUjv"), disabled: busy });
    swap.addEventListener('click', async () => {
        view.writing = '';
        view.problem = null;
        swap.disabled = true;
        swap.textContent = sxT("yEkwQlWi");
        const problem = await swapQuestion(c, q);
        if (problem)
            view.problem = { key, text: problem };
        view.repaint();
    });
    const parts = [progressBar(total, index), ask(ticks, question.text), question.max > 1 ? h('p', { class: 'sx-quiz-hint', text: (sxT("rnN_fPu0we4") + String(question.max) + sxT("v_uaP4")) }) : null, options, h('div', { class: 'sx-quiz-ghosts' }, free, own, swap)];
    if (writing) {
        const input = h('textarea', { class: 'sx-field', rows: 2, maxLength: 200, value: current.own || '', placeholder: sxT("GwtQBIPZp9Z9XkSDtOQ"), attrs: { 'aria-label': sxT("o1Kppv2r") } });
        input.addEventListener('input', () => { save(input.value.trim() ? { own: input.value } : null); nextButton.textContent = input.value.trim() ? sxT("e-BQEUjv") : sxT("ksnpVw"); });
        parts.push(input);
        if (view.writing === key)
            view.later(() => input.focus(), 30);
    }
    parts.push(note);
    body.replaceChildren(...parts.filter(Boolean));
    const nextButton = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: answered(current) ? sxT("e-BQEUjv") : sxT("ksnpVw") });
    nextButton.addEventListener('click', next);
    foot.replaceChildren(h('div', { class: 'sx-row-btns' }, prevButton(), nextButton));
}
export function paintWaiting(view, text) {
    const stop = h('button', { type: 'button', class: 'sx-btn', text: sxT("xZcCBw") });
    stop.addEventListener('click', () => view.stop());
    const away = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("PhzB4w") });
    away.addEventListener('click', () => view.background());
    view.head.replaceChildren(h('div', { class: 'sx-quiz-where', text: sxT("vGV4kLKi3EdJ2QqJfaBBty") }));
    const line = h('p', { class: 'sx-as-live', text, attrs: { role: 'status' } });
    view.body.replaceChildren(ask(3, sxT("_o9k01xC5t9erw")), line);
    view.foot.replaceChildren(h('div', { class: 'sx-row-btns' }, stop, away));
    return line;
}
export function paintPlan(view) {
    const { head, body, foot, plan, say, busy } = view;
    head.replaceChildren(iconButton('back', sxT("zRDQ-yhBMft7lw"), () => view.back(), 'sx-back'), h('div', { class: 'sx-quiz-where', text: sxT("cJ12hzJe_iNPUEoA") }));
    body.replaceChildren(ask(3, say || sxT("cuG9C7TEtZRbvjw7n5rxhR-ajpzM-inBftv")), plan.direction ? h('p', { class: 'sx-as-direction', text: plan.direction }) : null, planTable(plan.actions));
    const chat = h('button', { type: 'button', class: 'sx-btn', text: sxT("YB1TBOEa") });
    chat.addEventListener('click', () => view.leave());
    const use = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("tS0vgNupoBk"), disabled: busy });
    use.addEventListener('click', () => view.accept());
    foot.replaceChildren(h('div', { class: 'sx-row-btns' }, chat, use));
}
