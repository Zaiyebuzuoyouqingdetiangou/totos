import { sxT } from "../textTable.js?v=0.85.0";
import { g as currentCharacter, h as cardParts } from "./chat.js?v=0.85.0";
import { ag as COMMENT, ah as TITLE, ai as cardBooks, aj as readChatFrom, ak as chatLength, al as editableParts } from "./ball.js?v=0.85.0";
import { whoIn } from "./cardBook.js?v=0.85.0";
import "./idle.js?v=0.85.0";
import "./boot.js?v=0.85.0";
import "./cardWorld.js?v=0.85.0";
import "./book2.js?v=0.85.0";
const loadCore = () => import("./assistantNsfw.js?v=0.85.0");
const mineIn = parts => parts.find(part => part.id !== 'desc' && part.title.trim() === COMMENT);
const personaLines = (lines, { persona, have, keys, id, extra }) => lines.map((line, index) => ({
    id: `${id}-${index}`, who: 'xiaowa', text: '', follow: true, line, triggers: keys, where: TITLE, into: have || index > 0,
    book: persona.lorebook || '', personaId: persona.id, personaName: persona.name || '', status: 'proposed', ...extra,
}));
async function personaRequest({ parts, card, ask, level, persona, why }) {
    const core = await loadCore();
    const have = mineIn(parts);
    return {
        request: core.buildNsfwRequest({ parts, card, ask, level }),
        take(raw) {
            const reply = core.parseNsfwReply(raw, { existing: have?.text || '' });
            const now = Date.now();
            const extra = { why, run: reply.items.length > 1 ? `n${now}` : undefined };
            return [reply, [{ id: `x${now}`, who: 'xiaowa', text: reply.say }, ...personaLines(reply.items, { persona, have: !!have, keys: core.NSFW_KEYS, id: `x${now}`, extra })]];
        },
    };
}
const TOPIC = sxT("btflAkYYtvvELV_hkBL4XWVfAeSivHnsIE7");
const RECENT = 6;
async function cardRequest({ ask, level, persona, why }) {
    const character = await currentCharacter();
    if (!character?.avatar)
        throw new Error(sxT("Nsrqz1Wddpl1WkvFB6tmTAPzXJLL3YrC-6tM-5nifY6oCME3rjQ1G4g1vdKYcDPw80_D-Eke0L4KCI"));
    const books = await cardBooks(character);
    const mine = books.flatMap(({ name, entries }) => entries.filter(entry => whoIn(entry.title)).map(entry => ({ id: `nsfw:${name}:${entry.uid}`, title: `${whoIn(entry.title)} · ${TITLE}`, text: entry.content, who: whoIn(entry.title) })));
    const rest = books.map(book => ({ ...book, entries: book.entries.filter(entry => !whoIn(entry.title)) }));
    const words = `${ask}\n${TOPIC}`;
    const recent = readChatFrom(Math.max(0, chatLength() - RECENT)).map(item => item.text).join('\n');
    const parts = editableParts({ avatar: character.avatar, fields: cardParts(character), books: rest }, `${words}\n${recent}`, { words });
    const core = await loadCore();
    const existing = who => mine.filter(item => item.who === who).map(item => item.text).join('\n');
    return {
        request: core.buildCardNsfwRequest({ card: { name: character.name, parts: [...mine, ...parts].map(({ id, title, text }) => ({ id, title, text })) }, ask, level }),
        take(raw) {
            const reply = core.parseCardNsfwReply(raw, { name: character.name, existing });
            const now = Date.now();
            const run = reply.items.length > 1 ? `n${now}` : undefined;
            const have = !!existing(reply.who);
            return [reply, [{ id: `x${now}`, who: 'xiaowa', text: reply.say }, ...reply.items.map((line, index) => ({
                        id: `x${now}-${index}`, who: 'xiaowa', text: '', follow: true, run, line, triggers: core.NSFW_KEYS, where: ("" + String(reply.who) + sxT("3psuaI") + String(TITLE)), into: have || index > 0,
                        target: { kind: 'nsfw', avatar: character.avatar, who: reply.who }, personaId: persona.id, status: 'proposed', why,
                    }))]];
        },
    };
}
async function storyNsfw({ parts, level, persona }) {
    const core = await loadCore();
    const have = mineIn(parts);
    return {
        ask: request => core.withStoryNsfw(request, level),
        lines: (raw, id, extra) => personaLines(core.parseStoryNsfw(raw, { existing: have?.text || '' }), { persona, have: !!have, keys: core.NSFW_KEYS, id, extra }),
    };
}
export { cardRequest, personaRequest, storyNsfw };
