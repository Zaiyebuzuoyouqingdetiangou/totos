import { sxT } from "../textTable.js?v=0.10.0";
import { getContext } from "../host/context.js?v=0.10.0";
import { getSettings } from "../settings.js?v=0.10.0";
import { backendPayload, listProfiles } from "./payload.js?v=0.10.0";
export async function sendChat({ system, user, maxTokens, signal, onText }) {
    const ctx = getContext();
    if (!ctx?.ChatCompletionService?.processRequest) {
        throw new Error(sxT("XZDwx5q6Yu40DkxvTvrUYM2JVLe-If63PdSg8mMkgdvIkKKH0gB-bajYqiUAxYNrkmwiBLeA2ra4iZWVhUbph3bA8Lj_y1Zc"));
    }
    const { connection } = getSettings();
    const stream = connection.stream !== false;
    const messages = [{ role: 'system', content: system }, { role: 'user', content: user }];
    const result = connection.source === 'profile'
        ? await sendThroughProfile(ctx, connection, messages, maxTokens, stream, signal)
        : await ctx.ChatCompletionService.processRequest({ ...backendPayload(), stream, messages, max_tokens: maxTokens }, {}, true, signal || null);
    return readResult(result, onText);
}
function sendThroughProfile(ctx, connection, messages, maxTokens, stream, signal) {
    const service = ctx.ConnectionManagerRequestService;
    if (typeof service?.sendRequest !== 'function') {
        throw new Error(sxT("MCfSQRUv5NBHjGj4NNkRb6JrlB2bs6R5-guZc_gCRo6UIGs_6t9DprGzvrWa5iaZt2YoI0hClnGnVp7TWNIoeYRAPIAFyMbRly7iNw1cljH2umRVBYIgLI"));
    }
    if (!listProfiles().some(profile => profile.id === connection.profileId)) {
        throw new Error(sxT("Mq3-konEF_cGqYkLBPfzqTKfbTc91M0yt3eGfCLCSwYwyDpDPIVgDLu4-xS-k7Q0kaJqN2PtPNmpZ7nEszAafI"));
    }
    const overrides = connection.model ? { model: connection.model } : {};
    return service.sendRequest(connection.profileId, messages, maxTokens, { stream, signal: signal || null, extractData: true, includePreset: false, includeInstruct: false }, overrides);
}
async function readResult(result, onText) {
    if (typeof result === 'function') {
        let text = '';
        for await (const chunk of result()) {
            if (typeof chunk?.text === 'string' && chunk.text !== text) {
                text = chunk.text;
                onText?.(text);
            }
        }
        return text;
    }
    const text = typeof result?.content === 'string' ? result.content : '';
    if (text)
        onText?.(text);
    return text;
}
