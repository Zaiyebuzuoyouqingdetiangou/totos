import { sxT } from "../textTable.js?v=0.29.0";
import { getContext, requestHeaders } from "../host/context.js?v=0.29.0";
import { loadPersonasModule } from "../host/stModules.js?v=0.29.0";
import { personaAvatarUrl } from "../host/personas.js?v=0.29.0";
import { storeImage } from "./backends.js?v=0.29.0";
import { oldAvatarOf, keepOldAvatar, forgetOldAvatar } from "./store.js?v=0.29.0";
const RATIO = 2 / 3;
export function cropOf({ width, height }) {
    if (width / height > RATIO) {
        const w = Math.round(height * RATIO);
        return { x: Math.round((width - w) / 2), y: 0, width: w, height };
    }
    const h = Math.round(width / RATIO);
    return { x: 0, y: Math.round((height - h) * 0.3), width, height: h };
}
async function loadBlob(url) {
    const response = await fetch(url, { cache: 'reload' });
    if (!response.ok)
        throw new Error((sxT("yEI3BEfG1nK4tWohJ8a") + String(response.status) + sxT("sRWU8I")));
    return response.blob();
}
async function picture(blob) {
    const url = URL.createObjectURL(blob);
    try {
        const image = new Image();
        image.src = url;
        await image.decode();
        return image;
    }
    finally {
        URL.revokeObjectURL(url);
    }
}
async function asPng(blob, image) {
    if (/^image\/(?:png|jpe?g)$/i.test(blob.type))
        return blob;
    const canvas = Object.assign(document.createElement('canvas'), { width: image.naturalWidth, height: image.naturalHeight });
    canvas.getContext('2d').drawImage(image, 0, 0);
    return await new Promise((resolve, reject) => canvas.toBlob(out => (out ? resolve(out) : reject(new Error(sxT("0ONGubVRTjgQg1eIEMGo68V1z8TzIA7pJMkA04")))), 'image/png'));
}
const dataUrlOf = blob => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
});
async function upload(personaId, blob) {
    const image = await picture(blob);
    const file = await asPng(blob, image);
    const resize = getContext()?.powerUserSettings?.never_resize_avatars !== true;
    const crop = { ...cropOf({ width: image.naturalWidth, height: image.naturalHeight }), want_resize: resize };
    const form = new FormData();
    form.append('avatar', new File([file], 'avatar.png', { type: file.type || 'image/png' }));
    form.append('overwrite_name', personaId);
    const headers = { ...requestHeaders() };
    for (const key of Object.keys(headers))
        if (key.toLowerCase() === 'content-type')
            delete headers[key];
    const response = await fetch(`/api/avatars/upload?crop=${encodeURIComponent(JSON.stringify(crop))}`, { method: 'POST', headers, cache: 'no-cache', body: form });
    if (!response.ok)
        throw new Error((sxT("91jiNahhfzcHvaCJeUNSx_bkXhw") + String(response.status) + sxT("sRWU8I")));
}
async function refresh(personaId) {
    const thumb = `/thumbnail?type=persona&file=${encodeURIComponent(personaId)}`;
    for (const url of [personaAvatarUrl(personaId), thumb]) {
        try {
            await fetch(url, { cache: 'reload' });
        }
        catch { }
    }
    const marks = [encodeURIComponent(personaId), personaId];
    const stamp = Date.now();
    for (const image of document.querySelectorAll('img')) {
        const src = image.getAttribute('src') || '';
        if (!marks.some(mark => src.includes(mark)))
            continue;
        const bare = src.replace(/([?&])t=\d+&?/, '$1').replace(/[?&]$/, '');
        image.setAttribute('src', `${bare}${bare.includes('?') ? '&' : '?'}t=${stamp}`);
    }
    try {
        await (await loadPersonasModule())?.getUserAvatars?.(true, personaId);
    }
    catch { }
}
export async function setPersonaAvatar(personaId, imageUrl, { backup = true } = {}) {
    if (!personaId)
        throw new Error(sxT("1BQpKZwgpz7p4lxTG6vmLtoMqVf"));
    const blob = await loadBlob(imageUrl);
    if (backup && !await oldAvatarOf(personaId)) {
        try {
            const old = await dataUrlOf(await loadBlob(personaAvatarUrl(personaId)));
            await keepOldAvatar(personaId, await storeImage(old, sxT("QpIkwrNkAh131i_A")));
        }
        catch {
            throw new Error(sxT("Nh5VxDVqDnmo7GHzDP-slvCRRkHxKEZv8QBkzuYEkC7j8WkG"));
        }
    }
    await upload(personaId, blob);
    await refresh(personaId);
}
export const hasOldAvatar = async (personaId) => !!(await oldAvatarOf(personaId))?.path;
export async function restorePersonaAvatar(personaId) {
    const old = await oldAvatarOf(personaId);
    if (!old?.path)
        throw new Error(sxT("8vXbjZ5fKfb5YA-KX_dSx_bkqVf"));
    await upload(personaId, await loadBlob(old.path));
    await refresh(personaId);
    await forgetOldAvatar(personaId);
}
