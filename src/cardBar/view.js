import { sxT } from "../textTable.js?v=0.58.2";
import { h, replace } from "../shared/dom.js?v=0.58.2";
import { errorText } from "../shared/text.js?v=0.58.2";
import { tapTwice } from "../shared/tapTwice.js?v=0.58.2";
import { getContext, toast } from "../host/context.js?v=0.58.2";
import { currentCardAvatar, currentCharacter } from "../host/characters.js?v=0.58.2";
import { currentCardSource } from "./source.js?v=0.58.2";
import { getCardBar, watchCardBar, startCardBar, redrawCardBar, reviseCardBar, stopCardBar, adoptCardBar } from "./job.js?v=0.58.2";
import { installedBar, ownsMvu, readCardLook } from "./store.js?v=0.58.2";
import { cardFindSource, cardSample } from "./block.js?v=0.58.2";
import { assembleCard, fillCard } from "./look.js?v=0.58.2";
import { sxNav } from "../statusBar/start.js?v=0.58.2";
import { frameCss } from "../statusBar/preview.js?v=0.58.2";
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
export function renderCardBar({ onLeave } = {}) {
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
        const { cardBlocked } = await import("./install.js?v=0.58.2");
        const blocked = cardBlocked();
        if (blocked)
            throw new Error(blocked);
        await startCardBar({ source: await fresh(), wish: wish.value });
    });
    async function openRedo() {
        const { openRedoSheet } = await import("../statusBar/redoSheet.js?v=0.58.2");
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
                    run(async () => { if (await reviseCardBar({ source: await fresh(job), change: text }))
                        say(sxT("LeToEYTsszH4kg3D8VhZO4"), 'ok'); })();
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
            run(async () => { await (await import("./install.js?v=0.58.2")).removeCardBar(looked); looked = null; say(sxT("GkqacWoTnk8A_0wS-C-_YYww7mC0Oh6id5QMPLhU5zqXIvT23suVOBNYM0D91LuJMRi2ivXpLflxBWVC8_RbLjBXHgGr51Zc"), 'ok'); })();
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
                    const { installCardBar } = await import("./install.js?v=0.58.2");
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
    const unwatch = watchCardBar(job => { if (job.status === 'running')
        notice = { text: '', kind: '' }; paint(job); });
    const ctx = getContext();
    const changed = () => { looked = null; look(); };
    const type = ctx?.eventTypes?.CHAT_CHANGED;
    if (type)
        ctx.eventSource?.on?.(type, changed);
    return {
        status, body, foot,
        repaint: () => { looked = null; paint(getCardBar()); },
        dispose() { alive = false; unwatch(); if (type)
            ctx.eventSource?.removeListener?.(type, changed); },
    };
}
