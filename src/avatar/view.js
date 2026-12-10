import { sxT } from "../textTable.js?v=0.26.0";
import { h, autoGrow } from "../shared/dom.js?v=0.26.0";
import { errorText } from "../shared/text.js?v=0.26.0";
import { fieldValue } from "../prompt/sections.js?v=0.26.0";
import { getSettings } from "../settings.js?v=0.26.0";
import { personaById } from "../host/personas.js?v=0.26.0";
import { promptOf } from "./section.js?v=0.26.0";
import { keyOf, readRecord, saveRecord, writtenTo } from "./store.js?v=0.26.0";
import { backendStatus, backendName } from "./backends.js?v=0.26.0";
import { watchAvatar, avatarState, writeAvatarPrompt, drawAvatarFor, stopAvatar } from "./job.js?v=0.26.0";
import { useAvatar } from "./apply.js?v=0.26.0";
import { hasOldAvatar, restorePersonaAvatar } from "./persona.js?v=0.26.0";
const FORMAT_NAMES = Object.freeze({ 'nai5-natural': sxT("mFQuq4hKrp3HRFD37y7"), 'nai45-tags': sxT("rQ54Nw") });
const exists = id => !!personaById(id);
export function renderAvatarTab({ getProfile }) {
    const status = h('p', { class: 'sx-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const body = h('div', { class: 'sx-body sx-av-body' });
    const foot = h('footer', { class: 'sx-foot' });
    const nl = h('textarea', { class: 'sx-field', rows: 4, attrs: { 'aria-label': sxT("ohLWGLkuVSt3Ubf_") } });
    const tags = h('textarea', { class: 'sx-field sx-av-tags', rows: 2, attrs: { 'aria-label': sxT("6iW_xLku4Dp3Ubf_"), spellcheck: 'false', autocapitalize: 'off' } });
    let notice = { text: '', kind: '' };
    let output = '';
    let key = '';
    let record = null;
    let target = '';
    let old = false;
    let alive = true;
    let saveTimer = 0;
    let loading = null;
    const say = (text, kind = '') => { notice = { text, kind }; paint(); };
    const nameOf = () => fieldValue(output, sxT("yYS1qI")).split(new RegExp(sxT("JFPSOsyz9rAbRK5wVMW964"), ""))[0].trim() || personaById(target)?.name || '';
    const promptNow = () => record?.prompt || promptOf(output);
    const imageNow = () => record?.image?.path || record?.image?.dataUrl || '';
    const busyHere = () => { const state = avatarState(); return state.status !== 'idle' && state.key === key; };
    function load() {
        loading = (async () => {
            output = getProfile();
            key = output.trim() ? keyOf(output) : '';
            record = key ? await readRecord(key) : null;
            target = record ? writtenTo(record, output, exists) : '';
            old = target ? await hasOldAvatar(target) : false;
            const prompt = promptNow();
            if (document.activeElement !== nl && document.activeElement !== tags) {
                nl.value = prompt?.nl || '';
                tags.value = prompt?.tags || '';
            }
        })();
        return loading.then(() => { if (alive)
            paint(); });
    }
    function edited() {
        if (!record)
            return;
        record = { ...record, name: record.name || nameOf(), prompt: { nl: nl.value.trim(), tags: tags.value.trim() } };
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => { saveTimer = 0; saveRecord(key, record); }, 800);
        paintFoot();
    }
    nl.addEventListener('input', () => { autoGrow(nl); edited(); });
    tags.addEventListener('input', () => { autoGrow(tags); edited(); });
    const flush = () => { if (saveTimer) {
        clearTimeout(saveTimer);
        saveTimer = 0;
        return saveRecord(key, record);
    } return null; };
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
    const write = () => act(() => writeAvatarPrompt({ key, output, name: nameOf() }), sxT("8vqrkccbW9mlEqAPlRiBL4FXqVf"));
    const draw = () => act(() => drawAvatarFor({ key, name: nameOf(), prompt: { nl: nl.value.trim(), tags: tags.value.trim() } }), sxT("8vXgKccbW9mlEqAPlRiBL4FXqVf"));
    const use = () => act(() => useAvatar(output), sxT("8vT_m_VpW9mlEqAPlRiBL4FXqVf"));
    const restore = () => act(async () => { await restorePersonaAvatar(target); return sxT("G8MZpzJubLVLI_i4d2hbY_Dl"); }, sxT("m-nBLRAGr1FliWLbyWPACq6uKD2F_4"));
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
            status.textContent = record?.chosen && imageNow() ? sxT("19TwG8uhzt3hfiTnxRQrFUzFW7-SVRLVnlOI1mDkHsNxkVQ9d8v") : '';
    }
    function paintBody() {
        if (!key) {
            body.replaceChildren(h('p', { class: 'sx-empty', text: sxT("YpRW60RcdvJ02q_YOOG79KWPBB9ogQQJMAaInlNN_HXyTdkvqr5i_37y3rI") }));
            return;
        }
        const format = getSettings().image.format;
        const prompt = promptNow();
        const head = h('div', { class: 'sx-av-head' }, h('b', { text: sxT("VqYU-B5QkvXq-I") }), h('span', { class: 'sx-av-chip', text: FORMAT_NAMES[format] || FORMAT_NAMES['nai5-natural'] }));
        const editors = !prompt && !busyHere()
            ? h('p', { class: 'sx-empty sx-av-none', text: sxT("l48LDxBMQ2Qn5IflIk_ZENblXErLXMnKWrdcRMRrhly1hV21REx9F8FbIw2RktkT8dZE0uyLMiAPEyRcBDYafI") })
            : h('div', { class: 'sx-av-fields' }, format === 'nai45-tags' ? null : h('label', { class: 'sx-av-label' }, h('span', { text: sxT("NtYCKw") }), nl), h('label', { class: 'sx-av-label' }, h('span', { text: sxT("rQ54Nw") }), tags));
        const image = imageNow();
        const name = nameOf() || sxT("uPC");
        const back = backendStatus(getSettings().image.backend);
        const picture = image
            ? h('img', { class: 'sx-av-pic', attrs: { src: image, alt: ("" + String(name) + sxT("tCdUkte7")) } })
            : h('div', { class: 'sx-av-pic sx-av-blank', text: busyHere() && avatarState().status === 'drawing' ? sxT("Wue11PAm") : sxT("uxQnjLSR") });
        const chat = h('div', { class: 'sx-av-chat' }, image ? h('img', { class: 'sx-av-dot', attrs: { src: image, alt: '' } }) : h('span', { class: 'sx-av-dot' }), h('span', { class: 'sx-av-say' }, h('b', { text: name }), h('span', { text: sxT("URmqYYwmMt2s_j2XhmG") })));
        const where = target ? (sxT("P1i2Ejg9") + String(personaById(target)?.name || name) + sxT("vBPiZqiCsMajrGqJmL7Dt4")) : sxT("m9IqqtqC_f0RSApZ_ZwfuxsPu0dNHVAJODJ1JvKY-7QNHI");
        body.replaceChildren(head, editors, h('div', { class: 'sx-av-row' }, picture, h('div', { class: 'sx-av-side' }, h('small', { class: 'sx-av-note', text: sxT("B7XnhSny_Jdbsxu0") }), chat, h('small', { class: 'sx-av-note', dataset: { kind: back.ready ? '' : 'error' }, text: back.ready ? (sxT("Nbf") + String(backendName(getSettings().image.backend)) + sxT("oBvIKnl3-4GtqroPu2gbepz0ybSI34")) : ("" + String(back.text) + sxT("2KwSKZ6hsrVfcH20dB6iUuJ8")) }), image ? h('small', { class: 'sx-av-note', text: where }) : null, old ? h('button', { type: 'button', class: 'sx-av-undo', text: sxT("LMXDQVwnCgx9X_SaGWG"), on: { click: restore } }) : null)));
        autoGrow(nl);
        autoGrow(tags);
    }
    function paintFoot() {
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
        else if (!hasPrompt)
            row(button(sxT("96IgN69IM9NysdTmGA7"), write, true, otherBusy));
        else if (!imageNow())
            row(button(sxT("0fWUkte7"), draw, true, otherBusy || !ready));
        else
            row(button(sxT("0SocgPpkw-U"), draw, false, otherBusy || !ready), button(sxT("17-SuXOy6PlL1JDO"), use, true, otherBusy));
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
        dispose() { alive = false; unwatch(); flush(); },
    };
}
