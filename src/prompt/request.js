import { buildPersonaRequest } from "./core/lib/personaRequest.js?v=0.33.1";
import { getSettings } from "../settings.js?v=0.33.1";
export function buildRequest(kind, input) {
    const request = buildPersonaRequest(kind, { ...input, verse: true, avatar: input.target === 'char' ? '' : getSettings().image.format });
    return { system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, finalize: request.finalize };
}
