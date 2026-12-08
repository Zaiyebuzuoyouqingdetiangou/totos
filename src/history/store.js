import { sxT } from "../textTable.js?v=0.17.2";
import { readLocal, writeLocal } from "../shared/localStore.js?v=0.17.2";
import { fieldValue } from "../prompt/sections.js?v=0.17.2";
const KEY = 'totos_history_v1';
const MAX_ITEMS = 12;
export function listHistory() {
    const list = readLocal(KEY, []);
    return Array.isArray(list) ? list.filter(item => item && typeof item.output === 'string') : [];
}
function persist(list) {
    let items = list.slice(0, MAX_ITEMS);
    while (items.length && !writeLocal(KEY, items))
        items = items.slice(0, -1);
    if (!items.length)
        writeLocal(KEY, []);
}
export function addHistory({ output, symbol = '', charName = '' }) {
    if (!String(output || '').trim())
        return;
    const list = listHistory().filter(item => item.output !== output);
    list.unshift({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, at: Date.now(), symbol, charName, name: fieldValue(output, sxT("yYS1qI")), output });
    persist(list);
}
export function removeHistory(id) {
    persist(listHistory().filter(item => item.id !== id));
}
export function clearHistory() {
    persist([]);
}
