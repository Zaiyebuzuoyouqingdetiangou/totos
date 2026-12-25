import { sxT } from "../textTable.js?v=0.61.2";
import { ac as personaAvatarUrl } from "./idle.js?v=0.61.2";
import { d as blobDataUrl, e as shrinkImage } from "./helper.js?v=0.61.2";
async function avatarDataUrl(personaId, { side = 768, quality = 0.86, keepUnder = 0 } = {}) {
    const response = await fetch(personaAvatarUrl(personaId), { cache: 'no-cache' }).catch(() => null);
    if (!response?.ok)
        throw new Error(sxT("is901nV1fk5Ymwpa5NB0pVPmmwSs6x6AxKOMC5Cg2rjzfGN4h6-fUy"));
    const blob = await response.blob();
    if (blob.size <= keepUnder && /^image\/(?:png|jpeg)$/i.test(blob.type))
        return blobDataUrl(blob);
    try {
        return await shrinkImage(blob, { side, quality });
    }
    catch {
        throw new Error(sxT("VwtkJPTPfIyoCf8caG_BvTOUAWXQRH3aTuHxcl6VvmkqU15y18Dz57YnvGHDjGhJ9P9-p4"));
    }
}
export { avatarDataUrl as a };
