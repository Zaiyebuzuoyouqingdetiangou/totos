import { sxT } from "../textTable.js?v=0.51.0";
import { getContext, toast } from "../host/context.js?v=0.51.0";
import { worldBookNames, refreshWorldList } from "../host/worldInfo.js?v=0.51.0";
import { loadWorldInfoModule } from "../host/stModules.js?v=0.51.0";
const WAITS = [300, 600, 1200];
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
function loreName() {
    const power = getContext()?.powerUserSettings;
    return typeof power?.persona_description_lorebook === 'string' ? power.persona_description_lorebook : '';
}
let refreshing = null;
const tried = new Set();
export async function ensureListed(name = loreName()) {
    if (!name)
        return false;
    if (worldBookNames().includes(name))
        return true;
    if (tried.has(name) && !refreshing)
        return false;
    tried.add(name);
    refreshing ||= refreshWorldList(name, { sure: false }).finally(() => { refreshing = null; });
    await refreshing;
    return worldBookNames().includes(name);
}
const shown = node => !!node?.isConnected && node.getClientRects().length > 0;
function selectedName() {
    const select = document.getElementById('world_editor_select');
    return select?.isConnected ? String(select.selectedOptions?.[0]?.textContent || '').trim() : '';
}
async function openBook(name) {
    const module = await loadWorldInfoModule();
    if (typeof module?.openWorldInfoEditor === 'function') {
        module.openWorldInfoEditor(name);
        return;
    }
    const select = document.getElementById('world_editor_select');
    const option = [...(select?.options || [])].find(item => item.textContent.trim() === name);
    if (!option)
        return;
    const $ = globalThis.jQuery;
    if ($)
        $(select).val(option.value).trigger('change');
    else {
        select.value = option.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
    }
}
export async function checkLoreOpened() {
    const name = loreName();
    if (!name)
        return;
    if (!(await ensureListed(name))) {
        toast('warning', (sxT("sTAD53VpBX9K4OHIg6AT8mK0Tlf") + String(name) + sxT("T4lZJytryrx-eBDWJVXyosQG8aWHoOJ2or5gFK2kZd6dI6hQVfSA4mmwB4rlyxi1D1DiJLRf18bkC2FoZ9jv43kvKN9")));
        return;
    }
    let relisted = false;
    for (const wait of WAITS) {
        await sleep(wait);
        if (selectedName() === name)
            return;
        const select = document.getElementById('world_editor_select');
        if (!shown(document.getElementById('WorldInfo')) || !select?.isConnected)
            continue;
        if (!relisted && ![...select.options].some(option => option.textContent.trim() === name)) {
            relisted = true;
            await refreshWorldList(name, { sure: false });
        }
        await openBook(name);
    }
}
