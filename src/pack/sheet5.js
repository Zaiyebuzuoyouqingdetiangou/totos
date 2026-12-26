import { sxT } from "../textTable.js?v=0.67.0";
import { L as h, R as formatCount, e as errorText } from "./idle.js?v=0.67.0";
import { t as tapTwice } from "./helper.js?v=0.67.0";
import { o as openSheet, I as templatePicked, J as pickTemplate } from "./panel.js?v=0.67.0";
import { NAME_MAX, nameFrom, listTemplates, addTemplates, editTemplate, dropTemplate } from "./store2.js?v=0.67.0";
import { T as TEMPLATE_MAX, t as templateTrouble } from "./template2.js?v=0.67.0";
const troubleText = line => (sxT("KZZwPtKcFhRvpNToLMIvDMdDhAOWCAiGqXxkV4DJwdLZpM3_94VE-L15") + String(line) + sxT("Xqk"));
function openTemplateEditor(item, onSave) {
    const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
    const area = h('textarea', { class: 'sx-field sx-tpl-text', value: item?.text || '', placeholder: sxT("vzcho8UZApEoUxiUtuWo1qol20PmNnxXii00WHs7"), attrs: { 'aria-label': sxT("vGVqzw") } });
    const dirty = () => area.value.trim() !== (item?.text || '');
    let warned = 0;
    const canClose = () => {
        if (!dirty() || Date.now() - warned < 6000)
            return true;
        warned = Date.now();
        note.textContent = sxT("n9OKd30BYrJAfCtLPvDWOaJJioPTu4zGAgO4sOSPfaZYp6wjd8v");
        return false;
    };
    openSheet(item ? item.name : sxT("MG0wJPpkg_k"), close => {
        const name = item ? null : h('input', { type: 'text', class: 'sx-field', maxLength: NAME_MAX, placeholder: sxT("auJZoYwHX1ZsZ-F5eMErDSokSmlPKcvOxNGGlgxe"), attrs: { 'aria-label': sxT("2orvWZ-6j_jhhI") } });
        const count = h('small', { class: 'sx-quiz-hint' });
        const ok = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: item ? sxT("0zMjkzBi") : sxT("fqqBFxzaUf2AhI") });
        const check = () => {
            const size = area.value.trim().length;
            const over = size - TEMPLATE_MAX;
            count.textContent = ("" + String(formatCount(size)) + sxT("v_cnTw") + String(over > 0 ? (sxT("sIe9M0O-we4") + String(formatCount(TEMPLATE_MAX)) + sxT("srz5Ydur09t4NjBdxlG") + String(formatCount(over)) + sxT("v_cnTw")) : ''));
            ok.disabled = !size || over > 0 || !dirty();
        };
        area.addEventListener('input', () => { warned = 0; note.textContent = ''; check(); });
        ok.addEventListener('click', async () => {
            const line = templateTrouble(area.value);
            if (line) {
                note.textContent = troubleText(line);
                return;
            }
            ok.disabled = true;
            note.textContent = '';
            try {
                await onSave({ name: item ? item.name : name.value.trim() || nameFrom(area.value), text: area.value });
                close();
            }
            catch (error) {
                note.textContent = errorText(error, sxT("8vT7S_VpW9mlEqAPlRiBL4FXqVf"));
                check();
            }
        });
        check();
        return [name, area, count, note, ok];
    }, { canClose });
}
function openTemplates() {
    let list = null;
    let failed = '';
    let naming = '';
    let busy = false;
    let alive = true;
    const host = h('div', { class: 'sx-stack' });
    async function load() {
        try {
            list = await listTemplates();
            failed = '';
        }
        catch (error) {
            failed = errorText(error, sxT("m-HlfMc-2wEliWLbwIGaHpnqvk2F_4"));
        }
        const picked = list && templatePicked();
        const now = picked && list.find(item => item.id === picked.id);
        if (now && now.name !== picked.name)
            pickTemplate(now);
        if (picked && !now)
            failed = (sxT("W24hdKculfU4qw") + String(picked.name) + sxT("qRE4j3nsdYWqkB0vuiPnP4niFw68OUJFqXObZ8rS2TZSFv0y94VeC0Y5"));
        if (alive)
            paint();
    }
    async function act(run) {
        if (busy)
            return;
        busy = true;
        failed = '';
        paint();
        try {
            await run();
        }
        catch (error) {
            failed = errorText(error, sxT("8GCjm7l2KkPcn46o6XR2TdDl"));
        }
        await refresh();
    }
    async function refresh() {
        try {
            list = await listTemplates();
        }
        catch { }
        busy = false;
        if (alive)
            paint();
    }
    const saveNew = async (items) => {
        const [first] = await addTemplates(items);
        if (first)
            pickTemplate(first);
        failed = '';
        await refresh();
    };
    const saveEdit = async (item, change) => { await editTemplate(item.id, change); failed = ''; await refresh(); };
    function links(item) {
        const look = h('button', { type: 'button', class: 'sx-as-link', text: sxT("k1Kh-hMBDk9ja4") });
        look.addEventListener('click', () => openTemplateEditor(item, change => saveEdit(item, change)));
        const name = h('button', { type: 'button', class: 'sx-as-link', text: sxT("NGN1qI") });
        name.addEventListener('click', () => { naming = item.id; paint(); const field = host.querySelector('.sx-cv-name'); field?.focus(); field?.select(); });
        const drop = h('button', { type: 'button', class: 'sx-as-link', text: sxT("vZaVvw") });
        drop.addEventListener('click', () => {
            if (tapTwice(drop, sxT("5prpO0i-mkcTKFdW")))
                act(() => dropTemplate(item.id));
        });
        return h('div', { class: 'sx-cv-links' }, look, name, drop);
    }
    function nameField(item) {
        const input = h('input', { type: 'text', class: 'sx-field sx-cv-name', value: item.name, maxLength: NAME_MAX, attrs: { 'aria-label': sxT("k61bBUGwiPoYNReXtxw"), enterkeyhint: 'done' } });
        let over = false;
        const finish = save => {
            if (over)
                return;
            over = true;
            naming = '';
            if (save && input.value.trim() && input.value.trim() !== item.name)
                act(() => editTemplate(item.id, { name: input.value }));
            else
                paint();
        };
        input.addEventListener('keydown', event => {
            if (event.isComposing || event.keyCode === 229)
                return;
            if (event.key === 'Enter') {
                event.preventDefault();
                finish(true);
            }
            else if (event.key === 'Escape') {
                event.preventDefault();
                event.stopPropagation();
                finish(false);
            }
        });
        input.addEventListener('blur', () => finish(true));
        return input;
    }
    function row(item) {
        const on = (templatePicked()?.id || '') === item.id;
        const box = (...inside) => h('div', { class: 'sx-tpl-one', dataset: { on: String(on) } }, ...inside);
        if (naming && naming === item.id)
            return box(nameField(item));
        const note = item.id ? [("" + String(formatCount(item.text.length)) + sxT("v_cnTw")), item.from ? (sxT("Vi028I") + String(item.from) + sxT("HQDJDFsW")) : sxT("5PObF7eZpF8")].join(' · ') : sxT("jkNb2RbbJzGxq-b28aSC7y");
        const pick = h('button', { type: 'button', class: 'sx-radio', disabled: busy, attrs: { role: 'radio', 'aria-checked': String(on) } }, h('span', null, h('span', { text: item.name }), h('small', { text: note })));
        pick.addEventListener('click', () => {
            if (on)
                return;
            failed = '';
            pickTemplate(item.id ? item : null);
            paint();
        });
        return box(pick, on && item.id ? links(item) : null);
    }
    const tile = (name, note, run) => {
        const button = h('button', { type: 'button', class: 'sx-btn sx-cv-fork', disabled: busy || !list }, h('b', { text: name }), h('small', { text: note }));
        button.addEventListener('click', run);
        return button;
    };
    function paint() {
        if (naming && host.contains(document.activeElement) && document.activeElement.classList.contains('sx-cv-name'))
            return;
        host.replaceChildren(...[
            failed ? h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: failed, attrs: { role: 'status' } }) : null,
            list ? h('div', { class: 'sx-radio-group', attrs: { role: 'radiogroup', 'aria-label': sxT("jNigibECPCC") } }, [{ id: '', name: sxT("Pe0Lty") }, ...list].map(row))
                : h('p', { class: 'sx-note', text: failed ? '' : sxT("r88tvqKLVzFEUobr035cb4") }),
            h('div', { class: 'sx-duo' }, tile(sxT("MG0wJPpkg_k"), sxT("FZBoEvqZ-CiskXTWAHuC7y"), () => openTemplateEditor(null, item => saveNew([item]))), tile(sxT("ERVXN-xe2abFQqJCcq9"), sxT("LkgrkxS4bLVLIkDlTRx7AF5j"), async () => { const { openQuickPick } = await import("./quickSheet.js?v=0.67.0"); openQuickPick(saveNew); })),
            h('p', { class: 'sx-quiz-hint', text: sxT("FlOT6oU6ftzra79eMbkw4SP7GVua0zUPFEd_AOmTQ_v5RE8HsJVCHkbhQwDYA4") }),
        ].filter(Boolean));
    }
    paint();
    load();
    openSheet(sxT("jNigibECPCC"), () => [host], { onClose() { alive = false; } });
}
const sheet = Object.freeze(Object.defineProperty({
    __proto__: null,
    openTemplates
}, Symbol.toStringTag, { value: 'Module' }));
export { sheet as s, troubleText as t };
