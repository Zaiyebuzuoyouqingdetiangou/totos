import { sxT } from "../textTable.js?v=0.58.1";
let started = false;
export function startPlayAs() {
    const ctx = globalThis.SillyTavern?.getContext?.();
    const links = ctx?.extensionSettings?.totos?.playAs;
    if (started || !links || !Object.keys(links).length)
        return;
    const type = ctx.eventTypes?.WORLDINFO_ENTRIES_LOADED;
    if (!type || typeof ctx.eventSource?.on !== 'function')
        return;
    started = true;
    ctx.eventSource.on(type, async (lore) => {
        try {
            (await import("./hide.js?v=0.58.1")).hideOwn(lore, await (await import("../host/personas.js?v=0.58.1")).currentPersonaId());
        }
        catch (error) {
            console.warn(sxT("Zu1XCX8gnUQso2xBF8iWMbh5EJEnKScmXOdA1sYS-oDG8SbZ"), error);
        }
    });
}
