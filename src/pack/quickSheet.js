import { sxT } from "../textTable.js?v=0.67.0";
import { L as h, e as errorText, P as icon } from "./idle.js?v=0.67.0";
import { o as openSheet } from "./panel.js?v=0.67.0";
import "./store2.js?v=0.67.0";
import { t as troubleText } from "./sheet5.js?v=0.67.0";
import { t as templateTrouble, T as TEMPLATE_MAX } from "./template2.js?v=0.67.0";
import "./boot.js?v=0.67.0";
import "./chat.js?v=0.67.0";
import "./ball.js?v=0.67.0";
import "./helper.js?v=0.67.0";
const SPEAKS = new Set(['gen', 'genraw', 'send', 'sendas', 'sys', 'nar', 'narrator', 'inject', 'setinput', 'ask', 'continue', 'cont', 'impersonate', 'imp', 'sysgen', 'summarize', 'reply']);
const KEEPS = new Set(['setvar', 'addvar', 'setchatvar', 'addchatvar', 'setglobalvar', 'addglobalvar', 'let', 'var', 'pass', 'return', 'input', 'popup']);
const SHORT = 6;
const LONG$1 = 40;
const PLAIN = /[^|:{}"\\]+/y;
const wordy = value => value.replace(/\{\{[\s\S]*?\}\}/g, '').trim().length;
function commandTexts(source) {
    const text = String(source);
    const found = [];
    let i = 0;
    const at = token => text.startsWith(token, i);
    const space = () => {
        while (i < text.length && /\s/.test(text[i]))
            i += 1;
    };
    function take(one = false) {
        if (text[i] === '\\' && /[|"{}:\\]/.test(text[i + 1] || '')) {
            i += 2;
            return text[i - 1];
        }
        if (at('{{')) {
            const end = text.indexOf('}}', i);
            const macro = text.slice(i, end < 0 ? text.length : end + 2);
            i += macro.length;
            return macro;
        }
        PLAIN.lastIndex = i;
        const run = one ? null : PLAIN.exec(text);
        if (run) {
            i += run[0].length;
            return run[0];
        }
        i += 1;
        return text[i - 1];
    }
    const over = () => i >= text.length || text[i] === '|' || at(':}');
    function quoted() {
        let value = '';
        i += 1;
        while (i < text.length && text[i] !== '"')
            value += take();
        i += 1;
        return value;
    }
    function rest() {
        for (;;) {
            space();
            const flag = /^[A-Za-z_][\w-]*=/.exec(text.slice(i, i + 40));
            if (!flag)
                break;
            i += flag[0].length;
            if (text[i] === '"')
                quoted();
            else if (at('{:'))
                closure();
            else
                while (!over() && !/\s/.test(text[i]))
                    take(true);
        }
        if (text[i] === '"') {
            const value = quoted();
            space();
            if (over())
                return value;
            return `${value}${tail()}`;
        }
        return tail();
    }
    function tail() {
        let value = '';
        while (!over()) {
            if (at('{:'))
                closure();
            else
                value += take();
        }
        return value;
    }
    function closure() {
        i += 2;
        run(true);
        if (at('()'))
            i += 2;
    }
    function run(inner) {
        while (i < text.length) {
            space();
            if (at(':}')) {
                i += 2;
                if (inner)
                    return;
                continue;
            }
            if (text[i] === '|') {
                i += 1;
                continue;
            }
            if (at('/*')) {
                const end = text.indexOf('*|', i);
                i = end < 0 ? text.length : end + 2;
                continue;
            }
            const name = /^\/([A-Za-z?][\w-]*)/.exec(text.slice(i, i + 60))?.[1]?.toLowerCase();
            if (!name) {
                if (at('/:')) {
                    while (!over())
                        take();
                }
                else
                    tail();
                if (i < text.length && !over())
                    i += 1;
                continue;
            }
            i += name.length + 1;
            let value = rest().trim();
            if (name === 'let' || name === 'var')
                value = value.replace(/^\S+\s*/, '');
            if (wordy(value) >= (SPEAKS.has(name) ? SHORT : KEEPS.has(name) ? LONG$1 : Infinity))
                found.push(value);
        }
    }
    run(false);
    return [...new Set(found)];
}
const str = value => (typeof value === 'string' ? value : '');
const LONG = 6;
function promptOf(message) {
    const source = str(message).replace(/\r\n?/g, '\n').trim();
    if (!source.startsWith('/'))
        return source;
    try {
        return commandTexts(source).join('\n\n');
    }
    catch {
        return '';
    }
}
const itemsOf = (list, from) => (Array.isArray(list) ? list : []).map((qr, index) => {
    const label = str(qr?.label).trim() || str(qr?.title).trim() || (sxT("Ap2uaI") + String(index + 1) + sxT("v_Cn2I"));
    return { key: `${from}|${index}`, name: label, text: promptOf(qr?.message ?? qr?.mes), from };
}).filter(item => item.text.length >= LONG);
function quickSets() {
    const api = globalThis.quickReplyApi;
    if (typeof api?.listSets !== 'function' || typeof api.getSetByName !== 'function')
        return null;
    return api.listSets().map(str).filter(Boolean).map(name => ({ name, items: itemsOf(api.getSetByName(name)?.qrList, name) })).filter(set => set.items.length);
}
function setFromFile(json, fileName = '') {
    let data = null;
    try {
        data = JSON.parse(String(json).replace(/^\uFEFF/, ''));
    }
    catch { }
    const list = Array.isArray(data?.qrList) ? data.qrList : Array.isArray(data?.quickReplySlots) ? data.quickReplySlots : null;
    if (!list)
        throw new Error(sxT("wK8EUNqmGAf2YXoIN3HWaLbUAwnD3C_kKZDtqpPklnOPAmGYR0_30WSIyyJMgOEVZZ1ZnYvd3k2M_C-4ukzC6TBhs0jLIw"));
    const name = str(data.name).trim() || fileName.replace(/\.json$/i, '') || sxT("daFRZq_Hl61Suy");
    const items = itemsOf(list, name);
    if (!items.length)
        throw new Error((sxT("XOk") + String(name) + sxT("_WCAWUqaHFoYN-iiD-FpKzoINDA5hemK_uxqYldF3HO3Sk7VRi0xEVGd3rI")));
    return { name, items };
}
const oneLine = value => value.replace(/\s+/g, ' ').trim().slice(0, 60);
function openQuickPick(onSave) {
    const found = quickSets();
    const sets = found || [];
    const picked = new Map();
    const opened = new Set(sets.length ? [sets[0].name] : []);
    let said = '';
    openSheet(sxT("ERVXN-xe2abFQqJCcq9"), close => {
        const search = h('input', { type: 'search', class: 'sx-field', placeholder: sxT("VE_QE1o1"), attrs: { 'aria-label': sxT("VE_QE1o1") } });
        const listHost = h('div', { class: 'sx-tpl-sets' });
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary' });
        const file = h('input', { type: 'file', accept: '.json,application/json,text/plain', multiple: true, hidden: true, attrs: { 'aria-label': sxT("2gf35szXDjbzJw2Auo5aqqgn") } });
        const pickFile = h('button', { type: 'button', class: 'sx-as-link', text: sxT("sE3_MWcebbqzBJvz9-BSEZe-2y-ixctB8cZk8QFh") });
        pickFile.addEventListener('click', () => file.click());
        file.addEventListener('change', async () => {
            said = '';
            for (const one of file.files || []) {
                try {
                    const set = setFromFile(await one.text(), one.name);
                    while (sets.some(item => item.name === set.name))
                        set.name += sxT("PIGMMQRkijU");
                    set.items = set.items.map((item, index) => ({ ...item, key: `${set.name}|${index}`, from: set.name }));
                    sets.unshift(set);
                    opened.add(set.name);
                }
                catch (error) {
                    said = errorText(error);
                }
            }
            file.value = '';
            paint();
        });
        function itemRow(item) {
            const box = h('input', { type: 'checkbox', attrs: { 'aria-label': item.name } });
            box.checked = picked.has(item.key);
            box.addEventListener('change', () => {
                if (box.checked)
                    picked.set(item.key, item);
                else
                    picked.delete(item.key);
                said = '';
                paintSave();
            });
            return h('label', { class: 'sx-check sx-tpl-item' }, box, h('span', null, h('b', { text: item.name }), h('small', { text: oneLine(item.text) })));
        }
        function paint() {
            const words = search.value.trim().toLowerCase();
            const hit = item => !words || `${item.name}\n${item.text}`.toLowerCase().includes(words);
            const groups = sets.map(set => ({ set, items: set.items.filter(hit) })).filter(group => group.items.length);
            listHost.hidden = !groups.length;
            listHost.replaceChildren(...groups.flatMap(({ set, items }) => {
                const open = !!words || opened.has(set.name);
                const head = h('button', { type: 'button', class: 'sx-tpl-set', attrs: { 'aria-expanded': String(open) } }, h('b', { text: set.name }), open ? null : h('small', { text: items.slice(0, 3).map(item => item.name).join(sxT("4qk")) }), h('em', { text: String(items.length) }), icon(open ? 'down' : 'right', 16));
                head.addEventListener('click', () => {
                    if (opened.has(set.name))
                        opened.delete(set.name);
                    else
                        opened.add(set.name);
                    paint();
                });
                return [head, ...(open ? items.map(itemRow) : [])];
            }));
            paintSave();
            if (!groups.length)
                note.textContent = said || (words ? sxT("FpgiWmp98t4") : found ? sxT("o4HTnIRimeUaAtj1Edw9uPxEpDb9Jtq5ftv") : sxT("bgFg9JFnEoYyv2s1ESPF57Es_CGAnkEgsz3pq-v9R8SqYYI1UVWdjqGL3rI"));
        }
        function paintSave() {
            save.textContent = picked.size ? (sxT("fq4MMRZqn6k72I") + String(picked.size) + sxT("IhVnV3yH")) : sxT("xeSmWjECPCC");
            save.disabled = !picked.size;
            note.textContent = said;
        }
        save.addEventListener('click', async () => {
            const items = [...picked.values()];
            const bad = items.map(item => [item, templateTrouble(item.text)]).find(([, line]) => line);
            const long = items.find(item => item.text.length > TEMPLATE_MAX);
            if (bad || long) {
                said = bad ? (sxT("XOk") + String(bad[0].name) + sxT("Xqk") + String(troubleText(bad[1]))) : (sxT("XOk") + String(long.name) + sxT("HQDqVgla") + String(long.text.length) + sxT("afTlhLGuUG-k1lYq") + String(TEMPLATE_MAX) + sxT("srz5YdurAaGcZr2XhmG"));
                paintSave();
                return;
            }
            save.disabled = true;
            try {
                await onSave(items.map(({ name, text, from }) => ({ name, text, from })));
                close();
            }
            catch (error) {
                said = errorText(error, sxT("8vT7S_VpW9mlEqAPlRiBL4FXqVf"));
                paintSave();
            }
        });
        search.addEventListener('input', paint);
        paint();
        return [search, listHost, note, save, h('div', { class: 'sx-tpl-file' }, pickFile, file)];
    });
}
export { openQuickPick };
