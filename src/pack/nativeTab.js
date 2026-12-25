import { sxT } from "../textTable.js?v=0.60.0";
import { e as listPersonas, a0 as seenOf, k as currentPersonaId, a1 as branchTitles, a2 as whenText, a3 as cardNow, a4 as chatList, a5 as parseStamp, y as stripExt, p as personaById, a6 as rememberMany, a7 as setBranchNames, q as chatNow, a8 as switchPersona, M as h, a9 as personaAvatarUrl, Q as icon, aa as pageOpen } from "./idle.js?v=0.60.0";
import { r as requestHeaders, g as getContext, J as lastSpeaker, c as loadScriptModule, t as toast } from "./boot.js?v=0.60.0";
import { P as setAutoLock, Q as autoLockOn } from "./chat.js?v=0.60.0";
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
async function branchRows(card, files) {
    const personas = new Map(listPersonas().map(persona => [persona.id, persona]));
    const facts = { current: card.chat, liveLock: getContext()?.chatMetadata?.persona, using: await currentPersonaId(), seen: seenOf(card.avatar), exists: id => personas.has(id) };
    const now = Date.now();
    const titles = branchTitles(files.map(file => file.name));
    const rows = files.map(file => {
        const persona = personas.get(resolvePersona(file, facts));
        return {
            name: file.name, title: titles.get(file.name), last: file.last, when: whenText(file.last, now), current: file.name === card.chat,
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
        .map(file => ({ name: stripExt(file?.file_name), last: parseStamp(file?.last_mes), lock: file?.chat_metadata?.persona }))
        .filter(file => file.name);
    const names = files.map(file => file.name);
    if (card.chat && !names.includes(card.chat))
        files.push({ name: card.chat, last: NaN, lock: undefined });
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
    const tried = new Set();
    box.addEventListener('change', () => {
        if (!setAutoLock(box.checked))
            toast('warning', sxT("0niATSj8HjNd_1TXVnZ_xYX8MX-zB8MLgKGJ8pOOq9xfDV3tTgsQvyD0tbhKessrmKw"));
        box.checked = autoLockOn();
    });
    function row(item) {
        const face = item.persona
            ? h('img', { class: 'sx-native-branch-face', src: personaAvatarUrl(item.persona.id), alt: '', loading: 'lazy', decoding: 'async' })
            : h('span', { class: 'sx-native-branch-face sx-native-branch-noface', text: sxT("PF7"), attrs: { 'aria-hidden': 'true' } });
        const who = item.persona ? [item.persona.name, item.persona.title].filter(Boolean).join(' · ') : (tried.has(item.name) ? sxT("JD4G5YzCsP5LI1WzlMMnYj7f") : sxT("sozEV7vUcBAQTRHI8C09Ltq0dU4"));
        const text = h('span', { class: 'sx-native-branch-text' }, h('span', { class: 'sx-native-branch-name' }, h('b', { text: item.title }), item.current ? h('span', { class: 'sx-native-tag', text: sxT("yFiIZREa") }) : null), h('small', { text: who }));
        const when = item.when ? h('small', { class: 'sx-native-branch-when', text: item.when }) : null;
        if (item.current)
            return h('div', { class: 'sx-native-branch sx-native-branch-now', attrs: { 'aria-current': 'true' } }, face, text, when);
        const button = h('button', { type: 'button', class: 'sx-native-branch', attrs: { 'aria-label': (sxT("1leWdjrxhn4") + String(item.title) + sxT("PFu9Hw") + String(who) + String(item.when ? (sxT("X67") + String(item.when)) : '')) } }, face, text, when, icon('right', 16));
        button.addEventListener('click', async () => {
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
        });
        return button;
    }
    function paint() {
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
        list.replaceChildren(...rows.map(row));
    }
    const keyNow = () => { const card = cardNow(); return card ? `${card.avatar}|${card.chat}` : ''; };
    async function load() {
        const key = keyNow();
        const mine = loadBranches();
        loading = mine;
        if (dataKey !== key) {
            data = null;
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
