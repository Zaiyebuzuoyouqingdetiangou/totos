import { sxT } from "../textTable.js?v=0.58.1";
import { writeUi } from "../storage/uiState.js?v=0.58.1";
import { saveHostSettingsNow } from "../host/context.js?v=0.58.1";
import { VERSION } from "../version.js?v=0.58.1";
import { ask, installed } from "./check.js?v=0.58.1";
import { pinnedAt } from "./state.js?v=0.58.1";
import { compareVersions } from "./versionCompare.js?v=0.58.1";
export const SINCE = '0.55.0';
const versionOf = name => String(name || '').trim().match(/^(?:remotes\/)?(?:origin\/)?v(\d{1,3}\.\d{1,4}\.\d{1,4})$/)?.[1] || '';
export function pickPrevious(branches, current = VERSION) {
    const list = Array.isArray(branches) ? branches : [];
    const [version = ''] = list.map(item => versionOf(item?.name)).filter(found => found && compareVersions(found, current) < 0 && compareVersions(found, SINCE) >= 0).sort(compareVersions).reverse();
    const now = String(list.find(item => item?.current)?.name || '').trim();
    return { version, home: versionOf(now) ? '' : now };
}
async function why(response, doing) {
    if (response.status === 401 || response.status === 403)
        return (sxT("hmqmQ93XzoCITTpRyZaBty") + String(doing) + sxT("4MRpr93-NTrtzZjeJxVCoHEawYP6faPmmsQLx603jEkTm4"));
    if (response.status === 404)
        return sxT("WVzR5y8aD8b_xZcfv3AjVUvJ61r8dTWyVMFjOtENxrrUiCNmRU_Sf_gzYlWuRW5693m3KC39ZglGdr2_BCkpxolpjdcSKQPE5WJcRWGao9n9PA7JkgQbwyfMU0Q");
    let detail = '';
    try {
        detail = (await response.text()).trim().slice(0, 200);
    }
    catch { }
    return ("" + String(doing) + sxT("d56alCImQn-3Y8qm0cawchcjQleSczbaftv") + String(detail ? (sxT("QrrsH_NlhhU5PmI_") + String(detail)) : sxT("YYM45QSTv7OQddDQ_ousSdDl")));
}
async function remember(pinned) {
    writeUi('pinned', pinned);
    try {
        await saveHostSettingsNow();
    }
    catch { }
}
async function post(path, body, ms, doing) {
    const response = await ask(path, body, ms, doing);
    if (!response.ok)
        throw new Error(await why(response, doing));
    return response;
}
export async function previousVersion() {
    const response = await post('/api/extensions/branches', await installed(), 300000, sxT("v2xbEu-e2aLNY6eXtwI"));
    return pickPrevious(await response.json());
}
export async function goBack({ version, home }) {
    await post('/api/extensions/switch', { ...await installed(), branch: `origin/v${version}` }, 180000, sxT("7V6Iq4"));
    await remember({ at: version, home: pinnedAt()?.home || home || 'main', from: VERSION });
}
export async function returnLatest() {
    const place = await installed();
    await post('/api/extensions/switch', { ...place, branch: `origin/${pinnedAt()?.home || 'main'}` }, 180000, sxT("WWMFdM5viFK7Oy"));
    await remember(null);
    const response = await ask('/api/extensions/update', place, 180000, sxT("pk7Bzy"));
    if (!response.ok)
        throw Object.assign(new Error(sxT("qZvZd-pWZe0Zl-UastuQeJazBBELaw74rpJUX6J8ixowW6XSoQa2R0c-IFbtBscghM2MTU61iVmzaL-7")), { switched: true });
}
