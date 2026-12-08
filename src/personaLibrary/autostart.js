import { sxT } from "../textTable.js?v=0.17.0";
const KEY = 'totos';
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
                const { startNative } = await import("./native.js?v=0.17.0");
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
