import { sxT } from "../textTable.js?v=0.58.0";
import { errorText } from "../shared/text.js?v=0.58.0";
import { loadScriptModule, loadReasoningModule } from "../host/stModules.js?v=0.58.0";
const BLOCK = /content_filter|safety|prohibited|blocklist|spii|recitation|refusal|blocked|moderation|flagged/i;
const LENGTH = /^(?:length|max_tokens|max_output_tokens)$/i;
const THOUGHT = /^(?:reasoning|reasoning_text|analysis|thinking|thought|redacted_thinking)$/i;
export function finishKind(finish) {
    const text = String(finish || '');
    if (BLOCK.test(text))
        return 'blocked';
    if (LENGTH.test(text))
        return 'length';
    return '';
}
function partsText(value) {
    if (typeof value === 'string')
        return value;
    if (Array.isArray(value))
        return value.map(partsText).filter(Boolean).join('');
    if (value && typeof value === 'object') {
        if (value.thought === true || THOUGHT.test(String(value.type || '')))
            return '';
        return typeof value.text === 'string' ? value.text : typeof value.content === 'string' ? value.content : '';
    }
    return '';
}
function partsThought(value) {
    if (!Array.isArray(value))
        return '';
    return value.map(part => (part?.thought === true ? part.text : THOUGHT.test(String(part?.type || '')) ? part.thinking ?? part.text : '') || '').join('');
}
function ownText(json) {
    const choice = json?.choices?.[0];
    for (const value of [choice?.message?.content, choice?.text, json?.content, json?.candidates?.[0]?.content?.parts, json?.responseContent?.parts, json?.output_text, json?.message?.content, json?.text]) {
        const text = partsText(value);
        if (text.trim())
            return text;
    }
    return '';
}
function ownReasoning(json) {
    const message = json?.choices?.[0]?.message;
    const direct = message?.reasoning_content ?? message?.reasoning;
    if (typeof direct === 'string' && direct.trim())
        return direct;
    return partsThought(json?.content) || partsThought(json?.candidates?.[0]?.content?.parts) || partsThought(json?.responseContent?.parts);
}
export async function readRaw(json, source) {
    if (typeof json === 'string')
        return { text: json, reasoning: '', finish: '', block: '', thought: 0 };
    let text = '';
    try {
        text = (await loadScriptModule())?.extractMessageFromData?.(json, 'openai');
    }
    catch {
        text = '';
    }
    if (typeof text !== 'string' || !text.trim())
        text = ownText(json);
    let reasoning = '';
    try {
        reasoning = (await loadReasoningModule())?.extractReasoningFromData?.(json, { mainApi: 'openai', chatCompletionSource: source, textGenType: source, ignoreShowThoughts: true });
    }
    catch {
        reasoning = '';
    }
    if (typeof reasoning !== 'string' || !reasoning.trim())
        reasoning = ownReasoning(json);
    const choice = json?.choices?.[0];
    const finish = String(choice?.finish_reason ?? choice?.native_finish_reason ?? json?.stop_reason ?? json?.candidates?.[0]?.finishReason ?? json?.responseContent?.finishReason ?? '');
    const block = String(json?.promptFeedback?.blockReason ?? json?.prompt_feedback?.block_reason ?? '');
    const usage = json?.usage || {};
    const thought = Number(usage.completion_tokens_details?.reasoning_tokens ?? usage.reasoning_tokens ?? json?.usageMetadata?.thoughtsTokenCount ?? 0) || 0;
    return { text, reasoning, finish, block, thought };
}
export function emptyError({ reasoning = '', finish = '', block = '', thought = 0 } = {}, { plain = false, retryPlain = false } = {}) {
    let reason = 'empty';
    let message;
    if (block || BLOCK.test(finish)) {
        reason = 'blocked';
        message = (sxT("EbPS5UP79wqiAz4lBZGydTLCE8kGBgE6") + String(block || finish) + sxT("nQn6-qfEmnffGopMWxZ3FZhJVcAEhr0B1G3ZjCPc045Hmjc-W7Tdq6VTcqQ1mq7tDLK0gTP0"));
    }
    else if (String(reasoning || '').trim() || thought > 0 || LENGTH.test(finish)) {
        reason = 'thinking';
        message = sxT("vL9ktklq5Y9T9LcdM50wIAXuhxoMpApSvYPB--KM0c4SYxKhCUjm1AwLVIRGIlZs_R1bUtHpWyeE43gFlqcDVZcxWGNqOKWDpwFACnXLhHGFPP1RJOSJJ_AgyGipckUNxgv");
    }
    else if (plain) {
        message = (sxT("gxXYtMaf9DbAPSTVSwy") + String(finish ? (sxT("uMUxoX0shhUTy9I_") + String(finish) + sxT("Tz7")) : '') + sxT("TO_GmFEH0n4fpFiJVFhE4nqKgcVxlFjqMGbACBiJS5XlZ9_nzo922LY5"));
    }
    else if (retryPlain) {
        message = sxT("Wybm7_6NPnO2YUGOZRjuwpYgIaW3zzG_F8qpu42w33w9acStx4lDn8wN0xuFWIrTk090jCFtMquD8aqzfZjeCbOV2AWMzo1sWzf");
    }
    else {
        message = sxT("u5uaQpAY591vyFF6GJhupJ6V8QpPneBxbGlhxfLsV2BsBhTX5UHzljy10P3bkEg1tdjtf8G26e77RvEfUZrNI4EvZ_HMN6k1jlUGtEY9PjXxhMOVj6kgLI");
    }
    const error = new Error(message);
    error.reason = reason;
    return error;
}
const KNOWN = [
    [/prompt was blocked|PROHIBITED_CONTENT|blocklist|content_filter|content management policy|moderation|flagged|safety/i, sxT("lSrhI8dVE_gMW5Ew06QS66zeM5nQ2688Kj9EX4SKzjcPA8cyd8v")],
    [/candidate text empty|returned no candidate/i, sxT("fsf4C9tUjp2Ihk_8oDUN9jWVYb3dhpHwY6eXEsBeU1-D3ALgKENoy3-xJ7-YfhjSY76VXRBPaDQ")],
    [/maximum context length|context (?:length|window)|too many tokens|prompt is too long|input is too long/i, sxT("o0mNSV12Zgi37Wj5iPr6q73o0Ezzqc3wFyqHcDM7vpMn0Vq7PIZfUy")],
    [new RegExp(sxT("5HlA_2S0VTZfHcg-yRFf6QdbEE3li43s3RDNuxYEEvJEXRWS9nBCYSPOeH33171mDpdMjG3USLAgHv-lGWrGhW6M8W6xdFFt16KznERASJRrlNlgf7vMjvTj-AOic-wkYBOC5zdYb2WFOdC4E6sSzL7S5PpGBFLuqJyC8Jx0_-NuE69yIvh5-gphougCsjmLd0RIR6hE8aAdY3f-ztCkYu1Yr3w"), "i"), sxT("1lwlPpRDxND5jLnTfF7ZSMKKfsMMLMCxj9x0ZQemkzOEmUgBfy5fzLY5")],
    [/\b429\b|rate.?limit|too many requests|resource.?exhausted|quota|insufficient|credit/i, sxT("JGHtohJ1ygYB6596DlfbZzEDybOnctAi7fUexv216x-Itz2axyziNbof_7dJifJGXmLWsIROaDQ")],
    [/overloaded|\b529\b|\b503\b|unavailable|capacity/i, sxT("0EUyab5j-9ZR_bLFPoDDOF0iSmLO4nUc1N_eMgU3")],
    [/timed? ?out|\b504\b|\b524\b/i, sxT("Am4z9Gyoxc7gjutoYpICfLLLSR_xZJ-5iiZjjrKxs-o1TtEHesl67-d_r9UVAYMZ3x0ODYNEpFYUxtHh7nckHrPsxiYdlN2QpsRYdgHew1izKrNZSLpTDZFkaMBJ3KohNmDuNmzmAI1YpQug_yJCUpgx0M4TrlvWcvuLk41C3OmMqxt62Kp7f6fL6hCPQVP16SC")],
    [/\b50[02]\b|internal server error|bad gateway/i, sxT("PEJ8bb5j-9kKUJbgPoDDOF0iSmLO4nUc1N_eMgU3")],
    [new RegExp(sxT("tvDClLpwvPYF4bf4gHBfF9V4vf_AtbYUCvbo05eukvB-Jqn_rswUxbMlGFYV2c0xyhVhzJ5J-fxXfSMjedDpL0H5IpyE8qlqI88bE2PV_sOi7qBKkirRfpkBPCKH4YeK1PvifdCCUELm0Vjdbp85Qq35GZ-nIHNATnHDr3mjD5tdI9qyd8o1SNF5T_nFat7KcXSnU5jsUlGnbWref9dzJWzOVE0fqH0YUMlB2NSpQCKoyGb8"), "i"), sxT("Z8401nV1fk5YmJby2lUdh-Z_70paq6nE0TxqwRkxKovAMI_c9RZfUy")],
    [/unexpected token|is not valid json|unexpected end of json|json\.parse/i, sxT("IkJlIxXgYb-l5sCQtYTN_4NBq8SMsIlVzAvjKEClFaklrSbqYTlO7dXIg8efuqVmbots-6vV8tlK37MTTF-qozFtwtHxGy9y0C8GumU2Ynv7kT68")],
];
export const PARAM_KNOWN = Object.freeze([
    [/reasoning_effort|unrecognized request argument|unknown (?:parameter|field|argument)|extra (?:inputs?|fields?) (?:are )?not permitted|unsupported parameter/i, sxT("yTkGLwaUoQNZJuHmjaUiaVIqNFxhoL4n8QiDP-Bx39EjiG4iLHYMR0fJakO28Ty19I9ODc_N3YOrDakNiKCidYEQ5dZfq05TOhepZ-cMFQtJDWoHbGVRYtrBT9SIH5Ww-hTP4-fXSQa")],
]);
export const IMAGE_KNOWN = Object.freeze([
    [/unknown variant|image_url|image input|input image|image content|multi-?modal|does(?: not|n't) support (?:images?|vision)|(?:images?|vision)[^\n]{0,40}not (?:supported|enabled|allowed|available)|invalid content type|content\.type|content (?:must|should) be (?:a )?string/i, sxT("gRL5rKrnPnOUQ1fU8nON7xYkB7KU4ANexeFbanT3yaw3k4oVxDeflA4SwRL4PVubpTS_p_ORX6sFIUjm3Lxq8bpAKE0KzK9hWzf")],
]);
export function explainError(error, more = []) {
    const original = errorText(error, '');
    if (!original || (new RegExp(sxT("fmf1GRNHtoJOzw"), "").test(original) && !/[A-Za-z]{4}/.test(original)))
        return error;
    const hit = [...more, ...KNOWN].find(([pattern]) => pattern.test(original));
    if (!hit)
        return error;
    const next = new Error(("" + String(hit[1]) + sxT("PIGZdeBEurU") + String(original.slice(0, 300)) + sxT("Tz7")));
    next.original = error;
    if (error?.reason)
        next.reason = error.reason;
    return next;
}
