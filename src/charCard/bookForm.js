import { sxT } from "../textTable.js?v=0.35.0";
import { h } from "../shared/dom.js?v=0.35.0";
import { radioGroup } from "../panel/sheet.js?v=0.35.0";
import { saveIntoBook, cleanCharName } from "./bookSave.js?v=0.35.0";
import { bookRow } from "./bookRow.js?v=0.35.0";
import { formatCount, errorText } from "../shared/text.js?v=0.35.0";
export function bookForm({ output, plan, shared, settings, done }) {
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
