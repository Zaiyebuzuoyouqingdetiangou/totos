import { sxT } from "../textTable.js?v=0.58.3";
import { h } from "../shared/dom.js?v=0.58.3";
import { openSheet } from "../panel/sheet.js?v=0.58.3";
import { copyText } from "../shared/text.js?v=0.58.3";
import { MAX_INPUT_CHARS } from "../prompt/limits.js?v=0.58.3";
export function openMoreMenu({ getOutput, startEditing, say, continueWriting }) {
    openSheet(sxT("pks9Ty"), close => {
        const has = !!getOutput().trim();
        const copy = h('button', { type: 'button', class: 'sx-btn', text: sxT("sS2odKJgpCa"), disabled: !has });
        copy.addEventListener('click', async () => {
            const ok = await copyText(getOutput());
            close();
            say(ok ? sxT("pNWnf7R98t4") : sxT("bgf_00KR9urSbaeLPF_5mj10vuBxCu7UEFkRi-sAjYbMYcU7WhgM_eI23rI"), ok ? 'ok' : 'error');
        });
        const edit = h('button', { type: 'button', class: 'sx-btn', text: sxT("4QGjJRj6pCa"), disabled: !has });
        edit.addEventListener('click', () => { close(); startEditing(); });
        const more = h('button', { type: 'button', class: 'sx-btn', text: sxT("8GuUkUbLAAlV3nNdET36zlhD"), disabled: !has });
        more.addEventListener('click', () => { close(); continueWriting(); });
        return [h('div', { class: 'sx-menu' }, copy, edit, more)];
    });
}
export function openRewriteSheet(onConfirm, { placeholder = REWRITE_HINT, top = null, canBeEmpty = () => false, value = '', rows = 4 } = {}) {
    openSheet(sxT("Vg8g4y"), close => {
        const input = h('textarea', {
            class: 'sx-field', rows, maxLength: MAX_INPUT_CHARS,
            placeholder, value,
            attrs: { 'aria-label': sxT("rlgwMA_5Qvy") },
        });
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' } });
        const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("ren-fYBg_57") });
        confirm.addEventListener('click', () => {
            if (!input.value.trim() && !canBeEmpty()) {
                note.textContent = sxT("23eSSFjChU1VpmKRVrVZO4");
                input.focus();
                return;
            }
            close();
            onConfirm(input.value.trim());
        });
        const above = top ? top(input) : null;
        if (!above && !value)
            setTimeout(() => input.focus(), 50);
        return [above, input, note, confirm];
    });
}
export const REWRITE_HINT = sxT("-T3gbtkVPJLuBGBB1LmsYX9ZhcS5PwWl44dw3GOde60wqfnfcSqB5AQCZjhVSmJ_OkxJ4YCNCXwnbYouPcqlpdus");
