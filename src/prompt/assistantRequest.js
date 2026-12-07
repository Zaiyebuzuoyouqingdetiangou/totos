import { buildQuizRequest, buildSwapRequest, buildChatRequest, formatQuizAnswers } from "./core/lib/assistant.js?v=0.13.2";
import { parseQuiz, parseSwap, parseChat } from "./core/lib/assistantParse.js?v=0.13.2";
export { formatQuizAnswers };
export { ASSISTANT_SETTINGS, settingLabel, settingOptionLabel } from "./core/lib/assistantGuide.js?v=0.13.2";
const pack = (request, parse) => ({ system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, parse });
export function quizRequest(input) {
    return pack(buildQuizRequest(input), parseQuiz);
}
export function swapRequest(input) {
    return pack(buildSwapRequest(input), parseSwap);
}
export function chatRequest(input, people = []) {
    const request = buildChatRequest(input);
    return { ...pack(request, raw => parseChat(raw, { people, wants: input.wants || '' })), wantsDigest: request.wantsDigest };
}
