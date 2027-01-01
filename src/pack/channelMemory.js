import { h as readUi, w as writeUi } from "./boot.js?v=0.86.0";
import { aX as cleanUrl } from "./chat.js?v=0.86.0";
const NAME = 'antiTruncation';
const MOST = 20;
const KEEP = 30 * 86400000;
const EMPTY_TWICE = 2;
function channelOf(connection) {
    const url = cleanUrl(connection?.manualUrl);
    const model = String(connection?.manualModel || '').trim();
    return url && model ? `${url}|${model}` : '';
}
const usable = record => !!record && typeof record === 'object' && Date.now() - (Number(record.at) || 0) < KEEP && (record.mode === 'auto' || record.mode === 'off' || Number(record.empty) > 0);
function all() {
    const box = readUi(NAME);
    return box && typeof box === 'object' && !Array.isArray(box) ? Object.entries(box).filter(([, record]) => usable(record)) : [];
}
function put(channel, record) {
    if (!channel)
        return;
    const others = all().filter(([name]) => name !== channel);
    writeUi(NAME, Object.fromEntries([...(record ? [[channel, { ...record, at: Date.now() }]] : []), ...others].slice(0, MOST)));
}
const recordOf = channel => all().find(([name]) => name === channel)?.[1] || null;
function recall(channel) {
    const record = channel ? recordOf(channel) : null;
    return { mode: record?.mode || '', why: record?.why || '' };
}
const remember = (channel, mode, why) => put(channel, { mode, why });
function strikeEmpty(channel) {
    const record = recordOf(channel);
    const empty = (Number(record?.empty) || 0) + 1;
    put(channel, empty >= EMPTY_TWICE ? { mode: 'off', why: 'empty' } : { ...record, empty });
}
function clearEmpty(channel) {
    const record = recordOf(channel);
    if (!record?.empty)
        return;
    const { empty, ...rest } = record;
    put(channel, rest.mode ? rest : null);
}
const forgetChannels = () => {
    if (readUi(NAME) !== undefined)
        writeUi(NAME, {});
};
export { remember as a, clearEmpty as b, channelOf as c, forgetChannels as f, recall as r, strikeEmpty as s };
