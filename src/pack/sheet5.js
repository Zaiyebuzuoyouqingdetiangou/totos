import { sxT } from "../textTable.js?v=0.68.0";
import { L as h, V as formatCount, e as errorText } from "./idle.js?v=0.68.0";
import { r as radioGroup, o as openSheet } from "./panel.js?v=0.68.0";
import { e as getSettings, d as saveDraft } from "./boot.js?v=0.68.0";
import { s as saveAsCard, b as bookRow, c as cleanCharName, a as saveIntoBook, p as planCard } from "./bookRow.js?v=0.68.0";
import "./chat.js?v=0.68.0";
import "./ball.js?v=0.68.0";
import "./charTarget.js?v=0.68.0";
import "./split.js?v=0.68.0";
import "./avatarPrompt.js?v=0.68.0";
import "./write.js?v=0.68.0";
import "./personaLinks.js?v=0.68.0";
function cardForm({ output, plan, shared, settings, done }) {
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
    const name = h('input', { class: 'sx-field', value: shared.name, maxLength: 60, placeholder: sxT("CHo1qI"), attrs: { 'aria-label': sxT("CHo1qI") } });
    name.addEventListener('input', () => { shared.name = name.value; });
    const preview = h('div', { class: 'sx-split' });
    const chips = (sections, kind) => h('div', { class: 'sx-chips' }, sections.map(section => h('span', { class: 'sx-chip', dataset: { kind }, text: section.title })));
    const greeting = plan.greeting ? h('div', { class: 'sx-split-row' }, h('span', { text: sxT("GuN2ZWWW") }), h('div', { class: 'sx-chips' }, h('span', { class: 'sx-chip', dataset: { kind: 'rest' }, text: sxT("KX41G3ZvaFOMbw") }))) : null;
    const mode = radioGroup(sxT("HEV4EU2r"), [
        { value: 'full', title: sxT("sn7Gn-_yNLvFEStB"), sub: (sxT("FJ0uaI") + String(formatCount(plan.fullText.length)) + sxT("apJZ8frq8yvSU3n1QqXgiyjczjodL4")) },
        ...(plan.canSplit ? [{ value: 'split', title: sxT("C-P5JTputfsLHCei4OsJVhHkK5zkTU66G5dOCZxkvdf"), sub: (sxT("DJJaJFRQwe4") + String(formatCount(plan.coreText.length)) + sxT("k_F2SL9zRyn2EColB4vjYU_g") + String(plan.rest.length) + sxT("v_cczw")) }] : []),
    ], plan.canSplit && settings.write.mode === 'split' ? 'split' : 'full', paintPreview);
    function paintPreview() {
        const split = mode.value === 'split';
        preview.hidden = !split && !greeting;
        preview.replaceChildren(...(split ? [
            h('div', { class: 'sx-split-row' }, h('span', { text: sxT("VQOBVw") }), chips(plan.core, 'core')),
            h('div', { class: 'sx-split-row' }, h('span', { text: sxT("F5A71XBi") }), chips(plan.rest, 'rest')),
        ] : []), ...(greeting ? [greeting] : []));
    }
    paintPreview();
    const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("fq4MMdmWeXFFJI") });
    confirm.addEventListener('click', async () => {
        note.textContent = '';
        if (!name.value.trim()) {
            note.textContent = sxT("BnrJJD2-9Z5-yrXK");
            name.focus();
            return;
        }
        confirm.disabled = true;
        settings.write.mode = mode.value;
        try {
            done(await saveAsCard({ output, name: name.value, mode: mode.value }));
        }
        catch (error) {
            note.textContent = errorText(error, sxT("FpgUfgOk8t4"));
            confirm.disabled = false;
        }
    });
    return [h('span', { class: 'sx-label', text: sxT("CHo1qI") }), name, h('span', { class: 'sx-label', text: sxT("HEV4EU2r") }), mode.node, preview, note, confirm];
}
function bookForm({ output, plan, shared, settings, done }) {
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
    const had = h('p', { class: 'sx-note', attrs: { role: 'status' } });
    const how = h('p', { class: 'sx-note' });
    const name = h('input', { class: 'sx-field', value: shared.name, maxLength: 40, placeholder: sxT("PHAnTw"), attrs: { 'aria-label': sxT("PHAnTw") } });
    const row = bookRow({ onChange: () => { note.textContent = ''; paintHad(); } });
    function paintHad() {
        const who = cleanCharName(name.value);
        had.textContent = who && row.known.has(who) ? (sxT("XhO612VGRqStTnfcFk18d1dQJp7e4gdo") + String(who) + sxT("1FfnxbzTa03T3yFL6XWdY_Dl")) : '';
    }
    name.addEventListener('input', () => { shared.name = name.value; paintHad(); });
    let when = settings.cardSave.when === 'always' ? 'always' : 'key';
    const whenGroup = radioGroup(sxT("5J_SEhtGRcyGjzjOKrt2Qy"), [{ value: 'key', title: sxT("BTIX-MY5MuYSa4"), sub: sxT("ZtgOQI") }, { value: 'always', title: sxT("GczU1koP"), sub: sxT("10AOQI") }], when, value => { when = value; paintHow(); }, { grid: true });
    const mode = radioGroup(sxT("HEV4EU2r"), [
        { value: 'whole', title: sxT("gTkJGGl3D-6FaI"), sub: (sxT("FJ0uaI") + String(formatCount(plan.fullText.length)) + sxT("v_cnTw")) },
        ...(plan.canSplit ? [{ value: 'split', title: sxT("n_EGSXo1"), sub: (sxT("8HiuaI") + String(plan.rest.length + 1) + sxT("v_cczw")) }] : []),
    ], plan.canSplit && settings.write.mode === 'split' ? 'split' : 'whole', paintHow, { grid: true });
    function paintHow() {
        if (mode.value !== 'split') {
            how.textContent = '';
            return;
        }
        how.textContent = when === 'always'
            ? (sxT("IFjkLb5jqk_eKmBJ_Iw2jA_qrndF7ZdKzSU0o3mb") + String(plan.rest.length) + sxT("apJzlGC_gXeMkSrA2yiOFbn2yr0F_4")) : (sxT("9ASk6NZMvQVMMKNeJ5wVcT9DyZIoThf4vTkFe4") + String(plan.rest.length) + sxT("Bnf3LqK7U9nlDDWnxdlxlK-aCZ-VaYFkftv"));
    }
    paintHow();
    const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("COHG82g33fKeuy") });
    confirm.addEventListener('click', async () => {
        note.textContent = '';
        if (row.empty) {
            note.textContent = sxT("5_xJrCVjw7uWepjNQcd5GtGlZ3bpHPW_PmAy4eYB_yq-S5ZJAuom0YGRXICTD7MltH5oOTP0");
            return;
        }
        if (!row.book) {
            note.textContent = sxT("68XZNmOXfv--2aRiIVhZO4");
            row.open();
            return;
        }
        if (!cleanCharName(name.value)) {
            note.textContent = sxT("BnrJJD2-5ZWj1jXK");
            name.focus();
            return;
        }
        confirm.disabled = true;
        settings.write.mode = mode.value === 'split' ? 'split' : 'full';
        settings.cardSave.when = when;
        try {
            done(await saveIntoBook({ output, name: name.value, book: row.book, mode: mode.value, when }));
        }
        catch (error) {
            note.textContent = errorText(error, sxT("ooue-uw98uGBqw"));
            confirm.disabled = false;
        }
    });
    return [
        h('span', { class: 'sx-label', text: sxT("4RUcW2g33fKeuy") }), ...row.nodes,
        h('span', { class: 'sx-label', text: sxT("PHAnTw") }), name, had,
        h('span', { class: 'sx-label', text: sxT("HEV4EU2r") }), mode.node,
        h('span', { class: 'sx-label', text: sxT("5J_SEhtGRcyGjzjOKrt2Qy") }), whenGroup.node, how,
        note, confirm,
    ];
}
const WHERE = Object.freeze([['card', sxT("LTZtfdmWeXFFJI"), sxT("ifNdZTcHXanIz5eoXT9")], ['book', sxT("GwY1_R9gPgODzpikT1w"), sxT("04P1_gwnCgx9XZ2XGuf")]]);
function openCardSheet(output, say) {
    const settings = getSettings();
    const plan = planCard(output);
    openSheet(sxT("_uh5zXT1"), close => {
        const shared = { name: plan.name || '' };
        const host = h('div', { class: 'sx-save-form' });
        let where = settings.cardSave.where === 'book' ? 'book' : 'card';
        const done = message => { settings.cardSave.where = where; saveDraft('cardSave'); close(); say(message, 'ok'); };
        const choices = WHERE.map(([value, title, hint]) => {
            const button = h('button', { type: 'button', class: 'sx-quiz-option' }, h('b', { text: title }), h('span', { text: hint }));
            button.addEventListener('click', () => {
                if (where !== value) {
                    where = value;
                    paint();
                }
            });
            return { value, button };
        });
        function paint() {
            for (const { value, button } of choices)
                button.setAttribute('aria-pressed', String(value === where));
            host.replaceChildren(...(where === 'book' ? bookForm : cardForm)({ output, plan, shared, settings, done }).filter(Boolean));
        }
        paint();
        return [
            h('span', { class: 'sx-label', text: sxT("_uikSZ_4") }),
            h('div', { class: 'sx-quiz-options', attrs: { role: 'group', 'aria-label': sxT("_uikSZ_4") } }, choices.map(item => item.button)),
            host,
        ];
    });
}
export { openCardSheet };
