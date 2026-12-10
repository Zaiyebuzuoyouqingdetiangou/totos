import { sxT } from "../textTable.js?v=0.22.0";
import { getContext } from "../host/context.js?v=0.22.0";
import { getSettings } from "../settings.js?v=0.22.0";
import { errorText } from "../shared/text.js?v=0.22.0";
import { backendPayload, listProfiles, currentConnectionInfo, cleanUrl } from "./payload.js?v=0.22.0";
import { ROOM, outputRoom, outputLimitFromError, wantsMoreRoom, limitTrouble } from "./tokenLimit.js?v=0.22.0";
import { readRaw, emptyError, explainError } from "./replyCheck.js?v=0.22.0";
import { normalizeAntiAuditMode, isToolAntiAuditMode, applyToolWrapToRequest, isToolsUnsupportedError } from "./toolWrap.js?v=0.22.0";
const learned = new Map();
const SMALL = 6000;
let plainNext = '';
const markOf = text => `${text.length}:${text.slice(0, 200)}:${text.slice(-200)}`;
function connectionKey(connection) {
    if (connection.source === 'manual')
        return `manual|${cleanUrl(connection.manualUrl)}|${connection.manualModel}`;
    if (connection.source === 'profile')
        return `profile|${connection.profileId}|${connection.model}`;
    const oai = getContext()?.chatCompletionSettings || {};
    return `current|${oai.chat_completion_source || ''}|${oai.custom_url || ''}|${connection.model || currentConnectionInfo().model}`;
}
const hostMax = connection => (connection.source === 'current' ? Number(getContext()?.chatCompletionSettings?.openai_max_tokens) || 0 : 0);
const sourceOf = connection => (connection.source === 'manual' ? 'custom' : connection.source === 'current' ? getContext()?.chatCompletionSettings?.chat_completion_source : undefined);
export async function sendChat({ system, user, maxTokens, signal, onText, exact = false }) {
    const ctx = getContext();
    if (!ctx?.ChatCompletionService?.processRequest) {
        throw new Error(sxT("XZDwx5q6Yu40DkxvTvrUYM2JVLe-If63PdSg8mMkgdvIkKKH0gB-bajYqiUAxYNrkmwiBLeA2ra4iZWVhUbph3bA8Lj_y1Zc"));
    }
    const { connection } = getSettings();
    const mark = markOf(String(system || ''));
    const small = maxTokens <= SMALL;
    const plain = connection.stream === false || (small && plainNext === mark);
    if (plainNext === mark)
        plainNext = '';
    const messages = [{ role: 'system', content: system }, { role: 'user', content: user }];
    const key = connectionKey(connection);
    let wrote = false;
    const seen = text => { wrote = true; onText?.(text); };
    const antiAuditMode = normalizeAntiAuditMode(connection.antiAuditMode);
    let useToolWrap = !exact && connection.source !== 'profile' && isToolAntiAuditMode(antiAuditMode);
    const once = async (limit) => {
        if (connection.source === 'profile') {
            const result = await sendThroughProfile(ctx, connection, messages, limit, !plain, signal);
            if (!plain || typeof result === 'function')
                return readStream(result, seen);
            const raw = await readRaw(result, sourceOf(connection));
            if (raw.text)
                seen(raw.text);
            return raw;
        }
        let reqPayload = { ...backendPayload(), stream: !plain, messages, max_tokens: limit };
        if (useToolWrap)
            reqPayload = applyToolWrapToRequest(reqPayload, antiAuditMode);
        const result = await ctx.ChatCompletionService.processRequest(reqPayload, {}, !plain, signal || null);
        if (!plain || typeof result === 'function')
            return readStream(result, seen);
        const raw = await readRaw(result, sourceOf(connection));
        if (raw.text)
            seen(raw.text);
        return raw;
    };
    let limit = exact ? maxTokens : outputRoom(maxTokens, hostMax(connection));
    if (!exact && learned.has(key))
        limit = Math.min(limit, learned.get(key));
    const tried = new Set();
    let reply;
    for (;;) {
        tried.add(limit);
        try {
            reply = await once(limit);
            break;
        }
        catch (error) {
            if (wrote || signal?.aborted || exact)
                throw explainError(error);
            const errMsg = errorText(error, '');
            if (useToolWrap && isToolsUnsupportedError(errMsg)) {
                useToolWrap = false;
                continue;
            }
            const next = nextLimit(errMsg, limit, maxTokens, key);
            if (!next || tried.has(next))
                throw explainError(error);
            limit = next;
        }
    }
    if (!reply.text.trim() && !signal?.aborted) {
        const error = emptyError(reply, { plain, retryPlain: !plain && small });
        if (error.reason === 'empty' && !plain && small)
            plainNext = mark;
        throw error;
    }
    return reply.text;
}
function nextLimit(message, limit, need, key) {
    const cap = outputLimitFromError(message, limit);
    if (cap) {
        learned.set(key, cap);
        return cap;
    }
    if (wantsMoreRoom(message) && limit < ROOM.ceil)
        return ROOM.ceil;
    if (limitTrouble(message) && limit > need)
        return need;
    return null;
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
    return service.sendRequest(connection.profileId, messages, maxTokens, { stream, signal: signal || null, extractData: stream, includePreset: false, includeInstruct: false }, overrides);
}
async function readStream(result, onText) {
    if (typeof result !== 'function') {
        const text = typeof result?.content === 'string' ? result.content : '';
        if (text)
            onText?.(text);
        return { text, reasoning: typeof result?.reasoning === 'string' ? result.reasoning : '' };
    }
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
