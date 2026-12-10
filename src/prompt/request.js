import { buildPersonaRequest } from "./core/lib/personaRequest.js?v=0.23.2";
export function buildRequest(kind, input) {
    const request = buildPersonaRequest(kind, { ...input, verse: true });
    return { system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, finalize: request.finalize };
}
