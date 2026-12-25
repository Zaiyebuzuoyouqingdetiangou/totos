import { sxT } from "../textTable.js?v=0.61.1";
import { cleanStatusHtml, cleanStatusCss } from "./statusBarClean.js?v=0.61.1";
import { bn as parseStatusPlan } from "./chat.js?v=0.61.1";
const KIND = 'suxiang-persona';
const FORMAT = 1;
const MAX_BYTES = 30 * 1024 * 1024;
const MAX = { personas: 30, name: 100, title: 60, text: 400000, entries: 2000, css: 80000, html: 60000 };
const text = (value, max) => (typeof value === 'string' ? value : '').slice(0, max);
const oneLine = (value, max) => text(value, max * 4).replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);
const words = value => (Array.isArray(value) ? value.filter(item => typeof item === 'string') : []);
const whole = (value, low, high, fallback) => (Number.isInteger(value) && value >= low && value <= high ? value : fallback);
const plainObject = value => !!value && typeof value === 'object' && !Array.isArray(value);
const safeName = (value, fallback) => oneLine(value, 80).replace(/[\\/:*?"<>|\s]+/g, ' ').replace(/^[\s.]+|[\s.]+$/g, '') || fallback;
function cleanBook(raw) {
    if (!plainObject(raw) || !plainObject(raw.data) || typeof raw.data.entries !== 'object' || !raw.data.entries)
        return null;
    const entries = {};
    let next = 0;
    for (const entry of Object.values(raw.data.entries).filter(plainObject).slice(0, MAX.entries)) {
        let uid = Number.isInteger(entry.uid) && entry.uid >= 0 && !(entry.uid in entries) ? entry.uid : next;
        while (uid in entries)
            uid += 1;
        next = Math.max(next, uid + 1);
        entries[uid] = { ...entry, uid, comment: text(entry.comment, 200), content: text(entry.content, MAX.text), key: words(entry.key), keysecondary: words(entry.keysecondary), automationId: '' };
    }
    return next ? { name: safeName(raw.name, sxT("QiYrJuNlpNNdkxoA")), data: { entries } } : null;
}
function cleanStatus(raw) {
    if (!plainObject(raw) || !plainObject(raw.plan) || !plainObject(raw.draw))
        return null;
    try {
        const plan = parseStatusPlan(JSON.stringify({ ...raw.plan, look: raw.plan.looks?.[0] }));
        if (!Array.isArray(raw.plan.keep))
            delete plan.keep;
        const html = value => cleanStatusHtml(text(value, MAX.html)).html;
        const draw = { css: cleanStatusCss(text(raw.draw.css, MAX.css)), full: html(raw.draw.full), strip: html(raw.draw.strip), item: html(raw.draw.item) };
        if (!draw.css || !draw.full)
            return null;
        return { plan, looks: [draw], tod: ['day', 'night'].includes(raw.tod) ? raw.tod : 'story' };
    }
    catch {
        return null;
    }
}
function cleanPersona(raw) {
    if (!plainObject(raw))
        return null;
    const name = oneLine(raw.name, MAX.name);
    const description = text(raw.description, MAX.text);
    if (!name || !(description.trim() || raw.book))
        return null;
    const book = cleanBook(raw.book);
    const place = plainObject(raw.place) ? raw.place : {};
    return {
        name,
        title: oneLine(raw.title, MAX.title),
        description,
        place: { position: [0, 2, 3, 4, 9].includes(place.position) ? place.position : 0, depth: whole(place.depth, 0, 9999, 2), role: whole(place.role, 0, 2, 0) },
        avatar: /^data:image\/(?:png|jpeg);base64,[A-Za-z0-9+/]+=*$/.test(raw.avatar || '') ? raw.avatar : '',
        book,
        status: cleanStatus(raw.status),
        play: plainObject(raw.play) && oneLine(raw.play.book, 200) && oneLine(raw.play.title, 60) ? { book: oneLine(raw.play.book, 200), title: oneLine(raw.play.title, 60), name: oneLine(raw.play.name, 60) || oneLine(raw.play.title, 60) } : null,
        code: [description, ...Object.values(book?.data.entries || {}).map(entry => entry.content)].some(part => part.includes('<%')),
    };
}
function parsePack(raw) {
    let data;
    try {
        data = JSON.parse(String(raw ?? '').replace(/^\uFEFF/, ''));
    }
    catch {
        throw new Error(sxT("hDBkJ99mXQ16y7MxdV8VQkQ_UYuTm6-mAKp9SacI_dAnWWkG"));
    }
    if (plainObject(data) && plainObject(data.personas) && plainObject(data.persona_descriptions))
        throw new Error(sxT("VwtVlOJA_UaXuXGvYNROsJ8QLKGjRnlmesBxYm-0mFu3RJACayioJQdJLhemFIhOovQ-p4"));
    if (!plainObject(data) || data.kind !== KIND)
        throw new Error(sxT("eR9R6_Y85xTMkkrUoWBuMijuLQ2F_4"));
    if (!(Number(data.v) <= FORMAT))
        throw new Error(sxT("Vwt26CBZWKYsgVfmkN2SXEXjX2Pz0KjEtOlHYtvbqOhJR6VmluMlHMNBpuEhR5cxQNv-p4"));
    const personas = (Array.isArray(data.personas) ? data.personas : []).slice(0, MAX.personas).map(cleanPersona).filter(Boolean);
    if (!personas.length)
        throw new Error(sxT("sTAD50XoCAyfZM5SI-GmLtoMqVf"));
    return { personas };
}
export { FORMAT as F, KIND as K, MAX_BYTES as M, parsePack as p, safeName as s };
