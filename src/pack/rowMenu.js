import { sxT } from "../textTable.js?v=0.81.0";
import { L as h, a2 as resolveGroup, a5 as readFacts, O as icon, ar as tagsOf, aH as tagSizes, u as listPersonas, aI as TAGS_EACH, aJ as TAG_MAX, aK as cleanTag, $ as setPersonaTitle, aa as assignGroup, aL as setTags, a1 as refreshPersonaList, e as errorText, a7 as personaAvatarUrl, a3 as personaAvatarUrl$1, aM as deletePersona, x as forgetPersona, aw as isLongPersona, V as formatCount } from "./idle.js?v=0.81.0";
import { o as openSheet, t as tapTwice } from "./panel.js?v=0.81.0";
import { P as rabbitFace, ac as countTokens } from "./boot.js?v=0.81.0";
import { Z as listCharacters, b as currentCardAvatar, cb as linkOf, cc as setLink } from "./chat.js?v=0.81.0";
import { c as cardPicker } from "./cardPicker.js?v=0.81.0";
import { H as HELPERS } from "./ball.js?v=0.81.0";
import { s as switchRow } from "./parts.js?v=0.81.0";
const NO_CARD = sxT("sZ-DF9p945v");
const line = (label, ...body) => h('div', { class: 'sx-fact' }, h('span', { text: label }), ...body);
function renderFacts(persona, { say, close, onDone }) {
    const name = persona.name || sxT("WEHjZbW4");
    const title = h('input', { class: 'sx-fact-input', id: 'sx-lib-title', value: persona.title || '', maxLength: 60, placeholder: sxT("oNogSjA2YbIiREAn9TL6_icb") });
    const titleRow = h('label', { class: 'sx-fact', htmlFor: 'sx-lib-title' }, h('span', { text: sxT("rYpLAI") }), title);
    const cards = listCharacters();
    const before = resolveGroup(persona, readFacts());
    let card = before;
    const cardLabel = h('span', { text: card || NO_CARD });
    const cardButton = h('button', { type: 'button', class: 'sx-own-pick sx-fact-pick', attrs: { 'aria-expanded': 'false', 'aria-label': sxT("dRwX-Fl5_dJFJI") } }, cardLabel, icon('down', 18));
    const cardRow = line(sxT("dRwX-Fl5_dJFJI"), cardButton);
    const cardHost = h('div', { class: 'sx-fact-cards', hidden: true });
    const showCards = open => { cardHost.hidden = !open; cardButton.setAttribute('aria-expanded', String(open)); };
    cardButton.addEventListener('click', () => {
        if (!cardHost.firstChild) {
            const at = card ? cards.find(item => item.name === card)?.avatar : '';
            cardHost.append(cardPicker({
                cards, none: NO_CARD, selected: at === undefined ? [] : [at], currentAvatar: currentCardAvatar(),
                onChange([avatar]) { card = avatar ? cards.find(item => item.avatar === avatar)?.name || '' : ''; cardLabel.textContent = card || NO_CARD; showCards(false); paint(); },
            }).node);
        }
        showCards(cardHost.hidden);
    });
    const had = tagsOf(persona.id);
    const mine = new Set(had);
    const names = [...new Set([...tagSizes(listPersonas().map(item => item.id)).keys(), ...had])];
    const tagHost = h('div', { class: 'sx-fact-tags', attrs: { role: 'group', 'aria-label': sxT("rQ54Nw") } });
    const tagRow = line(sxT("rQ54Nw"), tagHost);
    const full = () => say((sxT("AJ58EcpXQWcpkqpDmhlJ64") + String(TAGS_EACH) + sxT("27fJGMMXnvQBqw")));
    let typing = null;
    function paintTags() {
        typing = null;
        const chips = names.map(tag => {
            const chip = h('button', { type: 'button', class: 'sx-fact-tag', attrs: { 'aria-pressed': String(mine.has(tag)) } }, h('span', { text: tag }));
            chip.addEventListener('click', () => {
                say('');
                if (mine.has(tag))
                    mine.delete(tag);
                else if (mine.size >= TAGS_EACH) {
                    full();
                    return;
                }
                else
                    mine.add(tag);
                chip.setAttribute('aria-pressed', String(mine.has(tag)));
                paint();
            });
            return chip;
        });
        const add = h('button', { type: 'button', class: 'sx-lib-newtag', text: sxT("kZwxZQ5BV6r2xI") });
        add.addEventListener('click', () => {
            const input = h('input', { class: 'sx-lib-taginput', maxLength: TAG_MAX, placeholder: sxT("nFlDy3W4"), attrs: { 'aria-label': sxT("yelPlRWi6nH-y4Li") } });
            typing = () => {
                typing = null;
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
                paint();
            };
            input.addEventListener('blur', () => typing?.(), { once: true });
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
    const status = h('small');
    const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' }, sxT("1eM0Tw"), status);
    let over = false;
    const changes = () => {
        const tags = names.filter(tag => mine.has(tag));
        return { tags, title: title.value.trim() !== (persona.title || ''), card: card !== before, tag: tags.length !== had.length || tags.some(tag => !had.includes(tag)) };
    };
    function paint() {
        const now = changes();
        for (const [row, on] of [[titleRow, now.title], [cardRow, now.card], [tagRow, now.tag]])
            row.dataset.new = String(on);
        const words = [now.title && sxT("rYpLAI"), now.card && sxT("dRwX-Fl5_dJFJI"), now.tag && sxT("rQ54Nw")].filter(Boolean);
        save.dataset.new = String(words.length > 0);
        status.textContent = words.length ? ("" + String(words.join(sxT("4qk"))) + sxT("_GZWACEXAAaRnrdSN1RtYHcU")) : sxT("vvooIXhvkE29Jy");
    }
    async function store() {
        typing?.();
        const now = changes();
        if (!now.title && !now.card && !now.tag)
            return false;
        if (now.title)
            await setPersonaTitle(persona.id, title.value);
        if (now.card)
            assignGroup(persona.id, card);
        if (now.tag)
            setTags(persona.id, now.tags);
        await refreshPersonaList();
        return true;
    }
    title.addEventListener('input', paint);
    save.addEventListener('click', async () => {
        save.disabled = true;
        over = true;
        try {
            const changed = await store();
            close();
            onDone(changed ? (sxT("XOk") + String(name) + sxT("pl-qfuY9IdQBqw")) : '');
        }
        catch (error) {
            over = false;
            say(errorText(error));
            save.disabled = false;
        }
    });
    async function flush() {
        if (over)
            return;
        over = true;
        try {
            if (await store())
                onDone((sxT("XOk") + String(name) + sxT("1FfCjkSTFP2IeqDgYTjJY_Dl")));
        }
        catch (error) {
            onDone((sxT("XOk") + String(name) + sxT("vBPYVGBTszn8SjKmZVhMWy") + String(errorText(error))));
        }
    }
    paintTags();
    paint();
    return { rows: [titleRow, cardRow, cardHost, tagRow], save, flush, drop() { over = true; } };
}
const withStamp = (url, stamp) => (stamp ? `${url}${url.includes('?') ? '&' : '?'}t=${stamp}` : url);
function renderHero(persona, { onRead } = {}) {
    const name = persona.name || sxT("WEHjZbW4");
    const back = h('div', { class: 'sx-hero-bg', attrs: { 'aria-hidden': 'true' } });
    const pic = h('img', { class: 'sx-hero-pic', alt: ("" + String(name) + sxT("tCdUkte7")), decoding: 'async' });
    const input = h('input', { type: 'file', hidden: true, attrs: { accept: 'image/*', 'aria-label': sxT("vCvGBUf3Saa1tdSaGWG") } });
    const face = h('button', { type: 'button', class: 'sx-hero-face', attrs: { 'aria-label': (sxT("C8o28I") + String(name) + sxT("sUaIgmn-Hc4")) } }, pic, h('span', { class: 'sx-hero-cam' }, icon('camera', 14), sxT("yESQEVLY")));
    const restore = h('button', { type: 'button', class: 'sx-hero-link', text: sxT("WWMFdeXk-ESQwy"), hidden: true });
    const read = onRead ? h('button', { type: 'button', class: 'sx-hero-link', text: sxT("efHISzNK"), on: { click: onRead } }) : null;
    const status = h('p', { class: 'sx-note sx-hero-status', attrs: { role: 'status' } });
    let old = false;
    let busy = false;
    function show(stamp = 0) {
        pic.src = withStamp(personaAvatarUrl(persona.id), stamp);
        back.style.setProperty('--sx-hero-img', `url("${withStamp(personaAvatarUrl$1(persona.id), stamp)}")`);
    }
    function paintButtons() {
        restore.hidden = !old;
        face.disabled = busy;
        restore.disabled = busy;
    }
    const say = (text, kind = '') => { status.textContent = text; status.dataset.kind = kind; };
    async function run(task, doing, done) {
        if (busy)
            return;
        busy = true;
        paintButtons();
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
        paintButtons();
    }
    face.addEventListener('click', () => input.click());
    input.addEventListener('change', () => {
        const file = input.files?.[0];
        input.value = '';
        if (!file)
            return;
        run(async () => {
            const { setPersonaAvatarFile } = await import("./persona.js?v=0.81.0");
            await setPersonaAvatarFile(persona.id, file);
            old = true;
        }, sxT("7i-G8woTKHaFKPxR"), sxT("SDS8paoKDfpR9gC0Cxa5m4Cp7jz0PJoeNz5-LCpKu70sqME3Li3y-1IsAGBAgH5JB3999qI0-w9KCI"));
    });
    restore.addEventListener('click', () => run(async () => {
        const { restorePersonaAvatar } = await import("./persona.js?v=0.81.0");
        await restorePersonaAvatar(persona.id);
        old = false;
    }, sxT("7i-G8woTYYnJKVxR"), sxT("G8MZpzJubLVLI_i4d2hbY_Dl")));
    show();
    paintButtons();
    import("./persona.js?v=0.81.0").then(({ hasOldAvatar }) => hasOldAvatar(persona.id)).then(has => { old = has; paintButtons(); }).catch(() => { });
    return [
        back,
        h('div', { class: 'sx-hero' }, face, input, h('div', { class: 'sx-hero-text' }, h('b', { class: 'sx-hero-name', text: name }), persona.title ? h('span', { class: 'sx-hero-sub', text: persona.title }) : null, h('div', { class: 'sx-hero-links' }, read, restore))),
        status,
    ];
}
function openRowMenu(persona, { inUse, onDone, api, onNative }) {
    const name = persona.name || sxT("WEHjZbW4");
    let facts = null;
    openSheet(name, close => {
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const say = text => { note.textContent = text; };
        facts = renderFacts(persona, { say, close, onDone });
        const remove = h('button', { type: 'button', class: 'sx-lib-del', text: inUse ? sxT("GfcmpU5TW9DTPtZ8G6AX6zuGtO9") : sxT("anN9GYEdDNt8DdKN"), disabled: inUse });
        remove.addEventListener('click', async () => {
            if (!tapTwice(remove, sxT("xHeCy93X7LruTdejvxR1vkfK")))
                return;
            remove.disabled = true;
            try {
                await deletePersona(persona.id);
                facts.drop();
                forgetPersona(persona.id);
                await refreshPersonaList();
                close();
                onDone((sxT("pNW7dKeIhn4") + String(name) + sxT("PFuU8I")));
            }
            catch (error) {
                say(errorText(error));
                remove.disabled = false;
            }
        });
        const long = isLongPersona(persona);
        const helper = ({ title: text, icon: mark, sub, go, load }) => {
            const button = h('button', { type: 'button', class: 'sx-btn sx-help-tile' }, go ? null : h('span', { class: 'sx-help-mark' }, icon(mark, 22)), h('span', { class: 'sx-help-words' }, h('b', { text }), h('small', { text: sub })));
            button.addEventListener('click', async () => {
                button.disabled = true;
                try {
                    const open = await load();
                    close();
                    open(persona, { onDone, api });
                }
                catch (error) {
                    say(errorText(error));
                    button.disabled = false;
                }
            });
            return button;
        };
        const slim = HELPERS.find(item => item.title === sxT("zJ7bV4"));
        const doing = HELPERS.filter(item => !item.go);
        const asks = (long ? [slim, ...doing.filter(item => item !== slim)] : doing).map(helper);
        if (long)
            asks[0].dataset.hot = '';
        const packing = h('button', { type: 'button', class: 'sx-btn sx-help-tile', on: { click: () => pack(persona, note) } }, h('span', { class: 'sx-help-words' }, h('b', { text: sxT("QiYrJhu2NpYnUp0o") }), h('small', { text: sxT("Nn-wbsi-DNt3UioA") })));
        return [
            ...renderHero(persona, { onRead: () => readAll(persona, note) }),
            h('h4', { class: 'sx-row-head' }, rabbitFace(24), sxT("wC4Uf4VKEBcbiI")),
            h('div', { class: 'sx-lib-help sx-help-do' }, asks),
            long ? longNote(persona.description) : null,
            h('div', { class: 'sx-row-go' }, h('h4', { class: 'sx-row-head', text: sxT("Nt4cd3b9J-9") }), remove),
            h('div', { class: 'sx-lib-help sx-help-go' }, HELPERS.filter(item => item.go).map(helper), packing),
            h('div', { class: 'sx-facts' }, ...playRow(persona.id), ...facts.rows, onNative ? nativeRow(close, onNative) : null),
            h('div', { class: 'sx-row-save' }, note, facts.save),
        ];
    }, { className: 'sx-sheet-hero', onClose: () => facts?.flush() });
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
        (await import("./readSheet.js?v=0.81.0")).openSearchRead(persona.id);
    }
    catch (error) {
        note.textContent = errorText(error);
    }
}
async function pack(persona, note) {
    try {
        (await import("./packSheet.js?v=0.81.0")).openPackSheet(persona);
    }
    catch (error) {
        note.textContent = errorText(error);
    }
}
function nativeRow(close, onNative) {
    const button = h('button', { type: 'button', class: 'sx-fact sx-lib-native' }, h('b', { text: sxT("ifNdZPwnTsh9XDOs4ya") }), h('small', { text: sxT("vQM7SaaEnCgmmyacePulTy") }), icon('right', 16));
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
