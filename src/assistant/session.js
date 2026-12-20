import { sxT } from "../textTable.js?v=0.52.1";
import { sendChat } from "../connection/send.js?v=0.52.1";
import { errorText } from "../shared/text.js?v=0.52.1";
import { getSettings } from "../settings.js?v=0.52.1";
import { quizRequest, swapRequest, chatRequest, formatQuizAnswers } from "../prompt/assistantRequest.js?v=0.52.1";
import { readCard, settingsForModel, relationsForModel, resultForModel, knownPeople } from "./context.js?v=0.52.1";
import { loadCard, saveCard, clearCard, blankCard, newId, handsOff, setHandsOff } from "./store.js?v=0.52.1";
import { createRunner } from "./runner.js?v=0.52.1";
import { symbolKey } from "../charCard/target.js?v=0.52.1";
import { trackHelper } from "../generate/pill.js?v=0.52.1";
import { prepareQuiz, chosenLevel, dropSkipped, pinLevel } from "./quizRules.js?v=0.52.1";
const NO_CARD = '_none';
const listeners = new Set();
let controller = null;
const state = { card: { available: false, reason: '', cardKey: '', charName: '', sources: [], bookCount: 0, mark: '' }, record: blankCard(), key: NO_CARD, status: 'idle', kind: '', chars: 0 };
let loadedKey = '';
export function getAssistant() {
    return { card: state.card, record: state.record, status: state.status, kind: state.kind, chars: state.chars, handsOff: handsOff() };
}
export function watchAssistant(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
function emit() {
    const snapshot = getAssistant();
    for (const fn of listeners) {
        try {
            fn(snapshot);
        }
        catch { }
    }
}
function changed() {
    saveCard(state.key, state.record);
    emit();
}
function push(entry) {
    const full = { id: newId(), ...entry };
    state.record.log.push(full);
    changed();
    return full;
}
const runner = createRunner({ card: () => state.card, push, changed, spent: () => { state.record.requests += 1; } });
export async function openAssistant() {
    const card = await readCard();
    const key = card.cardKey || NO_CARD;
    if (key !== loadedKey && state.status !== 'thinking') {
        const record = await loadCard(key);
        if (state.status !== 'thinking') {
            state.key = key;
            state.record = record;
            loadedKey = key;
        }
    }
    state.card = card;
    emit();
    return getAssistant();
}
async function think(kind, build) {
    if (state.status === 'thinking')
        throw new Error(sxT("0CTCfB2CINvlrbWjwzmHwtz6f8SSctJGftv"));
    const request = build();
    const own = controller = new AbortController();
    Object.assign(state, { status: 'thinking', kind, chars: 0 });
    state.record.requests += 1;
    emit();
    const send = maxTokens => sendChat({
        system: request.system, user: request.user, maxTokens, signal: own.signal,
        onText(text) { state.chars = text.length; emit(); },
    });
    try {
        return request.parse(await send(request.maxTokens));
    }
    catch (error) {
        if (own.signal.aborted)
            return null;
        throw error;
    }
    finally {
        if (controller === own)
            controller = null;
        Object.assign(state, { status: 'idle', kind: '', chars: 0 });
        emit();
    }
}
export function stopThinking() {
    controller?.abort();
}
function newTurn() {
    state.record.requests = 0;
    for (const item of state.record.log)
        if (item.t === 'ask' && item.state === 'open')
            item.state = 'gone';
}
function oops(error, retry = '') {
    push({ t: 'note', kind: 'error', text: errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl")), retry });
}
export async function askQuiz() {
    const { card, record } = state;
    newTurn();
    try {
        const quiz = await think('quiz', () => quizRequest({ references: card.available ? card.sources : [], settings: settingsForModel(), asked: record.asked, target: targetNow() }));
        if (!quiz)
            return false;
        if (quiz.digest) {
            record.digest = quiz.digest;
            record.mark = card.mark;
        }
        record.quiz = { opening: quiz.opening, chapters: prepareQuiz(quiz.chapters), answers: {}, preference: '' };
        record.plan = null;
        for (const chapter of quiz.chapters)
            for (const question of chapter.questions)
                if (!question.setting)
                    record.asked.push(question.text);
        push({ t: 'ai', text: quiz.opening || sxT("WqDI89-yGtuRKrOwx1ZgFc0r9boF_4"), quiz: true });
        return true;
    }
    catch (error) {
        oops(error, 'quiz');
        return false;
    }
}
export async function swapQuestion(c, q) {
    const { record } = state;
    const old = record.quiz?.chapters[c]?.questions[q];
    if (!old)
        return '';
    try {
        if (!record.digest)
            throw new Error(sxT("aQQ8UWKeHSjceGmItv7gTXG51iHsvqpF9MLMmJbVUlP6ySfTkd0aGH5c52t8WH-u4VYARVG5KDGKCI"));
        const outline = record.quiz.chapters.map(chapter => ({ title: chapter.title, questions: chapter.questions.map(item => item.text) }));
        const next = await think('swap', () => swapRequest({ digest: record.digest, settings: settingsForModel(), quiz: outline, replace: old.text, target: targetNow() }));
        if (!next)
            return '';
        record.quiz.chapters[c].questions[q] = next;
        delete record.quiz.answers[`${c}-${q}`];
        record.asked.push(next.text);
        changed();
        return '';
    }
    catch (error) {
        return errorText(error, sxT("8vT_m5cbW9mlEqAPvdDBL4FXqVf"));
    }
}
export function setAnswer(c, q, answer) {
    const quiz = state.record.quiz;
    if (!quiz)
        return;
    if (answer)
        quiz.answers[`${c}-${q}`] = answer;
    else
        delete quiz.answers[`${c}-${q}`];
    saveCard(state.key, state.record);
}
export function setPreference(text) {
    if (!state.record.quiz)
        return;
    state.record.quiz.preference = String(text || '').slice(0, 600);
    saveCard(state.key, state.record);
}
function logForModel(skipId, fromQuiz = false) {
    const { record } = state;
    const out = [];
    const start = fromQuiz ? Math.max(0, record.log.map(item => item.quiz === true).lastIndexOf(true)) : 0;
    for (const item of record.log.slice(start)) {
        if (item.id === skipId)
            continue;
        if (item.t === 'me')
            out.push({ who: 'user', text: item.full || item.text });
        else if (item.t === 'done')
            out.push({ who: 'done', text: item.undone ? ("" + String(item.label) + sxT("vNy44zy8fVu_Yj2XJQa")) : item.label });
        else if (item.t === 'ask')
            out.push({ who: 'done', text: (sxT("qFSjGRcuZ6f4qw") + String(item.label) + sxT("PFu9Hw") + String(item.state === 'yes' ? sxT("yXk7MMA5j6WNuy") : sxT("yXk7MnZPjdmXb4"))) });
        else if (item.t === 'ai') {
            const parts = [item.text, item.direction && (sxT("szWJZaUH") + String(item.direction)), ...(item.directions || []).map((d, i) => (sxT("eGN-qI") + String(i + 1) + sxT("XOk") + String(d.title) + sxT("PFu9Hw") + String(d.pitch)))];
            if (item.planId && record.plan?.id === item.planId)
                parts.push((sxT("6AeWyHIqmN4HfezAZ1nodaan_tG4GlWC3rjCjLz-XisMzY4nFLmNeBAdeU1Nzxf2vj55g19n") + String(JSON.stringify(record.plan.actions))));
            out.push({ who: 'you', text: parts.filter(Boolean).join('\n') });
        }
    }
    return out;
}
const targetNow = () => getSettings().modes.targetMode || 'user';
async function converse(userText, wants, skipId) {
    const { card, record } = state;
    const fresh = record.digest && record.mark === card.mark;
    const material = !card.available ? null : fresh ? { digest: record.digest } : { references: card.sources };
    const reply = await think(wants === 'plan' ? 'plan' : 'chat', () => chatRequest({
        card: material, settings: settingsForModel(), symbol: getSettings()[symbolKey(getSettings().modes)], relations: relationsForModel(card.cardKey),
        result: resultForModel(), handsOff: handsOff(), log: logForModel(skipId, wants === 'plan'), user: userText, wants,
        target: targetNow(), count: getSettings().modes.npcCount,
    }, knownPeople(card, record.digest)));
    if (reply?.digest) {
        record.digest = reply.digest;
        record.mark = card.mark;
    }
    return reply;
}
async function turn(entry, wants) {
    const { record } = state;
    try {
        const reply = await converse(entry.full || entry.text, wants, entry.id);
        if (!reply)
            return false;
        if (wants === 'plan') {
            record.plan = { id: newId(), direction: reply.direction, actions: record.quiz ? pinLevel(reply.actions, chosenLevel(record.quiz)) : reply.actions };
            push({ t: 'ai', text: reply.say || sxT("cuG9C7TEtZRbvjw7n5rxhR-ajpzM-inBftv"), direction: reply.direction, planId: record.plan.id });
            return true;
        }
        if (reply.actions.some(action => action.do === 'symbol'))
            record.plan = null;
        if (reply.say || reply.direction || reply.directions.length || reply.choices.length)
            push({ t: 'ai', text: reply.say, direction: reply.direction, directions: reply.directions, choices: reply.choices });
        await runner.run(reply.actions);
        return true;
    }
    catch (error) {
        oops(error, wants === 'plan' ? 'plan' : 'chat');
        return false;
    }
}
export function sendMessage(text) {
    newTurn();
    return turn(push({ t: 'me', text: String(text).trim() }), '');
}
export function submitQuiz() {
    const { record } = state;
    dropSkipped(record.quiz);
    const { text, answered } = formatQuizAnswers(record.quiz, record.quiz.answers, record.quiz.preference);
    newTurn();
    record.quiz.submitted = true;
    return turn(push({ t: 'me', text: answered ? (sxT("0JEmEie8S55Kurqa8VhJ64") + String(answered) + sxT("IhmwQbyH")) : sxT("jEWe62vHD1FxiMRzjWsCFbR40jS0zy"), full: text }), 'plan');
}
export function retryLast(kind) {
    if (kind === 'quiz')
        return askQuiz();
    const last = [...state.record.log].reverse().find(item => item.t === 'me');
    if (!last)
        return Promise.resolve(false);
    newTurn();
    return turn(last, kind === 'plan' ? 'plan' : '');
}
export async function acceptPlan() {
    const plan = state.record.plan;
    if (!plan)
        return;
    state.record.plan = null;
    changed();
    await runner.run([...plan.actions, { do: 'generate' }]);
}
const findEntry = id => state.record.log.find(item => item.id === id);
export const answerAsk = (id, yes) => { const entry = findEntry(id); return entry ? runner.answer(entry, yes) : Promise.resolve(); };
export const undoEntry = id => { const entry = findEntry(id); return entry ? runner.undo(entry) : Promise.resolve(); };
export function toggleHandsOff(on) {
    setHandsOff(on);
    push({ t: 'note', kind: 'ok', text: on ? sxT("ne38E1qVAK-mQwAIonsVRslAR0zIUyyo90QOj-5YZE3feSIKhDduJCtgDDcfB3Ui") : sxT("zaHpSuJnvZW1oPTVJxy3-ludtCJJBit2hJHpyxnKD5s_jonHdX8T7LY5") });
}
export function clearChat() {
    stopThinking();
    clearCard(state.key, state.record);
    emit();
}
trackHelper(getAssistant, watchAssistant);
export function rereadCard() {
    state.record.digest = null;
    state.record.mark = '';
    push({ t: 'note', kind: 'ok', text: sxT("JUtQyv_rCkmUv7NmuyQwiDwn_Y-VG-Kjftv") });
}
