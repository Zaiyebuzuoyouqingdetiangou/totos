import { sxT } from "../textTable.js?v=0.67.0";
import { l as loadRawWorldBook, r as readPersona, z as personaById, L as h, e as errorText, a0 as personaAvatarUrl } from "./idle.js?v=0.67.0";
import { o as openSheet } from "./panel.js?v=0.67.0";
import { a as avatarDataUrl } from "./avatarImage.js?v=0.67.0";
import { V as VERSION, a8 as loadUtilsModule } from "./boot.js?v=0.67.0";
import { a8 as MARK, ac as recordOf, aj as readLooks, bW as linkOf } from "./chat.js?v=0.67.0";
import { F as FORMAT, K as KIND, s as safeName } from "./format.js?v=0.67.0";
import "./ball.js?v=0.67.0";
import "./helper.js?v=0.67.0";
import "./statusBarClean.js?v=0.67.0";
const KEEP_UNDER = 1200 * 1024;
const isStatus = entry => String(entry?.comment || '').startsWith(MARK);
async function rawBook(name) {
    const data = name ? await loadRawWorldBook(name) : null;
    return data ? Object.values(data.entries).filter(entry => entry && typeof entry === 'object') : [];
}
async function statusOf(personaId) {
    const record = recordOf(personaId);
    if (!record?.on)
        return null;
    const saved = await readLooks(record.book);
    const index = saved?.looks[record.look] ? record.look : saved?.looks.findIndex(Boolean) ?? -1;
    return index < 0 ? null : { name: saved.plan.looks[index]?.name || '', plan: { ...saved.plan, looks: [saved.plan.looks[index]] }, draw: saved.looks[index], tod: record.tod };
}
async function packParts(personaId) {
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("o0mq1Rc-jQ-t2BiYKYPd4X-A7KTSDA3w0naAuDM7m9PsJo_XvxAfUy"));
    const count = (await rawBook(persona.lorebook)).filter(entry => !isStatus(entry)).length;
    return { persona, book: count ? { name: persona.lorebook, count } : null, status: (await statusOf(personaId))?.name || '' };
}
async function makePack(personaId, { avatar = true, book = true, status = true } = {}) {
    const persona = await readPersona(personaId);
    if (!persona)
        throw new Error(sxT("o0mq1Rc-jQ-t2BiYKYPd4X-A7KTSDA3w0naAuDM7m9PsJo_XvxAfUy"));
    const item = { name: persona.name || sxT("WEHjZbW4"), title: persona.title, description: persona.description, place: personaById(personaId)?.place };
    if (avatar)
        item.avatar = await avatarDataUrl(personaId, { side: 1200, quality: 0.92, keepUnder: KEEP_UNDER });
    if (book && persona.lorebook) {
        const entries = (await rawBook(persona.lorebook)).filter(entry => !isStatus(entry));
        if (entries.length)
            item.book = { name: persona.lorebook, data: { entries: Object.fromEntries(entries.map(entry => [entry.uid, entry])) } };
    }
    const bar = status ? await statusOf(personaId) : null;
    if (bar)
        item.status = { plan: bar.plan, draw: bar.draw, tod: bar.tod };
    const play = linkOf(personaId);
    if (play)
        item.play = { book: play.book, title: play.title, name: play.name };
    return JSON.stringify({ kind: KIND, v: FORMAT, from: VERSION, personas: [item] });
}
const packFileName = name => (sxT("dOAY0Gl3JXQRzw") + String(safeName(name, sxT("WEHjZbW4"))) + ".json");
async function savePack(content, fileName) {
    const utils = await loadUtilsModule();
    if (typeof utils?.download === 'function') {
        const result = await utils.download(content, fileName, 'application/json');
        return result?.delivered !== false;
    }
    const url = URL.createObjectURL(new Blob([content], { type: 'application/json' }));
    const link = Object.assign(document.createElement('a'), { href: url, download: fileName });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    return true;
}
function openPackSheet(persona) {
    const name = persona.name || sxT("WEHjZbW4");
    openSheet((sxT("UF_zS3g9") + String(name) + sxT("Xqk")), () => {
        const picks = { avatar: true, book: true, status: true };
        const list = h('div', { class: 'sx-card sx-pack-list' });
        const note = h('p', { class: 'sx-note', attrs: { role: 'status' } });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("wQLZ4w"), disabled: true });
        const row = (key, title, sub = '') => {
            const input = h('input', { type: 'checkbox', checked: picks[key] });
            input.addEventListener('change', () => { picks[key] = input.checked; });
            return h('div', { class: 'sx-check' }, h('label', null, input, h('span', { text: title }), sub ? h('small', { text: sub }) : null));
        };
        const say = (text, kind = '') => { note.textContent = text; note.dataset.kind = kind; };
        packParts(persona.id).then(({ book, status }) => {
            list.replaceChildren(row('avatar', sxT("tZpK4I")), ...(book ? [row('book', (sxT("4Y-GgqRkhn4") + String(book.name) + sxT("Xqk")), ("" + String(book.count) + sxT("v_cczw")))] : []), ...(status ? [row('status', (sxT("GQu3Wlruhn4") + String(status) + sxT("Xqk")))] : []));
            go.disabled = false;
        }).catch(error => say(errorText(error), 'error'));
        go.addEventListener('click', async () => {
            go.disabled = true;
            say(sxT("AeYVWVF3OQ4"));
            try {
                const file = packFileName(name);
                const saved = await savePack(await makePack(persona.id, picks), file);
                say(saved ? (sxT("d29D-mY2lACL2I") + String(file) + sxT("91s4w36puZVuawDaoDUClqq5kJAZOS7N0hP9Zx2kuaasvQia1DNXlbPXzSiDn7nSUg1NT63qaDQ")) : sxT("ajSPpdHN7zOHzbWuoL47fRJj5GSAPVLo"), saved ? 'ok' : 'error');
            }
            catch (error) {
                say(errorText(error, sxT("m-n5LUMF-4nliWLbyWPACq6uKD2F_4")), 'error');
            }
            go.disabled = false;
        });
        return [
            h('div', { class: 'sx-pack-head' }, h('img', { class: 'sx-looks-pic', src: personaAvatarUrl(persona.id), alt: '', decoding: 'async' }), h('div', null, h('p', { class: 'sx-looks-say', text: sxT("OUjH8P0rtfsLHC8HZO-01sfp7Gz1qWtkzdZPoFZxbna") }), h('p', { class: 'sx-looks-say', text: sxT("q06bnmGggJXMNKHxk78xWmAR-ahc6-YOt1QfSvMRwBzH6WkG") }))),
            list, note, go,
        ];
    });
}
export { openPackSheet };
