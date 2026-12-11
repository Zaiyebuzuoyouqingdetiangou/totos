import { sxT } from "../textTable.js?v=0.32.0";
import { h, replace } from "../shared/dom.js?v=0.32.0";
import { errorText } from "../shared/text.js?v=0.32.0";
import { fieldValue } from "../prompt/sections.js?v=0.32.0";
import { currentPersona, readPersona, personaAvatarUrl } from "../host/personas.js?v=0.32.0";
import { currentCharacter } from "../host/characters.js?v=0.32.0";
import { getStatus, watchStatus, startStatus, redrawLook, stopStatus, reviseStatus, redrawPage } from "./job.js?v=0.32.0";
import { getJob } from "../generate/job.js?v=0.32.0";
import { shapeOfResult, shapeOfPersona, statusTextOf, shapeToSend } from "./shape.js?v=0.32.0";
import { renderPreview } from "./preview.js?v=0.32.0";
import { renderManage } from "./manage.js?v=0.32.0";
import { hasOldInstalls } from "./store.js?v=0.32.0";
let upgraded = false;
export function renderStatusTab({ getProfile }) {
    if (!upgraded && hasOldInstalls()) {
        upgraded = true;
        import("./install.js?v=0.32.0").then(install => install.upgradeOldInstalls()).catch(error => console.warn(sxT("7J3F8yDgFNtsQW74U1JDks4l7OxpBvOFz_UVLXmrIC9"), error));
    }
    const status = h('p', { class: 'sx-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const body = h('div', { class: 'sx-body sx-st-body' });
    const foot = h('footer', { class: 'sx-foot' });
    const wish = h('textarea', { class: 'sx-field', rows: 2, placeholder: sxT("wWiSyIye4J9qEmqsFu1nNIUpZ-Bq6-bEbQru1svONw3mLehh83wjgY5-Z2yuObaBfjIL6JdG"), attrs: { 'aria-label': sxT("WDD2fA_5Qvy") } });
    const shapeInput = h('input', { class: 'sx-field', maxLength: 60, placeholder: sxT("Shnyk3Z26XHVmkqJFSUFEI"), attrs: { 'aria-label': sxT("DBwv1yov") } });
    let shape = null;
    let shapeKey = null;
    let shapeTouched = false;
    shapeInput.addEventListener('input', () => { shapeTouched = true; });
    let notice = { text: '', kind: '' };
    let picked = 0;
    let night = false;
    let page = 1;
    let chosen = null;
    let target = null;
    let alive = true;
    const say = (text, kind = '') => { notice = { text, kind }; paint(getStatus()); };
    const count = n => ['', sxT("4L4"), sxT("tL4"), sxT("Ts4"), sxT("DgI")][n] || String(n);
    async function findTarget(job) {
        const source = chosen || (job.source?.kind === 'persona' && !stale(job) ? job.source : null);
        const persona = source ? await readPersona(source.id) : await currentPersona();
        if (!alive)
            return;
        const next = persona ? { id: persona.id, name: persona.name || '' } : null;
        if (next?.id !== target?.id || next?.name !== target?.name) {
            target = next;
            paint(getStatus());
        }
    }
    async function findShape() {
        const text = getProfile();
        const key = chosen ? `p:${chosen.id}` : text.trim() ? `r:${fieldValue(text, sxT("yYS1qI"))}:${text.length}` : target ? `p:${target.id}` : '';
        if (key === shapeKey)
            return;
        shapeKey = key;
        const found = !key ? { name: '', how: '' } : key.startsWith('r:') ? shapeOfResult(text, getJob().symbol) : await shapeOfPersona(key.slice(2));
        if (!alive || key !== shapeKey)
            return;
        shape = found;
        if (!shapeTouched)
            shapeInput.value = found.name;
    }
    async function worldText() {
        const card = await currentCharacter();
        return card ? [card.name, card.description, card.scenario].filter(Boolean).join('\n') : '';
    }
    async function personaSource(persona) {
        const { readWholePersona } = await import("../personaTools/whole.js?v=0.32.0");
        return { kind: 'persona', id: persona.id, name: persona.name || '', text: (await readWholePersona(persona)).text };
    }
    async function begin() {
        notice = { text: '', kind: '' };
        try {
            let source;
            const text = getProfile();
            if (chosen || !text.trim()) {
                const persona = chosen ? await readPersona(chosen.id) : await currentPersona();
                if (!persona)
                    throw new Error(chosen ? sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv") : sxT("zmrM6buafsIL1h4Ufs-sIJ-M79QuJp92O1czKdtYndtv3a4fxms50cxOM0O_vLplpIbJsozVDjhEYD-7"));
                source = await personaSource(persona);
            }
            else {
                source = { kind: 'result', name: fieldValue(text, sxT("yYS1qI")), text: statusTextOf(text) };
            }
            const sent = shapeToSend(shapeInput.value, shape);
            if (sent)
                source.shape = sent;
            picked = 0;
            page = 1;
            await startStatus({ source, world: await worldText(), wish: wish.value });
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    }
    async function sourceAgain(job) {
        const kept = job.source || {};
        let source;
        if (kept.kind === 'persona' && kept.id) {
            const persona = await readPersona(kept.id);
            if (!persona)
                throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
            source = await personaSource(persona);
        }
        else {
            const text = getProfile();
            if (!text.trim())
                throw new Error(sxT("Hhbvfxdsk-6RCQJGnfmEnxRsHBzQ2688iVwMs_tNXsawAPa-d8v"));
            source = { kind: 'result', name: fieldValue(text, sxT("yYS1qI")), text: statusTextOf(text) };
        }
        const sent = kept.shape || shapeToSend(shapeInput.value, shape);
        if (sent)
            source.shape = sent;
        return source;
    }
    async function revise(change) {
        notice = { text: '', kind: '' };
        try {
            const job = getStatus();
            const source = await sourceAgain(job);
            await reviseStatus({ source, world: await worldText(), change, look: Math.min(picked, (job.plan?.looks.length || 1) - 1) });
            const after = getStatus();
            if (!after.fault && after.plan !== job.plan) {
                picked = 0;
                say(sxT("LeToEYTsszH4kg3D8VhZO4"), 'ok');
            }
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    }
    async function redrawOnePage(n, text) {
        notice = { text: '', kind: '' };
        try {
            const job = getStatus();
            const source = await sourceAgain(job);
            page = n;
            await redrawPage({ page: n, wish: text, source, look: picked });
            if (!getStatus().fault)
                say((sxT("XOk") + String(job.plan.pages[n - 2].name) + sxT("1F-UAa3XOJNcJB0fTo5bY_Dl")), 'ok');
        }
        catch (error) {
            say(errorText(error), 'error');
        }
    }
    async function openRedo() {
        const { openRedoSheet } = await import("./redoSheet.js?v=0.32.0");
        if (!alive)
            return;
        const job = getStatus();
        openRedoSheet({
            wish: wish.value,
            canRevise: !!job.looks[picked],
            pages: (job.plan?.pages || []).map(one => one.name),
            page,
            onPick(way, text, which) {
                if (way === 'page') {
                    redrawOnePage(which, text);
                    return;
                }
                page = 1;
                if (way === 'revise') {
                    revise(text);
                    return;
                }
                wish.value = text;
                if (way === 'restart') {
                    begin();
                    return;
                }
                notice = { text: '', kind: '' };
                redrawLook(picked, text);
            },
        });
    }
    async function install() {
        const job = getStatus();
        if (!target) {
            say(sxT("iLdFs6z5EjOqAOr7xbtjhMA1QFYYWPBWLvAHc4NzQajetcJKmeW21fijwH9E6VNdmKw"), 'error');
            return;
        }
        try {
            const { installStatus } = await import("./install.js?v=0.32.0");
            say(await installStatus({ personaId: target.id, plan: job.plan, looks: job.looks, look: picked }), 'ok');
        }
        catch (error) {
            say(errorText(error, sxT("8v4JBBVpW9mlEqAPlRiBL4FXqVf")), 'error');
        }
    }
    function paintStatus(job) {
        const done = job.looks.filter(Boolean).length;
        if (job.page) {
            status.textContent = (sxT("Aetnu7bXhn4") + String(job.page.name) + sxT("pl-e8153H27erw"));
            status.dataset.kind = '';
        }
        else if (job.status === 'running') {
            const one = job.looks.length === 1 ? job.plan?.looks[0]?.name : '';
            status.textContent = job.step === 'revise' ? sxT("1YClSsribVf2dWJoU4qeqv0P") : job.step === 'plan' ? sxT("xUsScQ-I58jjLdevZBLbVzG8epP7MEfQe_IHW4") : one ? (sxT("Wue11rg9") + String(one) + sxT("PFu8CI")) : (sxT("BZTrty") + String(count(job.looks.length)) + sxT("XnQ1Skd774H3EcYJxyvdBv_g") + String(done) + " / " + String(job.looks.length));
            status.dataset.kind = '';
        }
        else if (notice.text) {
            status.textContent = notice.text;
            status.dataset.kind = notice.kind;
        }
        else if (job.fault) {
            status.textContent = job.fault;
            status.dataset.kind = 'error';
        }
        else if (job.status === 'error') {
            status.textContent = job.error;
            status.dataset.kind = 'error';
        }
        else {
            const failed = job.failed.map((text, i) => (text ? (sxT("XOk") + String(job.plan?.looks[i]?.name) + sxT("sUarRabXCfQ")) : '')).filter(Boolean);
            const drawing = job.drawing.findIndex(Boolean);
            status.textContent = job.plan && !stale(job) ? (drawing >= 0 ? (sxT("Wue11rg9") + String(job.plan.looks[drawing]?.name) + sxT("PFu8CI")) : failed.length ? ("" + String(failed.join(sxT("X67"))) + sxT("cMU-J8B-AVVJkbXK")) : job.looks.length === 1 ? (sxT("XOk") + String(job.plan.looks[0].name) + sxT("sULcg4z-pBk")) : ("" + String(count(job.looks.length)) + sxT("R_4e8M68rXt6bZfUUwZI9FJVAg1RtNFiCzh3lHMSlEQ"))) : '';
            status.dataset.kind = '';
        }
    }
    function lookTabs(job) {
        if (job.plan.looks.length === 1)
            return h('b', { class: 'sx-st-name', text: job.plan.looks[0].name });
        return h('div', { class: 'sx-seg sx-st-looks', attrs: { role: 'group', 'aria-label': sxT("qhpUDy") } }, job.plan.looks.map((look, i) => h('button', {
            type: 'button', attrs: { 'aria-pressed': String(i === picked) },
            on: { click: () => { picked = i; paint(getStatus()); } },
        }, look.name, job.drawing[i] ? h('i', { class: 'sx-st-wait', attrs: { 'aria-label': sxT("yFiIZ0SR") } }) : job.failed[i] ? h('i', { class: 'sx-st-bad', attrs: { 'aria-label': sxT("4zs117LD") } }) : null)));
    }
    function stage(job) {
        const draw = job.looks[picked];
        const look = job.plan.looks[picked];
        if (draw)
            return renderPreview({ plan: job.plan, draw, look: picked, night, page, onPage: n => { page = n; }, avatar: personaAvatarUrl(target?.id), onPick: i => { picked = i; paint(getStatus()); }, onTod: () => { night = !night; paint(getStatus()); } });
        return h('p', { class: 'sx-empty sx-st-empty', text: job.drawing[picked] ? (sxT("6JSv-9bXhn4") + String(look.name) + sxT("PFu8CI")) : job.failed[picked] || sxT("k6yGB28X1p1qruskhmG") });
    }
    function items(job) {
        return h('div', { class: 'sx-card sx-st-items' }, job.plan.items.map(item => h('div', { class: 'sx-st-item' }, h('b', { text: item.name }), h('span', { text: item.kind === sxT("NYa8X4") ? `${item.low} ↔ ${item.high}` : item.states.join(' / ') }), item.only ? h('small', { text: item.only }) : null)));
    }
    function stale(job) {
        if (job.status === 'running' || !job.plan)
            return false;
        if (chosen)
            return job.source?.kind !== 'persona' || job.source.id !== chosen.id;
        return job.source?.kind === 'result' && (job.source.name || '') !== fieldValue(getProfile(), sxT("yYS1qI"));
    }
    function paint(job) {
        if (!alive)
            return;
        paintStatus(job);
        const fresh = !job.plan || stale(job);
        const manage = target ? renderManage(target.id, { say, onChange: () => paint(getStatus()), names: job.plan?.looks.map(look => look.name) }) : null;
        const who = h('p', { class: 'sx-st-who' }, target ? (sxT("JXLIZ3g9") + String(target.name || sxT("WEHjZbW4")) + sxT("PFumP4")) : sxT("56f4QHI3L9PizDOsJ1w"));
        if (fresh) {
            replace(body, job.status === 'running'
                ? [h('p', { class: 'sx-empty', text: sxT("L1I4Qg7RnpWIzpNXojG") })]
                : [who, h('span', { class: 'sx-label', text: sxT("DBwv1yov") }), shapeInput, h('span', { class: 'sx-label', text: sxT("WDD2fA_5Qvy") }), wish, manage]);
        }
        else {
            const dayNight = h('div', { class: 'sx-seg sx-st-tod', attrs: { role: 'group', 'aria-label': sxT("UpXf0Dt-NFQ") } }, [[sxT("EGYDQ4"), false], [sxT("XZZDQ4"), true]].map(([label, value]) => h('button', {
                type: 'button', text: label, attrs: { 'aria-pressed': String(night === value) }, on: { click: () => { night = value; paint(getStatus()); } },
            })));
            const redraw = job.looks[picked] ? null : h('button', { type: 'button', class: 'sx-btn', text: job.plan.looks.length === 1 ? sxT("Vgirty") : sxT("t6GQ0u89D-cqx4"), disabled: job.drawing[picked] || job.status === 'running' });
            redraw?.addEventListener('click', () => { notice = { text: '', kind: '' }; redrawLook(picked, wish.value); });
            replace(body, [
                h('div', { class: 'sx-st-bar' }, lookTabs(job), dayNight),
                stage(job),
                h('div', { class: 'sx-st-under' }, who, redraw),
                h('span', { class: 'sx-label', text: sxT("hSKQ0V6OpF8") }), items(job),
                manage,
            ]);
        }
        if (job.status === 'running') {
            const stop = h('button', { type: 'button', class: 'sx-btn', text: sxT("xZcCBw") });
            stop.addEventListener('click', () => stopStatus());
            replace(foot, h('div', { class: 'sx-row-btns' }, stop));
        }
        else if (!fresh) {
            const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("hTykV4_7") });
            again.addEventListener('click', openRedo);
            const put = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("mVj5JW2gpX9"), disabled: !job.looks[picked] });
            put.addEventListener('click', async () => { put.disabled = true; await install(); });
            replace(foot, h('div', { class: 'sx-row-btns' }, again, put));
        }
        else {
            const start = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("xNao0VELhCI"), disabled: !chosen && !getProfile().trim() && !target });
            start.addEventListener('click', begin);
            replace(foot, h('div', { class: 'sx-row-btns' }, start));
        }
        findTarget(job);
        findShape();
    }
    const unwatch = watchStatus(job => { if (job.status === 'running')
        notice = { text: '', kind: '' }; paint(job); });
    paint(getStatus());
    return {
        status, body, foot,
        repaint: () => paint(getStatus()),
        setPersona(persona) {
            chosen = persona?.id ? { id: persona.id, name: persona.name || '' } : null;
            shapeKey = null;
            shapeTouched = false;
            shapeInput.value = '';
            notice = { text: chosen ? (sxT("2n028I") + String(chosen.name || sxT("WEHjZbW4")) + sxT("plFn-QgJDE9Xlw")) : '', kind: '' };
            paint(getStatus());
        },
        dispose() { alive = false; unwatch(); },
    };
}
