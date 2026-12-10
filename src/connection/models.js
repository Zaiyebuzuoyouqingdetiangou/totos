import { sxT } from "../textTable.js?v=0.23.0";
import { requestHeaders } from "../host/context.js?v=0.23.0";
import { getSettings } from "../settings.js?v=0.23.0";
import { backendPayload } from "./payload.js?v=0.23.0";
import { sendChat } from "./send.js?v=0.23.0";
import { errorText } from "../shared/text.js?v=0.23.0";
export async function fetchModels() {
    const { connection } = getSettings();
    if (connection.source === 'profile')
        throw new Error(sxT("9Chvbp-GoGULf20HKsvmRYh3fRQ4t864eJcUczRNFqfoybVPKi6uTIiyGpzAPc3xIYNFYimzYRh6M2LcZTMoV_us"));
    const payload = backendPayload();
    delete payload.model;
    const response = await fetch('/api/backends/chat-completions/status', {
        method: 'POST',
        headers: requestHeaders(),
        cache: 'no-cache',
        body: JSON.stringify(payload),
    });
    let data = null;
    try {
        data = await response.json();
    }
    catch {
        data = null;
    }
    if (!response.ok || data?.error) {
        throw new Error(String(data?.error?.message || data?.message || sxT("eSFnTM3c4TKkY0_yWCBpjKDX4bTJHlcl2sP5cgD6uZaTm4")).slice(0, 300));
    }
    const list = Array.isArray(data?.data) ? data.data : Array.isArray(data?.models) ? data.models : Array.isArray(data) ? data : [];
    const names = list.map(item => (typeof item === 'string' ? item : item?.id || item?.name)).filter(name => typeof name === 'string' && name);
    if (!names.length)
        throw new Error(sxT("agwIoCqaHFoWtldxrvQdjFoIq-ite8qggdMtr4dFBHo4PcyzGaz3Etvm3rI"));
    return [...new Set(names)].sort((a, b) => a.localeCompare(b));
}
export async function testConnection() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60000);
    try {
        await sendChat({ system: sxT("GSwNjtuT3L9J046oVow84_Dl"), user: sxT("zsXAkJ6hAbzod5WlQ2jtgnY_"), maxTokens: 64, signal: controller.signal, exact: true });
        return { ok: true, message: sxT("zfoLMj14kdCBqw") };
    }
    catch (error) {
        if (error?.reason === 'thinking')
            return { ok: true, message: sxT("JXGuJJUBAp5XljbEfoDhmKdDUaxXPYmdwgpD_gU3") };
        if (error?.reason === 'empty' && !controller.signal.aborted)
            return { ok: false, message: sxT("SWeNJU1nGHSuB9SBZ3IbFXXZSFmXzISaXfo2bXFyHwPBDMbn3adueSWBo8QGpNJRKdXNWnGrK2Yw3LeDoUdA5dus") };
        return { ok: false, message: controller.signal.aborted ? sxT("Wz6i5dcpIBq5S15SI-nwwYpDqVf") : errorText(error, sxT("zfoLMyZ251wBqw")) };
    }
    finally {
        clearTimeout(timer);
    }
}
