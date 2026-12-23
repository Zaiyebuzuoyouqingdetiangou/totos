import { sxT } from "../textTable.js?v=0.58.2";
export function tavernHelper() {
    const helper = globalThis.TavernHelper;
    return helper && typeof helper.getVariables === 'function' && typeof helper.updateVariablesWith === 'function' ? helper : null;
}
export const canAddScripts = () => typeof tavernHelper()?.updateScriptTreesWith === 'function';
export function mvuRunning() {
    if (!globalThis.Mvu)
        return false;
    const listed = globalThis.th_unique_check?.[sxT("6bz_6hpS1mT-St23DKm")];
    if (typeof listed?.forEach !== 'function')
        return true;
    const frames = [...document.querySelectorAll('iframe[id^="TH-script--"]')].map(frame => frame.id);
    let on = false;
    listed.forEach(id => { on ||= frames.some(frame => frame.endsWith(`--${id}`)); });
    return on;
}
const flat = trees => (Array.isArray(trees) ? trees : []).flatMap(item => (item?.type === 'folder' ? item.scripts || [] : [item])).filter(Boolean);
export function cardScripts() {
    try {
        return flat(tavernHelper()?.getScriptTrees?.({ type: 'character' }));
    }
    catch {
        return [];
    }
}
export const isMvuScript = script => /MagVarUpdate/i.test(String(script?.content || ''));
export function messageVariables(message) {
    const all = message?.variables;
    const one = all && typeof all === 'object' ? all[message.swipe_id ?? 0] : null;
    return one && typeof one === 'object' ? one : null;
}
export function lastStatFloor(chat, from = (chat?.length || 0) - 1) {
    for (let i = Math.min(from, (chat?.length || 0) - 1); i >= 0; i -= 1)
        if (messageVariables(chat[i])?.stat_data)
            return i;
    return -1;
}
