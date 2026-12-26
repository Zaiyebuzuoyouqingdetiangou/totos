import { sxT } from "../textTable.js?v=0.66.0";
import { a as writePersonaDescription, a1 as setPersonaTitle, a2 as renamePersona, a3 as refreshPersonaList, a4 as HEADING, V as formatCount, P as h, T as icon, R as currentPersona, e as errorText } from "../pack/idle.js?v=0.66.0";
import { o as openSheet } from "../pack/panel.js?v=0.66.0";
import { d as readUi, w as writeUi } from "../pack/boot.js?v=0.66.0";
import { readWholePersona } from "../pack/whole.js?v=0.66.0";
import { m as snapPersona, X as setSectionBodies } from "../pack/chat.js?v=0.66.0";
import "../pack/ball.js?v=0.66.0";
function changesOf(before, draft) {
    const changes = [];
    if (draft.name.trim() !== before.name)
        changes.push('name');
    if (draft.title.trim() !== before.title)
        changes.push('title');
    if (draft.description !== before.description)
        changes.push('description');
    draft.moved.forEach((section, index) => {
        if (section.body !== before.moved[index]?.body)
            changes.push(`moved:${section.title}`);
    });
    return changes;
}
async function saveEdits(persona, before, draft) {
    const changes = changesOf(before, draft);
    if (changes.includes('name') && !draft.name.trim())
        throw new Error(sxT("zw65Yd8mSnvi4peShmG"));
    const moved = draft.moved.filter((section, index) => section.body !== before.moved[index]?.body);
    const blank = moved.find(section => !section.body.trim());
    if (blank)
        throw new Error((sxT("XOk") + String(blank.title) + sxT("dEKYnUkcu74tYx5g5L7pZPywJQtiSeXJ8QzOSzl8XzIKx24G") + String(persona.lorebook) + sxT("1F-nQUz-S8bodZB_bTxi4dDl")));
    const step = async (label, work) => {
        try {
            await work();
        }
        catch (error) {
            throw new Error(("" + String(label) + sxT("FpgUfgOkurU") + String(error?.message || error)));
        }
    };
    if (changes.includes('description') || moved.length)
        await snapPersona(persona.id, sxT("4QGjJezpB-f"));
    if (changes.includes('description'))
        await step(sxT("VQOBVw"), () => writePersonaDescription(persona.id, draft.description));
    if (moved.length) {
        await step(sxT("Np__1WtXaXjEUiu5qL3ZEI"), () => setSectionBodies(persona.lorebook, moved));
    }
    if (changes.includes('title'))
        await step(sxT("rYpLAI"), () => setPersonaTitle(persona.id, draft.title));
    if (changes.includes('name'))
        await step(sxT("PHAnTw"), () => renamePersona(persona.id, draft.name));
    else if (changes.includes('title'))
        await refreshPersonaList(persona.id);
    return changes;
}
function partsOf(text) {
    const source = String(text ?? '');
    const parts = [];
    let at = 0;
    let open = { title: '', from: 0, bodyFrom: 0 };
    const close = end => {
        const body = source.slice(open.bodyFrom, end).trim();
        if (open.title || body)
            parts.push({ ...open, to: end, body });
    };
    for (const line of source.split('\n')) {
        const match = line.replace(/\r$/, '').match(HEADING);
        if (match) {
            close(at);
            open = { title: match[1], from: at, bodyFrom: Math.min(source.length, at + line.length + 1) };
        }
        at += line.length + 1;
    }
    close(source.length);
    return parts;
}
function replaceBody(text, part, body) {
    const source = String(text ?? '');
    const head = source.slice(part.from, part.bodyFrom).trim();
    const middle = [head, String(body ?? '').trim()].filter(Boolean).join('\n');
    return [source.slice(0, part.from).replace(/\s+$/, ''), middle, source.slice(part.to).replace(/^\s+/, '')].filter(Boolean).join('\n\n');
}
const count = text => ("" + String(formatCount(String(text || '').length)) + sxT("v_cnTw"));
function topOf(textarea, offset) {
    const style = getComputedStyle(textarea);
    const mirror = h('div', { text: textarea.value.slice(0, offset) });
    Object.assign(mirror.style, { position: 'absolute', visibility: 'hidden', left: '-9999px', top: '0', boxSizing: 'border-box', width: `${textarea.clientWidth}px`,
        padding: style.padding, font: style.font, lineHeight: style.lineHeight, letterSpacing: style.letterSpacing, whiteSpace: 'pre-wrap', overflowWrap: 'break-word' });
    const mark = h('span', { text: '​' });
    mirror.append(mark);
    (textarea.closest('dialog') || document.body).append(mirror);
    const top = mark.offsetTop - (parseFloat(style.paddingTop) || 0);
    mirror.remove();
    return Math.max(0, top);
}
function wholeView(draft, onEdit) {
    const text = h('textarea', { class: 'sx-field sx-pe-text', value: draft.description, spellcheck: false, attrs: { 'aria-label': sxT("HYfi8Hrb9WU") } });
    const size = h('span');
    const jumpHost = h('div', { class: 'sx-lib-chips', hidden: true, attrs: { role: 'group', 'aria-label': sxT("sU8X-Fl5D-uBFy") } });
    const jump = h('button', { type: 'button', class: 'sx-own-pick', attrs: { 'aria-expanded': 'false' } }, h('span', { text: sxT("sU8X-Fl5D-uBFy") }), icon('down', 18));
    const show = open => { jumpHost.hidden = !open; jump.setAttribute('aria-expanded', String(open)); };
    const titled = () => partsOf(text.value).filter(part => part.title);
    function paint() {
        size.textContent = count(text.value);
        jump.hidden = titled().length < 2;
        if (jump.hidden)
            show(false);
    }
    jump.addEventListener('click', () => {
        if (jumpHost.hidden) {
            jumpHost.replaceChildren(...titled().map(part => {
                const chip = h('button', { type: 'button', class: 'sx-lib-chip', text: part.title });
                chip.addEventListener('click', () => { show(false); text.scrollTop = topOf(text, part.from); });
                return chip;
            }));
        }
        show(jumpHost.hidden);
    });
    text.addEventListener('input', () => { draft.description = text.value; paint(); onEdit(); });
    paint();
    const moved = draft.moved.length ? h('span', { text: (sxT("O_SqVgla") + String(draft.moved.length) + sxT("NfCWSWrizyW5XqSfY6epjEni1wRURvaTWPMKeYhD7H4pRw")) }) : null;
    return [jump, jumpHost, text, h('div', { class: 'sx-pe-foot' }, size, moved)];
}
function partsView(draft, onEdit) {
    const host = h('div', { class: 'sx-pe-parts' });
    function row(title, body, inBook, open) {
        const node = h('button', { type: 'button', class: 'sx-pe-row' }, h('span', { text: title || sxT("A8Zsk9120UORPmEResHyWy") }), inBook ? h('em', { text: sxT("F5A71XBi") }) : null, h('small', { text: count(body) }), icon('right', 18));
        node.addEventListener('click', open);
        return node;
    }
    function list() {
        const parts = partsOf(draft.description);
        const rows = [
            ...parts.map(part => row(part.title, part.body, false, () => {
                const base = draft.description;
                one(part.title || sxT("A8Zsk9120UORPmEResHyWy"), part.body, false, value => { draft.description = replaceBody(base, part, value); });
            })),
            ...draft.moved.map(section => row(section.title, section.body, true, () => one(section.title, section.body, true, value => { section.body = value.trim(); }))),
        ];
        host.replaceChildren(rows.length ? h('div', { class: 'sx-pe-list' }, rows) : h('p', { class: 'sx-note', text: sxT("o0mq1Rc-jQfp7qbDDVgFUHaWqNPGSaEv03eaxLINKoBJ0Se2QwPfUy") }));
    }
    function one(title, body, inBook, write) {
        const text = h('textarea', { class: 'sx-field sx-pe-text', value: body, spellcheck: false, attrs: { 'aria-label': title } });
        const size = h('span', { text: count(body) });
        const back = h('button', { type: 'button', class: 'sx-pe-back', attrs: { 'aria-label': (sxT("HC4CiUYWYdnvKZeLOk_eWXEP2Lsjzy") + String(title) + sxT("Tz7")) } }, icon('back', 18), h('span', { text: title }), inBook ? h('em', { text: sxT("F5A71XBi") }) : null);
        back.addEventListener('click', list);
        text.addEventListener('input', () => { write(text.value); size.textContent = count(text.value); onEdit(); });
        host.replaceChildren(back, text, h('div', { class: 'sx-pe-foot' }, size));
    }
    list();
    return [host];
}
const MODES = Object.freeze([['whole', sxT("JktXP4")], ['parts', sxT("rHf0iVpkkTQ")]]);
async function openPersonaEditor({ onNative } = {}) {
    const persona = await currentPersona();
    if (!persona)
        throw new Error(sxT("ReHVv8CV94XiBjmsFVd9HauQOQkw5VLo"));
    const moved = await readWholePersona(persona).then(whole => whole.moved, () => []);
    const before = { name: persona.name, title: persona.title, description: persona.description, moved: moved.map(section => ({ ...section })) };
    const draft = { ...before, moved: moved.map(section => ({ ...section })) };
    const dirty = () => changesOf(before, draft).length > 0;
    const note = h('p', { class: 'sx-note', attrs: { role: 'status' } });
    const say = (text, kind = '') => {
        note.textContent = text;
        if (kind)
            note.dataset.kind = kind;
        else
            delete note.dataset.kind;
    };
    const save = h('button', { type: 'button', class: 'sx-btn sx-btn-primary sx-pe-save', text: sxT("1eM0Tw") });
    let warned = 0;
    const canClose = () => {
        if (!dirty() || Date.now() - warned < 6000)
            return true;
        warned = Date.now();
        say(sxT("Va9oaLMq6tIZM57IXu1SQkP3dvhb-QmUto3_aEZaw-KMRcGAtXpKfEE6PqTYA4"), 'error');
        return false;
    };
    openSheet(sxT("4QGjJfOkVTf"), close => {
        const onEdit = () => {
            warned = 0;
            if (note.textContent)
                say('');
        };
        const field = (key, label, max) => {
            const input = h('input', { class: 'sx-field', value: draft[key], maxLength: max, placeholder: label, attrs: { 'aria-label': label } });
            input.addEventListener('input', () => { draft[key] = input.value; onEdit(); });
            return input;
        };
        const body = h('div', { class: 'sx-pe-body' });
        let mode = readUi('editMode') === 'parts' ? 'parts' : 'whole';
        const tabs = MODES.map(([value, text]) => {
            const button = h('button', { type: 'button', text });
            button.addEventListener('click', () => {
                if (mode !== value) {
                    mode = value;
                    writeUi('editMode', value);
                    paint();
                }
            });
            return { value, button };
        });
        function paint() {
            for (const tab of tabs)
                tab.button.setAttribute('aria-pressed', String(tab.value === mode));
            body.replaceChildren(...(mode === 'parts' ? partsView : wholeView)(draft, onEdit).filter(Boolean));
        }
        paint();
        save.addEventListener('click', async () => {
            if (!dirty()) {
                close();
                return;
            }
            save.disabled = true;
            say(sxT("W24hd_Y9IdQerw"));
            try {
                await saveEdits(persona, before, draft);
                close();
                try {
                    globalThis.toastr?.success?.(sxT("2Qp_-b_7MZb9D3XK"), sxT("wHEst4"));
                }
                catch { }
            }
            catch (error) {
                say(errorText(error, sxT("FpgUfgOk8t4")), 'error');
                save.disabled = false;
            }
        });
        const native = h('button', { type: 'button', class: 'sx-pe-native' }, h('span', { text: sxT("E5HbucjbEeKF5GVT0-8IkGGuyVZJVThlVejICA3M") }), icon('right', 16));
        native.addEventListener('click', () => {
            if (canClose()) {
                close();
                onNative?.();
            }
        });
        return [
            h('div', { class: 'sx-pe-top' }, field('name', sxT("PHAnTw"), 60), field('title', sxT("rYpLAI"), 60)),
            h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("HEV4EmBH") } }, tabs.map(tab => tab.button)),
            body, note, onNative ? native : null,
        ];
    }, { action: save, canClose });
}
export { openPersonaEditor };
