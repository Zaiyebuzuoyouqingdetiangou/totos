import { sxT } from "../textTable.js?v=0.68.0";
import { u as listPersonas, ac as seenOf, y as currentPersonaId, ad as labelsOf, ae as branchTitles, af as hasName, ag as whenText, ah as cardNow, H as chatList, ai as parseStamp, F as stripExt, z as personaById, aj as rememberMany, ak as setBranchNames, B as chatNow, ab as switchPersona, L as h, a3 as personaAvatarUrl, O as icon, al as LABEL_MAX, am as pageOpen, an as setLabel } from "./idle.js?v=0.68.0";
import { r as requestHeaders, g as getContext, a9 as lastSpeaker, c as loadScriptModule, t as toast } from "./boot.js?v=0.68.0";
import { az as setAutoLock, aA as autoLockOn } from "./chat.js?v=0.68.0";
const MAX = 90;
const THINKING = /^[\s\S]*<\/(?:think|thinking|reasoning)\s*>/i;
const BLOCKS = new RegExp(sxT("3gjfjcVmgNlTz_zdJSwKTUpcoJ4_eZZq9gq1kS371UiOeGNTjpoErDlnoLJ3HemERbK2-D9yqq8kpuAHR8JXwqI7LNdCxL3oH5GmaLf98He60oFvgMFAZl3gdJjwiRNiJgQdlEJllRuivmR--w9KKKXB8v6DaAUtSPEw0bLNxM7YD1_LO8PlN8YjhgaOrg36t4eSd8tTokq6hOMXMHKFAQYkiwKXBVUk9C5NMeBeYBGqoToK0iUTwy_55OwZwpOQTiePGwSPWtvyOTPnDB9QZqqzMyIzgPULnxTbY3C9idhPEXsSyq4nUL_QbnlujVAeeWA2i5p854Gc5lNbOiKtKJiBrcI4O16XRdChWVuxI8zCd_-IwiedPAUfoF6SkV8nBirh13jOmsc_Rotl4aSklhQYfpsoZot9rAVT5lLvaDglWhC6DysHCA5pBdGniKvBJaAb1GNVnSlQDUAjzrhS2Hc0nOs0EPwnQUSlkQSrRT2DURU40EXnwWi-eUqmgRmPTmVW4Usi4MW82QbG5iOLqjJsrLb4kxvPVfeuJxrKVBkJHJ9lpWscl--bzYVuop9Mm54"), "gi");
const FENCES = /```[\s\S]*?(?:```|$)/g;
const COMMENTS = /<!--[\s\S]*?(?:-->|$)/g;
const TAGS = /<\/?[^\s<>/][^<>]{0,60}>/g;
const EMPTY = /^\[The (?:chat|message) is empty\]$/;
const clean = text => globalThis.SuxiangReferences.cleanGreeting(text).replace(TAGS, '');
const bare = line => line.replace(/^[\s#>*\-–—=~·•]+/, '').replace(/[*_`~]+/g, '').replace(/\s+/g, ' ').trim();
const CJK = '[\\u2014\\u2026\\u3000-\\u9fff\\uff00-\\uffef]';
const GAP = new RegExp(`(${CJK}) +(?=${CJK})`, 'g');
const letters = line => (line.match(/[\p{L}\p{N}]/gu) || []).length;
const linesOf = text => clean(text).split('\n').map(bare).filter(line => letters(line) > 0);
const prose = line => letters(line) >= 6 && new RegExp(sxT("wJFsXUamhXyULDcZ9YBfUJNop6LavH70ZSv"), "").test(line);
function lastLine(text, charName = '') {
    const raw = String(text ?? '').trim();
    if (!raw || EMPTY.test(raw))
        return '';
    let lines = linesOf(raw.replace(THINKING, '').replace(COMMENTS, '').replace(FENCES, '').replace(BLOCKS, ''));
    if (!lines.length)
        lines = linesOf(raw);
    const from = Math.max(0, lines.findIndex(prose));
    const joined = globalThis.SuxiangReferences.readableGreeting(lines.slice(from, from + 4).join(' '), charName).replace(GAP, '$1');
    return joined.length > MAX ? `${joined.slice(0, MAX)}…` : joined;
}
function resolvePersona(branch, facts) {
    const ok = id => (typeof id === 'string' && id && facts.exists(id) ? id : '');
    if (branch.name === facts.current)
        return ok(facts.liveLock) || ok(facts.using);
    return ok(branch.lock) || ok(facts.seen?.[branch.name]);
}
async function post(url, body) {
    const response = await fetch(url, { method: 'POST', headers: requestHeaders(), cache: 'no-cache', body: JSON.stringify(body) });
    if (!response.ok)
        throw new Error((sxT("QwueGs1o6OiTs-tqYWBuMbDw1jSgzy") + String(response.status) + sxT("sRWU8I")));
    return response.json();
}
function liveOf(card) {
    const chat = getContext()?.chat;
    if (!Array.isArray(chat) || !chat.length)
        return null;
    const last = chat.findLast?.(message => message && !message.is_system) || chat[chat.length - 1];
    return { line: lastLine(last?.mes, card.name), count: chat.length };
}
async function branchRows(card, files) {
    const personas = new Map(listPersonas().map(persona => [persona.id, persona]));
    const facts = { current: card.chat, liveLock: getContext()?.chatMetadata?.persona, using: await currentPersonaId(), seen: seenOf(card.avatar), exists: id => personas.has(id) };
    const now = Date.now();
    const labels = labelsOf(card.avatar);
    const titles = branchTitles(files.map(file => file.name), labels);
    const live = card.chat ? liveOf(card) : null;
    const rows = files.map(file => {
        const persona = personas.get(resolvePersona(file, facts));
        const current = file.name === card.chat;
        const title = titles.get(file.name);
        const named = hasName(file.name, labels);
        return {
            name: file.name, title, named, made: named ? '' : title, label: labels[file.name] || '',
            line: (current && live ? live.line : file.line) || '', count: current && live ? live.count : file.count || 0,
            last: file.last, when: whenText(file.last, now), current,
            persona: persona ? { id: persona.id, name: persona.name, title: persona.title } : null,
        };
    });
    const time = row => (Number.isFinite(row.last) ? row.last : 0);
    rows.sort((a, b) => Number(b.current) - Number(a.current) || time(b) - time(a) || a.title.localeCompare(b.title));
    return rows;
}
async function loadBranches() {
    const card = cardNow();
    if (!card)
        return null;
    const list = chatList(await post('/api/characters/chats', { avatar_url: card.avatar, metadata: true }));
    if (!list)
        throw new Error(sxT("0niATkRTMbJ_pBTCRj9_CyVYjFgGgVBWivuM81TbxQjRZCFViNIFYHU6xlfolrlwmKw"));
    const files = list
        .map(file => ({ name: stripExt(file?.file_name), last: parseStamp(file?.last_mes), lock: file?.chat_metadata?.persona, line: lastLine(file?.mes, card.name), count: Number(file?.chat_items) || 0 }))
        .filter(file => file.name);
    const names = files.map(file => file.name);
    if (card.chat && !names.includes(card.chat))
        files.push({ name: card.chat, last: NaN, lock: undefined, line: '', count: 0 });
    const exists = id => typeof id === 'string' && !!personaById(id);
    const liveLock = getContext()?.chatMetadata?.persona;
    const locked = files.filter(file => exists(file.lock)).map(file => [file.name, file.lock]);
    if (card.chat && exists(liveLock))
        locked.push([card.chat, liveLock]);
    rememberMany(card.avatar, locked);
    setBranchNames(card, names);
    return { card, files, rows: await branchRows(card, files) };
}
async function recognize(card, names, onProgress) {
    const personas = listPersonas().map(persona => ({ id: persona.id, name: persona.name }));
    const found = [];
    for (const [index, name] of names.entries()) {
        onProgress?.(index, names.length);
        try {
            const chat = await post('/api/chats/get', { ch_name: card.name, file_name: name, avatar_url: card.avatar });
            const lock = Array.isArray(chat) ? chat[0]?.chat_metadata?.persona : '';
            const id = (typeof lock === 'string' && personas.some(persona => persona.id === lock) ? lock : '') || lastSpeaker(chat, personas);
            if (id)
                found.push([name, id]);
        }
        catch { }
    }
    onProgress?.(names.length, names.length);
    rememberMany(card.avatar, found);
    return found.length;
}
function closePersonaPage() {
    const drawer = document.getElementById('persona-management-button');
    const page = drawer?.querySelector('.drawer-content');
    if (!page)
        return false;
    if (page.classList.contains('openDrawer'))
        drawer.querySelector('.drawer-toggle')?.click();
    return !page.classList.contains('openDrawer');
}
async function openBranch(row) {
    const ctx = getContext();
    if (typeof ctx?.openCharacterChat !== 'function')
        throw new Error(sxT("6Anjy3AjP3rYFhRNB-fBbxQlYolEhQF0okqJ50NIEFbPUG4-FkQ0MAaRcyarSAYL0N2mOoP0"));
    const script = await loadScriptModule();
    if (script?.is_send_press)
        throw new Error(sxT("Lr80ULn0TOreNNimZqNpjSz1w0A30U-hqL6muYDaUawTm4"));
    await ctx.openCharacterChat(row.name);
    if (chatNow() !== row.name)
        throw new Error(sxT("vGZL4P8dfk5YmhtQhamdhHQ0zIg8s50P7R2eeYy6Vm7rJCz4-yYfUy"));
    if (row.persona && !getContext()?.chatMetadata?.persona && await currentPersonaId() !== row.persona.id)
        await switchPersona(row.persona.id);
    return closePersonaPage();
}
const face = item => (item.persona
    ? h('img', { class: 'sx-native-branch-face', src: personaAvatarUrl(item.persona.id), alt: '', loading: 'lazy', decoding: 'async' })
    : h('span', { class: 'sx-native-branch-face sx-native-branch-noface', text: sxT("PF7"), attrs: { 'aria-hidden': 'true' } }));
function branchRow(item, on) {
    const head = item.named ? item.title : (item.line || item.title);
    const who = item.persona ? [item.persona.name, item.persona.title].filter(Boolean).join(' · ') : '';
    const facts = [item.made && head !== item.made ? item.made : '', item.count ? ("" + String(item.count) + sxT("v_cczw")) : sxT("uxQnjOEa")].filter(Boolean);
    const meta = [who ? h('span', { class: 'sx-native-branch-who', text: who }) : null, h('span', { class: 'sx-native-branch-facts' }, facts.flatMap((fact, index) => [index ? ' · ' : null, h('span', { text: fact })]))];
    const text = h('span', { class: 'sx-native-branch-text' }, h('span', { class: 'sx-native-branch-name' }, h('b', { text: head }), item.current ? h('span', { class: 'sx-native-tag', text: sxT("yFiIZREa") }) : null), item.named && item.line ? h('small', { class: 'sx-native-branch-line', text: item.line }) : null, h('small', { class: 'sx-native-branch-meta' }, meta));
    const said = [head, who, ...facts, item.when].filter(Boolean).join(sxT("X67"));
    const go = item.current
        ? h('div', { class: 'sx-native-branch-go' }, face(item), text)
        : h('button', { type: 'button', class: 'sx-native-branch-go', attrs: { 'aria-label': (sxT("eaUJda2-EYZzUaI_") + String(said)) } }, face(item), text);
    if (!item.current)
        go.addEventListener('click', () => on.enter(item, go));
    const pen = h('button', { type: 'button', class: 'sx-native-branch-pen', attrs: { 'aria-label': item.named ? (sxT("2n028I") + String(item.title) + sxT("sUL6MPzWzcf")) : (sxT("jMTrZaUH") + String(head)) } }, icon('pencil', 15), item.named ? null : sxT("Jse1qI"));
    const node = h('div', { class: `sx-native-branch${item.current ? ' sx-native-branch-now' : ''}`, dataset: { named: String(item.named) }, attrs: item.current ? { 'aria-current': 'true' } : null }, go, item.when ? h('small', { class: 'sx-native-branch-when', text: item.when }) : null, pen);
    pen.addEventListener('click', () => on.rename(item, node));
    return node;
}
function nameRow(item, done) {
    const input = h('input', { class: 'sx-native-branch-input', type: 'text', maxLength: LABEL_MAX, value: item.named ? item.title : '', placeholder: sxT("ZXWeYAsr5kbUQq6Cx_G"), enterKeyHint: 'done', attrs: { 'aria-label': sxT("k6yTB_mGBPiYNReXtxw") } });
    const ok = h('button', { type: 'button', class: 'sx-native-multi', text: sxT("cPC") });
    let over = false;
    const finish = value => {
        if (over)
            return;
        over = true;
        done(value);
    };
    input.addEventListener('keydown', event => {
        if (event.isComposing || event.keyCode === 229)
            return;
        if (event.key === 'Enter') {
            event.preventDefault();
            finish(input.value);
        }
        else if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            finish(null);
        }
    });
    input.addEventListener('blur', () => finish(input.value));
    ok.addEventListener('pointerdown', event => event.preventDefault());
    ok.addEventListener('click', () => finish(input.value));
    const line = item.line && !item.named ? h('small', { class: 'sx-native-branch-line', text: item.line }) : null;
    return { node: h('div', { class: 'sx-native-branch sx-native-branch-edit' }, face(item), h('span', { class: 'sx-native-branch-text' }, input, line), ok), focus: () => { input.focus({ preventScroll: true }); input.select(); } };
}
const SWITCH = sxT("KY9MksJGK05GdDKoe5fxrGV7");
function createBranchTab() {
    const box = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': SWITCH } });
    const toggle = h('label', { class: 'sx-native-switch' }, h('span', { class: 'sx-native-switch-text' }, h('b', { text: SWITCH }), h('small', { text: sxT("vf2di_Sr6J72AgTBvzDRInz62i9Nd6tnf2U") })), box, h('span', { class: 'sx-native-switch-track', attrs: { 'aria-hidden': 'true' } }));
    const hintText = h('span');
    const hintButton = h('button', { type: 'button', class: 'sx-native-multi', text: sxT("qxiQEKR7") });
    const hint = h('div', { class: 'sx-native-branch-hint', hidden: true }, hintText, hintButton);
    const list = h('div', { class: 'sx-native-branch-list', attrs: { role: 'group', 'aria-label': sxT("em5Iiwu26nH9KgD9") } });
    const message = h('p', { class: 'sx-native-branch-msg', attrs: { role: 'status' } });
    const node = h('div', { class: 'sx-native sx-native-branches', hidden: true }, toggle, hint, message, list);
    let data = null;
    let dataKey = '';
    let stale = true;
    let loading = null;
    let busy = false;
    let naming = false;
    const tried = new Set();
    box.addEventListener('change', () => {
        if (!setAutoLock(box.checked))
            toast('warning', sxT("0niATSj8HjNd_1TXVnZ_xYX8MX-zB8MLgKGJ8pOOq9xfDV3tTgsQvyD0tbhKessrmKw"));
        box.checked = autoLockOn();
    });
    async function enter(item, button) {
        if (busy)
            return;
        busy = true;
        button.setAttribute('aria-busy', 'true');
        let entered = false;
        let closed = false;
        try {
            closed = await openBranch(item);
            entered = true;
        }
        catch (error) {
            toast('warning', error?.message || sxT("gYmABp_TOoAx2wtE23VZO4"));
        }
        busy = false;
        button.removeAttribute('aria-busy');
        if (!entered)
            return;
        stale = true;
        if (!closed && !node.hidden && pageOpen(node))
            load();
    }
    function rename(item, line) {
        if (busy || naming || !data)
            return;
        naming = true;
        const card = data.card;
        const editor = nameRow(item, text => {
            naming = false;
            if (text !== null)
                setLabel(card.avatar, item.name, text);
            repaint();
        });
        line.replaceWith(editor.node);
        editor.focus();
    }
    function paint() {
        if (naming)
            return;
        box.checked = autoLockOn();
        const rows = data?.rows || [];
        const unknown = rows.filter(item => !item.persona);
        const fresh = unknown.filter(item => !tried.has(item.name));
        hint.hidden = !unknown.length;
        hintText.textContent = fresh.length ? ("" + String(unknown.length) + sxT("ki1D5dP3e6CkUX5SYKJmOpq0dU4")) : ("" + String(unknown.length) + sxT("f_Qq1e-1OLbrrY3adP08V5f07erOqCOzg5HIJHw-C3VxJMSzTzdRM4"));
        hintButton.hidden = !fresh.length;
        hintButton.disabled = false;
        message.hidden = rows.length > 0;
        message.textContent = data ? sxT("s0wrZoRuSQl106d_A-JSBBDl") : '';
        list.replaceChildren(...rows.map(item => branchRow(item, { enter, rename })));
    }
    const keyNow = () => { const card = cardNow(); return card ? `${card.avatar}|${card.chat}` : ''; };
    async function load() {
        const key = keyNow();
        const mine = loadBranches();
        loading = mine;
        if (dataKey !== key) {
            data = null;
            naming = false;
            tried.clear();
            list.replaceChildren();
            hint.hidden = true;
        }
        dataKey = key;
        stale = false;
        if (!data) {
            message.hidden = false;
            message.textContent = sxT("7Am7hM8j6u6Z2Hzz2yJwu1ptyTutS4");
        }
        try {
            const next = await mine;
            if (loading !== mine)
                return;
            data = next;
            paint();
        }
        catch (error) {
            if (loading !== mine)
                return;
            data = null;
            naming = false;
            stale = true;
            list.replaceChildren();
            hint.hidden = true;
            message.hidden = false;
            message.textContent = error?.message || sxT("8v4gBEc3l1V4QA5rX_-73IzKqVf");
        }
    }
    async function repaint() {
        const mine = data;
        if (!mine)
            return;
        const rows = await branchRows(mine.card, mine.files);
        if (data !== mine)
            return;
        mine.rows = rows;
        paint();
    }
    hintButton.addEventListener('click', async () => {
        if (busy || !data)
            return;
        busy = true;
        hintButton.disabled = true;
        const names = data.rows.filter(item => !item.persona && !tried.has(item.name)).map(item => item.name);
        try {
            await recognize(data.card, names, (done, total) => { hintText.textContent = (sxT("6JSv-FeEwe4") + String(Math.min(done + 1, total)) + " / " + String(total) + "\u2026\u2026"); });
        }
        catch { }
        for (const name of names)
            tried.add(name);
        busy = false;
        await repaint();
    });
    return {
        node,
        show(on) {
            const was = !node.hidden;
            node.hidden = !on;
            if (!on)
                return;
            box.checked = autoLockOn();
            if (busy || !pageOpen(node))
                return;
            if (stale || dataKey !== keyNow())
                load();
            else if (!was)
                repaint();
        },
        again() {
            stale = true;
        },
        remove() {
            loading = null;
            node.remove();
        },
    };
}
export { createBranchTab };
