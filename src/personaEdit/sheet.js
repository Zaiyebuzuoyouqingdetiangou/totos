import { sxT } from "../textTable.js?v=0.37.0";
import { h, icon } from "../shared/dom.js?v=0.37.0";
import { openSheet } from "../panel/sheet.js?v=0.37.0";
import { readUi, writeUi } from "../storage/uiState.js?v=0.37.0";
import { currentPersona } from "../host/personas.js?v=0.37.0";
import { readWholePersona } from "../personaTools/whole.js?v=0.37.0";
import { errorText } from "../shared/text.js?v=0.37.0";
import { saveEdits, changesOf } from "./save.js?v=0.37.0";
import { wholeView, partsView } from "./views.js?v=0.37.0";
const MODES = Object.freeze([['whole', sxT("JktXP4")], ['parts', sxT("rHf0iVpkkTQ")]]);
export async function openPersonaEditor({ onNative } = {}) {
    const persona = await currentPersona();
    if (!persona)
        throw new Error(sxT("ReHVv8CV94XiBjmsFVd9HauQOQkw5VLo"));
    const moved = await readWholePersona(persona).then(whole => whole.moved, () => []);
    const before = { name: persona.name, title: persona.title, description: persona.description, moved: moved.map(section => ({ ...section })) };
    const draft = { ...before, moved: moved.map(section => ({ ...section })) };
    const dirty = () => changesOf(before, draft).length > 0;
    const note = h('p', { class: 'sx-note', attrs: { role: 'status' } });
    const say = (text, kind = '') => { note.textContent = text; if (kind)
        note.dataset.kind = kind;
    else
        delete note.dataset.kind; };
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
        const onEdit = () => { warned = 0; if (note.textContent)
            say(''); };
        const field = (key, label, max) => {
            const input = h('input', { class: 'sx-field', value: draft[key], maxLength: max, placeholder: label, attrs: { 'aria-label': label } });
            input.addEventListener('input', () => { draft[key] = input.value; onEdit(); });
            return input;
        };
        const body = h('div', { class: 'sx-pe-body' });
        let mode = readUi('editMode') === 'parts' ? 'parts' : 'whole';
        const tabs = MODES.map(([value, text]) => {
            const button = h('button', { type: 'button', text });
            button.addEventListener('click', () => { if (mode !== value) {
                mode = value;
                writeUi('editMode', value);
                paint();
            } });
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
        native.addEventListener('click', () => { if (canClose()) {
            close();
            onNative?.();
        } });
        return [
            h('div', { class: 'sx-pe-top' }, field('name', sxT("PHAnTw"), 60), field('title', sxT("rYpLAI"), 60)),
            h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("HEV4EmBH") } }, tabs.map(tab => tab.button)),
            body, note, onNative ? native : null,
        ];
    }, { action: save, canClose });
}
