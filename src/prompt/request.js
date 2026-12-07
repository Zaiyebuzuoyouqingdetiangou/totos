import { buildPersonaRequest } from "./core/lib/personaRequest.js?v=0.13.2";
export function buildRequest(kind, input) {
    const request = buildPersonaRequest(kind, input);
    return { system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, finalize: request.finalize };
}
