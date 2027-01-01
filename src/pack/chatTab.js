import { sxT } from "../textTable.js?v=0.85.0";
import { N as h, e as errorText, S as icon, Y as formatCount } from "./idle.js?v=0.85.0";
import { z as tapTwice } from "./ball.js?v=0.85.0";
import { G as rabbitFace, g as getContext } from "./boot.js?v=0.85.0";
import { m as cleanGreeting } from "./chat.js?v=0.85.0";
import { c as confirmFirst } from "./confirm.js?v=0.85.0";
import { getGreeting, greetingSetup, MAX_SAMPLES, writeGreeting, markGreetingSeen, undoSaveGreeting, usedHere, useMode, saveGreeting, useGreeting, reviseGreeting, resetGreeting, anotherGreeting, editGreeting, stopGreeting, dismissGreetingError, retryGreeting, watchGreeting } from "./flow2.js?v=0.85.0";
import "./chatGreeting.js?v=0.85.0";
const MAX_TEXT = 1000;
const CHAT_EVENTS = ['CHAT_CHANGED', 'MESSAGE_RECEIVED', 'MESSAGE_SENT', 'MESSAGE_DELETED'];
const say = (...children) => h('div', { class: 'sx-as-ai' }, rabbitFace(), h('div', { class: 'sx-as-ai-body' }, children));
const line = (value, extra = '') => h('p', { class: `sx-as-say ${extra}`.trim(), text: value });
function button(label, run, primary = false) {
    const node = h('button', { type: 'button', class: `sx-btn${primary ? ' sx-btn-primary' : ''}`, text: label });
    node.addEventListener('click', () => run(node));
    return node;
}
function greetingRoom(body, foot) {
    body.className = 'sx-body sx-as-body sx-op-body';
    let setup;
    let picks = [];
    let choosing = false;
    let trope = getGreeting().trope;
    let note = '';
    let busy = '';
    let shown = '';
    let live = null;
    let alive = true;
    let editing = null;
    async function act(name, run) {
        if (busy)
            return;
        busy = name;
        note = '';
        paint(true);
        try {
            await run();
        }
        catch (error) {
            note = errorText(error);
        }
        busy = '';
        paint(true);
    }
    const start = run => { note = ''; run().catch(error => { note = errorText(error); paint(true); }); };
    const load = (keep = false) => greetingSetup().then(found => {
        const had = !!setup?.list.length;
        setup = found;
        if (found)
            picks = keep && had ? picks.filter(index => found.list.some(item => item.index === index)) : found.picks;
        paint(true);
    });
    const thenLoad = run => async () => { await run(); await load(true).catch(() => { }); };
    function composeView() {
        const { list } = setup;
        const number = index => list.findIndex(item => item.index === index) + 1;
        const who = setup.personaName ? (sxT("2n028I") + String(setup.personaName) + sxT("Xqk")) : '';
        body.replaceChildren(say(line(list.length
            ? ("" + String(who) + sxT("MSo9nKEOhn4") + String(setup.charName) + sxT("XRXbpVcfpCGNyUMmufFTbbwFG-A776-C4OoFuV1N3-UZsvoznmZ0kFoMF4uqrTkP0BnRlWPlE6Bt_N6ymi08TxetjyrNVIXGCHsJeAKVDJV-OT7gILsUFP_pWxIpTcb3dA529gfEiZh7Tbmt3eoTQNu-I9a")) : ("" + String(who) + sxT("MSo9nKEOhn4") + String(setup.charName) + sxT("QafyYs1OrIyHQwAgKu8MUlLJFMQpXZ_Pks6Q3m2aGFIv47ztnaAzqcNV08dF6NyjgWyHj7bkehSCA1iOVXPbhhlKo4hBai5BNCu42UeZXgj1M3kd8clOZTSc"))), note ? line(note, 'sx-as-note') : ''));
        const sampleLine = h('div', { class: 'sx-gr-samples' });
        const chooser = h('div', { class: 'sx-gr-picks', hidden: !choosing, attrs: { role: 'group', 'aria-label': sxT("lIMTQwfH6gx9XmBCdq8") } });
        function paintSamples() {
            const text = !list.length ? '' : picks.length ? (sxT("n5CrAyc0pEb9TwcPl-saSwJxtaf") + String(picks.map(number).join(sxT("4qk"))) + sxT("v_cczw")) : sxT("vt_akYJw3CFEUwOyVD_74I");
            const change = list.length > 1 ? h('button', { type: 'button', class: 'sx-as-link', text: choosing ? sxT("hHkkP4") : sxT("8mm"), attrs: { 'aria-expanded': String(choosing) } }) : null;
            change?.addEventListener('click', () => { choosing = !choosing; chooser.hidden = !choosing; paintSamples(); });
            sampleLine.replaceChildren(h('span', { text }), change || '');
            sampleLine.hidden = !list.length;
            chooser.replaceChildren(...list.map(item => {
                const chip = h('button', { type: 'button', class: 'sx-op-chip', attrs: { 'aria-pressed': String(picks.includes(item.index)) } }, (sxT("Ap2uaI") + String(number(item.index)) + sxT("v_cczw")), item.title ? h('small', { text: item.title }) : null);
                chip.addEventListener('click', () => {
                    if (picks.includes(item.index))
                        picks = picks.filter(index => index !== item.index);
                    else if (picks.length >= MAX_SAMPLES)
                        return;
                    else
                        picks = [...picks, item.index].sort((a, b) => a - b);
                    paintSamples();
                });
                chip.disabled = picks.length >= MAX_SAMPLES && !picks.includes(item.index);
                return chip;
            }));
        }
        paintSamples();
        const input = h('textarea', { class: 'sx-field sx-gr-trope', rows: 2, maxLength: MAX_TEXT, value: trope, placeholder: sxT("iS2Sp-q0z2tpFROeFiqx_eaw6snGAt0UQjInybd5TIPEGUIVF88YKAe4ksqVkkF9"), attrs: { 'aria-label': sxT("s2dig5539-uhlw") } });
        input.addEventListener('input', () => { trope = input.value; });
        const go = button(sxT("BB2QE1o1"), () => confirmFirst(sxT("GwQGBkG6rmKiYeuZCGa"), sxT("J8KaM9Kr6XDdT3lHtnVy6Jl95KRl7K4Po7nt211mVgMGW9x-CVvORLBNIfWLNFPhVrNyznZIruqj10SD5VV51J4A8pAR5MGDELRrodhRbIk6sl1UY0r_oVqGk5SRhn2N0kz2rAPEUVkOhMYw"), () => start(() => writeGreeting({ trope, samples: picks }))), true);
        foot.replaceChildren(sampleLine, chooser, input, go);
    }
    function resultView(state) {
        markGreetingSeen();
        const names = [state.cardName, setup?.personaName || String(getContext()?.name1 || '') || sxT("8L7")];
        const text = cleanGreeting(state.text).replace(/\{\{char\}\}|<BOT>/gi, names[0]).replace(/\{\{user\}\}|<USER>/gi, names[1]);
        const done = [];
        if (state.saved) {
            const undo = h('button', { type: 'button', class: 'sx-as-link', text: sxT("FkzIq4"), disabled: !!busy });
            undo.addEventListener('click', () => {
                if (tapTwice(undo, sxT("5prpO0i-mk6sUQ2l")))
                    act('undo', thenLoad(undoSaveGreeting));
            });
            done.push(h('p', { class: 'sx-as-done' }, icon('check', 14), h('span', { text: (sxT("_uJxz3g9") + String(state.cardName) + sxT("c5qsusGuV8HBZVYq") + String(state.saved.number) + sxT("27FoW15mkBpKwy")) }), undo));
        }
        const used = usedHere();
        if (used)
            done.push(h('p', { class: 'sx-as-done' }, icon('check', 14), h('span', { text: sxT("1kyEKLKkFAd1q2jDNi35BI") })));
        let own = null;
        if (!state.saved && !state.used && !busy) {
            const link = h('button', { type: 'button', class: 'sx-as-link', text: sxT("o1Kpps2K") });
            link.addEventListener('click', () => { editing = state.text; note = ''; paint(true); });
            own = h('div', { class: 'sx-gr-own' }, link);
        }
        body.replaceChildren(say(line(state.revised ? sxT("YpXJfARk8t4") : sxT("MSxJfARk8t4")), h('p', { class: 'sx-op-text sx-gr-text', text }), own, ...done, state.cut ? line(state.cut, 'sx-as-note') : '', note ? line(note, 'sx-as-note') : ''));
        body.scrollTop = 0;
        const mode = useMode();
        const save = button(busy === 'save' ? sxT("WuHwkgAm") : state.saved ? sxT("sRJHF_w9d_H4n4") : sxT("xep5JRE3HM7"), () => act('save', thenLoad(saveGreeting)));
        save.disabled = !!busy || !!state.saved;
        const use = button(busy === 'use' ? sxT("WueDVPAm") : used ? sxT("ItVGwmSDds1Y1Jpw") : mode === 'new' ? sxT("CnEya2KRDZlNk6si") : sxT("LHlG8hEdDNNGrPd8"), node => {
            if (mode === 'new' && !tapTwice(node, sxT("5fuboCVyMwzliFtqx1kyFi6jHQus9w")))
                return;
            act('use', useGreeting);
        }, true);
        use.disabled = !!busy || used || mode === 'none';
        const input = h('textarea', { class: 'sx-field sx-as-input', rows: 1, maxLength: MAX_TEXT, placeholder: sxT("ScFNlk2roe8OnQ2wzveSUagf6iOv8pjGTEv"), attrs: { 'aria-label': sxT("pJLeWxJkLUa") } });
        const send = h('button', { type: 'button', class: 'sx-as-send', attrs: { 'aria-label': sxT("C8OEJ3OkLUa") } }, icon('up'));
        const fit = () => { input.style.height = 'auto'; input.style.height = `${Math.min(110, input.scrollHeight + 2)}px`; };
        const submit = () => {
            const how = input.value.trim();
            if (how && !busy)
                start(() => reviseGreeting(how));
        };
        const other = (label, run) => { const node = button(label, run); node.disabled = !!busy; return node; };
        input.addEventListener('input', fit);
        input.addEventListener('keydown', event => {
            if (event.key !== 'Enter' || event.shiftKey || event.isComposing || event.keyCode === 229)
                return;
            if (window.matchMedia?.('(pointer: coarse)').matches)
                return;
            event.preventDefault();
            submit();
        });
        send.addEventListener('click', submit);
        foot.replaceChildren(h('div', { class: 'sx-btn-row' }, other(sxT("yESWEUNU"), () => resetGreeting()), other(sxT("yESQE1o1"), () => start(anotherGreeting)), save), use, h('div', { class: 'sx-as-compose' }, input, send));
    }
    function editView(state) {
        const area = h('textarea', { class: 'sx-field sx-as-edit sx-gr-edit', value: editing, rows: 8, attrs: { 'aria-label': sxT("jj4XpgjGOoB8k4OyVD_74I") } });
        const close = () => { editing = null; paint(true); };
        const save = button(sxT("0zMjkzBi"), () => {
            if (editGreeting(area.value))
                close();
        }, true);
        const check = () => { save.disabled = !area.value.trim() || area.value.trim() === state.text; };
        area.addEventListener('input', () => { editing = area.value; check(); });
        check();
        body.replaceChildren(say(line(sxT("ykRtW5YBHmyZSAJyfpMUEdUZske0xrXpX643T0BUh8Vp-mDEgV7NBVTxQUGFqPzqR7xchPyDxS6LJPEaQ7asWpOlyycpqDa-j220KRQyEa9")), area));
        foot.replaceChildren(h('div', { class: 'sx-btn-row' }, button(sxT("KhwDAy"), close), save));
        requestAnimationFrame(() => {
            if (area.isConnected)
                area.focus();
        });
    }
    function paint(force = false) {
        if (!alive)
            return;
        const state = getGreeting();
        if (editing !== null && (state.status !== 'done' || state.saved || state.used))
            editing = null;
        const view = setup === undefined ? 'loading' : state.status === 'writing' ? 'writing' : state.status === 'failed' ? 'failed'
            : state.status === 'done' ? (editing !== null ? 'edit' : 'done') : setup ? 'compose' : 'none';
        const key = [view, state.text.length, !!state.saved, usedHere(), note, busy, view === 'done' ? useMode() : ''].join('|');
        if (!force && key === shown) {
            if (live)
                live.textContent = (sxT("r8JHS0wzNS1JR5J2csgJ64") + String(formatCount(state.chars)) + sxT("v_cnTw"));
            return;
        }
        shown = key;
        live = null;
        if (view === 'loading') {
            body.replaceChildren(say(line(sxT("LnCZ-hEdmHBXKVxR"))));
            foot.replaceChildren();
        }
        else if (view === 'none') {
            body.replaceChildren(say(line(sxT("xzyYLaoqcOYXFKg8D3K-QLQX6OH4z1jm8Dedvjl5lh7FXXMy8zy80Hs21z-LWxPcBQw-p4"))));
            foot.replaceChildren();
        }
        else if (view === 'writing') {
            live = h('p', { class: 'sx-as-live', text: (sxT("r8JHS0wzNS1JR5J2csgJ64") + String(formatCount(state.chars)) + sxT("v_cnTw")), attrs: { role: 'status' } });
            body.replaceChildren(say(live, h('small', { class: 'sx-op-follow', text: sxT("9JIj0707s4BjhlOSW50AmiKJ_ujQ28SDEL7zXhDNfXqHhrEYd8v") })));
            foot.replaceChildren(h('div', { class: 'sx-btn-row' }, button(sxT("xZujP4"), () => stopGreeting())));
        }
        else if (view === 'failed') {
            markGreetingSeen();
            body.replaceChildren(say(line(sxT("Fp9Edspa8t4")), line(state.error, 'sx-as-note')));
            foot.replaceChildren(h('div', { class: 'sx-btn-row' }, button(sxT("1h7r4w"), () => dismissGreetingError()), button(sxT("0SOK8gpkwUf"), () => start(async () => retryGreeting()), true)));
        }
        else if (view === 'edit')
            editView(state);
        else if (view === 'done')
            resultView(state);
        else
            composeView();
    }
    const unwatch = watchGreeting(() => paint());
    const ctx = getContext();
    const onChat = name => {
        if (name === 'CHAT_CHANGED')
            load().catch(() => { });
        else
            paint();
    };
    const handlers = CHAT_EVENTS.map(name => [ctx?.eventTypes?.[name], () => onChat(name)]).filter(([type]) => type);
    for (const [type, fn] of handlers)
        try {
            ctx.eventSource?.on?.(type, fn);
        }
        catch { }
    paint();
    load().catch(() => { setup = null; paint(true); });
    return {
        dispose() {
            alive = false;
            unwatch();
            for (const [type, fn] of handlers)
                try {
                    ctx.eventSource?.removeListener?.(type, fn);
                }
                catch { }
        },
    };
}
export { greetingRoom };
