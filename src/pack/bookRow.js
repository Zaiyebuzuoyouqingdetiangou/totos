import { sxT } from "../textTable.js?v=0.68.0";
import { w as worldBookNames, o as readWorldBook, at as reloadBookPage, L as h, O as icon } from "./idle.js?v=0.68.0";
import { splitGreeting } from "./charTarget.js?v=0.68.0";
import { planWrite } from "./split.js?v=0.68.0";
import { bC as SECTION_FIELDS, aq as freeBookName, a8 as writeMarkedEntries, P as MARK, d as currentCharacter, c as characterBookNames } from "./chat.js?v=0.68.0";
import { w as writeIntoBook } from "./write.js?v=0.68.0";
import { r as requestHeaders, g as getContext } from "./boot.js?v=0.68.0";
import { o as sectionKeys, n as speakerNames } from "./ball.js?v=0.68.0";
async function createCard({ name, description, firstMes = '', world = '' }) {
    const form = new FormData();
    const fields = {
        ch_name: name, description, first_mes: firstMes, personality: '', scenario: '', mes_example: '',
        creator_notes: '', system_prompt: '', post_history_instructions: '', tags: '', creator: '', character_version: '',
        talkativeness: '0.5', fav: 'false', world, depth_prompt_prompt: '', depth_prompt_depth: '4', depth_prompt_role: 'system', extensions: '{}',
    };
    for (const [key, value] of Object.entries(fields))
        form.append(key, value);
    const headers = { ...requestHeaders() };
    delete headers['Content-Type'];
    let response;
    try {
        response = await fetch('/api/characters/create', { method: 'POST', headers, body: form, cache: 'no-cache' });
    }
    catch {
        throw new Error(sxT("VSCBLwdhcA67ulcJ1IHKHrOht6MPkTTpnyHI2oNRf3xPA8cyd8v"));
    }
    if (!response.ok)
        throw new Error(sxT("Lr80UiRRe2weE3WEIqRA6RqJnrE__H4YRaKEcMilTSGTm4"));
    const avatar = (await response.text()).trim();
    try {
        await getContext()?.getCharacters?.();
    }
    catch { }
    return avatar;
}
const toItem = section => ({ title: section.title, keys: section.keys, content: (sxT("0hL8qFK3r5syGAc2_sAodcPR0w-Dx6jB8cZQqbmb") + String(section.title) + sxT("4FumaI") + String(section.body)), fields: { ...SECTION_FIELDS } });
function planCard(output) {
    const { body, greeting } = splitGreeting(output);
    const plan = planWrite(body);
    return { ...plan, greeting, canSplit: plan.core.length > 0 && plan.rest.length > 0 };
}
async function saveAsCard({ output, name, mode }) {
    const cardName = String(name || '').trim().slice(0, 60);
    if (!cardName)
        throw new Error(sxT("BnrJJD2-9Z5-yrXK"));
    const plan = planCard(output);
    if (!plan.fullText)
        throw new Error(sxT("8GCfjiJujawNH3i-UoceBdDl"));
    const split = mode === 'split' && plan.canSplit;
    let book = '';
    if (split) {
        book = freeBookName(cardName, plan.verse);
        await writeIntoBook(book, () => writeMarkedEntries(book, MARK, plan.rest.map(toItem)));
    }
    try {
        await createCard({ name: cardName, description: split ? plan.coreText : plan.fullText, firstMes: plan.greeting, world: book });
    }
    catch (error) {
        if (book)
            throw new Error(("" + String(error?.message || sxT("ZjW4BobuACXykApKEbHZO4")) + sxT("4Y-GgqRkhn4") + String(book) + sxT("HKxjgRMf4N9HhULnE5OIKXHeLK4RasYd398oMyKR0GVzfttOSlMey27VVW9lXYe9vxwoxbMAZZY8Uo4gxHf")));
        throw error;
    }
    return split ? (sxT("2IpyY-f8KJGo_Zdu8aG") + String(cardName) + sxT("plf57mgSI58fzw") + String(plan.rest.length) + sxT("srBeEUvF4bmfXY2X8aG") + String(book) + sxT("HQj7Nrc9")) : (sxT("2IpyY-f8KJGo_Zdu8aG") + String(cardName) + sxT("PFuU8I"));
}
const CHAR_MARK = sxT("NszpYOvvGqB2UNRAc7G");
const AND_ANY = 0;
const ORIGIN_TEXT = Object.freeze({ [sxT("BftqhWg33fKeuy")]: sxT("hGS5SJi7ZWS8jzbOcDzE4I"), [sxT("SFniES5fFmrDzpikT1w")]: sxT("hGS5SJi7ZWS8j7TpOLnE4I"), [sxT("CFvqYXG7MaRDzpikT1w")]: sxT("k6yTBSPSA9eKqmTLSwy") });
const cleanCharName = value => String(value || '').split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim().slice(0, 40);
async function listBooks() {
    const all = worldBookNames();
    const character = await currentCharacter();
    const mine = character ? (await characterBookNames(character)).filter(item => all.includes(item.name)) : [];
    const taken = new Set(mine.map(item => item.name));
    return [...mine.map(item => ({ name: item.name, where: ORIGIN_TEXT[item.origin] || '' })), ...all.filter(name => !taken.has(name)).map(name => ({ name, where: '' }))];
}
const ownedBy = (title, who) => title === who || (title.startsWith(("" + String(who) + sxT("T67"))) && title.endsWith(sxT("Tz7")));
async function namesInBook(bookName) {
    const entries = await readWorldBook(bookName);
    const names = new Set();
    for (const entry of entries || []) {
        if (entry.title.startsWith(CHAR_MARK))
            names.add(entry.title.slice(CHAR_MARK.length).replace(new RegExp(sxT("2KO_fRCzBAbhTG5JlgJigfdg"), ""), ''));
    }
    return names;
}
const refreshBookPage = reloadBookPage;
const named = (text, who) => String(text || '').replace(/\{\{char\}\}/gi, who);
const block = (who, section) => (sxT("zcLPSbkDCn4") + String(who) + " \u00B7 " + String(section.title) + sxT("4FumaI") + String(named(section.body, who)));
function bookItems({ output, name, mode, when, skip = [] }) {
    const plan = planCard(output);
    const who = cleanCharName(name);
    if (!who || !plan.fullText)
        return [];
    const always = when === 'always';
    const split = mode === 'split' && plan.canSplit;
    const sections = [...plan.core, ...plan.rest];
    const mainText = sections.length ? (split ? plan.core : sections).map(section => block(who, section)).join('\n\n') : named(plan.fullText, who);
    const main = { title: who, keys: [who], content: mainText, fields: { ...SECTION_FIELDS, constant: always } };
    if (!split)
        return [main];
    return [main, ...plan.rest.map(section => {
            const topics = sectionKeys(section.title, section.body, { skip: [...skip, who] });
            return {
                title: ("" + String(who) + sxT("T67") + String(section.title) + sxT("Tz7")),
                keys: always ? topics : [who],
                content: block(who, section),
                fields: { ...SECTION_FIELDS, constant: false, ...(always ? {} : { keysecondary: topics, selectiveLogic: AND_ANY }) },
            };
        })];
}
async function saveIntoBook({ output, name, book, mode, when }) {
    const who = cleanCharName(name);
    if (!who)
        throw new Error(sxT("BnrJJD2-5ZWj1jXK"));
    const bookName = String(book || '').trim();
    if (!bookName)
        throw new Error(sxT("68XZNmOXfv--2aRiIVhZO4"));
    if (!worldBookNames().includes(bookName))
        throw new Error((sxT("4Y-GgqRkhn4") + String(bookName) + sxT("xiDICc70kaUtwroIeuL9-eUDHWqH3CmcOw8A04")));
    const items = bookItems({ output, name: who, mode, when, skip: speakerNames() });
    if (!items.length)
        throw new Error(sxT("8GCfjiJujawNH3i-UoceBdDl"));
    await writeMarkedEntries(bookName, CHAR_MARK, items, { keepOthers: true, drop: title => ownedBy(title, who) });
    refreshBookPage(bookName);
    const count = items.length > 1 ? (sxT("_CwcZUuVFZY4c55KWeVkOVzgtaf") + String(items.length - 1) + sxT("v_cczw")) : sxT("9YDGdxo1");
    return (sxT("a_4TDjg9") + String(who) + sxT("zLBKtXXj4bmfXY2X8aG") + String(bookName) + sxT("PFu9Hw") + String(count) + sxT("4Kk") + String(planCard(output).greeting ? sxT("B4yoQn8vFgEnPGNLhmG") : ''));
}
const FIRST = 12;
function bookPicker({ books, selected = '', onChange }) {
    let chosen = selected;
    let query = '';
    let all = books.length <= FIRST;
    const search = h('input', { type: 'search', maxLength: 40, placeholder: sxT("VE5dEjW4"), attrs: { 'aria-label': sxT("VE5dEjW4") } });
    const list = h('div', { class: 'sx-lib-chips sx-card-picks', attrs: { role: 'group', 'aria-label': sxT("F5A71XBi") } });
    function paint() {
        const hit = query ? books.filter(book => book.name.toLowerCase().includes(query)) : books;
        const shown = all || query ? hit : hit.filter((book, index) => index < FIRST || book.name === chosen);
        const chips = shown.map(book => {
            const chip = h('button', { type: 'button', class: 'sx-lib-chip', attrs: { 'aria-pressed': String(book.name === chosen), title: book.name } }, book.name, book.where ? h('small', { text: book.where.startsWith(sxT("1VeBn1oDo59")) ? sxT("vCwJGgaHU_TQwy") : sxT("1Ve7FRE3pF8") }) : null);
            chip.addEventListener('click', () => { chosen = book.name; paint(); onChange(book.name); });
            return chip;
        });
        if (!shown.length)
            chips.push(h('p', { class: 'sx-note', text: sxT("6b6k1SXj9wqOsb9jSh4z36LyfHlQBgLo") }));
        if (shown.length < hit.length) {
            const more = h('button', { type: 'button', class: 'sx-lib-chip sx-card-more', text: (sxT("2uKINlla") + String(hit.length) + sxT("v_uozw")) });
            more.addEventListener('click', () => { all = true; paint(); });
            chips.push(more);
        }
        list.replaceChildren(...chips);
    }
    search.addEventListener('input', () => { query = search.value.trim().toLowerCase(); paint(); });
    paint();
    return { node: h('div', { class: 'sx-card-picker' }, books.length > 8 ? h('label', { class: 'sx-lib-search' }, icon('search', 18), search) : null, list) };
}
function bookRow({ onChange }) {
    let books = null;
    let book = '';
    let known = new Set();
    const name = h('b', { text: sxT("LnCZ-lT--n07DgxR") });
    const where = h('small', { hidden: true });
    const button = h('button', { type: 'button', class: 'sx-own-pick sx-book-pick', attrs: { 'aria-expanded': 'false', 'aria-label': sxT("4RUcW2g33fKeuy") } }, icon('book', 20), h('span', null, name, where), icon('down', 18));
    const host = h('div', { hidden: true });
    const show = open => { host.hidden = !open; button.setAttribute('aria-expanded', String(open)); };
    function paint() {
        const item = books?.find(entry => entry.name === book);
        name.textContent = item ? item.name : books?.length ? sxT("ujX4u7espNNdkxoA") : books ? sxT("9leMNkLCSQl106d_8MIcrQgn") : sxT("LnCZ-lT--n07DgxR");
        where.textContent = item?.where || '';
        where.hidden = !item?.where;
    }
    async function pick(value) {
        book = value;
        known = new Set();
        paint();
        onChange();
        const names = await namesInBook(value).catch(() => new Set());
        if (book !== value)
            return;
        known = names;
        onChange();
    }
    button.addEventListener('click', () => {
        if (!books?.length)
            return;
        if (!host.firstChild)
            host.append(bookPicker({ books, selected: book, onChange: value => { show(false); pick(value); } }).node);
        show(host.hidden);
    });
    listBooks().catch(() => []).then(list => {
        books = list;
        const mine = list.find(item => item.where);
        if (mine)
            pick(mine.name);
        else {
            paint();
            if (list.length)
                button.click();
        }
    });
    return {
        nodes: [button, host],
        get book() { return book; },
        get known() { return known; },
        get loaded() { return !!books; },
        get empty() { return !!books && !books.length; },
        open() {
            if (books?.length && host.hidden)
                button.click();
        },
    };
}
export { CHAR_MARK as C, saveIntoBook as a, bookRow as b, cleanCharName as c, ownedBy as o, planCard as p, refreshBookPage as r, saveAsCard as s };
