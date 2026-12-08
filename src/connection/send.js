import { sxT } from "../textTable.js?v=0.17.2";
import { getContext } from "../host/context.js?v=0.17.2";
import { getSettings } from "../settings.js?v=0.17.2";
import { backendPayload, listProfiles } from "./payload.js?v=0.17.2";
import { outputLimitFromError } from "./tokenLimit.js?v=0.17.2";
const ROOM = 8000;
const LIMIT_WORDS = new RegExp(sxT("enw8CTi6P1eznzmgoBTEjiC0Yzyg3RICgui24tXfAPxVTi5oPS0fhVOuk2iSh7eWO6D2kXSpsdEvZSuxCM76EpC6EQKkGwROX1soeQsTA9yPMFC9EEFbXy"), "i");
function emptyError(reasoning, stream) {
    const thinking = !!String(reasoning || '').trim();
    const error = new Error(thinking
        ? sxT("fp_N6CTBoa-1mSMHG-xmITt7X43u54uqlswER6Ey5jTfWRB9r8zvFwH713ga5IYzNYhAnuU3BqBPQ7T84dBDJkUY4AjL-iEYvRf8cxk38vFbXnTwgsok-ukCBKX-RyWPnLoRIsUI_KUjjFLl1AP1ja-k") : stream
        ? sxT("FN7m4DmOpM8sfoVjyfJhIn1yTcMxKauoOgiX3U0HYNrUsd6Z8eZMtFDlRwW56iwx7MSKVAQuz9c3Fu6t3xZCZYfznyShHkv9twVhxFMh2d62XOLNIgZ8W0-pBF5xW-WvUb978f_c") : sxT("SWeNJyI-GQiEGVNZ2mQwYAkFcFWHz62uFi5DMyuKafwSBUj-_9Gaju-xtYSOtljiwQcNWnGrGvP6GaSfp5XOQdus"));
    error.reason = thinking ? 'thinking' : 'empty';
    return error;
}
export async function sendChat({ system, user, maxTokens, signal, onText, exact = false }) {
    const ctx = getContext();
    if (!ctx?.ChatCompletionService?.processRequest) {
        throw new Error(sxT("XZDwx5q6Yu40DkxvTvrUYM2JVLe-If63PdSg8mMkgdvIkKKH0gB-bajYqiUAxYNrkmwiBLeA2ra4iZWVhUbph3bA8Lj_y1Zc"));
    }
    const { connection } = getSettings();
    const stream = connection.stream !== false;
    const messages = [{ role: 'system', content: system }, { role: 'user', content: user }];
    let wrote = false;
    const seen = text => { wrote = true; onText?.(text); };
    const once = async (limit) => readResult(connection.source === 'profile'
        ? await sendThroughProfile(ctx, connection, messages, limit, stream, signal)
        : await ctx.ChatCompletionService.processRequest({ ...backendPayload(), stream, messages, max_tokens: limit }, {}, true, signal || null), seen);
    const first = exact ? maxTokens : Math.max(maxTokens, ROOM);
    let reply;
    try {
        reply = await once(first);
    }
    catch (error) {
        if (wrote || signal?.aborted)
            throw error;
        const message = String(error?.message || error || '');
        const limit = outputLimitFromError(message, first) ?? (first > maxTokens && LIMIT_WORDS.test(message) ? maxTokens : null);
        if (!limit)
            throw error;
        reply = await once(limit);
    }
    if (!reply.text.trim() && !signal?.aborted)
        throw emptyError(reply.reasoning, stream);
    return reply.text;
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
        let reasoning = '';
        for await (const chunk of result()) {
            if (typeof chunk?.state?.reasoning === 'string')
                reasoning = chunk.state.reasoning;
            if (typeof chunk?.text === 'string' && chunk.text !== text) {
                text = chunk.text;
                onText?.(text);
            }
        }
        return { text, reasoning };
    }
    const text = typeof result?.content === 'string' ? result.content : '';
    if (text)
        onText?.(text);
    return { text, reasoning: typeof result?.reasoning === 'string' ? result.reasoning : '' };
}
