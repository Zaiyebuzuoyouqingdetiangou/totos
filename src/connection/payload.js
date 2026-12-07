import { sxT } from "../textTable.js?v=0.13.1";
import { getContext } from "../host/context.js?v=0.13.1";
import { getSettings } from "../settings.js?v=0.13.1";
const INVISIBLE = /[\u200B-\u200F\u2028-\u202F\u2060-\u206F\uFEFF\u00AD]/g;
export function cleanUrl(value) {
    return String(value || '').replace(INVISIBLE, '').trim().replace(/\/+$/, '');
}
export function cleanKey(value) {
    return String(value || '')
        .replace(INVISIBLE, '')
        .trim()
        .replace(/^["'“”‘’`]+|["'“”‘’`]+$/g, '')
        .trim()
        .replace(/^bearer\s+/i, '')
        .replace(/\s+/g, '');
}
export function listProfiles() {
    try {
        const ctx = getContext();
        const service = ctx?.ConnectionManagerRequestService;
        const supported = service?.getSupportedProfiles?.() || [];
        return supported
            .filter(profile => {
            try {
                return service.validateProfile(profile)?.selected === 'openai';
            }
            catch {
                return false;
            }
        })
            .map(profile => ({ id: String(profile.id), name: String(profile.name || sxT("yWKBdXY5qXinbI")), model: String(profile.model || '') }));
    }
    catch {
        return [];
    }
}
export function currentConnectionInfo() {
    const ctx = getContext();
    if (!ctx)
        return { usable: false, reason: sxT("Bs4G5P3c8n-ahri-e-gD4dDl"), model: '' };
    if (ctx.mainApi !== 'openai') {
        return { usable: false, reason: sxT("v2Z1CZ2hvJUtkm08soGGD7Ja_heJlS23ZldW4reHnpJWLZB5P9SnJiXzVAHWlD3zVFpYjyFj-16gYErSG-wrZs0GTsv-oi2BSAAaufDQ"), model: '' };
    }
    let model = '';
    try {
        model = String(ctx.getChatCompletionModel?.() || '');
    }
    catch {
        model = '';
    }
    if (!model) {
        const oai = ctx.chatCompletionSettings || {};
        const field = { custom: 'custom_model', openai: 'openai_model', claude: 'claude_model', makersuite: 'google_model', openrouter: 'openrouter_model', deepseek: 'deepseek_model' }[oai.chat_completion_source];
        model = String((field && oai[field]) || '');
    }
    return { usable: true, reason: '', model };
}
export function connectionSummary() {
    const { connection } = getSettings();
    if (connection.source === 'manual') {
        return { label: sxT("077KiyDp6nnPEZso"), model: connection.manualModel, ready: !!(cleanUrl(connection.manualUrl) && connection.manualModel) };
    }
    if (connection.source === 'profile') {
        const profile = listProfiles().find(item => item.id === connection.profileId);
        return { label: profile ? profile.name : sxT("kjplD40CUFvYDI3R-LAOQy"), model: connection.model || profile?.model || '', ready: !!profile };
    }
    const info = currentConnectionInfo();
    return { label: sxT("QrrsH1L_-ZkUs5uW"), model: connection.model || info.model, ready: info.usable };
}
export function backendPayload() {
    const { connection } = getSettings();
    if (connection.source === 'manual') {
        const url = cleanUrl(connection.manualUrl);
        const key = cleanKey(connection.manualKey);
        if (!/^https?:\/\//i.test(url))
            throw new Error(sxT("DuVc7bt74ZzEocrHB0fbC1_DJtx3YcBeneFXzyh1UMJ6PU59ubn6mVnJhrdVrE1TIOSGRt4-bpUM45yXOXterjU3xz7QAUb-Wzf"));
        return {
            chat_completion_source: 'custom',
            custom_url: url,
            custom_include_headers: key ? `Authorization: ${JSON.stringify('Bearer ' + key)}` : '',
            custom_include_body: '',
            custom_exclude_body: '',
            model: connection.manualModel,
        };
    }
    const info = currentConnectionInfo();
    if (!info.usable)
        throw new Error(info.reason);
    const oai = getContext().chatCompletionSettings || {};
    const payload = {
        chat_completion_source: oai.chat_completion_source,
        model: connection.model || info.model,
        custom_url: oai.custom_url,
        custom_include_headers: oai.custom_include_headers,
        custom_include_body: oai.custom_include_body,
        custom_exclude_body: oai.custom_exclude_body,
        custom_prompt_post_processing: oai.custom_prompt_post_processing,
        reverse_proxy: oai.reverse_proxy,
        proxy_password: oai.proxy_password,
        vertexai_region: oai.vertexai_region,
        vertexai_auth_mode: oai.vertexai_auth_mode,
        zai_endpoint: oai.zai_endpoint,
    };
    if (Number.isFinite(Number(oai.temp_openai)))
        payload.temperature = Number(oai.temp_openai);
    for (const key of Object.keys(payload))
        if (payload[key] === undefined || payload[key] === null)
            delete payload[key];
    return payload;
}
