import { sxT } from "../textTable.js?v=0.21.0";
import { getContext, requestHeaders, saveHostSettingsNow } from "./context.js?v=0.21.0";
import { loadPersonasModule, loadScriptModule } from "./stModules.js?v=0.21.0";
import { currentPersonaId } from "./personas.js?v=0.21.0";
function powerUser() {
    const power = getContext()?.powerUserSettings;
    return power && typeof power === 'object' ? power : null;
}
async function emit(name, payload) {
    const ctx = getContext();
    const type = ctx?.eventTypes?.[name];
    if (type)
        try {
            await ctx.eventSource?.emit?.(type, payload);
        }
        catch { }
}
export function personaAvatarUrl(id) {
    return `/thumbnail?type=persona&file=${encodeURIComponent(id)}`;
}
export async function personasFilter() {
    const module = await loadPersonasModule();
    const filter = module?.personasFilter;
    return filter && typeof filter === 'object' ? filter : null;
}
export async function refreshPersonaList(focusId = '') {
    const module = await loadPersonasModule();
    if (typeof module?.getUserAvatars !== 'function')
        return false;
    try {
        await module.getUserAvatars(true, focusId);
    }
    catch {
        return false;
    }
    return true;
}
export async function setPersonaTitle(id, title) {
    const descriptor = powerUser()?.persona_descriptions?.[id];
    if (!descriptor)
        throw new Error(sxT("uSfFMLVCOPK_8OrDcJQRqYG__MQtlQY5Xa2fltbNdRaDKz6BwN8Ut4w_6MRT7urRhA-pHzktGPMkZ8I-xHf"));
    const clean = String(title || '').trim();
    if (clean)
        descriptor.title = clean;
    else
        delete descriptor.title;
    await saveHostSettingsNow();
    await emit('PERSONA_UPDATED', id);
}
export async function renamePersona(id, name) {
    const power = powerUser();
    const clean = String(name || '').trim();
    if (!power?.personas || !(id in power.personas))
        throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
    const oldName = String(power.personas[id] || '');
    if (!clean || clean === oldName)
        return false;
    power.personas[id] = clean;
    if (id === await currentPersonaId()) {
        const script = await loadScriptModule();
        try {
            script?.setUserName?.(clean, { toastPersonaNameChange: false });
        }
        catch { }
    }
    await saveHostSettingsNow();
    await emit('PERSONA_RENAMED', { avatarId: id, oldName, newName: clean });
    await refreshPersonaList(id);
    return true;
}
export async function deletePersona(id) {
    const power = powerUser();
    if (!power || !id)
        throw new Error(sxT("WqmR65Vf5-g6XrJGExS9Cs6jWsoF_4"));
    if (id === await currentPersonaId())
        throw new Error(sxT("YnMnbzFDsxIby8Dom_w79KWPQvk2HN9rECDLr7rw92RsY99XpaZBUOmZ3rI"));
    const name = String(power.personas?.[id] || '');
    const response = await fetch('/api/avatars/delete', { method: 'POST', headers: requestHeaders(), body: JSON.stringify({ avatar: id }) });
    if (!response.ok)
        throw new Error(sxT("ReHVvuHNizjHzbWuoLT70CDeCprZ5VLo"));
    if (power.personas)
        delete power.personas[id];
    if (power.persona_descriptions)
        delete power.persona_descriptions[id];
    if (power.default_persona === id)
        power.default_persona = null;
    await saveHostSettingsNow();
    const ctx = getContext();
    if (ctx?.chatMetadata?.persona === id) {
        delete ctx.chatMetadata.persona;
        try {
            await ctx.saveMetadata?.();
        }
        catch { }
    }
    await emit('PERSONA_DELETED', { avatarId: id, name });
    return name;
}
