import { sxT } from "../textTable.js?v=0.67.0";
import { L as h, e as errorText, t as fieldValue, ap as summaryLine, P as icon, R as formatCount, N as currentPersona } from "./idle.js?v=0.67.0";
import { z as rabbitFace, e as getSettings, v as saveSettingsLater, d as saveSettings } from "./boot.js?v=0.67.0";
import { I as getJob, O as stopJob, z as readGreetings } from "./chat.js?v=0.67.0";
import { W as greetingPicker, al as pickerTools, v as MODE_FIELDS, C as CUSTOM_GENDER_HINT, u as CUSTOM_GENDER_MAX, t as templateNote } from "./panel.js?v=0.67.0";
import { c as confirmFirst } from "./confirm.js?v=0.67.0";
import { startOpeningAdapt, startOpening, openInPanel, markSeen, restartOpening, openResult, useOpening, getOpening, isOurs, watchOpening } from "./flow2.js?v=0.67.0";
import "./ball.js?v=0.67.0";
const say = (...children) => h('div', { class: 'sx-as-ai' }, rabbitFace(), h('div', { class: 'sx-as-ai-body' }, children));
const text = (value, extra = '') => h('p', { class: `sx-as-say ${extra}`.trim(), text: value });
const button = (label, run, primary = false) => {
    const node = h('button', { type: 'button', class: `sx-btn${primary ? ' sx-btn-primary' : ''}`, text: label });
    node.addEventListener('click', run);
    return node;
};
function openingRoom(body, foot) {
    body.className = 'sx-body sx-as-body sx-op-body';
    let info;
    let picker = null;
    let tools = null;
    let chosen = null;
    let note = '';
    let working = false;
    let shown = '';
    let live = null;
    let alive = true;
    let me = null;
    let how = 'new';
    function pickView() {
        if (!picker) {
            picker = greetingPicker({ list: info.list, index: chosen ?? info.current, current: info.current, onChange: index => { chosen = index; tools?.refresh(); } });
            tools = pickerTools(picker, info);
            chosen = picker.index();
        }
        const settings = getSettings();
        const gender = h('select', { class: 'sx-op-gender', attrs: { 'aria-label': sxT("zQub44") } }, MODE_FIELDS.genderMode.options.map(([value, label]) => h('option', { value, text: label })));
        gender.value = settings.modes.genderMode;
        const own = h('textarea', { class: 'sx-field sx-op-own', rows: 2, maxLength: CUSTOM_GENDER_MAX, value: settings.modes.customGender || '', placeholder: CUSTOM_GENDER_HINT, attrs: { 'aria-label': sxT("BitGJAbd3ZVrEP0x") } });
        own.hidden = gender.value !== 'custom';
        own.addEventListener('input', () => { settings.modes.customGender = own.value; saveSettingsLater(); });
        gender.addEventListener('change', () => {
            settings.modes.genderMode = gender.value;
            saveSettings();
            own.hidden = gender.value !== 'custom';
            if (!own.hidden)
                own.focus();
        });
        const name = me?.name || '';
        const adapt = how === 'adapt' && !!name;
        const howBox = name ? h('select', { class: 'sx-op-how', attrs: { 'aria-label': sxT("HEV4EKRr") } }, h('option', { value: 'new', text: sxT("ZTykVzsW") }), h('option', { value: 'adapt', text: (sxT("NGN28I") + String(name) + sxT("Xqk")) })) : null;
        if (howBox) {
            howBox.value = adapt ? 'adapt' : 'new';
            howBox.addEventListener('change', () => { how = howBox.value; paint(true); });
        }
        const go = adapt
            ? button(sxT("B7f"), () => {
                if (!working)
                    confirmFirst((sxT("Le4HzTbegAAXmP3JVrVjO4") + String(name) + sxT("PFuRHw")), (sxT("pKCqFWl9azf4qw") + String(name) + sxT("XRqGEscOu-ZISfTNKXLh3T7fOEJfNdZIHgFmx_cU6_SzYKs-Ss6vuzoM_-LvDUZq7AH9sTHYSBeN_4Fz_Y2lY_J2OF7NI-skwnA697tCbSLJOdy_-7enHgyi7y2fnVjLEAnE-mk5FZ39TPPxCqbocbg5I9a")), () => run(() => startOpeningAdapt(picker.index())));
            }, true)
            : button(sxT("XtNdv4"), () => {
                if (!working)
                    confirmFirst(sxT("2vUrAkhwRdViNBAIKIymLtoMsHw"), sxT("mCRrN3coPafSNUq4th50Ietw28jYDQqooiRHW_IxxMdMcvBCbUQDprU23OJcAicaVhM6fYXe9S7xWHwu4LVLMcgWL6mj_YkcqDTIU_czn3zhNQG9BYIgLI"), () => run(() => startOpening(picker.index(), gender.value)));
            }, true);
        async function run(start) {
            if (working)
                return;
            working = true;
            note = '';
            go.disabled = true;
            try {
                await start();
            }
            catch (error) {
                note = errorText(error);
            }
            working = false;
            paint(true);
        }
        const tpl = templateNote({ any: true });
        const tweak = h('button', { type: 'button', class: 'sx-as-link', text: sxT("B7f") });
        tweak.addEventListener('click', () => openInPanel(picker.index()));
        body.replaceChildren(picker.node);
        tools.refresh();
        foot.replaceChildren(note ? h('p', { class: 'sx-as-say sx-as-note', text: note }) : '', tools.node, howBox ? h('label', { class: 'sx-op-gender-row sx-op-how-row' }, h('span', { text: sxT("HEV4EKRr") }), howBox) : '', adapt ? '' : own, h('div', { class: 'sx-op-go' }, adapt ? '' : h('label', { class: 'sx-op-gender-row' }, h('span', { text: sxT("zQub44") }), gender), go), adapt ? h('small', { class: 'sx-op-follow', text: (sxT("1J13juePg7DPX9CJWEAhoqzzTlf") + String(name) + sxT("_WcApbR6luQx18eMo5oUZup6NDB6HuCyECmRrrutRTMfPZyPpjRKUAfP7Rk")) })
            : h('small', { class: 'sx-op-follow' }, (sxT("azYjiPFX2RpM0aYkwA-O2K95ypM6dRJnNc6CLSovmYUEn-dTPoPmnKt6Qp-3G1WJcCUgK08Tzwk2L1vpd-RoRCDWUtqoS00K") + String(tpl ? (sxT("X67") + String(tpl) + sxT("0PU")) : '') + " \u00B7 "), tweak));
    }
    function resultView(job, state) {
        markSeen();
        if (job.status !== 'done') {
            const partial = job.output.trim();
            body.replaceChildren(say(text(job.status === 'stopped' ? sxT("oeL-n5Rk8t4") : sxT("Fp9EdAtF8t4")), job.error ? text(job.error, 'sx-as-note') : ''));
            foot.replaceChildren(h('div', { class: 'sx-btn-row' }, button(sxT("1h7r4w"), restartOpening), partial ? button(sxT("uh6JJp2y6nGNqrox"), openResult) : ''));
            return;
        }
        const name = fieldValue(job.output, sxT("yYS1qI")) || sxT("76I2E_Fc");
        const line = summaryLine(job.output);
        const card = h('div', { class: 'sx-as-card sx-op-result' }, h('b', { text: name }), line ? h('small', { text: line }) : '', state.used ? h('p', { class: 'sx-as-done' }, icon('check', 14), state.used) : '');
        const use = button(working ? sxT("AeQEdqFgOQ4") : sxT("BpNmP4"), async () => {
            if (working)
                return;
            working = true;
            note = '';
            paint(true);
            try {
                await useOpening();
            }
            catch (error) {
                note = errorText(error);
            }
            working = false;
            paint(true);
        }, true);
        use.disabled = working;
        body.replaceChildren(say(text(state.used ? sxT("AGTdn5Rk8t4") : state.adaptFrom ? (sxT("qYoAkftX9rz0jsrQ8aZjO4") + String(state.adaptFrom) + sxT("sUarR6J98t4")) : sxT("LDxJfARk8t4")), card, note ? text(note, 'sx-as-note') : '', state.used ? '' : h('small', { class: 'sx-op-follow', text: sxT("1r0yxieKMi5DGR9uFJYt_xOe-EG1L7a_K7B852Uv4XjyHRM6AXdyhPiRswLYA4") })));
        foot.replaceChildren(h('div', { class: 'sx-btn-row' }, button(sxT("0SxnuPpkoBk"), restartOpening), button(sxT("efHISzNK"), openResult), state.used ? '' : use));
    }
    function paint(force = false) {
        if (!alive)
            return;
        const job = getJob();
        const state = getOpening();
        const ours = isOurs(job);
        const view = info === undefined ? 'loading' : !info ? 'none' : !info.list.length ? 'empty'
            : job.status === 'running' ? (ours ? 'running' : 'busy') : ours ? 'result' : 'pick';
        const key = [view, job.status, state.used, note, working].join('|');
        if (!force && key === shown) {
            if (live)
                live.textContent = (sxT("r8JHS0wzNS1JR5J2csgJ64") + String(formatCount(job.text.length)) + sxT("v_cnTw"));
            return;
        }
        shown = key;
        live = null;
        if (view !== 'pick')
            foot.replaceChildren();
        if (view === 'loading')
            body.replaceChildren(say(text(sxT("LnCZ-Li_2YdckgxR"))));
        else if (view === 'none')
            body.replaceChildren(say(text(sxT("SgbaG6cz_H3UutrdW83nk2IKCICQKz1uBnl3gmTg-KlzfQpEpiqgjIPU6MMk4sLEJqLJGHkJhHtTZOcAxHf"))));
        else if (view === 'empty')
            body.replaceChildren(say(text(sxT("s0wrZoRu9LJh9FNsxW7dr_Dl"))));
        else if (view === 'busy')
            body.replaceChildren(say(text(sxT("YpvGGsN_qMrhfJjjPvj_8QEsBM5TutBCt0sB7SB4vb7-TK5ed8v"))));
        else if (view === 'running') {
            live = h('p', { class: 'sx-as-live', text: (sxT("r8JHS0wzNS1JR5J2csgJ64") + String(formatCount(job.text.length)) + sxT("v_cnTw")), attrs: { role: 'status' } });
            body.replaceChildren(say(live, h('small', { class: 'sx-op-follow', text: sxT("9JIj0707s4BjhlOSW50AmiKJ_ujQ28SDEL7zXhDNfXqHhrEYd8v") })));
            foot.replaceChildren(h('div', { class: 'sx-btn-row' }, button(sxT("xZujP4"), () => stopJob())));
        }
        else if (view === 'result')
            resultView(job, state);
        else
            pickView();
    }
    const unwatch = watchOpening(() => paint());
    paint();
    readGreetings().then(found => { info = found; paint(true); }).catch(() => { info = null; paint(true); });
    currentPersona().then(found => {
        me = found?.id ? found : null;
        if (alive)
            paint(true);
    }).catch(() => { });
    return {
        dispose() {
            alive = false;
            unwatch();
        },
    };
}
export { openingRoom };
