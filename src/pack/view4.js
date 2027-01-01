import { sxT } from "../textTable.js?v=0.82.0";
import { e as errorText, z as personaById, L as h, t as fieldValue, a7 as personaAvatarUrl, S as growing, r as readPersona, q as splitSections, O as icon, T as autoGrow, P as replace } from "./idle.js?v=0.82.0";
import { e as getSettings } from "./boot.js?v=0.82.0";
import { c as avatarSectionOf, p as parseAvatarPrompt, d as buildAvatarPromptRequest, e as parseAvatarPromptReply } from "./avatarPrompt.js?v=0.82.0";
import { readRecord, saveRecord, keyForLore, keyForPersona, keyOf, writtenTo } from "./store.js?v=0.82.0";
import { ak as trackTask, an as loreText, ao as loreCandidates, ap as pickLorePerson } from "./panel.js?v=0.82.0";
import { d as drawAvatar, b as backendName, a as backendStatus } from "./backends.js?v=0.82.0";
import { a3 as sendChat } from "./chat.js?v=0.82.0";
import { useAvatarOn, useAvatar } from "./apply2.js?v=0.82.0";
import { hasOldAvatar, restorePersonaAvatar } from "./persona.js?v=0.82.0";
import { c as costNote } from "./cost.js?v=0.82.0";
import "./ball.js?v=0.82.0";
const HAN = /\p{Script=Han}/u;
function promptOf(output) {
    const body = avatarSectionOf(output);
    if (!body)
        return null;
    const parsed = parseAvatarPrompt(body, 'nai5-natural');
    if (!parsed.tags && parsed.nl && !HAN.test(parsed.nl))
        return { nl: '', tags: parseAvatarPrompt(body, 'nai45-tags').tags };
    return parsed.nl || parsed.tags ? parsed : null;
}
const state = { status: 'idle', key: '', result: '', error: '' };
const listeners = new Set();
let controller = null;
function emit() {
    const snapshot = { ...state };
    for (const fn of listeners) {
        try {
            fn(snapshot);
        }
        catch { }
    }
}
function watchAvatar(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
const avatarState = () => ({ ...state });
async function run(key, status, task) {
    if (state.status !== 'idle')
        throw new Error(state.status === 'drawing' ? sxT("FjqJ5VXxHFKZslw_fRx407T3KhaWYVLo") : sxT("xUsScvXCxkrCIAeRgFtJJ2LPSSOyHjw4pxGA04"));
    controller = new AbortController();
    Object.assign(state, { status, key, result: '', error: '' });
    emit();
    try {
        await task(controller.signal);
        state.result = 'ok';
    }
    catch (error) {
        state.result = controller.signal.aborted ? '' : 'bad';
        state.error = controller.signal.aborted ? '' : errorText(error);
    }
    finally {
        controller = null;
        state.status = 'idle';
        emit();
    }
}
function stopAvatar() {
    controller?.abort();
}
function writeAvatarPrompt({ key, output, name, personaId = '', target = 'user' }) {
    const format = getSettings().image.format;
    return run(key, 'writing', async (signal) => {
        const request = buildAvatarPromptRequest({ persona: { name, text: output }, format, target });
        const raw = await sendChat({ system: request.systemPrompt, user: request.userPrompt, maxTokens: request.maxOutputTokens, signal });
        const prompt = parseAvatarPromptReply(raw, format);
        const record = await readRecord(key);
        await saveRecord(key, { ...record, name: name || record.name, prompt, ...(personaId ? { personaId } : {}) });
    });
}
function drawAvatarFor({ key, name, prompt, personaId = '' }) {
    const { backend, format } = getSettings().image;
    return run(key, 'drawing', async (signal) => {
        const url = await drawAvatar({ backend, prompt, format, signal });
        const record = await readRecord(key);
        const image = /^data:/i.test(url) ? { path: '', dataUrl: url } : { path: url, dataUrl: '' };
        await saveRecord(key, { ...record, name: name || record.name, image, chosen: false, ...(personaId ? { personaId } : {}) });
    });
}
trackTask({
    key: 'avatar',
    texts: { busy: sxT("QeKHdbJRBA4"), ok: sxT("VqYU-slZn_TNuy"), bad: sxT("VqYU-tZPIB9Cby") },
    state: () => ({ busy: state.status !== 'idle', ok: state.result ? state.result === 'ok' : undefined }),
    watch: fn => { listeners.add(fn); },
    showing: () => !!document.querySelector('dialog.sx-panel[open] .sx-av-body')?.offsetParent,
});
const FORMAT_NAMES = Object.freeze({ 'nai5-natural': sxT("mFQuq4hKrp3HRFD37y7"), 'nai45-tags': sxT("rQ54Nw") });
const exists = id => !!personaById(id);
function pic(src, alt, blank) {
    const empty = text => h('div', { class: 'sx-av-pic sx-av-blank', text });
    if (!src)
        return empty(blank);
    const image = h('img', { class: 'sx-av-pic', attrs: { src, alt } });
    image.addEventListener('error', () => image.replaceWith(empty(sxT("LMirEDLs"))), { once: true });
    return image;
}
const figure = (node, caption, which) => h('figure', { class: 'sx-av-fig', dataset: { pic: which } }, node, h('figcaption', { text: caption }));
function renderAvatarTab({ getProfile, getTarget = () => 'user' }) {
    const status = h('p', { class: 'sx-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const body = h('div', { class: 'sx-body sx-av-body' });
    const foot = h('footer', { class: 'sx-foot' });
    const nl = h('textarea', { class: 'sx-field', rows: 4, attrs: { 'aria-label': sxT("ohLWGLkuVSt3Ubf_") } });
    const tags = h('textarea', { class: 'sx-field sx-av-tags', rows: 2, attrs: { 'aria-label': sxT("6iW_xLku4Dp3Ubf_"), spellcheck: 'false', autocapitalize: 'off' } });
    let notice = { text: '', kind: '' };
    let chosen = null;
    let output = '';
    let key = '';
    let record = null;
    let target = '';
    let old = false;
    let open = false;
    let stamp = 0;
    let alive = true;
    let pending = null;
    let saveTimer = 0;
    let seq = 0;
    const say = (text, kind = '') => { notice = { text, kind }; paint(); };
    let mode = '';
    let lore = null;
    const onLore = () => !chosen && (mode || (getProfile().trim() ? 'result' : 'lore')) === 'lore';
    const forChar = () => !chosen && !onLore() && getTarget() === 'char';
    const drawOnly = () => onLore() || forChar();
    function nameOf() {
        if (onLore())
            return lore?.name || '';
        if (chosen)
            return personaById(chosen.id)?.name || chosen.name || '';
        return fieldValue(output, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim() || personaById(target)?.name || '';
    }
    const promptNow = () => record?.prompt || promptOf(output);
    const imageNow = () => record?.image?.path || record?.image?.dataUrl || '';
    const busyHere = () => { const state = avatarState(); return state.status !== 'idle' && state.key === key; };
    const nowUrl = () => (target ? `${personaAvatarUrl(target)}${stamp ? `?t=${stamp}` : ''}` : '');
    function load() {
        const mine = ++seq;
        return (async () => {
            const profile = getProfile();
            let next;
            if (onLore()) {
                const nextKey = lore ? keyForLore(lore) : '';
                next = { key: nextKey, output: '', record: nextKey ? await readRecord(nextKey) : null, target: '' };
            }
            else if (chosen) {
                const nextKey = await keyForPersona(chosen.id, profile);
                next = { key: nextKey, output: profile.trim() && keyOf(profile) === nextKey ? profile : '', record: await readRecord(nextKey), target: exists(chosen.id) ? chosen.id : '' };
            }
            else {
                const nextKey = profile.trim() ? keyOf(profile) : '';
                const nextRecord = nextKey ? await readRecord(nextKey) : null;
                next = { key: nextKey, output: profile, record: nextRecord, target: nextRecord && !forChar() ? writtenTo(nextRecord, profile, exists) : '' };
            }
            const nextOld = next.target ? await hasOldAvatar(next.target) : false;
            if (mine !== seq || !alive)
                return;
            ({ key, output, record, target } = next);
            old = nextOld;
            const prompt = promptNow();
            if (document.activeElement !== nl && document.activeElement !== tags) {
                nl.value = prompt?.nl || '';
                tags.value = prompt?.tags || '';
            }
            paint();
        })();
    }
    function edited() {
        if (!record)
            return;
        record = { ...record, name: record.name || nameOf(), prompt: { nl: nl.value.trim(), tags: tags.value.trim() }, ...(chosen ? { personaId: chosen.id } : {}) };
        pending = { key, record };
        clearTimeout(saveTimer);
        saveTimer = setTimeout(flush, 800);
        paintFoot();
    }
    nl.addEventListener('input', () => { growing(nl); edited(); });
    tags.addEventListener('input', () => { growing(tags); edited(); });
    function flush() {
        clearTimeout(saveTimer);
        saveTimer = 0;
        const job = pending;
        pending = null;
        return job ? saveRecord(job.key, job.record) : null;
    }
    async function act(task, fallback) {
        notice = { text: '', kind: '' };
        try {
            await flush();
            const text = await task();
            if (text)
                say(text, 'ok');
        }
        catch (error) {
            say(errorText(error, fallback), 'error');
        }
        await load();
    }
    async function personaText() {
        const persona = await readPersona(chosen.id);
        if (!persona)
            throw new Error(sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv"));
        const { readWholePersona } = await import("./panel.js?v=0.82.0").then(n => n.aO);
        const { text } = await readWholePersona(persona);
        if (!text.trim())
            throw new Error(sxT("nmxS0Ydh9BmihEnNruOvxCLPW7FljFunQVwMs_TYhszyrJ5yd8v"));
        return text;
    }
    const personaId = () => chosen?.id || '';
    const withoutOld = text => splitSections(text).filter(item => item.title !== sxT("VqYU-B5QkvXq-I"))
        .map(item => (item.title ? (sxT("zcLPSbkDCn4") + String(item.title) + sxT("4FumaI") + String(item.body)) : item.body)).join('\n\n');
    const write = () => act(async () => writeAvatarPrompt({ key, output: onLore() ? await loreText(lore) : chosen ? await personaText() : withoutOld(output), name: nameOf(), personaId: personaId(), target: onLore() ? 'lore' : forChar() ? 'char' : 'user' }), sxT("8vqrkccbW9mlEqAPlRiBL4FXqVf"));
    const draw = () => act(() => drawAvatarFor({ key, name: nameOf(), prompt: { nl: nl.value.trim(), tags: tags.value.trim() }, personaId: personaId() }), sxT("8vXgKccbW9mlEqAPlRiBL4FXqVf"));
    const use = () => act(async () => { const text = chosen ? await useAvatarOn(key, chosen.id) : await useAvatar(output); stamp = Date.now(); return text; }, sxT("8vT_m_VpW9mlEqAPlRiBL4FXqVf"));
    const restore = () => act(async () => { await restorePersonaAvatar(target); stamp = Date.now(); return sxT("G8MZpzJubLVLI_i4d2hbY_Dl"); }, sxT("m-nBLRAGr1FliWLbyWPACq6uKD2F_4"));
    async function pick() {
        notice = { text: '', kind: '' };
        const found = await loreCandidates();
        if (!alive)
            return;
        if (!found.available) {
            say(found.reason, 'error');
            return;
        }
        pickLorePerson({ list: found.list, current: lore, onPick: item => { lore = item; mode = 'lore'; open = false; load(); } });
    }
    function switchTo(next) {
        if (next === (onLore() ? 'lore' : 'result'))
            return;
        flush();
        mode = next;
        notice = { text: '', kind: '' };
        open = false;
        load();
    }
    function whoSeg() {
        if (chosen)
            return null;
        const now = onLore() ? 'lore' : 'result';
        return h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("uvBtzLSR") } }, [['result', sxT("B1L-W5vS41hKuy")], ['lore', sxT("6SJGuAn4DBk")]].map(([value, label]) => h('button', { type: 'button', text: label, attrs: { 'aria-pressed': String(now === value) }, on: { click: () => switchTo(value) } })));
    }
    function aim(next) {
        flush();
        chosen = next;
        notice = { text: '', kind: '' };
        open = false;
        stamp = 0;
        load();
    }
    function paintStatus() {
        const state = avatarState();
        status.dataset.kind = '';
        if (busyHere())
            status.textContent = state.status === 'writing' ? sxT("1-XdSf5IP_Aat3PsL5Smh_uMQDf") : (sxT("BZTLty") + String(backendName(getSettings().image.backend)) + sxT("NtN8CI"));
        else if (notice.text) {
            status.textContent = notice.text;
            status.dataset.kind = notice.kind;
        }
        else if (state.key === key && state.result === 'bad') {
            status.textContent = state.error;
            status.dataset.kind = 'error';
        }
        else
            status.textContent = !chosen && !drawOnly() && record?.chosen && imageNow() ? sxT("19TwG8uhzt3hfiTnxRQrFUzFW7-SVRLVnlOI1mDkHsNxkVQ9d8v") : '';
    }
    function promptBox() {
        const format = getSettings().image.format;
        const title = h('b', { text: sxT("VqYU-B5QkvXq-I") });
        const chip = h('span', { class: 'sx-av-chip', text: FORMAT_NAMES[format] || FORMAT_NAMES['nai5-natural'] });
        if (!promptNow() && !busyHere()) {
            return h('div', { class: 'sx-av-box' }, h('div', { class: 'sx-av-fold' }, title, chip), h('p', { class: 'sx-av-none', text: chosen ? sxT("l4hqDxBMQ2YdqYGJcQjlQfFHjFb8YMWeLIRNHqT4Kfcx8NdgoopOnyu7Iw2RktkT8dZE0uyLMiAPEyRcBDYafI") : onLore() ? (sxT("8MGii-aTvpI7Ur2OGOnVvnYOqrRd4ygrxetzlKn9") + String(lore?.card ? sxT("G702F4u26nGFEStB") : sxT("YRj94QmmDkNpEFeXXqm")) + sxT("SfCf61XyntcerEtwhR-FCrbUZ5WF_4")) : (sxT("20RXP4") + String(forChar() ? sxT("yLZvm4") : sxT("ei94Dw")) + sxT("MgohODnAWDadJc2r_mXcAtNzllBvIRDKuEYzvWKXuWgQvleayRK2ZrTflSdCnBKmUZ0pBJyDaDQ")) }));
        }
        const head = h('button', { type: 'button', class: 'sx-av-fold', attrs: { 'aria-expanded': String(open) } }, title, chip, icon('down', 18));
        head.addEventListener('click', () => {
            open = !open;
            paintBody();
            if (open) {
                autoGrow(nl);
                autoGrow(tags);
            }
        });
        return h('div', { class: 'sx-av-box' }, head, h('div', { class: 'sx-av-fields', hidden: !open }, format === 'nai45-tags' ? null : h('label', { class: 'sx-av-label' }, h('span', { text: sxT("NtYCKw") }), nl), h('label', { class: 'sx-av-label' }, h('span', { text: sxT("rQ54Nw") }), tags), busyHere() ? null : h('div', { class: 'sx-av-redo' }, h('button', { type: 'button', class: 'sx-av-link', text: sxT("wC4Uf4VKr2WbJ4"), on: { click: write } }))));
    }
    function paintBody() {
        if (onLore() && !lore) {
            replace(body, whoSeg(), h('p', { class: 'sx-empty', text: sxT("kTM7PVOBwDjErF7kn-nz7q5kcGmczABeQHJAavbEPDuFiLjFv6R_Y7vZLRlF4tevt8E8U3pRY0qC5qEE-lK_8gEHhz7QAyA4Wzf") }));
            return;
        }
        if (!key) {
            replace(body, whoSeg(), h('p', { class: 'sx-empty', text: sxT("qR-LP7xSJa51KRFn0D-upJ6VxS3hEPjoXeR8a8sYhyswEReftXRPEFPAJl-ATSca9JzSiDxvuR4zdv_MlNXPh9ExcI6r9cx4S9r1UVgmBXtMwLOmBYIgLI") }));
            return;
        }
        const image = imageNow();
        const now = nowUrl();
        const name = nameOf() || (drawOnly() ? 'TA' : sxT("uPC"));
        const drawing = busyHere() && avatarState().status === 'drawing';
        const back = backendStatus(getSettings().image.backend);
        const who = chosen ? h('div', { class: 'sx-av-who' }, h('span', { text: (sxT("2n028I") + String(name) + sxT("sULcg7n-Hc4")) }), getProfile().trim() ? h('button', { type: 'button', class: 'sx-av-link', text: sxT("pIa8t1I7WVofSP369Xw"), on: { click: () => aim(null) } }) : null)
            : onLore() ? h('div', { class: 'sx-av-who' }, h('span', { text: (sxT("2n028I") + String(name) + sxT("PFurty")) }), h('button', { type: 'button', class: 'sx-av-link', text: sxT("yESQEV_i"), on: { click: pick } })) : null;
        const pictures = h('div', { class: 'sx-av-pics' }, now ? figure(pic(now, ("" + String(name) + sxT("LXIhdZ-6ZdXXJw")), ''), sxT("GpoLqw"), 'now') : null, now ? icon('right', 18) : null, figure(pic(image, ("" + String(name) + sxT("LTkQ0h-6ZdXXJw")), drawing ? sxT("Wue11PAm") : sxT("uxQnjLSR")), sxT("76W11zsW"), 'new'));
        const shown = image || now;
        const chat = h('div', { class: 'sx-av-chat' }, shown ? h('img', { class: 'sx-av-dot', attrs: { src: shown, alt: '' } }) : h('span', { class: 'sx-av-dot' }), h('span', { class: 'sx-av-say' }, h('b', { text: name }), h('span', { text: sxT("URmqYYwmMt2s_j2XhmG") })), h('small', { class: 'sx-av-tag', text: sxT("S1DRkt3r") }));
        replace(body, whoSeg(), who, pictures, onLore() ? h('small', { class: 'sx-av-note', text: lore.card ? sxT("lxxTEYI3L9s2UNRAXT9") : (sxT("rSCeFVT--n07D3ZK") + String(lore.book) + sxT("Xqk")) }) : chat, back.ready ? null : cannotDraw(back.short || back.text), drawOnly() && image ? h('small', { class: 'sx-av-note', text: (sxT("oZ2Lqw") + String(backendName(getSettings().image.backend)) + sxT("8PdCAal2f8zSIXR8RoF8YpQG")) }) : null, !chosen && !drawOnly() && image ? h('small', { class: 'sx-av-note', text: target ? (sxT("P1i2Ejg9") + String(personaById(target)?.name || name) + sxT("vBPiZqiCsMajrGqJmL7Dt4")) : sxT("m9IqqtqC_f0RSApZ_ZwfuxsPu0dNHVAJODJ1JvKY-7QNHI") }) : null, old ? h('button', { type: 'button', class: 'sx-av-undo', text: sxT("LMXDQVwnCgx9X_SaGWG"), on: { click: restore } }) : null, promptBox());
        autoGrow(nl);
        autoGrow(tags);
    }
    const cannotDraw = why => h('p', { class: 'sx-av-cannot' }, h('span', { text: (sxT("e95ZwDd-6NQCy9I_") + String(why.replace(new RegExp(sxT("76uiaI"), ""), '')) + sxT("y6-jmlzm58sEnMulATcNvBDl")) }), h('button', { type: 'button', class: 'sx-av-link', text: sxT("sdkDvMdH"), on: { click: async () => {
                const { panelApi } = await import("./panel.js?v=0.82.0").then(n => n.aV);
                await panelApi()?.go('settings');
                document.querySelector(sxT("-uNBJ0ni7wZQyAeWmxci9NP0FLYbBshLkeeLVhfkwXJkvrhOU1XQ5lLuFcMrkzFoEOvcFSfef2QuEILBitKPcuDTfJB_nHWR9RhKrZF23WEAcRSQBQ_Sx6rbHbQ"))?.scrollIntoView({ block: 'start' });
            } } }));
    function paintFoot() {
        if (onLore() && !lore) {
            foot.replaceChildren(h('div', { class: 'sx-row-btns' }, h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("ERjttWcHqgqIz5TXj1w"), on: { click: pick } })));
            return;
        }
        if (!key) {
            foot.replaceChildren();
            return;
        }
        const ready = backendStatus(getSettings().image.backend).ready;
        const button = (text, onClick, primary = false, disabled = false) => h('button', { type: 'button', class: `sx-btn${primary ? ' sx-btn-primary' : ''}`, text, disabled, on: { click: onClick } });
        const otherBusy = avatarState().status !== 'idle' && !busyHere();
        const hasPrompt = !!(nl.value.trim() || tags.value.trim()) || !!promptNow();
        const row = (...buttons) => foot.replaceChildren(h('div', { class: 'sx-row-btns' }, buttons));
        if (busyHere())
            row(button(sxT("xZujP4"), stopAvatar));
        else if (!hasPrompt) {
            row(button(sxT("96IgN69IM9NysdTmGA7"), write, true, otherBusy));
            foot.append(costNote());
        }
        else if (!imageNow())
            row(button(sxT("0fWUkte7"), draw, true, otherBusy || !ready));
        else if (drawOnly())
            row(button(sxT("0SocgPpkw-U"), draw, true, otherBusy || !ready));
        else
            row(button(sxT("0SocgPpkw-U"), draw, false, otherBusy || !ready), button(sxT("17-SuXOy6PlL1JDO"), use, true, otherBusy || (!!chosen && !target)));
    }
    function paint() {
        paintStatus();
        paintBody();
        paintFoot();
    }
    const unwatch = watchAvatar(state => {
        if (!alive)
            return;
        if (state.status === 'idle' && state.key === key)
            load();
        else
            paint();
    });
    return {
        status, body, foot,
        repaint() { notice = { text: '', kind: '' }; load(); },
        setPersona(persona) { aim(persona?.id ? { id: persona.id, name: persona.name || '' } : null); },
        dispose() { alive = false; unwatch(); flush(); },
    };
}
export { renderAvatarTab };
