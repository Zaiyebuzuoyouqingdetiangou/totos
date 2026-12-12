import { sxT } from "../textTable.js?v=0.39.0";
import { readPersona, currentPersonaId } from "../host/personas.js?v=0.39.0";
import { toast } from "../host/context.js?v=0.39.0";
async function panel(page) {
    const { openPanel, panelApi } = await import("../panel/panel.js?v=0.39.0");
    if (!panelApi())
        await openPanel('side', page || 'library');
    return panelApi();
}
const bridge = {
    async ready() { await panel('main'); },
    async go(name) {
        const { panelApi } = await import("../panel/panel.js?v=0.39.0");
        const api = panelApi();
        if (api)
            return api.go(name);
        await panel(name);
    },
    showStage() { panel().then(api => api?.showStage()).catch(() => { }); },
    async statusFor(persona) { await (await panel())?.statusFor?.(persona); },
    async avatarFor(persona) { await (await panel())?.avatarFor?.(persona); },
};
export async function openNativeMenu(id, { onNative } = {}) {
    try {
        const [persona, inUse, { openRowMenu }] = await Promise.all([readPersona(id), currentPersonaId(), import("./rowMenu.js?v=0.39.0")]);
        if (!persona) {
            toast('warning', sxT("o0mq1Rc-jQ-t2BiYKYPd4X-A7KTSDA3w0naAuDM7m9PsJo_XvxAfUy"));
            return;
        }
        openRowMenu(persona, {
            inUse: inUse === id,
            api: bridge,
            onNative,
            onDone(message) { if (message)
                toast('success', message); },
        });
    }
    catch (error) {
        toast('error', error?.message || sxT("Fu9fcrmt_9s8yG2F3pKzveu1LDZ_jCYJ1N_eMgU3"));
    }
}
