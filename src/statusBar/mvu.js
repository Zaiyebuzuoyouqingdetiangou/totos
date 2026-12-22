import { sxT } from "../textTable.js?v=0.58.1";
import { getContext } from "../host/context.js?v=0.58.1";
import { currentPersonaId } from "../host/personas.js?v=0.58.1";
import { mvuRunning, tavernHelper, messageVariables, lastStatFloor } from "../host/tavernHelper.js?v=0.58.1";
import { statusMvuRoot, statusMvuStart, statusMvuFrom, statusMvuBlock, tidyStatusMvu } from "../prompt/core/lib/statusBarMvu.js?v=0.58.1";
import { MARK, RULE_TITLE, MVU_TITLES, recordOf, readLooks } from "./store.js?v=0.58.1";
import { findStatus } from "./regex.js?v=0.58.1";
let kept = { key: '', plan: null };
async function planOf(record) {
    const key = `${record.code}|${record.style}|${record.book}`;
    if (kept.key !== key) {
        const saved = await readLooks(record.book);
        if (!saved)
            return null;
        kept = { key, plan: saved.plan };
    }
    return kept.plan;
}
async function active() {
    const record = recordOf(await currentPersonaId());
    if (record?.store !== 'mvu' || !record.on)
        return null;
    const plan = await planOf(record);
    return plan ? { record, plan, root: record.root || statusMvuRoot(record.name) } : null;
}
const blockOf = code => new RegExp((sxT("Sd1RNBOOKfNwBaxEQRuvVPO4U6PnWx3EvPyodn2LhimN4w88") + String(code) + sxT("1wPkth8ehuHaTigW-q3vhqPdBInHToTqeQ7PcXBS6qLRijxrBLNRG0txEzh4SHkcL1YLbCMtujQ") + String(code) + "\\s*>"), 'gi');
export function putBlock(text, block, code) {
    const rest = String(text || '').replace(blockOf(code), '');
    const at = rest.search(/\s*<StatusPlaceHolderImpl\s*\/>\s*$/);
    return at < 0 ? `${rest.trimEnd()}\n\n${block}` : `${rest.slice(0, at).trimEnd()}\n\n${block}${rest.slice(at)}`;
}
export function pickRules(lore, record, running) {
    for (const list of [lore?.globalLore, lore?.characterLore, lore?.chatLore, lore?.personaLore]) {
        if (!Array.isArray(list))
            continue;
        for (let i = 0; i < list.length; i += 1) {
            const entry = list[i];
            if (entry?.world !== record.book || !String(entry.comment || '').startsWith(MARK))
                continue;
            const title = entry.comment.slice(MARK.length);
            const want = title === RULE_TITLE ? !running : MVU_TITLES.includes(title) ? running : null;
            if (want !== null)
                list[i] = { ...entry, disable: !(want && record.on) };
        }
    }
}
async function onLore(lore) {
    const record = recordOf(await currentPersonaId());
    if (record?.store === 'mvu')
        pickRules(lore, record, mvuRunning());
}
function lastWritten(chat, code, plan) {
    for (let i = chat.length - 1; i >= Math.max(0, chat.length - 30); i -= 1) {
        const found = chat[i]?.is_user ? null : findStatus(chat[i]?.mes, code, plan);
        if (found)
            return statusMvuFrom(plan, found.groups);
    }
    return null;
}
async function onGenerate(type, options, dryRun) {
    if (dryRun || !mvuRunning())
        return;
    const mine = await active();
    const chat = getContext()?.chat;
    const helper = tavernHelper();
    if (!mine || !helper || !chat?.length)
        return;
    const floor = lastStatFloor(chat);
    if (floor >= 0 && messageVariables(chat[floor]).stat_data[mine.root])
        return;
    const start = lastWritten(chat, mine.record.code, mine.plan) || statusMvuStart(mine.plan);
    await helper.updateVariablesWith(vars => ({ ...vars, stat_data: { ...(vars?.stat_data || {}), [mine.root]: start } }), { type: 'message', message_id: floor >= 0 ? floor : chat.length - 1 });
}
async function onUpdated(context) {
    const stat = context?.variables?.stat_data;
    const mine = stat && typeof stat === 'object' ? await active() : null;
    if (!mine)
        return;
    const chat = getContext()?.chat || [];
    const last = lastStatFloor(chat, Number(context.message_id) - 1);
    const now = tidyStatusMvu(mine.plan, stat[mine.root], last >= 0 ? messageVariables(chat[last]).stat_data[mine.root] : null);
    stat[mine.root] = now;
    context.message_content = putBlock(context.message_content, statusMvuBlock(mine.plan, mine.record.code, now), mine.record.code);
}
async function onPrompt(data) {
    if (!mvuRunning() || !Array.isArray(data?.chat))
        return;
    const record = recordOf(await currentPersonaId());
    if (record?.store !== 'mvu')
        return;
    const strip = text => text.replace(blockOf(record.code), '');
    for (const message of data.chat) {
        if (typeof message?.content === 'string')
            message.content = strip(message.content);
        else if (Array.isArray(message?.content))
            for (const part of message.content)
                if (typeof part?.text === 'string')
                    part.text = strip(part.text);
    }
}
let late = 0;
function onShown(id) {
    clearTimeout(late);
    late = setTimeout(() => { fillLast(Number(id)).catch(error => console.warn(sxT("Zu1XCX8gnUQso5A-uPCmF4fsqkQCsX3EFczREY55kC72WoJL"), error)); }, 1500);
}
async function fillLast(id) {
    const chat = getContext()?.chat || [];
    const stat = chat[id]?.is_user || id !== chat.length - 1 || !mvuRunning() ? null : messageVariables(chat[id])?.stat_data;
    const mine = stat ? await active() : null;
    if (!mine || !stat[mine.root])
        return;
    const next = putBlock(chat[id].mes, statusMvuBlock(mine.plan, mine.record.code, tidyStatusMvu(mine.plan, stat[mine.root])), mine.record.code);
    if (next !== chat[id].mes)
        await tavernHelper()?.setChatMessages?.([{ message_id: id, message: next }], { refresh: 'affected' });
}
let started = false;
export function startMvuStatus() {
    const ctx = getContext();
    const types = ctx?.eventTypes || {};
    if (started || typeof ctx?.eventSource?.on !== 'function')
        return;
    started = true;
    const safe = (name, run) => async (...args) => { try {
        await run(...args);
    }
    catch (error) {
        console.warn((sxT("M1fIUYAwr8Ehb_Qx-kdsWmuQtnzRpLj6") + String(name) + sxT("4zPoSaLD")), error);
    } };
    if (types.WORLDINFO_ENTRIES_LOADED)
        ctx.eventSource.on(types.WORLDINFO_ENTRIES_LOADED, safe(sxT("fzpvv72s"), onLore));
    if (types.GENERATION_STARTED)
        ctx.eventSource.on(types.GENERATION_STARTED, safe(sxT("jWk1fV5VlfUyJw"), onGenerate));
    if (types.CHAT_COMPLETION_PROMPT_READY)
        ctx.eventSource.on(types.CHAT_COMPLETION_PROMPT_READY, safe(sxT("2Jztb8s76nGTKuue"), onPrompt));
    if (types.CHARACTER_MESSAGE_RENDERED)
        ctx.eventSource.on(types.CHARACTER_MESSAGE_RENDERED, onShown);
    ctx.eventSource.on('mag_before_message_update', safe(sxT("COHG8_89D-6yl4"), onUpdated));
}
