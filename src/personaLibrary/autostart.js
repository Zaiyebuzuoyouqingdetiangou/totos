import { sxT } from "../textTable.js?v=0.22.1";
const KEY = 'totos';
const LORE_AREAS = '#persona_lore_button, #persona-management-dropdown, #persona-management-button > .drawer-toggle';
export function watchPersonaLore() {
    let lore = null;
    const load = () => (lore ||= import("./nativeLore.js?v=0.22.1"));
    document.addEventListener('pointerdown', event => {
        if (!event.target?.closest?.(LORE_AREAS))
            return;
        load().then(module => module.ensureListed()).catch(() => { });
    }, true);
    document.addEventListener('click', event => {
        if (event.shiftKey || event.altKey || !event.target?.closest?.('#persona_lore_button'))
            return;
        load().then(module => module.checkLoreOpened()).catch(() => { });
    }, true);
}
export function scheduleNative() {
    let done = false;
    const run = () => {
        if (done)
            return;
        done = true;
        const idle = window.requestIdleCallback || (fn => setTimeout(fn, 800));
        idle(async () => {
            try {
                const ctx = globalThis.SillyTavern?.getContext?.();
                if (ctx?.extensionSettings?.[KEY]?.library?.native === false)
                    return;
                if (!document.getElementById('user_avatar_block'))
                    return;
                const { startNative } = await import("./native.js?v=0.22.1");
                await startNative();
            }
            catch (error) {
                console.warn(sxT("7J3F8yDgFNtsQnxmU63SVz5Ui_xCQeqCk5v0acHdldf"), error);
            }
        });
    };
    try {
        const ctx = globalThis.SillyTavern?.getContext?.();
        const ready = ctx?.eventTypes?.APP_READY;
        if (ready)
            ctx.eventSource?.once?.(ready, run);
    }
    catch { }
    setTimeout(run, 6000);
}
