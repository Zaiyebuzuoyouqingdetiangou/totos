import { sxT } from "../textTable.js?v=0.58.0";
import { getContext } from "../host/context.js?v=0.58.0";
let pending = null;
let watching = false;
export function watchCardDelete() {
    const ctx = getContext();
    if (watching || !ctx)
        return;
    watching = true;
    document.addEventListener('click', event => {
        if (!event.target?.closest?.('#delete_button'))
            return;
        const now = getContext();
        const avatar = now?.characters?.[now.characterId]?.avatar;
        pending = null;
        if (avatar)
            offer(avatar);
    }, true);
    const types = ctx.eventTypes;
    if (types?.CHARACTER_DELETED)
        ctx.eventSource?.on?.(types.CHARACTER_DELETED, async (payload) => {
            const mine = pending;
            pending = null;
            if (!mine?.box.checked || payload?.character?.avatar !== mine.avatar)
                return;
            try {
                const { removeBackup } = await import("./cardBackup.js?v=0.58.0");
                await removeBackup(mine.avatar);
            }
            catch { }
        });
}
async function offer(avatar) {
    const { hasBackup } = await import("./cardBackup.js?v=0.58.0");
    if (!await hasBackup(avatar))
        return;
    const add = native => {
        const host = native.closest('label') || native;
        if (host.parentElement?.querySelector('.sx-del-backup'))
            return;
        const box = document.createElement('input');
        box.type = 'checkbox';
        const label = document.createElement('label');
        label.className = 'checkbox_label sx-del-backup';
        const text = document.createElement('span');
        text.textContent = sxT("xv3_wkA3ZHLaW6Nmc6bz8y9gykKwIm9ghMMypI");
        label.append(box, text);
        host.after(label);
        pending = { avatar, box };
    };
    const found = document.getElementById('del_char_checkbox');
    if (found) {
        add(found);
        return;
    }
    const observer = new MutationObserver(() => {
        const native = document.getElementById('del_char_checkbox');
        if (native) {
            observer.disconnect();
            add(native);
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 3000);
}
