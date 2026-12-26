import { sxT } from "../textTable.js?v=0.67.2";
import { L as h, e as errorText, al as resolveGroup, af as personaAvatarUrl, ao as personaSummary, u as listPersonas, ap as tagsOf, ak as readFacts, z as personaById, V as formatCount, q as splitSections, t as fieldValue, aq as summaryLine, O as icon, T as autoGrow } from "./idle.js?v=0.67.2";
import { e as getSettings, d as saveDraft, g as getContext } from "./boot.js?v=0.67.2";
import { Q as listCharacters, $ as openCharacter, n as normalizeNpcCount, r as readGreetings, bw as TASK_LIMITS, q as stopJob, v as parseNpcs, p as connectionSummary, k as getJob, u as watchJob } from "./chat.js?v=0.67.2";
import { U as getGuided, V as resetGuided, a as isCharMode, i as isNpcMode, W as genderText, X as setGuided, k as isSolo, s as symbolKey, M as MAX_INPUT_CHARS, Y as greetingPicker, u as fillList, Z as whoPicker, _ as sceneGreeting, o as openSheet, $ as templateLine, a0 as stepNumber, a1 as claimQuizJob, a2 as viewOf, a3 as watchGuided, w as watchTarget, a4 as watchTemplate } from "./panel.js?v=0.67.2";
import { startQuizPath, startSay, startOpeningPath, belongsTo, startAdaptPath, startPlayPath, rewriteGuided, continueGuided, useGuided, swapGuided, cardHere } from "./run.js?v=0.67.2";
import { b as button, l as link, o as options, a as option, c as bigText, s as switchRow, p as pair, d as progress, e as ask } from "./parts.js?v=0.67.2";
import { openCardPicker, openGenderPicker, avatarOf } from "../guided/pickers.js?v=0.67.2";
import { c as confirmFirst } from "./confirm.js?v=0.67.2";
import { a as targetShort, o as openTargetPicker } from "./helper.js?v=0.67.2";
import "./ball.js?v=0.67.2";
import "./personaLinks.js?v=0.67.2";
const SEARCH_FROM = 7;
function confirmQuiz(kit) {
    confirmFirst(sxT("i04eZgFl2k71nWWQ0dv9v-q8"), (sxT("zyUiY57jZtRIzp668aG") + String(kit.card.name) + sxT("BfZIr1PS6GVsSNDBK-FuWAOmB-PJf2_DbSb8OX5l01h4m1oztcpTJPX4LNVKirGSNq57oilY887iZ7YVHbATWMJtjeMdqGG6AOUhEU76Ea9")), () => kit.run(() => startQuizPath(kit.api)));
}
function sourcePage(kit) {
    const { card } = kit;
    if (!card) {
        const cards = listCharacters();
        const any = cards.length > 0;
        const before = getGuided().card && cards.find(item => item.avatar === getGuided().card);
        if (before) {
            const back = button((sxT("UF_Qp3g9") + String(before.name) + sxT("Xqk")), () => kit.run(() => openCharacter(before.avatar), back), true);
            return { ask: (sxT("PYdrIe6Qhn4") + String(before.name) + sxT("xiVrFpA3JpWAIW8EEU0afSGM9kBf38m0suyA04")), body: [back, button(sxT("LM4GBUf369Tdz_SaTqm"), () => { resetGuided(); openCardPicker(kit.repaint); })] };
        }
        return {
            ask: any ? sxT("afnblvorapKUTrw7n5rpCq1pFLw4cTBFftv") : sxT("23DbXA2pn_zAfRl2WPH7zf9zPwQn90U6EVDYK24xZ0RfekaPLQ4Oyld4K7GQkbUi"),
            body: any ? [button(sxT("qpi9njpn45v"), () => openCardPicker(kit.repaint), true)] : [],
        };
    }
    const { modes } = getSettings();
    const char = isCharMode(modes);
    const npc = isNpcMode(modes);
    const dot = () => h('i', { text: '·', attrs: { 'aria-hidden': 'true' } });
    const sub = h('div', { class: 'sx-gd-sub' }, h('span', { text: npc ? ("" + String(targetShort(modes)) + sxT("sIe9njE6we4") + String(normalizeNpcCount(modes.npcCount)) + sxT("v_uaP4")) : targetShort(modes) }), link(sxT("8mm"), () => openTargetPicker(kit.repaint)), dot(), ...(npc ? [] : [h('span', { text: genderText(modes) || sxT("CgC") }), link(sxT("8mm"), () => openGenderPicker(kit.repaint)), dot()]), h('span', { text: sxT("ckZ-aYEdmHBXKmm_") }), link(sxT("yESQEVLY"), () => openCardPicker(kit.repaint)));
    const choose = (source, step) => () => {
        const fresh = getGuided().source !== source ? { extra: '', greeting: null, who: null, personaId: '' } : {};
        setGuided({ source, step, card: card.avatar, ...fresh });
    };
    if (npc)
        return { ask: (sxT("2n028I") + String(card.name) + sxT("PFCg4y") + String(isSolo(modes) ? sxT("7S0aP4") : sxT("7SgPv4")) + sxT("27FEZs_H0h9Bqw")), body: [sub, options(option(sxT("bCfFDerc"), sxT("FqJUHbXlp3UrgDNv9Uvw0nvDHW47drw4zWEqQ4"), choose('say', 'say')))] };
    if (char) {
        return {
            ask: (sxT("2n028I") + String(card.name) + sxT("ceijivVyRWitPNTCxaXaFcj7IDTyzy")),
            body: [sub, options(option(sxT("si0LfpTMrcv"), sxT("rBJG6E8-5mZtYWLu3-P1gL9ABkZwuuCcd_R5NI"), () => confirmQuiz(kit)), option(sxT("bCfFDerc"), sxT("zoCGBKxlq1fIv6h8-AaN8AWR6U9"), choose('say', 'say')))],
        };
    }
    return {
        ask: (sxT("2n028I") + String(card.name) + sxT("1FFGQ5zXMGrwKO2lgWQDq-q8")),
        body: [sub, options(option(sxT("si0LfpTMrcv"), sxT("36CUkJQ-PWHfItPNdCcnJDncgqG"), () => confirmQuiz(kit)), option(sxT("bCfFDerc"), sxT("2bGsvY6FPoap2aKRm3qE4I"), choose('say', 'say')), option(sxT("M1G1fylUnUEqn4"), sxT("8-af6pMIGtCLqztwJxS50QqAZ79H-I"), choose('opening', 'opening')), option(sxT("5TOo-5vSlf_Duy"), sxT("j_NwK8PpoWz9Tox8RDYdLaEA7ow"), choose('play', 'play')), option(sxT("AGqLFP6OpF8"), sxT("8-af6_cyGtc7KdbDJyav0ONwVDNLHw"), choose('existing', 'pick')))],
    };
}
const SAY_TEXT = {
    user: { ask: sxT("21Bn5Tfmljjl7bSZCGa"), label: sxT("Iiqq-Si-deYb5ziV"), placeholder: sxT("_ImbsoAM0lNgsPkUZRjxY1M-cpenRohuaH3k2PWOIZ8naJLexXfxlm_0nvD-QlWmdk9Qqd8cNF7ZL56cX7BC0rESY6jJ4x5yWzf") },
    char: { ask: sxT("vQd9Bk3Xu7O3gbi-n-URk5q8"), label: sxT("1Hr1vGOXjBYBZkqJzZsYEI"), placeholder: sxT("s7hxvJ_KHIhN884cRCpKXckE-P9cTTI5avCu_CytYK6NZiyV7o29vuTIok2OnCm2vZyLH9s1IVy3VSEzZkqEiLC_EpzeOSck7pGfjI") },
    npc: { ask: sxT("vfK6Bocp1-1lrKHIWEAV6tq0sHw"), label: sxT("21Bn5Tfmljjl7bSZj1w"), placeholder: sxT("69_r0fjF_kEWhm0nakX2krgCV2MIi3Y-23-9YIbQ2ZAQNzqQifrM_K-DHwTmjjvbcRNJa5ktwgT6KBxbxHf") },
    npcOne: { ask: sxT("1Hr1vGOXjBYBZkqJlVh0Wy"), label: sxT("21Bn5Tfmljjl7bSZj1w"), placeholder: sxT("lLJgp6I4D8h-RCAMS5CdZBy-SYTo3qo-C2wudIe723nJ-xZau8I9-K8JA92AgnI4QDzx0-Pz5iIKCI") },
};
function sayPage(kit) {
    const settings = getSettings();
    const key = symbolKey(settings.modes);
    const text = SAY_TEXT[isNpcMode(settings.modes) ? (isSolo(settings.modes) ? 'npcOne' : 'npc') : isCharMode(settings.modes) ? 'char' : 'user'];
    const area = bigText({
        value: settings[key] || '', label: text.label, max: MAX_INPUT_CHARS, placeholder: text.placeholder,
        onInput: value => { settings[key] = value; saveDraft(key); },
    });
    const go = button(sxT("GutXkv2r"), () => kit.run(() => startSay(area.value), go), true);
    return { ask: text.ask, body: [area], foot: kit.write(go) };
}
function openingPage(kit) {
    const host = h('div', { class: 'sx-stack' }, h('p', { class: 'sx-note', text: sxT("LnCZ-Li_2YdckgxR") }));
    const extra = bigText({ value: getGuided().extra, label: sxT("vvx4MYkWs-67uy"), rows: 2, max: 2000, placeholder: sxT("w7AIEhsR-2N09qOeFiqx_eaw6snGAt0UQjInybd50UZBgBAyuSEC1htgCbWOvVJ1"), onInput: value => setGuided({ extra: value }) });
    let picker = null;
    const go = button(sxT("GutXkv2r"), () => kit.run(async () => {
        if (!picker)
            throw new Error(sxT("wvN2C6Zq-j39-6rtl-HKW2LPHSb4MCmc8WUA04"));
        await startOpeningPath(picker.index(), extra.value);
    }, go), true);
    readGreetings().then(info => {
        if (!kit.alive())
            return;
        if (!info?.list.length) {
            host.replaceChildren(h('p', { class: 'sx-note', text: sxT("nmxyWLTsMyHYRVFptFx_LXCkLdY726enyrrjQo_bCl9-TZVDd8v") }));
            go.disabled = true;
            return;
        }
        const chosen = getGuided().greeting;
        picker = greetingPicker({ list: info.list, index: chosen ?? info.current ?? info.list[0].index, current: info.current, onChange: index => setGuided({ greeting: index }) });
        setGuided({ greeting: picker.index() });
        host.replaceChildren(picker.node);
    }).catch(error => {
        if (kit.alive())
            host.replaceChildren(h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: errorText(error) }));
    });
    return { ask: sxT("1H7UEipJgBNfDwOyY0P0Wy"), body: [host, extra], foot: kit.write(go) };
}
function personaRow(persona, onPick, picked, facts) {
    const aside = persona.title || resolveGroup(persona, facts) || '';
    const row = h('button', { type: 'button', class: 'sx-gd-row', attrs: { 'aria-current': String(!!picked) } }, avatarOf(personaAvatarUrl(persona.id), persona.name, true), h('span', { class: 'sx-gd-row-text' }, h('b', null, persona.name || sxT("WEHjZbW4"), aside ? h('em', { text: aside }) : null), h('small', { text: personaSummary(persona.id, persona.description) })));
    row.addEventListener('click', () => onPick(persona));
    return row;
}
function pickPage(kit) {
    const { card } = kit;
    const all = listPersonas().filter(persona => String(persona.description || '').trim());
    if (!all.length)
        return { ask: sxT("oDDNZNxsUjsCKMqf_siCs9u6y4W4KPEwUysTopaNqLGQWdqCgyxfUy"), body: [] };
    const picked = getGuided().personaId;
    const pick = persona => setGuided(persona.id === picked ? { step: 'change' }
        : { personaId: persona.id, step: 'change', change: belongsTo(persona, card) ? 'keep' : 'adapt', extra: '' });
    const lists = h('div', { class: 'sx-stack' });
    const search = h('input', { type: 'search', class: 'sx-field', placeholder: sxT("2rEU5q1EohEUXHyz-E-r8E0y55TnP4gJ"), attrs: { 'aria-label': sxT("-692E_Fc") } });
    const words = (persona, facts) => [persona.name, persona.title, personaSummary(persona.id, persona.description), resolveGroup(persona, facts), ...tagsOf(persona.id)].join(' ').toLowerCase();
    const paint = () => {
        const facts = readFacts();
        const query = search.value.trim().toLowerCase();
        const shown = all.filter(persona => !query || words(persona, facts).includes(query));
        const ours = card ? shown.filter(persona => belongsTo(persona, card, facts)) : [];
        const rest = shown.filter(persona => !ours.includes(persona));
        const block = (label, list) => {
            if (!list.length)
                return [];
            const rows = h('div', { class: 'sx-gd-list' });
            fillList(rows, list, persona => personaRow(persona, pick, persona.id === picked, facts), { step: 40 });
            return [h('span', { class: 'sx-label', text: label }), rows];
        };
        lists.replaceChildren(...block((sxT("c1YQ13g9") + String(card?.name) + sxT("PFCSt4")), ours), ...block(ours.length ? sxT("BYaSt4") : sxT("bnuFMfOkVTf"), rest));
        if (!shown.length)
            lists.append(h('p', { class: 'sx-note', text: sxT("ooCSW2AASdfBqw") }));
    };
    let timer = 0;
    search.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(paint, 140); });
    paint();
    return { ask: sxT("yXZJdX53UACx2I"), body: [all.length >= SEARCH_FROM ? search : null, lists] };
}
const ADAPT_HINT = sxT("ic9JV0EchETuLziEzaLNu4YhfP1E-EN7U3VL7hDljtIE2NmkIf09bxJi-woXv1TAfLQ6M1FUKgz2GqWgGCmQNeee2Iz29w");
const SCENE_HINT = sxT("n9wMFI_jJWMZRlAJUEq08XRsZ_1Puz88Cbsbs1a9rkSVQg9n7_7");
function sceneChooser(kit, area) {
    const box = h('div', { class: 'sx-stack sx-gd-scene' });
    readGreetings().then(info => {
        if (!kit.alive() || !info?.list.length)
            return;
        const snap = getGuided();
        const picker = greetingPicker({ list: info.list, index: snap.greeting ?? info.current ?? info.list[0].index, current: info.current, onChange: index => setGuided({ greeting: index }) });
        const hold = h('div');
        const show = on => { hold.replaceChildren(on ? picker.node : ''); area.placeholder = on ? SCENE_HINT : ADAPT_HINT; };
        const toggle = on => { setGuided(on ? { adaptScene: true, greeting: picker.index() } : { adaptScene: false }); show(on); };
        if (snap.adaptScene)
            setGuided({ greeting: picker.index() });
        box.replaceChildren(switchRow(sxT("M1G1fylUnUUja4"), snap.adaptScene, toggle), h('p', { class: 'sx-quiz-hint', text: sxT("sSoIt3KxYh3ps5dpDTS3o9EHb06DRtkAWPI06X_ySa3wdy") }), hold);
        show(snap.adaptScene);
    }).catch(() => { });
    return box;
}
function changePage(kit) {
    const snap = getGuided();
    const persona = personaById(snap.personaId);
    if (!persona)
        return { ask: sxT("mmWNtHzXgUDzsVLfmO91JdhVY0dqoHl6OmM8GndabmQTm4"), body: [button(sxT("yESQEV_i"), () => setGuided({ step: 'pick', personaId: '' }), true)] };
    const keep = snap.change === 'keep';
    const name = persona.name || sxT("Iga");
    const area = bigText({ value: snap.extra, label: sxT("pJLeWxJkLUa"), rows: 3, max: TASK_LIMITS.extra, placeholder: ADAPT_HINT, onInput: value => setGuided({ extra: value }) });
    area.hidden = keep;
    const go = keep
        ? button(sxT("e-BQE1T5"), () => setGuided({ step: 'keep' }), true)
        : button(sxT("GutXkv2r"), () => kit.run(() => startAdaptPath(area.value), go), true);
    return {
        ask: (sxT("XOk") + String(name) + sxT("c5qq-j_72kgjy7m_")),
        body: [
            options(option(sxT("AdS5mlDR"), sxT("S4aJG0Myj5Cja4"), () => setGuided({ change: 'keep' }), keep), option(sxT("NGNPzy"), sxT("cue6fBoa7nTOX1WmwRI9uNhP_YFPcTjXzFa"), () => setGuided({ change: 'adapt' }), !keep)),
            keep ? null : sceneChooser(kit, area),
            area,
            keep ? null : h('p', { class: 'sx-quiz-hint', text: (sxT("WihqM-n4hn4") + String(name) + sxT("sULnnEJ98t4")) }),
        ],
        foot: keep ? [go] : [kit.conn(go)],
    };
}
function playPage(kit) {
    const snap = getGuided();
    const extra = bigText({ value: snap.extra, label: sxT("vvx4MYkWs-67uy"), rows: 2, max: 2000, placeholder: sxT("wRh9Vei83--uSx7OAjRWusxzjE-ZPByRwauzKkCV1tQfUu5ocbA8t2L_iCWTvkjMoiyD9Z3ImdDO6Jk5VOb2QTTQ-Ho4vy"), onInput: value => setGuided({ extra: value }) });
    const go = button(sxT("GutXkv2r"), () => kit.run(() => startPlayPath(getGuided().who, extra.value), go), true);
    return { ask: sxT("pJLyRg_ScbU"), body: [whoPicker({ who: snap.who, onChange: who => setGuided({ who }) }), extra], foot: kit.write(go) };
}
const EXCERPT = 72;
const writtenText = job => (sxT("a_4OSPla") + String(formatCount(String(job.text || '').length)) + sxT("v_cnTw"));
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
        saveDraft('guided');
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
function quizPage(kit) {
    return {
        ask: sxT("THgzatIJDeMa0IHHF3zjw01dzzAjpkCmHUm2DpkNnB-CH3SW21o3Cntr9o0YA4"),
        body: [h('div', { class: 'sx-gd-col' }, button(sxT("2NBadpTMrcv"), event => kit.run(() => kit.api.openHelper({ room: 'chat', quiz: 'resume' }), event.currentTarget), true), link(sxT("pwah067_HueNuy"), () => setGuided({ quizSince: 0, step: 'source', source: '' })))],
    };
}
function writingPage(kit) {
    const live = h('span', { text: writtenText(kit.job) });
    const persona = getGuided().last === 'adapt' ? personaById(getGuided().personaId) : null;
    return {
        ask: persona ? (sxT("WuH-2rg9") + String(kit.card?.name || sxT("uXNGpMoP")) + sxT("HQDKVrg9") + String(persona.name) + sxT("PFu8CI")) : sxT("AeQEdARkOQ4"),
        body: [h('div', { class: 'sx-gd-live' }, live, link(sxT("k1KwRKcUw_WQwy"), () => kit.api.showStage(), 'sx-only-narrow'))],
        foot: [button(sxT("xZujP4"), () => stopJob())],
        live,
    };
}
function failedPage(kit) {
    const retry = button(sxT("0SOK8gpkwUf"), () => kit.run(rewriteGuided, retry), true);
    return {
        ask: sxT("Fp9Edspa8t4"),
        body: [h('p', { class: 'sx-gd-error', text: kit.job.error || sxT("B5VrtLPpW9mlEqAPlRiBL4FXqVf") })],
        foot: [kit.conn(retry)],
    };
}
const savedTo = (message, kind) => {
    if (kind === 'ok')
        setGuided({ used: message, usedSay: sxT("xeZJfARk8t4") });
};
function savePage(kit, ask, again) {
    const { job } = kit;
    const output = String(job.output || '');
    if (job.target === 'npc') {
        const people = parseNpcs(output).filter(npc => npc.complete && npc.name);
        const names = parseNpcs(output).map(npc => npc.name).filter(Boolean);
        const save = button((sxT("Sp7hdlT--n07D3G_") + String(people.length) + sxT("IhDWEjyH")), async () => (await import("./sheet3.js?v=0.67.2")).openNpcSheet(people, savedTo), true);
        save.disabled = !people.length;
        return {
            ask,
            body: [summaryCard((sxT("LAlmSxmDi3U") + String(names.length) + sxT("IhDWEjyH")), names.join(sxT("4qk")), '', () => kit.api.showStage(), true)],
            foot: [pair(again, save)],
        };
    }
    const name = fieldValue(output, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim() || sxT("76RivT6L");
    const save = button(sxT("_uh5zXT1"), async () => (await import("./sheet4.js?v=0.67.2")).openCardSheet(output, savedTo), true);
    return {
        ask,
        body: [summaryCard(name, summaryLine(output), excerptOf(output, name, kit.card?.name), () => kit.api.showStage(), true)],
        foot: [pair(again, save)],
    };
}
function reviewPage(kit) {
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
    import("./card.js?v=0.67.2").then(({ clashCard }) => {
        const card = clashCard(job, instruction => kit.run(() => swapGuided(instruction)));
        if (card)
            clash.replaceChildren(card);
    }).catch(() => { });
    return {
        ask,
        body: [summaryCard(name, summaryLine(output), excerptOf(output, name, kit.card?.name), () => kit.api.showStage(), true), clash, ...nodes],
        foot: [pair(again, use)],
    };
}
function keepPage(kit) {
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
function usedPage(kit) {
    const snap = getGuided();
    const lines = snap.used.split('\n').filter(Boolean);
    return {
        ask: snap.usedSay || sxT("VBwBEjc9"),
        body: [h('ul', { class: 'sx-gd-done' }, lines.map(line => h('li', null, icon('check', 16), h('span', { text: line }))))],
        foot: [pair(button(kit.job.target === 'user' ? sxT("0SxnuPpkoBk") : sxT("0SwEdPpkoBk"), () => resetGuided()), button(sxT("sdZTBl2z"), () => kit.api.close(), true))],
    };
}
const PAGES = { source: sourcePage, say: sayPage, opening: openingPage, play: playPage, pick: pickPage, change: changePage, quiz: quizPage, writing: writingPage, failed: failedPage, done: reviewPage, keep: keepPage, used: usedPage };
const TICKS = { source: 0, say: 1, opening: 1, play: 1, pick: 1, change: 1, quiz: 1, writing: 2, failed: 2, done: 3, keep: 3, used: 3 };
const NO_BACK = ['source', 'writing', 'used'];
function backFrom(view) {
    if (view === 'done' || view === 'failed')
        return { startedAt: 0 };
    if (view === 'quiz')
        return { quizSince: 0, step: 'source', source: '' };
    return { step: { change: 'pick', keep: 'change' }[view] || 'source' };
}
function renderGuided(api, { body, foot, onFoot }) {
    let alive = true;
    let shown = '';
    let shownView = '';
    let live = null;
    let timer = 0;
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
    const connection = h('button', { type: 'button', class: 'sx-conn', on: { click: () => api.go('connection') } });
    const kit = {
        api,
        card: null,
        job: getJob(),
        alive: () => alive,
        repaint: () => paint(true),
        conn(action) {
            const summary = connectionSummary();
            connection.textContent = summary.ready ? `${summary.label}${summary.model ? ` · ${summary.model}` : ''}` : ("" + String(summary.label) + sxT("kiKHfvuVAUQpUrQPzOhIicogGTI"));
            connection.dataset.ready = String(summary.ready);
            return h('div', { class: 'sx-compose-row' }, connection, action);
        },
        write: action => [templateLine(), kit.conn(action)].filter(Boolean),
        async run(task, control) {
            note.textContent = '';
            if (control)
                control.disabled = true;
            try {
                await task();
            }
            catch (error) {
                if (alive)
                    note.textContent = errorText(error);
            }
            finally {
                if (control)
                    control.disabled = false;
            }
        },
    };
    function place(page, view) {
        const step = stepNumber(view);
        const top = NO_BACK.includes(view) ? null : h('div', { class: 'sx-gd-top' }, h('button', { type: 'button', class: 'sx-gd-back', on: { click: () => { note.textContent = ''; setGuided(backFrom(view)); } } }, icon('back', 18), h('span', { text: sxT("e5BQE1T5") })), h('span', { class: 'sx-quiz-count', text: `${step} / 3` }));
        if (view !== shownView)
            note.textContent = '';
        const hasFoot = !!page.foot?.length;
        body.replaceChildren(...[top, progress(step), ask(page.ask, TICKS[view]), ...(page.body || []), hasFoot ? null : note].filter(Boolean));
        foot.replaceChildren(...(hasFoot ? [note, ...page.foot] : []));
        onFoot(hasFoot);
        live = page.live || null;
        for (const area of body.querySelectorAll('textarea'))
            autoGrow(area);
        if (view !== shownView)
            body.closest('.sx-body')?.scrollTo?.(0, 0);
    }
    function paint(force = false) {
        clearTimeout(timer);
        timer = 0;
        if (!alive)
            return;
        const job = getJob();
        claimQuizJob(job);
        const snap = getGuided();
        const card = cardHere();
        const now = viewOf(snap, job);
        const away = !!snap.card && !card && now !== 'writing';
        const view = away ? 'source' : now;
        if (!away && snap.card && snap.card !== (card?.avatar || '') && view !== 'writing') {
            resetGuided();
            return;
        }
        const { modes } = getSettings();
        const off = isNpcMode(modes) ? ['opening', 'play', 'existing', 'quiz'] : isCharMode(modes) ? ['opening', 'play', 'existing'] : [];
        if (off.includes(snap.source) && ['say', 'opening', 'play', 'pick', 'change', 'keep'].includes(view)) {
            setGuided({ step: 'source', source: '' });
            return;
        }
        kit.card = card;
        kit.job = job;
        const finished = view === 'done' || view === 'failed' ? `${job.status}|${job.startedAt}|${String(job.output || '').length}` : '';
        const key = [view, snap.source, snap.step, snap.personaId, snap.change, snap.used, card?.avatar, card?.name, modes.genderMode, modes.targetMode, modes.npcCount, finished].join('|');
        if (!force && key === shown) {
            if (live)
                live.textContent = writtenText(job);
            return;
        }
        shown = key;
        const before = shownView;
        place((PAGES[view] || sourcePage)(kit), view);
        shownView = view;
        if (before === 'writing' && view === 'done' && snap.last === 'quiz' && window.innerWidth < 900)
            api.closeHelper?.();
    }
    const schedule = () => {
        if (!timer)
            timer = setTimeout(() => paint(), 120);
    };
    const unwatchGuided = watchGuided(() => paint());
    const unwatchJob = watchJob(schedule);
    const unwatchTarget = watchTarget(schedule);
    const unwatchTemplate = watchTemplate(() => paint(true));
    const ctx = getContext();
    const chatType = ctx?.eventTypes?.CHAT_CHANGED;
    if (chatType)
        try {
            ctx.eventSource?.on?.(chatType, schedule);
        }
        catch { }
    paint(true);
    return {
        dispose() {
            alive = false;
            clearTimeout(timer);
            unwatchGuided();
            unwatchJob();
            unwatchTarget();
            unwatchTemplate();
            if (chatType)
                try {
                    ctx.eventSource?.removeListener?.(chatType, schedule);
                }
                catch { }
        },
    };
}
export { renderGuided };
