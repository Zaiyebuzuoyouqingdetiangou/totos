import { sxT } from "../textTable.js?v=0.55.0";
import { personaAvatarUrl } from "../host/personas.js?v=0.55.0";
const MAX_SIDE = 768;
export async function avatarPicture(personaId) {
    const response = await fetch(personaAvatarUrl(personaId), { cache: 'no-cache' }).catch(() => null);
    if (!response?.ok)
        throw new Error(sxT("is901nV1fk5Ymwpa5NB0pVPmmwSs6x6AxKOMC5Cg2rjzfGN4h6-fUy"));
    const url = URL.createObjectURL(await response.blob());
    const canvas = document.createElement('canvas');
    const image = new Image();
    try {
        image.src = url;
        await image.decode();
        const scale = Math.min(1, MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const pen = canvas.getContext('2d');
        pen.fillStyle = '#fff';
        pen.fillRect(0, 0, canvas.width, canvas.height);
        pen.drawImage(image, 0, 0, canvas.width, canvas.height);
        return canvas.toDataURL('image/jpeg', 0.86);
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
