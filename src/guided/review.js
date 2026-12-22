import { sxT } from "../textTable.js?v=0.57.0";
import { h, icon } from "../shared/dom.js?v=0.57.0";
import { formatCount } from "../shared/text.js?v=0.57.0";
import { getSettings, saveSettings } from "../settings.js?v=0.57.0";
import { stopJob } from "../generate/job.js?v=0.57.0";
import { splitSections, fieldValue, summaryLine } from "../prompt/sections.js?v=0.57.0";
import { personaById } from "../host/personas.js?v=0.57.0";
import { personaSummary } from "../personaLibrary/summary.js?v=0.57.0";
import { openSheet } from "../panel/sheet.js?v=0.57.0";
import { getGuided, setGuided, resetGuided, sceneGreeting } from "./state.js?v=0.57.0";
import { useGuided, rewriteGuided, continueGuided, swapGuided } from "./run.js?v=0.57.0";
import { button, link, pair, switchRow } from "./parts.js?v=0.57.0";
import { parseNpcs } from "../prompt/core/lib/npcFormat.js?v=0.57.0";
const EXCERPT = 72;
export const writtenText = job => (sxT("a_4OSPla") + String(formatCount(String(job.text || '').length)) + sxT("v_cnTw"));
function excerptOf(text, name, cardName) {
    const sections = splitSections(text).filter(section => section.body && ![sxT("ZNY99OjuNfI"), sxT("OSjCgpD5UfC"), sxT("zZb1Dw"), sxT("VqYU-B5QkvXq-I")].includes(section.title));
    const pick = sections.find(section => section.title.includes(sxT("zQuTBI"))) || sections[0];
    const plain = String(pick?.body || '').replace(new RegExp(sxT("AZUdSf57Qvjb3nXdA0w--MAaSdBgj_gm-4C3wpYk0ShQmBcGhEEa5rjC9ng7AbZzWk62lyC90vIexC8cWZraVNGnGMp97blFcST7odLk"), "gm"), '').replace(/\*\*|__|`/g, '')
        .replace(/\{\{user\}\}/gi, name || sxT("uPC")).replace(/\{\{char\}\}/gi, cardName || sxT("jD4")).replace(/\s+/g, ' ').trim();
    return plain.length > EXCERPT ? `${plain.slice(0, EXCERPT)}…` : plain;
}
function summaryCard(name, line, text, onFull, narrow = false) {
    return h('div', { class: 'sx-gd-card' }, h('b', { text: name }), line ? h('small', { text: line }) : null, text ? h('p', { text }) : null, link(sxT("efHISzNK"), onFull, narrow ? 'sx-only-narrow' : ''));
}
function switches(kit, keep) {
    const settings = getSettings();
    const choice = { link: settings.guided.link !== false, newChat: settings.guided.newChat !== false };
    const hint = h('p', { class: 'sx-quiz-hint' });
    const paintHint = () => {
        hint.textContent = choice.link || choice.newChat ? '' : keep ? sxT("Fy9K6cLBUjDvCuk2o1cYVYMkzXQojQElOuSzCV-Lbna") : sxT("-wDriNAGco9-IgNJc2o8VP-nt7i1dPAiJr7A04");
        hint.hidden = !hint.textContent;
    };
    const toggle = key => on => {
        choice[key] = on;
        settings.guided[key] = on;
        saveSettings();
        paintHint();
    };
    paintHint();
    const opening = !keep && sceneGreeting(getGuided()) !== null;
    return {
        choice,
        nodes: [
            switchRow((sxT("UZde-isZhn4") + String(kit.card?.name || sxT("uXNGpMoP")) + sxT("c5TNF9_kXV1Nk6si")), choice.link, toggle('link')),
            switchRow(opening ? sxT("sfO7CuSrySJlDVsWd02Qum8F0JNShi6K1Ea") : sxT("Cn54u72-wG0GrPd8"), choice.newChat, toggle('newChat')),
            hint,
        ],
    };
}
export function quizPage(kit) {
    return {
        ask: sxT("THgzatIJDeMa0IHHF3zjw01dzzAjpkCmHUm2DpkNnB-CH3SW21o3Cntr9o0YA4"),
        body: [h('div', { class: 'sx-gd-col' }, button(sxT("2NBadpTMrcv"), event => kit.run(() => kit.api.openHelper({ room: 'chat', quiz: 'resume' }), event.currentTarget), true), link(sxT("pwah067_HueNuy"), () => setGuided({ quizSince: 0, step: 'source', source: '' })))],
    };
}
export function writingPage(kit) {
    const live = h('span', { text: writtenText(kit.job) });
    const persona = getGuided().last === 'adapt' ? personaById(getGuided().personaId) : null;
    return {
        ask: persona ? (sxT("WuH-2rg9") + String(kit.card?.name || sxT("uXNGpMoP")) + sxT("HQDKVrg9") + String(persona.name) + sxT("PFu8CI")) : sxT("AeQEdARkOQ4"),
        body: [h('div', { class: 'sx-gd-live' }, live, link(sxT("k1KwRKcUw_WQwy"), () => kit.api.showStage(), 'sx-only-narrow'))],
        foot: [button(sxT("xZujP4"), () => stopJob())],
        live,
    };
}
export function failedPage(kit) {
    const retry = button(sxT("0SOK8gpkwUf"), () => kit.run(rewriteGuided, retry), true);
    return {
        ask: sxT("Fp9Edspa8t4"),
        body: [h('p', { class: 'sx-gd-error', text: kit.job.error || sxT("B5VrtLPpW9mlEqAPlRiBL4FXqVf") })],
        foot: [kit.conn(retry)],
    };
}
const savedTo = (message, kind) => { if (kind === 'ok')
    setGuided({ used: message, usedSay: sxT("xeZJfARk8t4") }); };
function savePage(kit, ask, again) {
    const { job } = kit;
    const output = String(job.output || '');
    if (job.target === 'npc') {
        const people = parseNpcs(output).filter(npc => npc.complete && npc.name);
        const names = parseNpcs(output).map(npc => npc.name).filter(Boolean);
        const save = button((sxT("Sp7hdlT--n07D3G_") + String(people.length) + sxT("IhDWEjyH")), async () => (await import("../npcBatch/sheet.js?v=0.57.0")).openNpcSheet(people, savedTo), true);
        save.disabled = !people.length;
        return {
            ask,
            body: [summaryCard((sxT("LAlmSxmDi3U") + String(names.length) + sxT("IhDWEjyH")), names.join(sxT("4qk")), '', () => kit.api.showStage(), true)],
            foot: [pair(again, save)],
        };
    }
    const name = fieldValue(output, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim() || sxT("76RivT6L");
    const save = button(sxT("_uh5zXT1"), async () => (await import("../charCard/sheet.js?v=0.57.0")).openCardSheet(output, savedTo), true);
    return {
        ask,
        body: [summaryCard(name, summaryLine(output), excerptOf(output, name, kit.card?.name), () => kit.api.showStage(), true)],
        foot: [pair(again, save)],
    };
}
export function reviewPage(kit) {
    const { job } = kit;
    const snap = getGuided();
    const output = String(job.output || '');
    const partial = job.status === 'stopped' || job.status === 'interrupted';
    const was = snap.last === 'adapt' ? personaById(snap.personaId)?.name || '' : '';
    const ask = partial ? (sxT("SpPyJsi-dY__KzoA") + String(job.error ? (sxT("T67") + String(job.error) + sxT("Tz7")) : '') + sxT("oNgxiqTcxv70bbUm_K-vhxkpUo_Esn6oX5Ruf0AXbna")) : snap.last === 'opening' ? (sxT("COnBFhg3j9JHO4") + String(snap.scene || sxT("vCBf4mMe6gOItdTi74y")) + sxT("ZTyv1jc9")) : snap.last === 'play' ? (sxT("LHn8SUEXAAajRYBNdBclr_Bl") + String(snap.who?.name || sxT("uXNWE__i")) + sxT("sUaEdAn48t4")) : snap.last === 'adapt' ? (sxT("0zMjkzBi") + String(snap.scene ? (sxT("PKMJQy") + String(snap.scene) + sxT("NGQSt4")) : '') + sxT("4Kk") + String(was ? (sxT("WihqM-n4hn4") + String(was) + sxT("sUarR6J98t4")) : '')) : snap.last === 'quiz' ? sxT("l2YsktynM9Q6Qr2XhmG") : sxT("MSxJfARk8t4");
    const again = partial
        ? button(sxT("qzZQ1f2r"), () => kit.run(continueGuided, again))
        : button(sxT("Vg8g4y"), () => kit.run(rewriteGuided, again));
    if (job.target === 'char' || job.target === 'npc')
        return savePage(kit, ask, again);
    const name = fieldValue(output, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim() || sxT("76I2E_Fc");
    const { choice, nodes } = switches(kit, false);
    const use = button(sxT("9BsI1ziA"), () => kit.run(() => useGuided(choice), use), true);
    const clash = h('div', { class: 'sx-gd-clash' });
    import("../personaClash/card.js?v=0.57.0").then(({ clashCard }) => { const card = clashCard(job, instruction => kit.run(() => swapGuided(instruction))); if (card)
        clash.replaceChildren(card); }).catch(() => { });
    return {
        ask,
        body: [summaryCard(name, summaryLine(output), excerptOf(output, name, kit.card?.name), () => kit.api.showStage(), true), clash, ...nodes],
        foot: [pair(again, use)],
    };
}
export function keepPage(kit) {
    const persona = personaById(getGuided().personaId);
    if (!persona)
        return { ask: sxT("mmWNtHzXgUDzsVLfmO91JdhVY0dqoHl6OmM8GndabmQTm4"), body: [button(sxT("yESQEV_i"), () => setGuided({ step: 'pick', personaId: '' }), true)] };
    const name = persona.name || sxT("WEHjZbW4");
    const text = String(persona.description || '');
    const full = () => openSheet(name, () => [h('div', { class: 'sx-gd-fulltext', text })]);
    const { choice, nodes } = switches(kit, true);
    const use = button(sxT("9BsI1ziA"), () => kit.run(() => useGuided(choice), use), true);
    return {
        ask: (sxT("9BsI1rg9") + String(name) + sxT("vBP_O7OXFdNdV43RVrVZO4")),
        body: [summaryCard(persona.title ? ("" + String(name) + sxT("T67") + String(persona.title) + sxT("Tz7")) : name, personaSummary(persona.id, text), excerptOf(text, name, kit.card?.name), full), ...nodes],
        foot: [pair(button(sxT("NGNPzy"), () => setGuided({ step: 'change', change: 'adapt' })), use)],
    };
}
export function usedPage(kit) {
    const snap = getGuided();
    const lines = snap.used.split('\n').filter(Boolean);
    return {
        ask: snap.usedSay || sxT("VBwBEjc9"),
        body: [h('ul', { class: 'sx-gd-done' }, lines.map(line => h('li', null, icon('check', 16), h('span', { text: line }))))],
        foot: [pair(button(kit.job.target === 'user' ? sxT("0SxnuPpkoBk") : sxT("0SwEdPpkoBk"), () => resetGuided()), button(sxT("sdZTBl2z"), () => kit.api.close(), true))],
    };
}
