import { sxT } from "../textTable.js?v=0.63.0";
import { g as getContext, r as requestHeaders, b as loadPersonasModule } from "./boot.js?v=0.63.0";
import { ac as personaAvatarUrl } from "./idle.js?v=0.63.0";
import { s as storeImage } from "./backends.js?v=0.63.0";
import { oldAvatarOf, keepOldAvatar, forgetOldAvatar } from "./store.js?v=0.63.0";
import "./chat.js?v=0.63.0";
const RATIO = 2 / 3;
function cropOf({ width, height }) {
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
const MAX_W = 800;
async function shrink(blob) {
    if (getContext()?.powerUserSettings?.never_resize_avatars === true)
        return blob;
    const image = await picture(blob);
    const crop = cropOf({ width: image.naturalWidth, height: image.naturalHeight });
    if (crop.width <= MAX_W)
        return blob;
    const canvas = Object.assign(document.createElement('canvas'), { width: MAX_W, height: Math.round(MAX_W / RATIO) });
    try {
        canvas.getContext('2d').drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, canvas.width, canvas.height);
        return await new Promise((resolve, reject) => canvas.toBlob(out => (out ? resolve(out) : reject(new Error(sxT("0ONGubVRgrVQgETxyC287mfhGn7neOMi-BGA04")))), 'image/jpeg', 0.92));
    }
    finally {
        canvas.width = 0;
        canvas.height = 0;
        image.src = '';
    }
}
async function setPersonaAvatarFile(personaId, file) {
    if (!file || (file.type && !/^image\//i.test(file.type)))
        throw new Error(sxT("7y-4oC0rlNlMXO_td01ThJ5fDNn-daWFftv"));
    let blob;
    try {
        blob = await shrink(file);
    }
    catch {
        throw new Error(sxT("78In166kMbit_UzTy0rxV_-ugqcR0bE6VmMzYaViaE1SV3QP4dJUO6wFi2gGfGjHmKw"));
    }
    return setPersonaAvatar(personaId, '', { blob });
}
async function setPersonaAvatar(personaId, imageUrl, { backup = true, blob: given = null } = {}) {
    if (!personaId)
        throw new Error(sxT("1BQpKZwgpz7p4lxTG6vmLtoMqVf"));
    const blob = given || await loadBlob(imageUrl);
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
const hasOldAvatar = async (personaId) => !!(await oldAvatarOf(personaId))?.path;
async function restorePersonaAvatar(personaId) {
    const old = await oldAvatarOf(personaId);
    if (!old?.path)
        throw new Error(sxT("8vXbjZ5fKfb5YA-KX_dSx_bkqVf"));
    await upload(personaId, await loadBlob(old.path));
    await refresh(personaId);
    await forgetOldAvatar(personaId);
}
export { cropOf, hasOldAvatar, restorePersonaAvatar, setPersonaAvatar, setPersonaAvatarFile };
