import { sxT } from "../textTable.js?v=0.39.0";
import { getContext, requestHeaders } from "./context.js?v=0.39.0";
export async function createCard({ name, description, firstMes = '', world = '' }) {
    const form = new FormData();
    const fields = {
        ch_name: name, description, first_mes: firstMes, personality: '', scenario: '', mes_example: '',
        creator_notes: '', system_prompt: '', post_history_instructions: '', tags: '', creator: '', character_version: '',
        talkativeness: '0.5', fav: 'false', world, depth_prompt_prompt: '', depth_prompt_depth: '4', depth_prompt_role: 'system', extensions: '{}',
    };
    for (const [key, value] of Object.entries(fields))
        form.append(key, value);
    const headers = { ...requestHeaders() };
    delete headers['Content-Type'];
    let response;
    try {
        response = await fetch('/api/characters/create', { method: 'POST', headers, body: form, cache: 'no-cache' });
    }
    catch {
        throw new Error(sxT("VSCBLwdhcA67ulcJ1IHKHrOht6MPkTTpnyHI2oNRf3xPA8cyd8v"));
    }
    if (!response.ok)
        throw new Error(sxT("Lr80UiRRe2weE3WEIqRA6RqJnrE__H4YRaKEcMilTSGTm4"));
    const avatar = (await response.text()).trim();
    try {
        await getContext()?.getCharacters?.();
    }
    catch { }
    return avatar;
}
