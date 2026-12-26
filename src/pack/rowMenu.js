import { sxT } from "../textTable.js?v=0.66.0";
import { P as h, T as icon, a6 as personaAvatarUrl, ak as personaAvatarUrl$1, a3 as refreshPersonaList, e as errorText, aq as resolveGroup, ap as readFacts, au as tagsOf, aI as tagSizes, x as listPersonas, aJ as TAGS_EACH, aK as TAG_MAX, aL as cleanTag, a1 as setPersonaTitle, a9 as assignGroup, aM as setTags, aN as deletePersona, z as forgetPersona, az as isLongPersona, V as formatCount } from "./idle.js?v=0.66.0";
import { o as openSheet } from "./panel.js?v=0.66.0";
import { t as tapTwice } from "./helper.js?v=0.66.0";
import { _ as countTokens } from "./boot.js?v=0.66.0";
import { l as listCharacters, n as currentCardAvatar, bf as linkOf, bg as setLink } from "./chat.js?v=0.66.0";
import { c as cardPicker } from "./cardPicker.js?v=0.66.0";
import { H as HELPERS } from "./ball.js?v=0.66.0";
import { s as switchRow } from "./parts.js?v=0.66.0";
const withStamp = (url, stamp) => (stamp ? `${url}${url.includes('?') ? '&' : '?'}t=${stamp}` : url);
function renderHero(persona, { onRead } = {}) {
    const name = persona.name || sxT("WEHjZbW4");
    const back = h('div', { class: 'sx-hero-bg', attrs: { 'aria-hidden': 'true' } });
    const pic = h('img', { class: 'sx-hero-pic', alt: ("" + String(name) + sxT("tCdUkte7")), decoding: 'async' });
    const input = h('input', { type: 'file', hidden: true, attrs: { accept: 'image/*', 'aria-label': sxT("vCvGBUf3Saa1tdSaGWG") } });
    const face = h('button', { type: 'button', class: 'sx-hero-face', attrs: { 'aria-label': (sxT("C8o28I") + String(name) + sxT("sUaIgmn-Hc4")) } }, pic, h('span', { class: 'sx-hero-cam', attrs: { 'aria-hidden': 'true' } }, icon('camera', 18)));
    const restore = h('button', { type: 'button', class: 'sx-hero-link', text: sxT("WWMFdeXk-ESQwy") });
    const read = onRead ? h('button', { type: 'button', class: 'sx-hero-link', text: sxT("efHISzNK"), on: { click: onRead } }) : null;
    const hint = h('p', { class: 'sx-hero-hint' });
    const status = h('p', { class: 'sx-note sx-hero-status', attrs: { role: 'status' } });
    let old = false;
    let busy = false;
    function show(stamp = 0) {
        pic.src = withStamp(personaAvatarUrl(persona.id), stamp);
        back.style.setProperty('--sx-hero-img', `url("${withStamp(personaAvatarUrl$1(persona.id), stamp)}")`);
    }
    function paintHint() {
        const dot = () => document.createTextNode(' · ');
        hint.replaceChildren(...(read ? [read, dot()] : []), document.createTextNode(sxT("2ZXmhS0K9Q5WDgNu")), ...(old ? [dot(), restore] : []));
        face.disabled = busy;
        restore.disabled = busy;
    }
    const say = (text, kind = '') => { status.textContent = text; status.dataset.kind = kind; };
    async function run(task, doing, done) {
        if (busy)
            return;
        busy = true;
        paintHint();
        say(doing);
        try {
            await task();
            show(Date.now());
            try {
                await refreshPersonaList();
            }
            catch { }
            say(done, 'ok');
        }
        catch (error) {
            say(errorText(error, sxT("8vT_m_VpW9mlEqAPlRiBL4FXqVf")), 'error');
        }
        busy = false;
        paintHint();
    }
    face.addEventListener('click', () => input.click());
    input.addEventListener('change', () => {
        const file = input.files?.[0];
        input.value = '';
        if (!file)
            return;
        run(async () => {
            const { setPersonaAvatarFile } = await import("./persona.js?v=0.66.0");
            await setPersonaAvatarFile(persona.id, file);
            old = true;
        }, sxT("7i-G8woTKHaFKPxR"), sxT("SDS8paoKDfpR9gC0Cxa5m4Cp7jz0PJoeNz5-LCpKu70sqME3Li3y-1IsAGBAgH5JB3999qI0-w9KCI"));
    });
    restore.addEventListener('click', () => run(async () => {
        const { restorePersonaAvatar } = await import("./persona.js?v=0.66.0");
        await restorePersonaAvatar(persona.id);
        old = false;
    }, sxT("7i-G8woTYYnJKVxR"), sxT("G8MZpzJubLVLI_i4d2hbY_Dl")));
    show();
    paintHint();
    import("./persona.js?v=0.66.0").then(({ hasOldAvatar }) => hasOldAvatar(persona.id)).then(has => { old = has; paintHint(); }).catch(() => { });
    return [
        back,
        h('div', { class: 'sx-hero' }, face, input, h('div', { class: 'sx-hero-text' }, h('b', { class: 'sx-hero-name', text: name }), persona.title ? h('span', { class: 'sx-hero-sub', text: persona.title }) : null, hint)),
        status,
    ];
}
const NO_CARD = sxT("sZ-DF9p945v");
function openRowMenu(persona, { inUse, onDone, api, onNative }) {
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
                input.addEventListener('keydown', event => {
                    if (event.key === 'Enter' && !event.isComposing) {
                        event.preventDefault();
                        input.blur();
                    }
                });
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
            const button = h('button', { type: 'button', class: 'sx-btn sx-help-tile', attrs: { title: sub, 'aria-description': sub } }, h('span', { class: 'sx-help-tile-icon' }, icon(name, 20)), h('b', { text }));
            if (hot)
                button.dataset.hot = '';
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
        const helpers = h('div', { class: 'sx-lib-help sx-help-tiles' }, long ? helper(slim, true) : null, HELPERS.filter(item => !long || item !== slim).map(item => helper(item)));
        return [
            ...renderHero(persona, { onRead: () => readAll(persona, note) }),
            h('span', { class: 'sx-label', text: sxT("wC4Uf4VKEBcbiI") }), helpers,
            long ? longNote(persona.description) : null,
            ...playRow(persona.id),
            h('label', { class: 'sx-label', htmlFor: 'sx-lib-title', text: sxT("rYpLAI") }), title,
            h('span', { class: 'sx-label', text: sxT("dRwX-Fl5_dJFJI") }), cardButton, cardHost,
            h('span', { class: 'sx-label', text: sxT("rQ54Nw") }), tagHost,
            note, save,
            h('button', { type: 'button', class: 'sx-lib-pack', text: sxT("QiYrJhu2NpYnUp0o"), on: { click: () => pack(persona, note) } }),
            remove,
            inUse ? h('p', { class: 'sx-note sx-lib-del-note', text: sxT("j8uSc_89cHoCqcfL6rgslNUWm2ShDTxwlTpNS7cI1cKVa2kG") }) : null,
            onNative ? h('span', { class: 'sx-label', text: sxT("dFej6iXkKC2Qwy") }) : null,
            onNative ? nativeRow(close, onNative) : null,
        ];
    }, { className: 'sx-sheet-hero' });
}
function playRow(id) {
    const link = linkOf(id);
    if (!link)
        return [];
    return [switchRow((sxT("6SJGuB6ghn4") + String(link.name) + sxT("pldV0gcSj5c6JI")), link.hide, hide => setLink(id, { ...link, hide })),
        h('p', { class: 'sx-note sx-play-note', text: (sxT("L_zfx9Z3NqSFUvFBwkUvFbF3I70M_4") + String(link.book) + sxT("3SghYZp4M1eUS8BIbPV0a8cjfCmMfX0IFoKBgFxQdxwb5IvTyhhGViWKc2nOgy3wFgmD9Z3IVZ10FUWjaUV6sNDJjaJLIw")) })];
}
async function readAll(persona, note) {
    try {
        (await import("./readSheet.js?v=0.66.0")).openSearchRead(persona.id);
    }
    catch (error) {
        note.textContent = errorText(error);
    }
}
async function pack(persona, note) {
    try {
        (await import("./packSheet.js?v=0.66.0")).openPackSheet(persona);
    }
    catch (error) {
        note.textContent = errorText(error);
    }
}
function nativeRow(close, onNative) {
    const button = h('button', { type: 'button', class: 'sx-btn sx-help-card sx-help-wide sx-lib-native' }, icon('adjust', 20), h('span', { class: 'sx-help-text' }, h('b', { text: sxT("ifNdZPwnTsh9XDOs4ya") }), h('small', { text: sxT("DziAl1vjq-Ps_heI03BiS5OVSMd2NNmiwvk2oRze") })), icon('right', 18));
    button.addEventListener('click', () => { close(); onNative(); });
    return button;
}
function longNote(description) {
    const note = h('p', { class: 'sx-note sx-help-long', text: (sxT("s5vDvgla") + String(formatCount(description.trim().length)) + sxT("KT1FLY2K0eoJbhB7kQ_oAQP3FYMoGblMK82m1F1a15yL3xwxsJjeg_TGsWLYA4")) });
    countTokens(description).then(count => {
        if (count !== null)
            note.textContent = (sxT("HYfi8FRQwe4") + String(formatCount(count)) + sxT("dv1uPRJxCpBRM0v4w4KJpmmwn9tFUZvjlYD0eQCWBOMVFNybpZTuJoq1yPID7bUi"));
    });
    return note;
}
export { openRowMenu };
