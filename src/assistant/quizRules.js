import { sxT } from "../textTable.js?v=0.32.0";
import { ASSISTANT_SETTINGS } from "../prompt/assistantRequest.js?v=0.32.0";
const LEVEL_HINTS = { off: sxT("s0w35N3VA3ky83i-ZBSIZTIG"), aesthetic: sxT("NhImmi3CzrzuT0dnOTOnYkVv"), detailed: sxT("Gwt4tBur-lX_Ee0xU27"), explicit: sxT("SpsGJDGuqnnPESJN") };
const LEVELS = ASSISTANT_SETTINGS.find(item => item.key === 'adultBodyMode').options;
const OLD_LEVELS = { [sxT("4B8sK9BP")]: 'aesthetic', [sxT("ELKkY4")]: 'detailed', [sxT("Ql4L24")]: 'explicit' };
export function levelQuestion() {
    return { text: sxT("T-g_C6LcEZL8TdsIYUNwlr5ffYdKoXFkHby"), max: 1, setting: 'adultBodyMode', options: LEVELS.map(([value, label]) => ({ label, hint: LEVEL_HINTS[value] || '' })) };
}
export function prepareQuiz(chapters) {
    return chapters.map(chapter => (chapter.adult && chapter.questions[0]?.setting !== 'adultBodyMode' ? { ...chapter, questions: [levelQuestion(), ...chapter.questions] } : chapter));
}
export function chosenLevel(quiz) {
    const c = quiz.chapters.findIndex(chapter => chapter.adult);
    if (c < 0)
        return '';
    const label = quiz.answers[`${c}-0`]?.picks?.[0];
    return LEVELS.find(([, text]) => text === label)?.[0] || OLD_LEVELS[label] || '';
}
export function flatQuestions(quiz) {
    const off = chosenLevel(quiz) === 'off';
    const out = [];
    quiz.chapters.forEach((chapter, c) => chapter.questions.forEach((question, q) => {
        if (chapter.adult && off && q > 0)
            return;
        out.push({ c, q, chapter, question });
    }));
    return out;
}
export function dropSkipped(quiz) {
    if (chosenLevel(quiz) !== 'off')
        return;
    const c = quiz.chapters.findIndex(chapter => chapter.adult);
    for (const key of Object.keys(quiz.answers))
        if (key.startsWith(`${c}-`) && key !== `${c}-0`)
            delete quiz.answers[key];
}
export function pinLevel(actions, level) {
    if (!level)
        return actions;
    const modes = actions.find(action => action.do === 'modes');
    if (modes) {
        modes.set = { ...modes.set, adultBodyMode: level };
        return actions;
    }
    const at = actions.findIndex(action => action.do === 'symbol');
    const next = [...actions];
    next.splice(at + 1, 0, { do: 'modes', set: { adultBodyMode: level } });
    return next;
}
