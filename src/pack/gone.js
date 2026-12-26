import { sxT } from "../textTable.js?v=0.68.0";
import { e as getSettings, a8 as dropStyle, n as saveSettingsNow } from "./boot.js?v=0.68.0";
import { aG as goneRegexString, ak as readLooks, ad as recordOf, al as removeJson, a3 as styleFile, an as statusRecords } from "./chat.js?v=0.68.0";
import { uuid, readScripts, writeScripts, putEntries, rerenderChat } from "./install.js?v=0.68.0";
import "./idle.js?v=0.68.0";
import "./write.js?v=0.68.0";
import "./ball.js?v=0.68.0";
import "./personaLinks.js?v=0.68.0";
import "./panel.js?v=0.68.0";
import "./split.js?v=0.68.0";
import "./avatarPrompt.js?v=0.68.0";
import "./template.js?v=0.68.0";
import "./statusBarClean.js?v=0.68.0";
const GONE_NAME = sxT("K4fIUYAwLh_tTgw1qNaVi7uQoYN-rPMN");
const GONE_MAX = 200;
const goneScript = (codes, id) => ({
    id: id || uuid(), scriptName: GONE_NAME, findRegex: goneRegexString(codes), replaceString: '', trimStrings: [], placement: [2],
    disabled: false, markdownOnly: true, promptOnly: true, runOnEdit: false, substituteRegex: 0, minDepth: null, maxDepth: null,
});
async function ownsEntries(record) {
    return !!record.book && (await readLooks(record.book))?.code === record.code;
}
async function retireStatuses(personaIds) {
    const gone = [...new Set(personaIds)].map(id => [id, recordOf(id)]).filter(([, record]) => record);
    if (!gone.length)
        return 0;
    const settings = getSettings();
    const codes = [...new Set([...(Array.isArray(settings.statusGone) ? settings.statusGone : []), ...gone.map(([, record]) => record.code)])].slice(-GONE_MAX);
    const list = await readScripts();
    const mine = new Set(gone.flatMap(([, record]) => record.scripts || []));
    const markers = gone.map(([, record]) => (sxT("RHaz6AmrlvrUGPcTFLB4d8GuFy-kxcEBhAkWqbCb") + String(record.code)));
    const old = list.find(script => script?.scriptName === GONE_NAME);
    const others = list.filter(script => script !== old && !mine.has(script?.id) && !markers.some(marker => String(script?.findRegex || '').includes(marker)));
    await writeScripts([...others, goneScript(codes, old?.id)], { save: false });
    for (const [id, record] of gone) {
        try {
            if (await ownsEntries(record))
                await putEntries(record.book, record, null);
        }
        catch (error) {
            console.warn(sxT("tCdqM-0MCDhWksjGaAh38A0JvfhApELAQa2mmf_NVLcH4NmJvF4"), error);
        }
        await removeJson(styleFile(record.code));
        dropStyle(record.code);
        delete statusRecords()[id];
    }
    settings.statusGone = codes;
    await saveSettingsNow();
    for (const [, record] of gone)
        rerenderChat(record.code);
    return gone.length;
}
export { GONE_NAME, retireStatuses };
