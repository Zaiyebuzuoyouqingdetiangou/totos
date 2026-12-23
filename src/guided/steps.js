import { sxT } from "../textTable.js?v=0.58.2";
import { h } from "../shared/dom.js?v=0.58.2";
import { errorText } from "../shared/text.js?v=0.58.2";
import { getSettings, saveSettingsLater } from "../settings.js?v=0.58.2";
import { genderText } from "../panel/modeOptions.js?v=0.58.2";
import { MAX_INPUT_CHARS } from "../prompt/limits.js?v=0.58.2";
import { TASK_LIMITS } from "../prompt/core/lib/personaTasks.js?v=0.58.2";
import { listPersonas, personaById } from "../host/personas.js?v=0.58.2";
import { personaAvatarUrl } from "../host/personaAdmin.js?v=0.58.2";
import { listCharacters } from "../host/characters.js?v=0.58.2";
import { readGreetings } from "../host/greetings.js?v=0.58.2";
import { greetingPicker } from "../opening/picker.js?v=0.58.2";
import { personaSummary } from "../personaLibrary/summary.js?v=0.58.2";
import { resolveGroup, readFacts, tagsOf } from "../personaLibrary/groups.js?v=0.58.2";
import { getGuided, setGuided } from "./state.js?v=0.58.2";
import { belongsTo, startSay, startOpeningPath, startAdaptPath, startQuizPath } from "./run.js?v=0.58.2";
import { option, options, button, link, bigText, switchRow } from "./parts.js?v=0.58.2";
import { avatarOf, openCardPicker, openGenderPicker } from "./pickers.js?v=0.58.2";
import { confirmFirst } from "../panel/confirm.js?v=0.58.2";
import { isCharMode, isNpcMode, symbolKey } from "../charCard/target.js?v=0.58.2";
import { openTargetPicker, targetShort } from "../charCard/targetPicker.js?v=0.58.2";
import { normalizeNpcCount } from "../prompt/core/lib/npcFormat.js?v=0.58.2";
import { isSolo } from "../npcBatch/count.js?v=0.58.2";
const SEARCH_FROM = 7;
function confirmQuiz(kit) {
    confirmFirst(sxT("i04eZgFl2k71nWWQ0dv9v-q8"), (sxT("zyUiY57jZtRIzp668aG") + String(kit.card.name) + sxT("BfZIr1PS6GVsSNDBK-FuWAOmB-PJf2_DbSb8OX5l01h4m1oztcpTJPX4LNVKirGSNq57oilY887iZ7YVHbATWMJtjeMdqGG6AOUhEU76Ea9")), () => kit.run(() => startQuizPath(kit.api)));
}
export function sourcePage(kit) {
    const { card } = kit;
    if (!card) {
        const any = listCharacters().length > 0;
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
export function sayPage(kit) {
    const settings = getSettings();
    const key = symbolKey(settings.modes);
    const text = SAY_TEXT[isNpcMode(settings.modes) ? (isSolo(settings.modes) ? 'npcOne' : 'npc') : isCharMode(settings.modes) ? 'char' : 'user'];
    const area = bigText({
        value: settings[key] || '', label: text.label, max: MAX_INPUT_CHARS, placeholder: text.placeholder,
        onInput: value => { settings[key] = value; saveSettingsLater(); },
    });
    const go = button(sxT("GutXkv2r"), () => kit.run(() => startSay(area.value), go), true);
    return { ask: text.ask, body: [area], foot: [kit.conn(go)] };
}
export function openingPage(kit) {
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
    }).catch(error => { if (kit.alive())
        host.replaceChildren(h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: errorText(error) })); });
    return { ask: sxT("1H7UEipJgBNfDwOyY0P0Wy"), body: [host, extra], foot: [kit.conn(go)] };
}
function personaRow(persona, onPick, picked, facts) {
    const aside = persona.title || resolveGroup(persona, facts) || '';
    const row = h('button', { type: 'button', class: 'sx-gd-row', attrs: { 'aria-current': String(!!picked) } }, avatarOf(personaAvatarUrl(persona.id), persona.name, true), h('span', { class: 'sx-gd-row-text' }, h('b', null, persona.name || sxT("WEHjZbW4"), aside ? h('em', { text: aside }) : null), h('small', { text: personaSummary(persona.id, persona.description) })));
    row.addEventListener('click', () => onPick(persona));
    return row;
}
export function pickPage(kit) {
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
        const block = (label, list) => (list.length ? [h('span', { class: 'sx-label', text: label }), h('div', { class: 'sx-gd-list' }, list.map(persona => personaRow(persona, pick, persona.id === picked, facts)))] : []);
        lists.replaceChildren(...block((sxT("c1YQ13g9") + String(card?.name) + sxT("PFCSt4")), ours), ...block(ours.length ? sxT("BYaSt4") : sxT("bnuFMfOkVTf"), rest));
        if (!shown.length)
            lists.append(h('p', { class: 'sx-note', text: sxT("ooCSW2AASdfBqw") }));
    };
    search.addEventListener('input', paint);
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
export function changePage(kit) {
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
