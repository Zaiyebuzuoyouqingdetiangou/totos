import { buildBehaviorRequest, parseBehaviorRules } from "./core/lib/behaviorRules.js?v=0.17.1";
export function buildBehavior(profile) {
    const request = buildBehaviorRequest(profile);
    return { system: request.systemPrompt, user: request.userPrompt, maxTokens: 8000, parse: raw => parseBehaviorRules(raw, profile) };
}
