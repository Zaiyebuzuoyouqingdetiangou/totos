import { sxT } from "../textTable.js?v=0.28.0";
import { getContext } from "../host/context.js?v=0.28.0";
import { currentPersonaId } from "../host/personas.js?v=0.28.0";
import { statusRecords, recordOf, readLooks } from "./store.js?v=0.28.0";
import { normalizeStatus } from "./normalize.js?v=0.28.0";
import { findStatus } from "./regex.js?v=0.28.0";
let busy = false;
export async function pickLook(code, look) {
    if (busy)
        return;
    const owner = Object.entries(statusRecords()).find(([, record]) => record?.code === code)?.[0];
    if (!owner || recordOf(owner).look === look)
        return;
    busy = true;
    try {
        const { switchLook } = await import("./install.js?v=0.28.0");
        await switchLook(owner, look);
    }
    catch (error) {
        globalThis.toastr?.warning?.(String(error?.message || error), sxT("wHEst4"));
    }
    finally {
        busy = false;
    }
}
let todWant = null;
let todBusy = false;
export async function pickTod(code, tod) {
    todWant = { code, tod };
    if (todBusy)
        return;
    todBusy = true;
    try {
        while (todWant) {
            const want = todWant;
            todWant = null;
            const owner = Object.entries(statusRecords()).find(([, record]) => record?.code === want.code)?.[0];
            if (!owner || recordOf(owner).tod === want.tod)
                continue;
            const { setTod } = await import("./install.js?v=0.28.0");
            await setTod(owner, want.tod, { quiet: true });
        }
    }
    catch (error) {
        globalThis.toastr?.warning?.(String(error?.message || error), sxT("wHEst4"));
    }
    finally {
        todBusy = false;
    }
}
export async function rescue(messageId) {
    const ctx = getContext();
    const message = ctx?.chat?.[messageId];
    const record = recordOf(await currentPersonaId());
    if (!message || !record?.on)
        return;
    const written = new RegExp(sxT("8BNqP6PvIlg8DSgYuJIfoUFLQw3M141txSqoYuq1U8E5mUPIBqs0KNHoh51ovHYlZ9woBO0AI3aPi_LVaNu2TzPbLREkn4Y-"), "i").exec(message.mes || '')?.[1];
    if (written && written.toLowerCase() !== record.code)
        return;
    const saved = await readLooks(record.book);
    if (!saved)
        return;
    const fixed = normalizeStatus(message.mes, record.code, saved.plan);
    if (!fixed || fixed === message.mes || !findStatus(fixed, record.code, saved.plan))
        return;
    message.mes = fixed;
    if (Array.isArray(message.swipes) && Number.isInteger(message.swipe_id) && message.swipes[message.swipe_id] !== undefined)
        message.swipes[message.swipe_id] = fixed;
    try {
        ctx.updateMessageBlock?.(messageId, message);
    }
    catch { }
    try {
        await ctx.saveChat?.();
    }
    catch { }
}
