import { sxT } from "../textTable.js?v=0.58.0";
import { getContext, requestHeaders, saveHostSettings, saveHostSettingsNow } from "./context.js?v=0.58.0";
import { loadPersonasModule, loadScriptModule } from "./stModules.js?v=0.58.0";
import { rememberGreeting } from "./greetingSwipes.js?v=0.58.0";
function powerUser() {
    const power = getContext()?.powerUserSettings;
    return power && typeof power === 'object' ? power : null;
}
export async function currentPersonaId() {
    const module = await loadPersonasModule();
    if (typeof module?.user_avatar === 'string' && module.user_avatar)
        return module.user_avatar;
    const selected = document.querySelector('#user_avatar_block .avatar-container.selected');
    const fromList = selected?.getAttribute('data-avatar-id') || selected?.getAttribute('imgfile');
    if (fromList)
        return fromList;
    const power = powerUser();
    const name = getContext()?.name1;
    const matches = Object.entries(power?.personas || {}).filter(([, value]) => value === name);
    if (matches.length === 1)
        return matches[0][0];
    const exact = matches.find(([id]) => power.persona_descriptions?.[id]?.description === power.persona_description);
    return exact ? exact[0] : '';
}
function describe(id, power) {
    const descriptor = power.persona_descriptions?.[id] || {};
    return {
        id,
        name: String(power.personas?.[id] || ''),
        description: String(descriptor.description || ''),
        title: String(descriptor.title || ''),
        lorebook: String(descriptor.lorebook || ''),
        connections: Array.isArray(descriptor.connections) ? descriptor.connections : [],
        place: { position: Number(descriptor.position) || 0, depth: Number(descriptor.depth ?? 2), role: Number(descriptor.role) || 0 },
    };
}
export async function currentPersona() {
    const power = powerUser();
    if (!power)
        return null;
    const id = await currentPersonaId();
    if (!id)
        return null;
    const persona = describe(id, power);
    if (typeof power.persona_description === 'string')
        persona.description = power.persona_description;
    if (typeof power.persona_description_lorebook === 'string')
        persona.lorebook = power.persona_description_lorebook;
    if (!persona.name)
        persona.name = String(getContext()?.name1 || '');
    return persona;
}
export const personaAvatarUrl = id => (id ? `User Avatars/${encodeURIComponent(id)}` : '');
export function listPersonas() {
    const power = powerUser();
    if (!power)
        return [];
    return Object.keys(power.personas || {}).map(id => describe(id, power));
}
export function personaById(id) {
    const power = powerUser();
    return power?.personas && id in power.personas ? describe(id, power) : null;
}
export async function readPersona(id) {
    const current = await currentPersona();
    return current?.id === id ? current : personaById(id);
}
async function emitUpdated(id) {
    const ctx = getContext();
    const type = ctx?.eventTypes?.PERSONA_UPDATED;
    if (type)
        try {
            await ctx.eventSource?.emit?.(type, id);
        }
        catch { }
}
function descriptorOf(power, id) {
    power.persona_descriptions ||= {};
    return power.persona_descriptions[id] ||= {
        description: '',
        position: power.persona_description_position ?? 0,
        depth: power.persona_description_depth ?? 2,
        role: power.persona_description_role ?? 0,
        lorebook: power.persona_description_lorebook || '',
        title: '',
    };
}
function landed(id, description) {
    const power = powerUser();
    return power?.persona_description === description && power?.persona_descriptions?.[id]?.description === description;
}
export async function writeCurrentDescription(description, { lorebook } = {}) {
    const id = await currentPersonaId();
    if (!powerUser() || !id)
        throw new Error(sxT("nuPUfYSAYIB9e_v9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    const field = document.getElementById('persona_description');
    let viaHost = false;
    if (field) {
        field.value = description;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        viaHost = landed(id, description);
    }
    const power = powerUser();
    const descriptor = descriptorOf(power, id);
    if (!viaHost) {
        power.persona_description = description;
        descriptor.description = description;
        if (field)
            field.value = description;
        for (const node of document.querySelectorAll('#user_avatar_block .avatar-container')) {
            if (node.getAttribute('data-avatar-id') !== id)
                continue;
            const target = node.querySelector('.ch_description');
            if (target)
                target.textContent = description || '';
        }
    }
    const bind = typeof lorebook === 'string' && lorebook && descriptor.lorebook !== lorebook;
    if (bind) {
        power.persona_description_lorebook = lorebook;
        descriptor.lorebook = lorebook;
        document.getElementById('persona_lore_button')?.classList.toggle('world_set', true);
    }
    const saved = await saveHostSettingsNow();
    if (!viaHost || bind)
        await emitUpdated(id);
    if (!landed(id, description))
        throw new Error(sxT("JLEeCLHPcSwzymRbiTu0gwjeTE-Jfk_Vyb-pJRchFBS4MU7D1TvyenCNjh1eoHXNm6ydO_5bO8jhwlGZtlksWERUJz1-FkG67fLHVsw4Ea9"));
    if (!saved)
        throw new Error(sxT("_tmCJ1gDdhjJKa3bz_iYT6tmAqFxjJobI344aChNJ7tFZvfEmKcCfP5fuJjZbIG8XUKpLG1OP2maQkwIADQ20XTMlvZFPQG6lR_HVsw4Ea9"));
    return id;
}
export async function writePersonaDescription(id, description, { lorebook } = {}) {
    if (id && id === await currentPersonaId())
        return writeCurrentDescription(description, { lorebook });
    const power = powerUser();
    if (!power?.personas || !(id in power.personas))
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    power.persona_descriptions ||= {};
    const descriptor = power.persona_descriptions[id] ||= { description: '', position: 0, depth: 2, role: 0, lorebook: '', title: '' };
    descriptor.description = description;
    if (typeof lorebook === 'string' && lorebook)
        descriptor.lorebook = lorebook;
    for (const node of document.querySelectorAll('#user_avatar_block .avatar-container')) {
        if (node.getAttribute('data-avatar-id') !== id)
            continue;
        const target = node.querySelector('.ch_description');
        if (target)
            target.textContent = description || '';
    }
    const saved = await saveHostSettingsNow();
    await emitUpdated(id);
    if (!saved)
        throw new Error(sxT("_tmCJ1gDdhjJKa3bz_iYT6tmAqFxjJobI344aChNJ7tFZvfEmKcCfP5fuJjZbIG8XUKpLG1OP2maQkwIADQ20XTMlvZFPQG6lR_HVsw4Ea9"));
    return id;
}
export async function writePersonaDescriptions(next) {
    const current = await currentPersonaId();
    const power = powerUser();
    if (!power?.personas)
        throw new Error(sxT("WqmR65Vf5-g6XrJGExS9Cs6jWsoF_4"));
    let others = 0;
    for (const [id, description] of next) {
        if (id === current || !(id in power.personas))
            continue;
        power.persona_descriptions ||= {};
        const descriptor = power.persona_descriptions[id] ||= { description: '', position: 0, depth: 2, role: 0, lorebook: '', title: '' };
        descriptor.description = description;
        const row = [...document.querySelectorAll('#user_avatar_block .avatar-container')].find(node => node.getAttribute('data-avatar-id') === id);
        const target = row?.querySelector('.ch_description');
        if (target)
            target.textContent = description || '';
        others += 1;
    }
    if (others && !await saveHostSettingsNow())
        throw new Error(sxT("J8uIOToTnk8Gp-GSn47StUV0bjNqdRZt5AACHJ4b8IOvHvBVBmApgLqiup3--8fGylxCfgA6oxqR_Rkd65v4LbRuNbr111Zc"));
    for (const id of next.keys())
        if (id !== current && id in power.personas)
            await emitUpdated(id);
    if (current && next.has(current))
        await writeCurrentDescription(next.get(current));
}
export async function bindCurrentLorebook(lorebook) {
    const id = await currentPersonaId();
    const power = powerUser();
    if (!power || !id)
        throw new Error(sxT("nuPUfYSAYIB9e_v9YNM7vCYl6Ij2RWu4tObaE370cq318eUYicF6fGKWQqYcOI-shZy-p4"));
    power.persona_description_lorebook = lorebook;
    descriptorOf(power, id).lorebook = lorebook;
    document.getElementById('persona_lore_button')?.classList.toggle('world_set', !!lorebook);
    const saved = await saveHostSettingsNow();
    await emitUpdated(id);
    if (!saved)
        throw new Error(sxT("7VdcOxiiVpKu8qLBJfssbaaN9XubJzdILJ3phn_bUPGr668cC-hbiBH1Btj3nftvpw273zLdH3NZFRJ0JgEv43v4KN9"));
}
export async function createPersona({ name, description, title = '', lorebook = '', onReady = null, avatarFrom = '', avatar = null, place = null }) {
    const power = powerUser();
    if (!power)
        throw new Error(sxT("WqmR65Vf5-g6XrJGExS9Cs6jWsoF_4"));
    const id = `${Date.now()}-${String(name).replace(/[^a-zA-Z0-9]/g, '') || 'persona'}.png`;
    const module = await loadPersonasModule();
    await uploadAvatar(id, avatarFrom, avatar);
    if (typeof module?.initPersona === 'function') {
        await module.initPersona(id, name, description, title, { lorebook, ...place });
        if (place && power.persona_descriptions?.[id])
            Object.assign(power.persona_descriptions[id], place);
    }
    else {
        power.personas ||= {};
        power.persona_descriptions ||= {};
        power.personas[id] = name;
        power.persona_descriptions[id] = { description, position: 0, depth: 2, role: 0, ...place, lorebook, title };
        saveHostSettings();
    }
    try {
        onReady?.(id);
    }
    catch { }
    await saveHostSettingsNow();
    try {
        await module?.getUserAvatars?.(true, id);
    }
    catch { }
    return id;
}
async function uploadAvatar(id, from = '', given = null) {
    const script = await loadScriptModule();
    const fallback = script?.default_user_avatar || 'img/user-default.png';
    let blob = given;
    if (from && !blob)
        try {
            const response = await fetch(personaAvatarUrl(from), { cache: 'no-cache' });
            if (response.ok)
                blob = await response.blob();
        }
        catch {
            blob = null;
        }
    blob ||= await (await fetch(fallback)).blob();
    const form = new FormData();
    form.append('avatar', new File([blob], 'avatar.png', { type: given?.type || 'image/png' }));
    form.append('overwrite_name', id);
    const headers = { ...requestHeaders() };
    for (const key of Object.keys(headers))
        if (key.toLowerCase() === 'content-type')
            delete headers[key];
    const response = await fetch('/api/avatars/upload', { method: 'POST', headers, cache: 'no-cache', body: form });
    if (!response.ok)
        throw new Error(sxT("deQitHusnxXPQYu2wTubJ_qsu0FyzcVBzHVoO9s819vTm4"));
}
export async function switchPersona(id) {
    const module = await loadPersonasModule();
    if (typeof module?.setUserAvatar !== 'function')
        return false;
    try {
        rememberGreeting();
    }
    catch { }
    await module.setUserAvatar(id, { toastPersonaNameChange: false });
    return true;
}
export async function lockPersonaToChat() {
    const module = await loadPersonasModule();
    try {
        if (typeof module?.setPersonaLockState === 'function') {
            await module.setPersonaLockState(true, 'chat');
            return true;
        }
    }
    catch { }
    const ctx = getContext();
    const avatar = module?.user_avatar;
    if (!ctx?.chatMetadata || !avatar)
        return false;
    ctx.chatMetadata.persona = avatar;
    await ctx.saveMetadata?.();
    return true;
}
