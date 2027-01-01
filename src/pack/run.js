import { sxT } from "../textTable.js?v=0.81.0";
import { b as currentCardAvatar, k as getJob, bL as CARD_SYMBOL, u as startJob, r as readGreetings, w as wholeNpcText, a1 as isFreshChat } from "./chat.js?v=0.81.0";
import { $ as setGuided, aa as collectInput, s as symbolKey, i as isNpcMode, ab as targetInput, Y as getGuided, ac as isOurs, ad as sameTemplate, ae as targetOfJob, q as nextInput, p as freshInput, a3 as sceneGreeting } from "./panel.js?v=0.81.0";
import { g as getContext, e as getSettings, d as saveDraft } from "./boot.js?v=0.81.0";
import { a2 as resolveGroup, a5 as readFacts, z as personaById } from "./idle.js?v=0.81.0";
import { linkedCards } from "./personaLinks.js?v=0.81.0";
import "./ball.js?v=0.81.0";
const SCENE = 'scene';
const NO_CARD = sxT("wVSiVvunvDE3tM2I6w79ypqKhRkeWZEbw9FejGIrxB_xkk3-4MJJ2LY5");
function cardHere() {
    const avatar = currentCardAvatar();
    if (!avatar)
        return null;
    const ctx = getContext();
    return { avatar, name: String(ctx?.characters?.[ctx.characterId]?.name || '').trim() || sxT("uXNGpMoP") };
}
function belongsTo(persona, card, facts = readFacts()) {
    if (!persona || !card)
        return false;
    return resolveGroup(persona, facts) === card.name || linkedCards(persona.id).includes(card.avatar);
}
async function begin(last, run) {
    const card = cardHere();
    if (!card)
        throw new Error(NO_CARD);
    const { connectionSummary } = await import("./chat.js?v=0.81.0").then(n => n.ds);
    if (!connectionSummary().ready)
        throw new Error(sxT("oDDNZPvd87Z4ExEzLzuhkiAynE7nsgEwDdYfjEmb6nIX9FruPxAfUy"));
    await run(card);
    setGuided({ startedAt: getJob().startedAt, card: card.avatar, last, quizSince: 0, used: '', madeId: '' });
}
async function withCard(options) {
    const input = await collectInput({ forceReference: true, ...options });
    if (!input.charReferences.length)
        throw new Error(sxT("bgfk9brecMKLECoLc_6TYf01NDzNHSG4Q2eey1zN1YlYQqwBqr_9QZCp3rI"));
    return input;
}
async function startSay(text) {
    const settings = getSettings();
    settings[symbolKey(settings.modes)] = String(text ?? '');
    saveDraft(symbolKey(settings.modes));
    await begin('say', async () => {
        const input = await withCard();
        const symbol = isNpcMode(settings.modes) ? String(settings.npcSymbol || '').trim() : (input.symbol || CARD_SYMBOL);
        await startJob('generate', { ...input, ...targetInput(settings.modes), symbol });
    });
}
async function pickedGreeting(index) {
    const info = await readGreetings();
    const at = info && index !== null ? info.list.findIndex(item => item.index === index) : -1;
    if (at < 0)
        throw new Error(sxT("OaX7884CXPdPnS99z8fNqXOeUzgCIN1UxWL_AbwpDuDXhVQT6XPkWKOafyuYA4"));
    const greeting = info.list[at];
    return { greeting, scene: (sxT("Ap2uaI") + String(at + 1) + sxT("27FoW15mkBpKwy") + String(greeting.title ? (sxT("T67") + String(greeting.title) + sxT("Tz7")) : '')) };
}
async function startOpeningPath(index, extra = '') {
    const { greeting, scene } = await pickedGreeting(index);
    setGuided({ greeting: index, extra: String(extra || ''), scene });
    await begin('opening', async () => {
        const input = await withCard();
        Object.assign(input, { symbol: String(extra || '').trim(), opening: { text: greeting.raw }, worldMode: 'reference', wealthMode: SCENE, healthMode: SCENE, nonHumanMode: SCENE });
        await startJob('generate', input);
    });
}
async function startPlayPath(who, extra = '') {
    setGuided({ who, extra: String(extra || '') });
    await begin('play', async () => {
        const { playFields } = await import("./panel.js?v=0.81.0").then(n => n.aR);
        const play = await playFields(who);
        const input = await collectInput({ forceReference: true });
        await startJob('generate', { ...input, ...play, symbol: String(extra || '').trim(), opening: null });
    });
}
async function startAdaptPath(extra = '') {
    const snap = getGuided();
    const persona = personaById(snap.personaId);
    if (!persona)
        throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
    const picked = snap.adaptScene ? await pickedGreeting(snap.greeting) : null;
    setGuided({ extra: String(extra || ''), scene: picked?.scene || '' });
    await begin('adapt', async (card) => {
        const { startAdapt } = await import("./adapt.js?v=0.81.0");
        const { dropped } = await startAdapt({ persona, card, sameCard: belongsTo(persona, card), extra, opening: picked ? { text: picked.greeting.raw } : null });
        if (dropped)
            globalThis.toastr?.info?.((sxT("XOk") + String(card.name) + sxT("1tK8K-Pp2fusvhxAE4WTSozAtaf") + String(dropped) + sxT("afTRaCuzjYYGD3XK")), sxT("wHEst4"));
    });
}
async function startQuizPath(api) {
    const card = cardHere();
    if (!card)
        throw new Error(NO_CARD);
    setGuided({ source: 'quiz', step: 'source', card: card.avatar, quizSince: Date.now(), startedAt: 0, used: '' });
    await api.openHelper({ room: 'chat', quiz: 'start' });
}
async function onward(kind, extra = {}) {
    const job = getJob();
    if (!isOurs(job) || !String(job.output || '').trim())
        throw new Error(sxT("gYVZVzjCHAZp2apU8aZZO4"));
    let input;
    if (getGuided().last === 'say') {
        const same = sameTemplate(kind, job);
        const base = await withCard({ template: !same && job.target !== 'npc' });
        input = { ...base, ...targetOfJob(job), symbol: job.symbol || CARD_SYMBOL, previousOutput: job.output, ...(same ? { template: job.template } : {}) };
        if (job.target === 'npc')
            Object.assign(input, { symbol: job.symbol || '', previousOutput: wholeNpcText(job.output) });
    }
    else
        input = await nextInput(kind, job);
    await startJob(kind, { ...input, ...extra });
    setGuided({ startedAt: getJob().startedAt, madeId: '' });
}
const continueGuided = () => onward('continue');
const swapGuided = instruction => onward('rewrite', { rewriteInstruction: instruction });
async function rewriteGuided() {
    const snap = getGuided();
    if (snap.last === 'say')
        return startSay(getSettings()[symbolKey(getSettings().modes)]);
    if (snap.last === 'opening')
        return startOpeningPath(snap.greeting, snap.extra);
    if (snap.last === 'play')
        return startPlayPath(snap.who, snap.extra);
    if (snap.last === 'adapt')
        return startAdaptPath(snap.extra);
    return begin('quiz', async () => { await startJob('generate', await freshInput()); });
}
async function linkLine(id, card, who) {
    const { linkCard } = await import("./personaLinks.js?v=0.81.0");
    const { taken } = await linkCard(id, card.avatar);
    const from = [...new Set(taken.map(item => item.from).filter(Boolean))];
    return (sxT("UZde-isZhn4") + String(card.name) + sxT("c5TNF9_kssjNKgem") + String(who) + String(from.length ? (sxT("uMEcJwBsYsBWkEiV") + String(from.map(item => (sxT("XOk") + String(item) + sxT("Xqk"))).join('')) + sxT("dpT9F-RkijU")) : ''));
}
async function useGuided({ link, newChat }) {
    const snap = getGuided();
    const settings = getSettings();
    Object.assign(settings.guided, { link: !!link, newChat: !!newChat });
    saveDraft('guided');
    const card = cardHere();
    if (!card)
        throw new Error(NO_CARD);
    if (snap.card && snap.card !== card.avatar)
        throw new Error(sxT("jKRFX9bUgcJD5tUXRZufqLJ8IARWs6b_BLd54YDcfOHfhdpysI86MqecB4Y45uCSQtr3wdTgQJ0tX7nE75hafI"));
    const keep = snap.source === 'existing' && snap.change === 'keep';
    const lines = [];
    let id = snap.personaId;
    let name = '';
    if (keep) {
        name = personaById(id)?.name || '';
        if (!name)
            throw new Error(sxT("meT8KoEDTVDqkXjxUUcGPvO6f63GLZjFqXofVP3Sv_vp_0ED0TndQLY5"));
        if (link)
            lines.push(await linkLine(id, card, (sxT("XOk") + String(name) + sxT("Xqk"))));
    }
    else {
        const job = getJob();
        const before = snap.madeId && snap.madeOf === job.output ? personaById(snap.madeId) : null;
        if (before) {
            ({ id, name } = before);
            lines.push((sxT("Itjyap25oNtCPjZK") + String(name) + sxT("Xqk")));
        }
        else {
            if (!isOurs(job) || !String(job.output || '').trim() || job.status === 'running')
                throw new Error(sxT("sDo7V9qeebf-Hri-1MMFSdDl"));
            const { writePersona } = await import("./write.js?v=0.81.0").then(n => n.f);
            const made = {};
            lines.push((await writePersona({ output: job.output, target: 'new', mode: settings.write.mode, switchTo: false, group: card.name, made })).replace(new RegExp(sxT("76uiaI"), ""), ''));
            ({ id, name } = made);
            setGuided({ madeId: id, madeOf: job.output });
        }
        if (link)
            lines.push(await linkLine(id, card, sxT("Iga")));
    }
    if (newChat) {
        const { startNewChat } = await import("./chatGreeting.js?v=0.81.0");
        await startNewChat();
    }
    const fresh = newChat || isFreshChat();
    if (keep || link || newChat) {
        const { switchPersona, lockPersonaToChat } = await import("./idle.js?v=0.81.0").then(n => n.aS);
        const switched = await switchPersona(id);
        const locked = switched && newChat && !link ? await lockPersonaToChat() : false;
        if (!switched)
            lines.push((sxT("oocBhrVQmAC4qw") + String(name) + sxT("DwFEbZyF8zInKFYkBnm1HljjWjWgpAxp")));
        else if (newChat)
            lines.push((sxT("B42dB_fmAbVwPtqzOTv") + String(keep && !link ? (sxT("HaNI1rg9") + String(name) + sxT("Xqk")) : '') + String(locked ? sxT("70x_Cln40J4C1gTfhK2NwT5PfgLxijsVdjy") : '')));
        else
            lines.push(keep && !link ? (sxT("56-l5MkkHA2e5ZcAScSu6NK0Tlf") + String(name) + sxT("Xqk")) : sxT("56-l5MkkHA2e5ZcAjzAf6oq0Iya"));
        const scene = keep ? null : sceneGreeting(snap);
        if (switched && scene !== null && fresh) {
            const { switchGreeting } = await import("./chat.js?v=0.81.0").then(n => n.du);
            try {
                if (await switchGreeting(scene))
                    lines.push((sxT("Cn5S8OdlDn30kgDg") + String(snap.scene || sxT("k6dV0nyZD-6FaI"))));
            }
            catch { }
        }
    }
    else
        lines.push(sxT("ytCZyMy8YcjGOShhpPWZRsxA7UVIoHmDCmb65bIw2fT1iDhpq8IGjQWiTp25_FpK"));
    setGuided({ used: lines.join('\n'), usedSay: keep || link || newChat ? sxT("AGTdn5Rk8t4") : sxT("xeZJfARk8t4") });
    return lines;
}
export { belongsTo, cardHere, continueGuided, rewriteGuided, startAdaptPath, startOpeningPath, startPlayPath, startQuizPath, startSay, swapGuided, useGuided };
