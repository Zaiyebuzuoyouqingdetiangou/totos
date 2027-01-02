import { sxT } from "../textTable.js?v=0.88.1";
import { e as getSettings, A as penOf, v as chatNow, g as getContext } from "./boot.js?v=0.88.1";
import { h as cardParts, bR as isAbout, P as cleanName, bS as latestFloor, g as currentCharacter, aj as named, E as currentCardAvatar } from "./chat.js?v=0.88.1";
import { J as matchBits, ai as cardBooks, L as entryPoints, at as windowOf, au as recentStory, ac as personaParts, av as fits, aw as personaLog, ax as notify } from "./ball.js?v=0.88.1";
import { n as namesOf, f as forMachine } from "./material.js?v=0.88.1";
import { whoHolds } from "./who.js?v=0.88.1";
import "./idle.js?v=0.88.1";
const FIELDS = { description: sxT("VQOBVw"), personality: sxT("zQuTBI"), scenario: sxT("NhXOz4") };
const WORLD = Object.freeze({ most: 40, total: 24000, spare: 10000, one: 8000, about: 8 });
const SKIP_OWN = new RegExp(sxT("YJ8UTJ10bqZf3ikuu2gbeU61VPpWwy"), "");
const HEADING = new RegExp(sxT("AZUnSn17bfmt3-YdY0w9-gcakuAwj5YmSy6h8UHkDiirkvXG7FU_1XrCKJgXAw5zKQCulKk9G-IFxJfcGQ7FVAUnnxpd7blFQiXtudik"), "");
function sectionAt(text, at) {
    const above = String(text || '').slice(0, Math.max(0, at)).split('\n');
    for (let i = above.length - 1; i >= 0; i -= 1)
        if (HEADING.test(above[i]))
            return above[i].replace(new RegExp(sxT("NCXwqgcOmu1Q345q"), "g"), '').trim().slice(0, 16);
    return '';
}
function ownParts(parts) {
    return parts.filter(part => part.id === 'desc' || !SKIP_OWN.test(part.title)).map(part => (part.id === 'desc'
        ? { id: 'desc', title: part.title, text: part.text, where: sxT("ei94Dw"), target: { kind: 'desc' } }
        : { id: part.id, title: part.title, text: part.text, where: (sxT("aILzJK_Hhh9fzw") + String(part.title.replace(new RegExp(sxT("8EPWWKbbJzHGFjI-3MMx64"), ""), '').slice(0, 20))), target: { kind: 'own', uid: part.id.slice(3) } }));
}
async function worldParts(character, { who, skipBook, story, userNames }) {
    const found = [];
    const bits = matchBits(`${who.name} ${story}`);
    const his = namesOf(who.name);
    for (const part of cardParts(character)) {
        if (!FIELDS[part.field])
            continue;
        const mine = who.card ? 2 : 0;
        found.push({ id: `card:${part.field}`, where: (sxT("G702F4u2mdKb3PYq") + String(FIELDS[part.field])), full: part.text, mine, rank: 1000 + (part.field === 'description' ? 1 : 0), target: { kind: 'card', avatar: character.avatar, field: part.field } });
    }
    const books = await cardBooks(character, skipBook);
    books.forEach((book, at) => {
        for (const entry of book.entries) {
            const title = String(entry.title || '');
            if (forMachine(entry) || /NSFW/i.test(title))
                continue;
            const own = who.book === book.name && String(who.uid) === String(entry.uid);
            const about = own || isAbout(title, who.name) || his.some(name => title.includes(name) || entry.keys.some(key => key.includes(name)));
            const user = /\{\{user\}\}|<user>/i.test(entry.content) || userNames.some(name => entry.content.includes(name) || title.includes(name));
            found.push({ id: `cwb:${at}:${entry.uid}`, where: (sxT("JQSvwyT-mdKb3PYq") + String(cleanName(title) || sxT("mS2VdDdj6neXUZ2V"))), full: entry.content, mine: own ? 3 : about ? 1 : 0,
                rank: entryPoints(entry, bits) + (user ? 12 : 0) + (entry.constant ? 1 : 0), target: { kind: 'wb', avatar: character.avatar, book: book.name, uid: entry.uid } });
        }
    });
    let about = 0;
    const order = found.map((item, at) => ({ ...item, at })).sort((a, b) => b.mine - a.mine || b.rank - a.rank || a.at - b.at);
    const list = [];
    let total = 0;
    for (const item of order) {
        if (list.length >= WORLD.most)
            break;
        if (item.mine === 1 && (about += 1) > WORLD.about)
            item.mine = 0;
        if (!item.mine && item.rank < 4 && total > WORLD.spare)
            continue;
        const cut = windowOf(item.full, bits, WORLD.one);
        if (!cut.text.trim() || total + cut.text.length > WORLD.total)
            continue;
        total += cut.text.length;
        list.push({ id: item.id, title: `${item.where}${cut.text.length < item.full.length ? sxT("PIG0iVu0ijU") : ''}`, where: item.where, text: cut.text, mine: item.mine > 0, target: { ...item.target, ...(cut.from ? { from: cut.from } : {}) } });
    }
    return list;
}
async function gather({ persona, who }) {
    const seen = await recentStory().catch(() => []);
    const floor = seen.length && getSettings().penFloor === true ? latestFloor() : null;
    const chat = seen.filter(item => !floor || item.at < floor.at).map(({ who: side, name, text }) => ({ who: side, name, text }));
    const story = [...chat.slice(-5).map(item => item.text), floor?.text || ''].join('\n').slice(-4000);
    const character = await currentCharacter();
    const world = character?.avatar ? await worldParts(character, { who, skipBook: persona.lorebook || '', story, userNames: [persona.name].filter(name => String(name || '').length > 1) }) : [];
    return {
        own: ownParts(await personaParts(persona)), world, chat,
        latest: floor ? { id: 'latest', who: floor.who, name: floor.name, text: floor.text, title: sxT("rnQaMPpkPf9"), where: sxT("BXo87BfmiVH9XZDceqG"), target: { kind: 'floor', at: floor.at } } : null,
        mine: world.filter(part => part.mine).map(part => part.id),
        card: String(character?.name || ''),
    };
}
const loadCore = () => import("./assistantCharEdit.js?v=0.88.1");
const SIDE = 46;
const look = {
    lead: text => { const clean = named(text, true); return clean.length > SIDE ? `…${clean.slice(-SIDE)}` : clean; },
    tail: text => { const clean = named(text); return clean.length > SIDE + 20 ? `${clean.slice(0, SIDE)}…` : clean; },
    pieces: list => list.map(({ kind, old, now }) => ({ kind, old: named(old), now: named(now) })).filter(piece => piece.old || piece.now),
};
async function penRequest({ persona, ask }) {
    const { who, she, reason } = await whoHolds();
    if (!who)
        throw new Error(reason);
    const core = await loadCore();
    const { own, world, latest, chat, mine, card } = await gather({ persona, who });
    const places = new Map([...own, ...world, ...(latest ? [latest] : [])].map(part => [part.id, part]));
    const done = penOf().done.filter(item => item.by === who.name).map(({ was, now }) => ({ was, now }));
    const request = core.buildCharEditRequest({ who: { name: who.name, parts: mine, self: who.self }, card, parts: own, world, latest, chat, done, ask });
    const here = { chat: chatNow(), avatar: currentCardAvatar() };
    const whereOf = (id, before) => { const part = places.get(id); const section = id === 'desc' ? sectionAt(part.text, part.text.indexOf(before)) : ''; return section ? `${part.where} · ${section}` : part.where; };
    const placed = ({ part, before, after }) => ({ target: places.get(part).target, where: whereOf(part, before), before, after });
    return {
        request,
        async take(raw) {
            const reply = core.parseCharEditReply(raw, [...places.keys()]);
            const { name1, name2 } = getContext() || {};
            const { edits, why } = core.fitCharEdits(reply.edits, id => places.get(id)?.text, { ids: [...places.keys()], names: { user: name1, char: name2 } });
            const run = `z${Date.now()}`;
            const items = [];
            for (const [index, edit] of edits.entries()) {
                const stroke = { ...placed(edit), head: edit.head || 0, grow: edit.grow, note: edit.note, deny: edit.deny, follow: edit.follow.map(placed) };
                if (!await fits(stroke)) {
                    why.missing += 1;
                    continue;
                }
                const show = { lead: look.lead(edit.lead), pieces: edit.count > core.CHAR_EDIT_LIMITS.words ? merged(edit) : look.pieces(edit.pieces), tail: look.tail(edit.tail), grow: named(edit.grow), follow: edit.follow.map(one => ({ where: whereOf(one.part, one.before), pieces: changed(core, one) })) };
                items.push({ id: `${run}-${index}`, who: 'xiaowa', text: '', follow: true, inPen: true, run, by: who.name, she, chat: here.chat, status: 'open', stroke, show });
            }
            const left = reply.left ? { text: look.lead(reply.left.text), note: reply.left.note } : null;
            const head = { id: `${run}h`, who: 'xiaowa', text: '', pen: { run, by: who.name, she, avatar: here.avatar, say: reply.say.replace(new RegExp(sxT("bvcZi4aEALhOulho-7duNt8Q0MRK_3eIeMJUsdhsEo79k4"), "g"), ''), left, lost: items.length ? lostSay(why) : '' } };
            return [{ ...reply, lost: 0 }, Object.assign([head, ...items], !items.length && lostSay(why) ? { tail: lostSay(why) } : {})];
        },
    };
}
function lostSay({ missing, clash, long }) {
    const why = [missing && ("" + String(missing) + sxT("EXFjULAKjE1UvnMyyQ07HcBflbqYtSGn")), clash && ("" + String(clash) + sxT("BnF4J9Wcu8j51ssuRf70wtAD_YdwcNjKTU8")), long && ("" + String(long) + sxT("P6PDkMqGucU7rU0_cs35BI"))].filter(Boolean);
    return why.length ? (sxT("uxNqVgla") + String(why.join(sxT("X67"))) + sxT("cMERLWTrTYDPUjXK")) : '';
}
const changed = (core, { before, after }) => merged(core.strokesOf(before, after), before, after);
function merged({ count, pieces }, before = pieces.map(piece => piece.old).join(''), after = pieces.map(piece => piece.now).join('')) {
    if (count > 24 || !pieces.some(piece => piece.kind === 'same' && piece.old.length > 2))
        return look.pieces([{ kind: 'swap', old: before, now: after }]);
    const out = [];
    for (const [at, piece] of pieces.entries()) {
        const last = out.at(-1);
        const thin = piece.kind === 'same' && at > 0 && at < pieces.length - 1 && piece.old.length < 3;
        if (last && last.kind !== 'same' && (piece.kind !== 'same' || thin)) {
            last.old += piece.old;
            last.now += piece.now;
        }
        else
            out.push({ kind: piece.kind === 'same' ? 'same' : 'swap', old: piece.old, now: piece.now });
    }
    return look.pieces(out);
}
function showDone(personaId) {
    const { done } = penOf();
    if (!done.length)
        return false;
    const log = personaLog(personaId);
    const has = item => log.some(one => one.inPen && one.id === item.id);
    const runs = new Set(log.filter(one => one.inPen && done.some(item => item.id === one.id)).map(one => one.run));
    const moved = log.filter(one => runs.has(one.pen?.run || (one.inPen ? one.run : '')));
    for (const one of moved)
        log.splice(log.indexOf(one), 1);
    log.push(...moved);
    const here = { chat: chatNow(), avatar: currentCardAvatar() };
    for (const by of new Set(done.filter(item => !has(item)).map(item => item.by))) {
        const mine = done.filter(item => item.by === by && !has(item));
        const run = `z${Date.now()}-${by}`;
        log.push({ id: `${run}h`, who: 'xiaowa', text: '', pen: { run, by, she: !!mine[0].she, avatar: here.avatar, say: '', left: null } }, ...mine.map(({ id, she, stroke, show, now }) => ({ id, who: 'xiaowa', text: '', follow: true, inPen: true, run, by, she: !!she, chat: here.chat, status: 'written', stroke, show, now })));
    }
    notify();
    return true;
}
export { penRequest, showDone };
