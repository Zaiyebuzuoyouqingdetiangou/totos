import { sxT } from "../textTable.js?v=0.67.2";
import { L as h, O as icon, e as errorText } from "./idle.js?v=0.67.2";
import { t as tapTwice } from "./helper.js?v=0.67.2";
import { g as getContext } from "./boot.js?v=0.67.2";
import { cm as readKey, cn as CARD_FIELDS, co as hunks, cp as lookVersions, cq as deleteVersion, cr as NAME_MAX, cs as renameVersion, ct as useVersion, cu as forkVersion, cv as setPerChat, cw as watchVersions } from "./chat.js?v=0.67.2";
import { F as changeView } from "./ball.js?v=0.67.2";
import "./panel.js?v=0.67.2";
function titleOf(key, books) {
    const at = readKey(key);
    if (at.kind === 'f')
        return CARD_FIELDS.find(item => item.field === at.field)?.title || at.field;
    if (at.kind === 'g')
        return (sxT("reeu-Iz4we4") + String(at.index + 2));
    const title = books.find(book => book.name === at.book)?.titles?.[at.uid];
    return (sxT("JQSvwyT-mdKb3PYq") + String(title || at.book));
}
function changesView(base, parts, books, opened) {
    const keys = Object.keys(parts);
    if (keys.length === 1)
        opened.add(keys[0]);
    return h('div', { class: 'sx-cv-changes' }, keys.map(key => {
        const list = hunks(base[key] ?? '', parts[key]);
        const more = h('div', { class: 'sx-cv-hunks', hidden: !opened.has(key) }, list.map(item => changeView(item, '')[1]));
        const button = h('button', { type: 'button', class: 'sx-cv-part', attrs: { 'aria-expanded': String(opened.has(key)) } }, h('span', { text: titleOf(key, books) }), h('small', { text: ("" + String(list.length) + sxT("v_uSTy")) }), icon(opened.has(key) ? 'up' : 'down', 14));
        button.addEventListener('click', () => {
            const on = more.hidden;
            more.hidden = !on;
            if (on)
                opened.add(key);
            else
                opened.delete(key);
            button.setAttribute('aria-expanded', String(on));
            button.lastChild.replaceWith(icon(on ? 'up' : 'down', 14));
        });
        return [button, more];
    }));
}
const dayOf = time => { const date = new Date(time); return Number.isFinite(date.getTime()) && time ? ("" + String(date.getMonth() + 1) + sxT("IhD4Vgla") + String(date.getDate()) + sxT("v_6hzy")) : ''; };
function versionRoom(body) {
    body.className = 'sx-body sx-cv-body';
    let alive = true;
    let data = null;
    let loaded = false;
    let failed = '';
    let doing = null;
    let naming = '';
    let looking = false;
    const opened = new Set();
    async function load() {
        try {
            data = await lookVersions();
            failed = '';
        }
        catch (error) {
            failed = errorText(error);
        }
        loaded = true;
        if (alive)
            paint();
    }
    function act(run, mark = {}) {
        if (doing)
            return;
        doing = mark;
        failed = '';
        paint();
        run().then(() => load(), error => load().then(() => { failed = errorText(error); })).then(() => {
            doing = null;
            if (alive)
                paint();
        });
    }
    function links(item) {
        const look = h('button', { type: 'button', class: 'sx-as-link', text: looking ? sxT("t8YtVy") : sxT("uhcpa_T-sYITKbi8"), disabled: !item.count });
        look.addEventListener('click', () => { looking = !looking; paint(); });
        const name = h('button', { type: 'button', class: 'sx-as-link', text: sxT("NGN1qI") });
        name.addEventListener('click', () => { naming = item.id; paint(); body.querySelector('.sx-cv-name')?.focus(); body.querySelector('.sx-cv-name')?.select(); });
        const drop = h('button', { type: 'button', class: 'sx-as-link', text: sxT("vZaVvw") });
        drop.addEventListener('click', () => {
            if (tapTwice(drop, sxT("LLHQD7-GiuOhq6mTfRxGfqDG1nQKtKhK"))) {
                looking = false;
                act(() => deleteVersion(data.avatar, item.id));
            }
        });
        return h('div', { class: 'sx-cv-links' }, look, name, drop);
    }
    function nameField(item) {
        const input = h('input', { type: 'text', class: 'sx-field sx-cv-name', value: item.name, maxLength: NAME_MAX, attrs: { 'aria-label': sxT("em54uTSxshUWDReA"), enterkeyhint: 'done' } });
        let over = false;
        const finish = save => {
            if (over)
                return;
            over = true;
            naming = '';
            if (save)
                act(() => renameVersion(data.avatar, item.id, input.value));
            else
                paint();
        };
        input.addEventListener('keydown', event => {
            if (event.isComposing || event.keyCode === 229)
                return;
            if (event.key === 'Enter') {
                event.preventDefault();
                finish(true);
            }
            else if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                finish(false);
            }
        });
        input.addEventListener('blur', () => finish(true));
        return input;
    }
    function row(item) {
        const on = data.using === item.id;
        const going = doing?.id === item.id;
        const note = item.id ? [(sxT("0zIBEVla") + String(item.count) + sxT("v_uSTy")), dayOf(item.at)].filter(Boolean).join(' · ') : on ? sxT("mSKGJNrd6nHb54Ni") : sxT("d5cfhwz7EZaevyWId0yJcR1p2i0bbrTVVzy");
        const pick = h('button', { type: 'button', class: 'sx-cv-pick', disabled: !!doing || on, attrs: { role: 'radio', 'aria-checked': String(on), ...(going ? { 'aria-busy': 'true' } : {}) } }, h('i', { attrs: { 'aria-hidden': 'true' } }), h('span', null, h('b', { text: item.name }), h('small', { text: note })), on || going ? h('em', { text: going ? sxT("6JSv-RKbOQ4") : sxT("yFiIZgDR") }) : null);
        pick.addEventListener('click', () => { looking = false; opened.clear(); act(() => useVersion(data.avatar, item.id), { id: item.id }); });
        if (naming === item.id && item.id)
            return h('div', { class: 'sx-cv-row' }, nameField(item));
        return h('div', { class: 'sx-cv-row' }, pick, on && item.id ? links(item) : null, on && item.id && looking ? changesView(data.base, item.parts, data.books, opened) : null);
    }
    function paint() {
        if (naming && body.contains(document.activeElement) && document.activeElement.classList.contains('sx-cv-name'))
            return;
        const bad = failed ? h('p', { class: 'sx-ch-bad', text: failed, attrs: { role: 'status' } }) : null;
        if (!data) {
            body.replaceChildren(...[bad || h('p', { class: 'sx-cv-none', text: !loaded ? sxT("lHHiZ7ESOoAJDsbUyKMcb4") : sxT("5HVqofkB_GysrTxB5LrKlN8nj2pVE09TGBjfEXkLQfpu5WkG"), attrs: { role: 'status' } })]);
            return;
        }
        const fork = h('button', { type: 'button', class: 'sx-btn sx-cv-fork', disabled: !!doing }, h('b', { text: sxT("UNi9FgpkNFQ") }), h('small', { text: sxT("hh8ws2ri_v0ZT524kwbQJdhVwL62ggZ3X7TBdW2Eh9o73I") }));
        fork.addEventListener('click', () => { looking = false; opened.clear(); act(async () => { naming = await forkVersion(data.avatar); }); });
        const box = h('input', { type: 'checkbox', disabled: !!doing, attrs: { role: 'switch', 'aria-label': sxT("UHH8EwSzFclEm2KikLKE4I") } });
        box.checked = data.perChat;
        box.addEventListener('change', () => { const on = box.checked; act(() => setPerChat(data.avatar, on)); });
        const each = h('label', { class: 'sx-card sx-cv-each' }, h('span', null, h('b', { text: sxT("UHH8EwSzFclEm2KikLKE4I") }), h('small', { text: sxT("fZ6Zp_zJTyWp_bsZZhxauEFaGjFfevxhG7AVlqRLV0EQ9I") })), h('span', { class: 'sx-switch' }, box, h('span')));
        const list = h('div', { class: 'sx-card sx-cv-list', attrs: { role: 'radiogroup', 'aria-label': (sxT("XOk") + String(data.name) + sxT("sUaIgppgNFQ")) } }, [{ id: '', name: sxT("MYxc4w") }, ...data.list].map(row));
        body.replaceChildren(...[bad, list, fork, data.list.length ? each : null].filter(Boolean));
        const field = naming ? body.querySelector('.sx-cv-name') : null;
        if (field && !doing) {
            field.focus({ preventScroll: true });
            field.select();
        }
    }
    const ctx = getContext();
    const type = ctx?.eventTypes?.CHAT_CHANGED;
    const reopen = () => { data = null; loaded = false; naming = ''; looking = false; opened.clear(); paint(); load(); };
    if (type)
        ctx.eventSource?.on?.(type, reopen);
    const unwatch = watchVersions(() => {
        if (alive && !doing)
            load();
    });
    paint();
    load();
    return { dispose() {
            alive = false;
            unwatch();
            if (type)
                ctx.eventSource?.removeListener?.(type, reopen);
        } };
}
export { versionRoom };
