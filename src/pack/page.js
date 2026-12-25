import { sxT } from "../textTable.js?v=0.63.0";
import { N as h, R as icon } from "./idle.js?v=0.63.0";
import { j as errorText, bh as castLike, bm as alike, bc as showValue, bn as fieldText, bd as readVars, be as isBox, m as formatCount } from "./chat.js?v=0.63.0";
import { t as tapTwice } from "./helper.js?v=0.63.0";
import { h as chatNow, g as getContext } from "./boot.js?v=0.63.0";
import { i as isLocked, a as applyChange, s as setLock, u as undoChange, g as getCheat, b as stopCheat, c as askCheat, d as undoItem, r as roundsHere, t as turn, e as dropSwitches, f as switchList, h as turnAllOff, j as askIdeas, k as seenCheat, w as watchCheat, o as openCheat } from "./ask.js?v=0.63.0";
import "./panel.js?v=0.63.0";
import "./ball.js?v=0.63.0";
const FEW = 6;
const MOST = 200;
function varsView() {
    const find = h('input', { type: 'search', class: 'sx-field', placeholder: sxT("e33KpMQ_OPT-Az8knqxU91Tt55XxYLMX"), autocomplete: 'off', attrs: { 'aria-label': sxT("3W91G9814dHXn4") } });
    const card = h('div', { class: 'sx-card' });
    const all = h('button', { type: 'button', class: 'sx-btn sx-ch-wide' });
    const node = h('section', { attrs: { 'aria-label': sxT("bCfFD02K") }, hidden: true }, h('header', { class: 'sx-ch-head' }, h('h3', { text: sxT("bCfFD02K") })), find, card, all);
    let open = false;
    let line = Promise.resolve();
    let late = false;
    const notes = new Map();
    function few(list) {
        const first = list.filter(item => isLocked(item.keys) || notes.has(item.path));
        const rest = list.filter(item => !first.includes(item)).map((item, order) => ({ item, order })).sort((a, b) => Math.min(a.item.keys.length, 3) - Math.min(b.item.keys.length, 3) || a.order - b.order).map(({ item }) => item);
        return [...first, ...rest].slice(0, Math.max(FEW, first.length));
    }
    function act(path, run) {
        line = line.then(async () => {
            try {
                notes.set(path, await run());
            }
            catch (error) {
                notes.set(path, { text: errorText(error), bad: true });
            }
            paint();
        });
        return line;
    }
    function row(item) {
        const name = item.path.replaceAll('.', ' · ');
        const locked = isLocked(item.keys);
        let field;
        const save = next => act(item.path, async () => {
            const value = castLike(item.value, next, item.path);
            if (alike(value, item.value))
                return notes.get(item.path);
            const undo = await applyChange({ keys: item.keys, name: item.path, expect: item.value, value });
            return { text: (sxT("WihqM3rwwe4") + String(showValue(item.value).slice(0, 60))), undo };
        });
        if (typeof item.value === 'boolean') {
            const box = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': name } });
            box.checked = item.value;
            box.addEventListener('change', () => save(box.checked));
            field = h('label', { class: 'sx-switch' }, box, h('span'));
        }
        else {
            const text = fieldText(item.value);
            const long = text.length > 24 || text.includes('\n');
            field = h(long ? 'textarea' : 'input', { ...(long ? { rows: 2 } : { type: 'text' }), class: 'sx-field sx-ch-value', value: text, placeholder: sxT("eaY2yjyH"), autocomplete: 'off', attrs: { 'aria-label': name, ...(typeof item.value === 'number' ? { inputmode: 'decimal' } : {}) } });
            field.addEventListener('change', () => {
                if (field.value !== text)
                    save(field.value);
            });
            field.addEventListener('blur', () => {
                if (late)
                    setTimeout(paint, 0);
            });
            field.addEventListener('keydown', event => {
                if (event.key === 'Enter' && !event.isComposing && !long)
                    field.blur();
            });
        }
        const lock = h('button', { type: 'button', class: 'sx-icon-btn sx-ch-lock', attrs: { 'aria-label': `${locked ? sxT("UsS_Xw") : sxT("7gYKPw")} ${name}`, 'aria-pressed': String(locked), title: locked ? sxT("A7o217M2t61p2wERqHPpNy") : sxT("ygpe5al2bjWl3OpQuxMuvXcm") } }, icon(locked ? 'lock' : 'unlock', 18));
        lock.addEventListener('click', () => act(item.path, async () => { await setLock(item, !locked); return notes.get(item.path); }));
        const note = notes.get(item.path);
        const undo = note?.undo ? h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4") }) : null;
        undo?.addEventListener('click', () => act(item.path, async () => { await undoChange(note.undo); return { text: sxT("a_4fV8dT") }; }));
        return [h('div', { class: 'sx-ch-row' }, h('span', { class: 'sx-ch-path', text: name }), field, lock),
            note ? h('div', { class: 'sx-ch-more', dataset: note.bad ? { bad: 'true' } : {} }, h('p', { text: note.text }), undo) : null];
    }
    function paint() {
        late = card.contains(document.activeElement) && document.activeElement.matches('.sx-ch-value');
        if (late)
            return;
        for (const [path, note] of notes)
            if (!note)
                notes.delete(path);
        const list = readVars().filter(item => !isBox(item.value));
        node.hidden = !list.length;
        if (!list.length) {
            card.replaceChildren();
            return;
        }
        const words = find.value.trim().toLowerCase().split(/[\s·.]+/).filter(Boolean);
        const hits = words.length ? list.filter(item => words.every(word => item.path.toLowerCase().includes(word))) : list;
        const show = words.length || open ? hits.slice(0, MOST) : few(list);
        card.replaceChildren(...show.flatMap(row).filter(Boolean));
        card.hidden = !show.length;
        const left = hits.length - show.length;
        all.hidden = words.length ? show.length > 0 && !left : list.length <= FEW;
        all.disabled = !!words.length || (open && left > 0);
        all.textContent = words.length ? (show.length ? (sxT("uxNqVgla") + String(left) + sxT("ki23NBFQP_zVQqAP5v16Lon0-Xf")) : sxT("ooCSW_89D-6jHw")) : open ? (left > 0 ? (sxT("uxNqVgla") + String(left) + sxT("k_FCN9l2sPE8dZqBU44bTJPr")) : sxT("t8YtVy")) : (sxT("P8Yvdti0we4") + String(list.length) + sxT("v_cP2I"));
    }
    find.addEventListener('input', paint);
    all.addEventListener('click', () => { open = !open; paint(); });
    return { node, paint };
}
const KIND_TEXT = {
    keep: item => (item.value === undefined ? sxT("CjlG86ioDHF0k0SO") : (sxT("GTW8DVla") + String([item.value].flat().join(sxT("4qk"))))), up: () => sxT("5N8vRPzkSUv"), down: item => (typeof item.value === 'number' ? (sxT("sZfRJY0pwe4") + String(item.value)) : sxT("5NhncVzk2fm")),
    times: item => (sxT("Dej7wtT7SZ1T3Qlq") + String(item.times)), full: () => sxT("CGkmwT_icNYGDItl"),
};
const CHAT_EVENTS = ['CHARACTER_MESSAGE_RENDERED', 'MESSAGE_DELETED', 'MESSAGE_SWIPED'];
function cheatRoom(body) {
    body.className = 'sx-body sx-ch-body';
    let alive = true;
    let failed = '';
    let opened = '';
    let line = Promise.resolve();
    let key = '';
    const input = h('input', { type: 'text', class: 'sx-field', maxLength: 1000, placeholder: sxT("1Hr1vGOXjBYjuAqJwrfz5y"), autocomplete: 'off', attrs: { 'aria-label': sxT("1Hr1vGOXjBYjuAqJwrfz5y"), enterkeyhint: 'send' } });
    const send = h('button', { type: 'button', class: 'sx-as-send' });
    const live = h('p', { class: 'sx-as-live sx-ch-live', attrs: { role: 'status' }, hidden: true });
    const rounds = h('div', { class: 'sx-ch-rounds' });
    const switches = h('section', { attrs: { 'aria-label': sxT("lXDQpFsW") } });
    const vars = varsView();
    body.replaceChildren(h('div', { class: 'sx-ch-ask' }, input, send), live, rounds, switches, vars.node);
    function submit() {
        if (getCheat().busy) {
            stopCheat();
            return;
        }
        const text = input.value.trim();
        if (!text)
            return;
        input.value = '';
        failed = '';
        askCheat(text);
    }
    send.addEventListener('click', submit);
    input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.isComposing && event.keyCode !== 229) {
            event.preventDefault();
            if (!getCheat().busy)
                submit();
        }
    });
    function result(round, item, busy) {
        const undo = item.undo ? h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4"), disabled: busy || !!item.busy }) : null;
        undo?.addEventListener('click', () => undoItem(round.id, item.id).then(() => {
            if (alive) {
                paintSwitches();
                vars.paint();
            }
        }));
        return h('div', { class: 'sx-ch-item', dataset: item.failed || item.undone ? { off: 'true' } : {} }, h('p', { class: 'sx-ch-big', text: `${item.name} · ${item.value}` }), h('div', { class: 'sx-ch-under' }, h('small', { text: item.undone ? sxT("a_4fV8dT") : item.note }), undo), item.error ? h('p', { class: 'sx-ch-bad', text: item.error }) : null);
    }
    function paintRounds(state) {
        const busy = !!state.busy;
        rounds.replaceChildren(...roundsHere().map(round => h('div', { class: 'sx-card sx-ch-got' }, h('small', { text: (sxT("6Hnw8-n4urU") + String(round.words)) }), round.items.map(item => result(round, item, busy)), round.say ? h('p', { class: 'sx-ch-say', text: round.say }) : null)));
        const error = !chatNow() ? sxT("WcDAmdcGR-14QA5rX_-73IzKqVf") : failed || state.error;
        if (error)
            rounds.prepend(h('p', { class: 'sx-ch-bad', text: error, attrs: { role: 'status' } }));
    }
    function change(run) {
        line = line.then(async () => {
            failed = '';
            try {
                await run();
            }
            catch (error) {
                failed = errorText(error);
            }
            key = '';
            if (alive)
                paint();
        });
    }
    function switchRow(item) {
        const box = h('input', { type: 'checkbox', attrs: { role: 'switch', 'aria-label': item.name } });
        box.checked = item.on;
        box.addEventListener('change', () => { const on = box.checked; change(() => turn([item], on)); });
        const more = h('button', { type: 'button', class: 'sx-ch-name', attrs: { 'aria-expanded': String(opened === item.name) } }, h('span', { text: item.name }), item.note ? h('small', { text: item.note }) : null);
        more.addEventListener('click', () => { opened = opened === item.name ? '' : item.name; paintSwitches(); });
        const row = h('div', { class: 'sx-ch-row' }, more, h('label', { class: 'sx-switch' }, box, h('span')));
        if (opened !== item.name)
            return row;
        const drop = h('button', { type: 'button', class: 'sx-as-link', text: sxT("sZf38Nup4UC") });
        drop.addEventListener('click', () => {
            if (tapTwice(drop, sxT("5prpO0i-mk6JKEdW"))) {
                opened = '';
                change(() => dropSwitches([item.name]));
            }
        });
        return [row, h('div', { class: 'sx-ch-more' }, h('p', { text: item.kind === 'story' ? (sxT("XfcEDVZ0lU14cE_LynDdrWrcPZw") + String(item.write)) : (sxT("fn2uaI") + String(item.paths.join(sxT("4qk")).replaceAll('.*', sxT("afqVz9hRA8cWDgWA")).replaceAll('.', ' · ')) + sxT("sE7") + String(KIND_TEXT[item.kind]?.(item) || '')) }), drop)];
    }
    function paintSwitches() {
        const list = switchList();
        const busy = getCheat().busy;
        const off = h('button', { type: 'button', class: 'sx-as-link', text: sxT("ceOvuwjgSUv") });
        off.addEventListener('click', () => change(turnAllOff));
        const think = h('button', { type: 'button', class: 'sx-btn sx-ch-wide', disabled: !!busy || !chatNow(), text: busy === 'ideas' ? (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(getCheat().chars)) + sxT("v_cnTw")) : list.length ? sxT("0SOlWJpg4UC") : sxT("iTcxZzlFkCvpUYZtSfpE6fnpJTy") });
        think.addEventListener('click', () => { failed = ''; askIdeas(); });
        switches.replaceChildren(h('header', { class: 'sx-ch-head' }, h('h3', { text: sxT("lXDQpFsW") }), list.some(item => item.on) ? off : null), ...(list.length ? [h('div', { class: 'sx-card' }, list.flatMap(switchRow))] : []), think);
    }
    if (getCheat().draft) {
        input.value = getCheat().draft;
        getCheat().draft = '';
    }
    seenCheat();
    function paint() {
        const state = getCheat();
        const busy = state.busy;
        send.dataset.stop = String(!!busy);
        send.setAttribute('aria-label', busy ? sxT("xZcCBw") : sxT("yHo5yI"));
        send.disabled = !chatNow();
        live.hidden = busy !== 'ask';
        live.textContent = state.pressing ? (sxT("SJA7nf6shn4") + String(state.pressing) + sxT("pld7Zq_HEfQfzw") + String(formatCount(state.presses)) + sxT("v_ujP4")) : (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(state.chars)) + sxT("v_cnTw"));
        const next = [chatNow(), busy, state.done, state.error, failed, state.rounds.map(round => round.items.map(item => `${item.id}${item.busy ? '*' : ''}${item.undone ? '-' : ''}${item.error || ''}`).join(',') + round.id).join('|')].join('#');
        if (next === key) {
            if (busy === 'ideas')
                switches.querySelector('.sx-ch-wide').textContent = (sxT("r88qDDwzNS1JR5J2csgJ64") + String(formatCount(state.chars)) + sxT("v_cnTw"));
            return;
        }
        key = next;
        send.replaceChildren(icon(busy ? 'stop' : 'up'));
        paintRounds(state);
        paintSwitches();
        vars.paint();
    }
    let frame = 0;
    const unwatch = watchCheat(() => {
        if (!frame)
            frame = setTimeout(() => {
                frame = 0;
                if (alive) {
                    seenCheat();
                    paint();
                }
            }, 80);
    });
    const ctx = getContext();
    let timer = 0;
    const onShown = () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            if (alive)
                vars.paint();
        }, 1700);
    };
    const reopen = () => {
        failed = '';
        opened = '';
        key = '';
        openCheat().catch(() => { }).then(() => {
            if (alive) {
                key = '';
                paint();
            }
        });
    };
    const heard = [...CHAT_EVENTS.map(name => [ctx?.eventTypes?.[name], onShown]), [ctx?.eventTypes?.CHAT_CHANGED, reopen], [ctx?.eventTypes?.PERSONA_CHANGED, reopen]].filter(([type]) => type);
    for (const [type, fn] of heard)
        ctx.eventSource?.on?.(type, fn);
    paint();
    reopen();
    return {
        dispose() {
            alive = false;
            unwatch();
            clearTimeout(frame);
            clearTimeout(timer);
            for (const [type, fn] of heard)
                ctx.eventSource?.removeListener?.(type, fn);
        },
    };
}
export { cheatRoom };
