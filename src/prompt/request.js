import { buildPersonaRequest } from "./core/lib/personaRequest.js?v=0.17.3";
export function buildRequest(kind, input) {
    const request = buildPersonaRequest(kind, input);
    return { system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, finalize: request.finalize };
}
