import { sxT } from "../textTable.js?v=0.47.0";
import { h, icon } from "../shared/dom.js?v=0.47.0";
import { openSheet } from "../panel/sheet.js?v=0.47.0";
import { tapTwice } from "../shared/tapTwice.js?v=0.47.0";
import { errorText, formatCount } from "../shared/text.js?v=0.47.0";
import { isLongPersona } from "./summary.js?v=0.47.0";
import { listPersonas } from "../host/personas.js?v=0.47.0";
import { countTokens } from "../host/context.js?v=0.47.0";
import { listCharacters, currentCardAvatar } from "../host/characters.js?v=0.47.0";
import { setPersonaTitle, deletePersona, refreshPersonaList } from "../host/personaAdmin.js?v=0.47.0";
import { assignGroup, forgetPersona, resolveGroup, readFacts, tagsOf, setTags, tagSizes, cleanTag, TAG_MAX, TAGS_EACH } from "./groups.js?v=0.47.0";
import { cardPicker } from "./cardPicker.js?v=0.47.0";
const NO_CARD = sxT("sZ-DF9p945v");
const HELPERS = [
    { title: sxT("r20yFyhBD-cKuy"), icon: 'copy', sub: sxT("LeqKkPjGJ-Vp2opRbbjE4I"), load: async () => (await import("../guided/home.js?v=0.47.0")).openGuidedFor },
    { title: sxT("xNao0VELhCI"), icon: 'layout', sub: sxT("XQqYAl6HTgB99B0Y6aiDqBx6"), load: async () => (await import("../statusBar/sheet.js?v=0.47.0")).openStatusSheet },
    { title: sxT("__DUkte7"), icon: 'portrait', sub: sxT("_FgC5fcGW9DTPQZmTv8N8qpK2Rf"), load: async () => (await import("../avatar/sheet.js?v=0.47.0")).openAvatarSheet },
    { title: sxT("KTUX-RxplfEFJI"), icon: 'swap', sub: sxT("G8M_AiEuv7O2eHBNU4qrYSAo"), load: async () => (await import("../personaTools/moveSheet.js?v=0.47.0")).openMoveSheet },
    { title: sxT("2PeadKE3iBk"), icon: 'link', sub: sxT("yZxUAL3oab099XR8VTOZrs1U"), load: async () => (await import("./linkSheet.js?v=0.47.0")).openLinkSheet },
    { title: sxT("sS2odVpkg_k"), icon: 'page', sub: sxT("HO9S6kPY2WJhDSLxwkUuH1E3k3vH-I"), load: async () => (await import("../personaCopy/sheet.js?v=0.47.0")).openCopySheet },
    { title: sxT("zJ7bV4"), icon: 'slim', sub: sxT("q8g_AbEXcPUmdEk08RxFPL5C"), load: async () => (await import("../personaTools/slimSheet.js?v=0.47.0")).openSlimSheet },
];
export function openRowMenu(persona, { inUse, onDone, api, onNative }) {
    const name = persona.name || sxT("WEHjZbW4");
    openSheet(name, close => {
        const title = h('input', { class: 'sx-field', id: 'sx-lib-title', value: persona.title || '', maxLength: 60, placeholder: sxT("oNogSjA2YbIiREAn9TL6_icb") });
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const cards = listCharacters();
        const before = resolveGroup(persona, readFacts());
        let card = before;
        const cardLabel = h('span', { text: card || NO_CARD });
        const cardButton = h('button', { type: 'button', class: 'sx-own-pick', attrs: { 'aria-expanded': 'false', 'aria-label': sxT("dRwX-Fl5_dJFJI") } }, cardLabel, icon('down', 18));
        const cardHost = h('div', { hidden: true });
        const showCards = open => { cardHost.hidden = !open; cardButton.setAttribute('aria-expanded', String(open)); };
        cardButton.addEventListener('click', () => {
            if (!cardHost.firstChild) {
                const at = card ? cards.find(item => item.name === card)?.avatar : '';
                cardHost.append(cardPicker({
                    cards, none: NO_CARD, selected: at === undefined ? [] : [at], currentAvatar: currentCardAvatar(),
                    onChange([avatar]) { card = avatar ? cards.find(item => item.avatar === avatar)?.name || '' : ''; cardLabel.textContent = card || NO_CARD; showCards(false); },
                }).node);
            }
            showCards(cardHost.hidden);
        });
        const had = tagsOf(persona.id);
        const mine = new Set(had);
        const names = [...new Set([...tagSizes(listPersonas().map(item => item.id)).keys(), ...had])];
        const tagHost = h('div', { class: 'sx-lib-chips', attrs: { role: 'group', 'aria-label': sxT("rQ54Nw") } });
        const full = () => { note.textContent = (sxT("AJ58EcpXQWcpkqpDmhlJ64") + String(TAGS_EACH) + sxT("27fJGMMXnvQBqw")); };
        function paintTags() {
            const chips = names.map(tag => {
                const chip = h('button', { type: 'button', class: 'sx-lib-chip', text: tag, attrs: { 'aria-pressed': String(mine.has(tag)) } });
                chip.addEventListener('click', () => {
                    note.textContent = '';
                    if (mine.has(tag))
                        mine.delete(tag);
                    else if (mine.size >= TAGS_EACH) {
                        full();
                        return;
                    }
                    else
                        mine.add(tag);
                    chip.setAttribute('aria-pressed', String(mine.has(tag)));
                });
                return chip;
            });
            const add = h('button', { type: 'button', class: 'sx-lib-chip sx-lib-newtag', text: sxT("kZwxZQ5BV6r2xI") });
            add.addEventListener('click', () => {
                const input = h('input', { class: 'sx-lib-taginput', maxLength: TAG_MAX, placeholder: sxT("nFlDy3W4"), attrs: { 'aria-label': sxT("yelPlRWi6nH-y4Li") } });
                input.addEventListener('blur', () => {
                    const tag = cleanTag(input.value);
                    if (tag && !names.includes(tag))
                        names.push(tag);
                    if (tag && !mine.has(tag)) {
                        if (mine.size >= TAGS_EACH)
                            full();
                        else
                            mine.add(tag);
                    }
                    paintTags();
                }, { once: true });
                input.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.isComposing) {
                    event.preventDefault();
                    input.blur();
                } });
                add.replaceWith(input);
                input.focus();
            });
            tagHost.replaceChildren(...chips, add);
        }
        paintTags();
        const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("1eM0Tw") });
        save.addEventListener('click', async () => {
            save.disabled = true;
            try {
                const tags = names.filter(tag => mine.has(tag));
                const changedTitle = title.value.trim() !== (persona.title || '');
                const changedTags = tags.length !== had.length || tags.some(tag => !had.includes(tag));
                if (changedTitle)
                    await setPersonaTitle(persona.id, title.value);
                if (card !== before)
                    assignGroup(persona.id, card);
                if (changedTags)
                    setTags(persona.id, tags);
                const changed = changedTitle || card !== before || changedTags;
                if (changed)
                    await refreshPersonaList();
                close();
                onDone(changed ? (sxT("XOk") + String(name) + sxT("pl-qfuY9IdQBqw")) : '');
            }
            catch (error) {
                note.textContent = errorText(error);
                save.disabled = false;
            }
        });
        const remove = h('button', { type: 'button', class: 'sx-lib-del', text: sxT("anN9GYEdDNt8DdKN"), disabled: inUse });
        remove.addEventListener('click', async () => {
            if (!tapTwice(remove, sxT("xHeCy93X7LruTdejvxR1vkfK")))
                return;
            remove.disabled = true;
            try {
                await deletePersona(persona.id);
                forgetPersona(persona.id);
                await refreshPersonaList();
                close();
                onDone((sxT("pNW7dKeIhn4") + String(name) + sxT("PFuU8I")));
            }
            catch (error) {
                note.textContent = errorText(error);
                remove.disabled = false;
            }
        });
        const long = isLongPersona(persona);
        const helper = ({ title: text, icon: name, sub, load }, hot = false) => {
            const button = h('button', { type: 'button', class: `sx-btn sx-help-card${hot ? ' sx-help-hot' : ''}` }, icon(name, 20), h('span', { class: 'sx-help-text' }, h('b', { text }), h('small', { text: sub })), hot ? icon('right', 18) : null);
            button.addEventListener('click', async () => {
                button.disabled = true;
                try {
                    const open = await load();
                    close();
                    open(persona, { onDone, api });
                }
                catch (error) {
                    note.textContent = errorText(error);
                    button.disabled = false;
                }
            });
            return button;
        };
        const slim = HELPERS.find(item => item.title === sxT("zJ7bV4"));
        const helperCards = HELPERS.filter(item => !long || item !== slim).map(item => helper(item));
        if (helperCards.length % 2)
            helperCards.at(-1).classList.add('sx-help-wide');
        const helpers = h('div', { class: 'sx-lib-help' }, long ? slimCard(helper({ ...slim, sub: sxT("_FvDHu1gs7AcYd2Ic2oTG0azKt7rT6f1jKDzmy") }, true), persona.description) : null, helperCards);
        return [
            h('span', { class: 'sx-label', text: sxT("wC4Uf4VKEBcbiI") }), helpers,
            h('label', { class: 'sx-label', htmlFor: 'sx-lib-title', text: sxT("rYpLAI") }), title,
            h('span', { class: 'sx-label', text: sxT("dRwX-Fl5_dJFJI") }), cardButton, cardHost,
            h('span', { class: 'sx-label', text: sxT("rQ54Nw") }), tagHost,
            note, save,
            remove,
            inUse ? h('p', { class: 'sx-note sx-lib-del-note', text: sxT("j8uSc_89cHoCqcfL6rgslNUWm2ShDTxwlTpNS7cI1cKVa2kG") }) : null,
            onNative ? h('span', { class: 'sx-label', text: sxT("dFej6iXkKC2Qwy") }) : null,
            onNative ? nativeRow(close, onNative) : null,
        ];
    });
}
function nativeRow(close, onNative) {
    const button = h('button', { type: 'button', class: 'sx-btn sx-help-card sx-help-wide sx-lib-native' }, icon('adjust', 20), h('span', { class: 'sx-help-text' }, h('b', { text: sxT("ifNdZPwnTsh9XDOs4ya") }), h('small', { text: sxT("DziAl1vjq-Ps_heI03BiS5OVSMd2NNmiwvk2oRze") })), icon('right', 18));
    button.addEventListener('click', () => { close(); onNative(); });
    return button;
}
function slimCard(card, description) {
    const sub = card.querySelector('small');
    countTokens(description).then(count => {
        if (sub)
            sub.textContent = count === null
                ? (sxT("s5vDvgla") + String(formatCount(description.trim().length)) + sxT("0HlflcTiotsmzJ8zlwrRzGi-nVZF4S2Kbp1qucjd")) : (sxT("HYfi8FRQwe4") + String(formatCount(count)) + sxT("ingKfzBepbmnCHgyhhUsUYHkTXQaQCq4NVNOlmhKjzk"));
    });
    return card;
}
