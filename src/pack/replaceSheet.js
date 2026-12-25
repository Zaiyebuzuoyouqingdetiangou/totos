import { sxT } from "../textTable.js?v=0.61.2";
import { N as h, ah as readFacts, ai as resolveGroup, aj as UNGROUPED_LABEL } from "./idle.js?v=0.61.2";
import { o as openSheet } from "./panel.js?v=0.61.2";
import { j as errorText } from "./chat.js?v=0.61.2";
import { t as tapTwice } from "./helper.js?v=0.61.2";
import { replaceParts, undoReplace } from "./apply3.js?v=0.61.2";
import "./boot.js?v=0.61.2";
import "./ball.js?v=0.61.2";
import "./find.js?v=0.61.2";
function snippetLine(piece, word) {
    if (!piece)
        return h('span');
    return h('span', { class: 'sx-find-snip' }, piece.before, h('mark', { class: 'sx-find-mark', text: word ?? piece.hit }), piece.after);
}
function groupsOf(found) {
    const facts = readFacts();
    const map = new Map();
    for (const item of found) {
        const name = resolveGroup(item.persona, facts) || '';
        if (!map.has(name))
            map.set(name, []);
        map.get(name).push(item);
    }
    return [...map].sort(([a], [b]) => (a === '') - (b === '') || a.localeCompare(b, 'zh'));
}
function openReplaceSheet(found, query, { only = null, onDone }) {
    if (!found.length)
        return;
    const groups = groupsOf(found);
    const picked = new Set(found.filter(item => only === null || resolveGroup(item.persona, readFacts()) === only).map(item => item.persona.id));
    if (!picked.size)
        for (const item of found)
            picked.add(item.persona.id);
    openSheet((sxT("08L28I") + String(query) + sxT("plFh-6CZdzerbI")), close => {
        const to = h('input', { class: 'sx-field', type: 'text', attrs: { placeholder: sxT("DziHJXyHxk5XlDBRcWV4yETLp5oS78UG8i1DJgxe"), 'aria-label': sxT("C8odv4") } });
        const list = h('div', { class: 'sx-find-list' });
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy"), on: { click: close } });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
        const total = () => found.filter(item => picked.has(item.persona.id)).reduce((sum, item) => sum + item.count, 0);
        function paint() {
            const word = to.value;
            list.replaceChildren(...groups.map(([name, items]) => {
                const all = items.every(item => picked.has(item.persona.id));
                const solo = h('button', { type: 'button', class: 'sx-as-link sx-find-only', text: all && picked.size === items.length ? sxT("ceOJulu0iBk") : sxT("0tAtnHEdUeYT21Bo") });
                solo.addEventListener('click', () => {
                    const back = all && picked.size === items.length;
                    picked.clear();
                    for (const item of back ? found : items)
                        picked.add(item.persona.id);
                    paint();
                });
                return h('section', { class: 'sx-find-group' }, h('div', { class: 'sx-find-head' }, h('b', { text: name || UNGROUPED_LABEL }), groups.length > 1 ? solo : null), items.map(item => {
                    const on = picked.has(item.persona.id);
                    const box = h('input', { type: 'checkbox', checked: on, attrs: { 'aria-label': ("" + String(item.persona.name || sxT("WEHjZbW4")) + sxT("sE7") + String(item.count) + sxT("v_uSTy")) } });
                    box.addEventListener('change', () => {
                        if (box.checked)
                            picked.add(item.persona.id);
                        else
                            picked.delete(item.persona.id);
                        paint();
                    });
                    return h('label', { class: 'sx-find-pick', dataset: { on: String(on) } }, box, h('span', { class: 'sx-find-text' }, h('span', null, h('b', { text: item.persona.name || sxT("WEHjZbW4") }), ' ', h('small', { text: ("" + String(item.count) + sxT("v_uSTy")) })), snippetLine(item.first), h('span', { class: 'sx-find-after' }, '→ ', snippetLine(item.first, word))));
                }));
            }));
            const n = total();
            go.textContent = n ? (sxT("lF-eDgla") + String(n) + sxT("v_uSTy")) : sxT("ZQPCvw");
            go.disabled = !n;
        }
        go.addEventListener('click', async () => {
            go.disabled = true;
            cancel.disabled = true;
            note.textContent = '';
            try {
                const parts = found.filter(item => picked.has(item.persona.id)).flatMap(item => item.parts);
                const result = await replaceParts(parts, query, to.value);
                close();
                onDone({ ...result, to: to.value });
            }
            catch (error) {
                note.textContent = errorText(error);
                go.disabled = false;
                cancel.disabled = false;
            }
        });
        to.addEventListener('input', paint);
        paint();
        queueMicrotask(() => to.focus());
        return [
            h('label', { class: 'sx-label', text: sxT("C8odv4") }), to, list,
            h('p', { class: 'sx-note sx-confirm-note', text: sxT("bjw__ezvHjt9pqz6UrmEwyXu9N893oUsGIip8Io77pAbDwWciFJdtMEDFe0Jl8iDmKw") }),
            note,
            h('div', { class: 'sx-row-btns' }, cancel, go),
        ];
    });
}
function doneLine(result, query, onUndone) {
    const text = result.count
        ? (sxT("08LuaI") + String(result.count) + sxT("IhDvkrg9") + String(query) + sxT("sUlsW0papBk") + String(result.to ? (sxT("XOk") + String(result.to) + sxT("Xqk")) : sxT("TYHQ2ai1ukE9D3f_")) + sxT("4Kk") + String(result.skipped ? (sxT("sGTuaI") + String(result.skipped) + sxT("EX-7yjPmky6wqb4kRkpBhvUqlSystgLo")) : '')) : sxT("bg-NcwzhFErfbwJbsUT127e7MqwnHQ8BozZHjcv9irysZWCyg7VdZhUY3rI");
    const undo = result.undo.length ? h('button', { type: 'button', class: 'sx-btn sx-find-undo', text: sxT("jewu8YEdmkC6UMTW") }) : null;
    undo?.addEventListener('click', async () => {
        if (!tapTwice(undo, sxT("5prpO0i-mk6sUQ2l")))
            return;
        undo.disabled = true;
        try {
            const { restored, skipped } = await undoReplace(result.undo);
            onUndone(skipped ? (sxT("fnrS-5Rkwe4") + String(restored) + sxT("IhmEm39H") + String(skipped) + sxT("EX-7yml2YuW1qA5nRkpBhvUqlSystgLo")) : sxT("JCITp0PpW9m6Z51jbCfOOOj4qVf"));
        }
        catch (error) {
            undo.disabled = false;
            onUndone(errorText(error));
        }
    });
    return h('div', { class: 'sx-find-done', attrs: { role: 'status' } }, h('span', { text }), undo);
}
export { doneLine, openReplaceSheet, snippetLine };
