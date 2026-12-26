import { sxT } from "../textTable.js?v=0.67.2";
import { e as errorText, L as h, P as replace } from "./idle.js?v=0.67.2";
import { t as tapTwice } from "./helper.js?v=0.67.2";
import { i as inGroupChat, a9 as sxNav, t as toast, g as getContext } from "./boot.js?v=0.67.2";
import { d as currentCharacter, e as characterFields, a2 as writeJson, as as readJson, H as report, X as sendChat, cJ as cardValue, cK as cardVarValue, cL as cardStart, b as currentCardAvatar } from "./chat.js?v=0.67.2";
import { ao as readCurrentBooks, ac as trackTask } from "./panel.js?v=0.67.2";
import { installedBar, readCardLook, ownsMvu } from "../cardBar/store.js?v=0.67.2";
import { elementRange } from "./statusBarClean.js?v=0.67.2";
import { l as lookCss, b as prefixOf, s as scopeHtml, w as wrapLook, c as cssForPage } from "./template.js?v=0.67.2";
import { f as frameCss } from "./tab.js?v=0.67.2";
const MACHINE = new RegExp(sxT("yM9emrkJnFtXknmnnuqmVLTdWX9jtIwS6Aw_ZFBxk9gJW7jt7L4vUkr7ToyGRcYpqnIf8FbyAtMBXz-Wk9iNVmZt08o9HVVZgwBhKcLclmE-_hKy3rRWg_pj3uU74et9YJlWVjO6dzeODvMi1Rng646-8QsNk6idRA3PKm8f8i9BEvmpc8fSHlyPQxsCwbQMtqW1SneXehbNfOwo2vtIpnLFWxJeoDf_Oy0rVjuX63NL82AU64Rg-2LJdfFnnk5D5-kIE3YrcA5_6-bDMSHj6Jp35WxxzUHTQO4S7aJB1DtloDNjiS_KjIjJFcClNaju42VN88A0LjGXsXzyCb4YaP7gvwLK3Vr9McL4HXxHNs0cvvnckl1MKv1piWC"), "i");
const isName = title => /[\p{L}\p{N}]/u.test(title) && !/^[=\-—_~·.\s]+/.test(title);
async function currentCardSource() {
    if (inGroupChat())
        return null;
    const character = await currentCharacter();
    if (!character)
        return null;
    const fields = characterFields(character);
    const { card, books } = await readCurrentBooks();
    const story = books.flatMap(book => book.entries).filter(entry => entry.enabled && entry.content.trim() && !MACHINE.test(`${entry.title}\n${entry.content}`));
    return {
        avatar: String(character.avatar), name: fields.name || sxT("uXNGpMoP"),
        card: {
            name: fields.name, text: card?.text || '', greeting: fields.first_mes,
            lore: story.filter(entry => entry.constant).map(entry => ({ title: entry.title, content: entry.content })),
            names: story.filter(entry => !entry.constant && isName(entry.title)).map(entry => entry.title),
        },
    };
}
const FILE = 'cardbar';
const listeners = new Set();
let controller = null;
let restored = false;
const state = { status: 'idle', step: '', error: '', fault: '', last: '', source: null, wish: '', plan: null, draw: null };
function set(change) {
    Object.assign(state, change);
    for (const fn of listeners) {
        try {
            fn({ ...state });
        }
        catch { }
    }
}
const persist = () => {
    if (state.plan)
        writeJson(FILE, { source: state.source, wish: state.wish, plan: state.plan, draw: state.draw, fault: state.fault, last: state.last });
};
async function restore() {
    let saved = null;
    try {
        saved = await readJson(FILE);
    }
    catch (error) {
        report(error);
    }
    if (state.status === 'idle' && saved?.plan?.vars && saved.plan.looks?.[0])
        set({ status: 'done', source: saved.source || null, wish: String(saved.wish || ''), plan: saved.plan, draw: saved.draw || null, fault: String(saved.fault || ''), last: String(saved.last || '') });
}
function getCardBar() {
    if (!restored) {
        restored = true;
        restore();
    }
    return { ...state };
}
function watchCardBar(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
async function ask(request, onText) {
    controller = new AbortController();
    try {
        return await sendChat({ system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, signal: controller.signal, onText });
    }
    finally {
        controller = null;
    }
}
const stopped = error => error?.name === 'AbortError';
const idle = () => {
    if (state.status === 'running')
        throw new Error(sxT("NcQahN_qlEqgwf9zuZ_tSuQfOT1aXZqfhE1hhJH0bna"));
};
async function startCardBar({ source, wish = '' }) {
    idle();
    const core = await import("./cardBarOnce.js?v=0.67.2");
    const planCore = await import("./chat.js?v=0.67.2").then(n => n.d9);
    const pick = 1 + Math.floor(Math.random() * 3);
    const request = core.buildCardBarRequest({ card: source.card, wish, pick });
    const before = { ...state };
    set({ status: 'running', step: 'plan', error: '', fault: '', last: '', source: { avatar: source.avatar, name: source.name }, wish: String(wish || '').trim(), plan: null, draw: null });
    const onText = text => {
        const part = state.step === 'plan' && text.match(/<plan>([\s\S]*?)<\/plan>/i)?.[1];
        if (!part)
            return;
        try {
            set({ plan: planCore.parseCardPlan(part, { pick }), step: 'draw' });
        }
        catch { }
    };
    try {
        const reply = core.parseCardBarReply(await ask(request, onText), { pick });
        set({ status: 'done', step: '', plan: reply.plan, draw: reply.draw, fault: reply.error, last: reply.last });
    }
    catch (error) {
        if (state.plan)
            set({ status: 'done', step: '', fault: stopped(error) ? sxT("Of-TCCImem2UzDBBBfWfUlXKPhFVGSJxftv") : errorText(error, sxT("8GCuKj3-AALEnMuldu6GrBDl")) });
        else if (stopped(error))
            set({ ...before, status: before.plan ? 'done' : 'idle', step: '' });
        else
            set({ status: 'error', step: '', error: errorText(error, sxT("8vTskAcbW9mlEqAPlRiBL4FXqVf")) });
    }
    persist();
}
async function redrawCardBar({ source, wish }) {
    idle();
    const core = await import("./cardBarDraw.js?v=0.67.2");
    const want = typeof wish === 'string' ? wish.trim() : state.wish;
    const request = core.buildCardDrawRequest({ plan: state.plan, card: source.card, wish: want, last: state.last });
    set({ status: 'running', step: 'draw', fault: '', wish: want });
    try {
        set({ status: 'done', step: '', draw: core.parseCardDraw(await ask(request), state.plan), last: '' });
    }
    catch (error) {
        const rest = state.draw ? sxT("nyqz79MelDskE-NihmG") : '';
        set({ status: 'done', step: '', fault: stopped(error) ? (state.draw ? '' : sxT("Of-TCCImem2UzDBBBfWfUlXKPhFVGSJxftv")) : `${errorText(error, sxT("8GCuKj3-AALEnMuldu6GrBDl"))}${rest}`, last: error?.last || state.last });
    }
    persist();
}
async function reviseCardBar({ source, change }) {
    idle();
    const core = await import("./cardBarRevise.js?v=0.67.2");
    const request = core.buildCardReviseRequest({ plan: state.plan, draw: state.draw, card: source.card, change });
    set({ status: 'running', step: 'revise', fault: '' });
    try {
        const reply = core.parseCardReviseReply(await ask(request), state.plan);
        if (!reply.draw)
            throw new Error((sxT("qYwQSWreszn8S1tNZghMWy") + String(reply.error)));
        set({ status: 'done', step: '', plan: reply.plan, draw: reply.draw, last: '' });
        persist();
        return true;
    }
    catch (error) {
        set({ status: 'done', step: '', fault: stopped(error) ? '' : ("" + String(errorText(error, sxT("Fp06Mspa8t4"))) + sxT("nyqz79MelDskE-NihmG")) });
        return false;
    }
}
function adoptCardBar({ source, plan, draw }) {
    idle();
    set({ status: 'done', step: '', error: '', fault: '', last: '', source: { avatar: source.avatar, name: source.name }, wish: '', plan, draw });
    persist();
}
function stopCardBar() {
    controller?.abort();
}
trackTask({
    key: 'cardbar',
    texts: { busy: sxT("LwTf4jmQrgz-7cNibIU"), ok: sxT("lQtD1ct5gC1DZ1Ei0sr5BI"), bad: sxT("lQtD1ct5gC1DZSbXV9VnrI") },
    state: () => ({ busy: state.status === 'running', ok: state.status === 'error' || state.fault ? false : state.status === 'done' ? !!state.draw : undefined }),
    watch: fn => { listeners.add(fn); },
    showing: () => !!document.querySelector('dialog.sx-panel[open] .sx-cb-body')?.offsetParent,
});
const isBox = value => !!value && typeof value === 'object' && !Array.isArray(value);
const isNight = value => new RegExp(sxT("xcLkfTOwAS4"), "").test(String(value ?? ''));
function tidyCard(plan, now, before) {
    const from = isBox(now) ? now : {};
    const last = isBox(before) ? before : {};
    const out = { ...from, [sxT("p8Nr44")]: cardValue(from[sxT("p8Nr44")] ?? last[sxT("p8Nr44")], 30), [sxT("EGNWTy")]: isNight(from[sxT("EGNWTy")] ?? last[sxT("EGNWTy")]) ? sxT("PlC") : sxT("p7f") };
    for (const one of plan.vars)
        out[one.name] = cardVarValue(one, from[one.name] ?? last[one.name] ?? one.start, last[one.name]);
    for (const list of plan.lists) {
        const was = isBox(last[list.name]) ? last[list.name] : {};
        const rows = isBox(from[list.name]) ? from[list.name] : was;
        const first = list.fields.find(field => field.kind === sxT("VNa")) || list.fields[0];
        out[list.name] = Object.fromEntries(Object.entries(rows).filter(([key]) => cardValue(key, 16)).slice(-list.max).map(([key, row]) => {
            const cells = isBox(row) ? row : { [first.name]: row };
            const old = isBox(was[key]) ? was[key] : {};
            return [key, { ...cells, ...Object.fromEntries(list.fields.map(field => [field.name, cardVarValue(field, cells[field.name] ?? old[field.name] ?? '', old[field.name])])) }];
        }));
    }
    return out;
}
function cardBlock(plan, code, now, { look = 0, face = '' } = {}) {
    const lines = [(sxT("N-ao0VELji4") + String(code) + ">"), (sxT("bEW1SmUH") + String(now[sxT("p8Nr44")]) + sxT("l67") + String(now[sxT("EGNWTy")]))];
    if (plan.looks[look]?.face)
        lines.push((sxT("3uOPSaUH") + String(String(face).replace(new RegExp(sxT("JFPwdVIzGe23urI-3MW964"), "g"), ''))));
    for (const one of plan.vars)
        lines.push(("" + String(one.name) + sxT("sE7") + String(now[one.name])));
    for (const list of plan.lists)
        for (const [key, row] of Object.entries(now[list.name]))
            lines.push(("" + String(list.name) + sxT("sE7") + String([cardValue(key, 16), ...list.fields.map(field => row[field.name])].join(sxT("l67")))));
    return [...lines, (sxT("j7fCZQgJDE0Zzw") + String(code) + ">")].join('\n');
}
const escape = text => text.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
function cardFindSource(code, plan, look = 0) {
    const eol = '[ \\t]*\\r?\\n\\s*';
    const cell = name => ("(?<" + String(name) + sxT("WB1tNtqOnMjSo1u6tO6bVztyE6PfWweTzVKqdn_LzNmN4w88"));
    const parts = [
        (sxT("N-ao0VELji4") + String(escape(code)) + sxT("q3zm6JRSAOBLPBsc6ka") + String(cell('when')) + sxT("SRBSNArOyvQBoVe6OO6bVBJydzsZWbuTagKEk_eLAND2J4a8") + String(eol)),
        ...(plan.looks[look]?.face ? [(sxT("LfX5z31RKHaFK7I_") + String(cell('face')) + String(eol) + ")?")] : []),
        ...plan.vars.map((one, i) => ("" + String(escape(one.name)) + sxT("sE7") + String(cell(`v${i + 1}`)) + String(eol))),
        ...plan.lists.flatMap((list, l) => Array.from({ length: list.max }, (_, r) => ("(?:" + String(escape(list.name)) + sxT("sE7") + String([cell(`l${l + 1}r${r + 1}k`), ...list.fields.map((_, f) => cell(`l${l + 1}r${r + 1}f${f + 1}`))].join(sxT("l67"))) + String(eol) + ")?"))),
        (sxT("xfTCz9gROtZMEBlq") + String(escape(code)) + ">"),
    ];
    return parts.join('');
}
function cardSample(plan, code, { night = false, look = 0, face = '' } = {}) {
    const start = tidyCard(plan, { ...cardStart(plan), [sxT("EGNWTy")]: night ? sxT("PlC") : sxT("p7f") });
    if (!start[sxT("p8Nr44")])
        start[sxT("p8Nr44")] = night ? sxT("XZp2yy") : sxT("hnslTy");
    return cardBlock(plan, code, start, { look, face });
}
const MORE_CSS = '.P-sxbox [data-sxeach][data-e=""]{display:none!important}.P-sxbox .P-sx-row{margin:2px 0}.P-sxbox .P-sx-list{margin:6px 0}';
const css = (draw, code) => `${lookCss(draw, prefixOf(code))}${MORE_CSS.replace(/\.P-/g, `.${prefixOf(code)}-`)}`;
function repeatRows(html, list, l) {
    let out = html;
    for (let from = 0, guard = 0; guard < 4; guard += 1) {
        const range = elementRange(out, 'data-sxeach', list.name, from);
        if (!range)
            break;
        const one = out.slice(range[0], range[1]);
        const copies = Array.from({ length: list.max }, (_, r) => {
            const slot = name => `$<l${l}r${r + 1}${name}>`;
            const filled = one.replace(/\[\[([^\]]+)\]\]/g, (whole, text) => {
                const [book, name] = text.split('.');
                if (book !== list.name || !name)
                    return whole;
                if (name === sxT("XPG"))
                    return slot('k');
                const f = list.fields.findIndex(field => field.name === name);
                return f < 0 ? (name === sxT("T79") ? whole : '') : slot(`f${f + 1}`);
            });
            return filled.replace(/^<([a-zA-Z][\w:-]*)/, (_, tag) => `<${tag} data-e="${slot('k')}"`);
        }).join('');
        out = out.slice(0, range[0]) + copies + out.slice(range[1]);
        from = range[0] + copies.length;
    }
    return out;
}
function assembleCard(draw, { code, plan, look = 0, open = true, style = false }) {
    const P = prefixOf(code);
    const slots = new Map([[sxT("p8Nr44"), '$<when>'], [sxT("tZpK4I"), `<img class="${P}-ava" src="$<face>" alt="">`], ...plan.vars.map((one, i) => [one.name, `$<v${i + 1}>`]), ...plan.lists.map((list, i) => [("" + String(list.name) + sxT("AuuVzw")), `$<l${i + 1}r1k>`])]);
    if (!plan.looks[look]?.face)
        slots.delete(sxT("tZpK4I"));
    const fill = html => plan.lists.reduce((text, list, i) => repeatRows(text, list, i + 1), scopeHtml(html, P)).replace(/\[\[([^\]]+)\]\]/g, (_, slot) => slots.get(slot) || '');
    return wrapLook({ P, attr: 'data-sxcard', code, css: style ? css(draw, code) : '', night: '$<night>', open, strip: fill(draw.strip), full: fill(draw.full) });
}
const cardPageCss = (draw, code) => cssForPage(css(draw, code), code);
function fillCard(text, source, replace) {
    return String(text).replace(new RegExp(source, 'gi'), (...args) => {
        const groups = args[args.length - 1];
        return replace.replace(/\$<([^>]+)>/g, (_, name) => (groups && groups[name]) || '');
    });
}
const CODE = 'look';
function preview({ plan, draw, avatar, night, onTod }) {
    const host = h('div', { class: 'sx-st-preview' });
    const face = avatar ? `/characters/${encodeURIComponent(avatar)}` : '';
    const html = fillCard(cardSample(plan, CODE, { night, face }), cardFindSource(CODE, plan), assembleCard(draw, { code: CODE, plan, style: true })).trim();
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${frameCss()}</style><div class="msg">${html}</div>`;
    root.addEventListener('click', event => {
        const target = event.target instanceof Element ? event.target : null;
        if (target?.closest('[data-sxtod]')) {
            event.preventDefault();
            onTod();
        }
        else
            sxNav(target, '[data-sxcard]');
    });
    return host;
}
const kindText = one => (one.kind === sxT("Caf") ? `${one.low} ↔ ${one.high}` : one.kind === sxT("1Na") ? one.states.join(' / ') : one.what);
const items = plan => h('div', { class: 'sx-card sx-st-items' }, plan.vars.map(one => h('div', { class: 'sx-st-item' }, h('b', { text: one.name }), h('span', { text: kindText(one) }))), plan.lists.map(list => h('div', { class: 'sx-st-item' }, h('b', { text: list.name }), h('span', { text: (sxT("G6eokPla") + String(list.max) + sxT("v_cczw")) }), h('small', { text: (sxT("DJZrMfSEurU") + String(list.fields.map(field => field.name).join(sxT("4qk")))) }))));
function renderCardBar({ onLeave } = {}) {
    const status = h('p', { class: 'sx-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const body = h('div', { class: 'sx-body sx-st-body sx-cb-body' });
    const foot = h('footer', { class: 'sx-foot' });
    const wish = h('textarea', { class: 'sx-field', rows: 2, maxLength: 600, placeholder: sxT("TVEcxhm4xNl9UPmwM8bFMC-jGFr7lAkM5EO1QTCyDXZu390W8wC-fH0K0R4yc4"), attrs: { 'aria-label': sxT("WDD2fA_5Qvy") } });
    let notice = { text: '', kind: '' };
    let night = false;
    let source = null;
    let installed = null;
    let looked = null;
    let alive = true;
    const say = (text, kind = '') => { notice = { text, kind }; paint(getCardBar()); };
    async function look() {
        const avatar = currentCardAvatar();
        if (avatar === looked)
            return;
        looked = avatar;
        source = null;
        installed = null;
        const found = avatar ? await currentCardSource().catch(() => null) : null;
        const bar = found ? installedBar(await currentCharacter()) : null;
        if (!alive || looked !== avatar)
            return;
        source = found;
        installed = bar;
        paint(getCardBar());
    }
    async function fresh(job) {
        const now = await currentCardSource();
        if (!now)
            throw new Error(sxT("znHkIbz7eAUBCoR7Pz2X8qblbMDUqhdmHCL1ALbhfaksprd7d8v"));
        if (job && job.source?.avatar !== now.avatar)
            throw new Error((sxT("vCxBGRXz4UC4qw") + String(job.source?.name) + sxT("FklRbgIxPxSXUio32cQUQrKyds0Y7IAu8i7ubgU3")));
        return now;
    }
    const run = task => async () => {
        notice = { text: '', kind: '' };
        try {
            await task();
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    };
    const begin = run(async () => {
        const { cardBlocked } = await import("./install2.js?v=0.67.2");
        const blocked = cardBlocked();
        if (blocked)
            throw new Error(blocked);
        await startCardBar({ source: await fresh(), wish: wish.value });
    });
    async function openRedo() {
        const { openRedoSheet } = await import("./redoSheet.js?v=0.67.2");
        if (!alive)
            return;
        const job = getCardBar();
        openRedoSheet({
            wish: wish.value || job.wish, canRevise: !!job.draw,
            onPick(way, text) {
                if (way !== 'revise')
                    wish.value = text;
                if (way === 'restart')
                    begin();
                else if (way === 'redraw')
                    run(async () => redrawCardBar({ source: await fresh(job), wish: text }))();
                else
                    run(async () => {
                        if (await reviseCardBar({ source: await fresh(job), change: text }))
                            say(sxT("LeToEYTsszH4kg3D8VhZO4"), 'ok');
                    })();
            },
        });
    }
    const stale = job => job.status !== 'running' && !!job.plan && job.source?.avatar !== looked;
    function paintStatus(job, mine) {
        const text = job.status === 'running' ? (job.step === 'plan' ? sxT("CJcWMT0TjumhhjFpc6TAmiExzXUB2JNnn4H9QWibCl3CzJX2gJv") : job.step === 'revise' ? sxT("1YClSsribVf2dWJoU4qeqv0P") : (sxT("Wue11rg9") + String(job.plan?.looks[0].name || '') + sxT("PFu8CI")))
            : notice.text || (job.status === 'error' ? job.error : mine ? job.fault || (job.draw ? (sxT("XOk") + String(job.plan.looks[0].name) + sxT("sULcg4z-pBk")) : '') : '');
        status.textContent = text;
        status.dataset.kind = job.status === 'running' ? '' : notice.text ? notice.kind : job.status === 'error' || (mine && job.fault) ? 'error' : '';
    }
    function manage(job, mine) {
        if (!installed)
            return null;
        const remove = h('button', { type: 'button', class: 'sx-lib-del', text: sxT("-QkJdai_9ZU6EFdW") });
        remove.addEventListener('click', () => {
            if (!tapTwice(remove, sxT("FwNOqufmzgRfRWL-pq9")))
                return;
            run(async () => { await (await import("./install2.js?v=0.67.2")).removeCardBar(looked); looked = null; say(sxT("GkqacWoTnk8A_0wS-C-_YYww7mC0Oh6id5QMPLhU5zqXIvT23suVOBNYM0D91LuJMRi2ivXpLflxBWVC8_RbLjBXHgGr51Zc"), 'ok'); })();
        });
        const again = mine || job.status === 'running' ? null : h('button', { type: 'button', class: 'sx-btn', text: sxT("MiQSJyBsbk_WkDd9") });
        again?.addEventListener('click', run(async () => {
            const saved = await readCardLook(installed.book);
            if (!saved)
                throw new Error(sxT("J6ZCxbNwvo0AFyc4UQlEXdGNDXbHLt3roQV6PKwpJq2g-obFQqKl0LWpbCxV-xHaBNf-p4"));
            adoptCardBar({ source, ...saved });
        }));
        return h('section', { class: 'sx-card sx-st-manage', attrs: { 'aria-label': sxT("1kyEK8sr3dtEUht6prMDP4") } }, h('div', { class: 'sx-st-under' }, h('div', { class: 'sx-st-installed' }, h('b', { text: sxT("prZopTbuLoopUYt6prMDP4") }), installed.look ? h('small', { text: (sxT("XOk") + String(installed.look) + sxT("Xqk")) }) : null), again), remove);
    }
    const ownMvu = () => (source && ownsMvu() ? h('p', { class: 'sx-note', text: sxT("uSfggYhq7PigiDLpdV1z3o_KXbpbBDtuUmpVI03QvnyJPrTBpNl8KkAP5ohj7cukrJ2Ja5w8KlqQNN9NfCa") }) : null);
    function paint(job) {
        if (!alive)
            return;
        const mine = !!job.plan && !stale(job);
        paintStatus(job, mine);
        const who = h('p', { class: 'sx-st-who', text: source ? (sxT("2n028I") + String(source.name) + sxT("OS30i59dYTeEHO5ebK_RyLDQkWuWqC66muR8fYMStTI")) : looked === null || looked ? sxT("LnCZ-hEdmHBXKVxR") : sxT("gsnJ5K9V1RiVKICX-HotHuBRY7gCERhK") });
        if (job.status === 'running' && !job.plan)
            replace(body, h('p', { class: 'sx-empty', text: sxT("L1I4Qg7RnpWIzpNXojG") }));
        else if (!mine && job.status !== 'running')
            replace(body, [who, h('span', { class: 'sx-label', text: sxT("WDD2fA_5Qvy") }), wish, ownMvu(), manage(job, mine)]);
        else {
            const tods = h('div', { class: 'sx-seg sx-st-tod', attrs: { role: 'group', 'aria-label': sxT("UpXf0Dt-NFQ") } }, [[sxT("EGYDQ4"), false], [sxT("XZZDQ4"), true]].map(([label, value]) => h('button', { type: 'button', text: label, attrs: { 'aria-pressed': String(night === value) }, on: { click: () => { night = value; paint(getCardBar()); } } })));
            const stage = job.draw ? preview({ plan: job.plan, draw: job.draw, avatar: job.source?.avatar, night, onTod: () => { night = !night; paint(getCardBar()); } })
                : h('p', { class: 'sx-empty sx-st-empty', text: job.status === 'running' ? (sxT("6JSv-9bXhn4") + String(job.plan.looks[0].name) + sxT("PFu8CI")) : job.fault || sxT("1gGrRabX8t4") });
            const again = !job.draw && job.status !== 'running' ? h('button', { type: 'button', class: 'sx-btn', text: sxT("Vgirty"), on: { click: run(async () => redrawCardBar({ source: await fresh(job), wish: wish.value || job.wish })) } }) : null;
            replace(body, [h('div', { class: 'sx-st-bar' }, h('b', { class: 'sx-st-name', text: job.plan.looks[0].name }), tods), stage, h('div', { class: 'sx-st-under' }, who, again), h('span', { class: 'sx-label', text: sxT("vCwxfjZkiMNQwy") }), items(job.plan), manage(job, mine)]);
        }
        if (job.status === 'running')
            replace(foot, h('div', { class: 'sx-row-btns' }, h('button', { type: 'button', class: 'sx-btn', text: sxT("xZcCBw"), on: { click: stopCardBar } })));
        else if (mine) {
            const put = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("YCAG8_89_dJFJI"), disabled: !job.draw });
            put.addEventListener('click', async () => {
                put.disabled = true;
                put.textContent = sxT("WunzvlAm");
                await run(async () => {
                    const { installCardBar } = await import("./install2.js?v=0.67.2");
                    const { text, left } = await installCardBar({ avatar: job.source.avatar, name: job.source.name, plan: job.plan, draw: job.draw, leave: onLeave });
                    if (left)
                        toast('success', text);
                    else {
                        looked = null;
                        say(text, 'ok');
                    }
                })();
            });
            replace(foot, h('div', { class: 'sx-row-btns' }, h('button', { type: 'button', class: 'sx-btn', text: sxT("hTykV4_7"), on: { click: openRedo } }), put));
        }
        else
            replace(foot, h('div', { class: 'sx-row-btns' }, h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("xNao0VELhCI"), disabled: !source, on: { click: begin } })));
        look();
    }
    const unwatch = watchCardBar(job => {
        if (job.status === 'running')
            notice = { text: '', kind: '' };
        paint(job);
    });
    const ctx = getContext();
    const changed = () => { looked = null; look(); };
    const type = ctx?.eventTypes?.CHAT_CHANGED;
    if (type)
        ctx.eventSource?.on?.(type, changed);
    return {
        status, body, foot,
        repaint: () => { looked = null; paint(getCardBar()); },
        dispose() {
            alive = false;
            unwatch();
            if (type)
                ctx.eventSource?.removeListener?.(type, changed);
        },
    };
}
const view = Object.freeze(Object.defineProperty({
    __proto__: null,
    renderCardBar
}, Symbol.toStringTag, { value: 'Module' }));
export { assembleCard as a, cardPageCss as b, cardFindSource as c, view as v };
