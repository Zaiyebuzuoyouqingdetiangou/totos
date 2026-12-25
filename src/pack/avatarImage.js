import { sxT } from "../textTable.js?v=0.60.0";
import { ac as personaAvatarUrl } from "./idle.js?v=0.60.0";
const dataUrlOf = blob => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
});
async function avatarDataUrl(personaId, { side = 768, quality = 0.86, keepUnder = 0 } = {}) {
    const response = await fetch(personaAvatarUrl(personaId), { cache: 'no-cache' }).catch(() => null);
    if (!response?.ok)
        throw new Error(sxT("is901nV1fk5Ymwpa5NB0pVPmmwSs6x6AxKOMC5Cg2rjzfGN4h6-fUy"));
    const blob = await response.blob();
    if (blob.size <= keepUnder && /^image\/(?:png|jpeg)$/i.test(blob.type))
        return dataUrlOf(blob);
    const url = URL.createObjectURL(blob);
    const canvas = document.createElement('canvas');
    const image = new Image();
    try {
        image.src = url;
        await image.decode();
        const scale = Math.min(1, side / Math.max(image.naturalWidth, image.naturalHeight));
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const pen = canvas.getContext('2d');
        pen.fillStyle = '#fff';
        pen.fillRect(0, 0, canvas.width, canvas.height);
        pen.drawImage(image, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', quality);
    }
    catch {
        throw new Error(sxT("VwtkJPTPfIyoCf8caG_BvTOUAWXQRH3aTuHxcl6VvmkqU15y18Dz57YnvGHDjGhJ9P9-p4"));
    }
    finally {
        URL.revokeObjectURL(url);
        canvas.width = 0;
        canvas.height = 0;
        image.src = '';
    }
}
export { avatarDataUrl as a };
