import { buildPersonaRequest } from "./core/lib/personaRequest.js?v=0.36.0";
import { buildNpcRequest } from "./core/lib/npcBatch.js?v=0.36.0";
import { getSettings } from "../settings.js?v=0.36.0";
export function buildRequest(kind, input) {
    if (input.target === 'npc') {
        const batch = buildNpcRequest(kind, input);
        return { system: batch.systemPrompt, user: batch.userPrompt, maxTokens: batch.maxOutputTokens, finalize: batch.finalize };
    }
    const request = buildPersonaRequest(kind, { ...input, verse: true, avatar: input.target === 'char' ? '' : getSettings().image.format });
    return { system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, finalize: request.finalize };
}
