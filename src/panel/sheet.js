import { sxT } from "../textTable.js?v=0.53.0";
import { h, iconButton } from "../shared/dom.js?v=0.53.0";
import { applyTheme } from "../appearance/theme.js?v=0.53.0";
export function openSheet(title, build, { onClose, action = null, canClose = null, className = '' } = {}) {
    const inner = h('div', { class: 'sx-sheet-inner' });
    const dialog = h('dialog', { class: `sx-root sx-sheet ${className}`.trim(), attrs: { 'aria-label': title } }, inner);
    applyTheme(dialog);
    const viewport = window.visualViewport;
    let tallest = window.innerHeight;
    const fit = () => {
        const narrow = !!viewport && window.innerWidth < 900;
        tallest = Math.max(tallest, window.innerHeight);
        const covered = narrow ? Math.max(0, Math.round(window.innerHeight - viewport.height - viewport.offsetTop)) : 0;
        const typing = narrow && (covered > 0 || window.innerHeight < tallest - 120);
        dialog.style.marginBottom = covered ? `${covered}px` : '';
        dialog.style.maxHeight = covered ? `${Math.max(160, Math.round(viewport.height) - 12)}px` : '';
        dialog.classList.toggle('sx-sheet-typing', typing);
        if (typing)
            dialog.style.setProperty('--sx-sheet-h', `${Math.round(viewport.height)}px`);
        else
            dialog.style.removeProperty('--sx-sheet-h');
    };
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    let closed = false;
    const close = () => {
        if (closed)
            return;
        closed = true;
        viewport?.removeEventListener('resize', fit);
        viewport?.removeEventListener('scroll', fit);
        if (dialog.open)
            dialog.close();
        dialog.remove();
        try {
            onClose?.();
        }
        catch { }
    };
    const askClose = () => { if (!canClose || canClose())
        close(); };
    inner.append(h('div', { class: 'sx-sheet-head' }, h('h3', { text: title }), action, iconButton('close', sxT("8YJxKy"), askClose)));
    for (const child of build(close))
        if (child)
            inner.append(child);
    dialog.addEventListener('cancel', event => { event.preventDefault(); askClose(); });
    dialog.addEventListener('click', event => { if (event.target === dialog)
        askClose(); });
    document.body.append(dialog);
    try {
        dialog.showModal();
    }
    catch {
        dialog.setAttribute('open', '');
    }
    fit();
    return { close };
}
export function radioGroup(label, options, initial, onChange, { grid = false } = {}) {
    let value = initial;
    const buttons = options.map(option => {
        const button = h('button', { type: 'button', class: 'sx-radio', attrs: { role: 'radio' } }, h('span', null, h('span', { text: option.title }), option.sub ? h('small', { text: option.sub }) : null));
        button.addEventListener('click', () => { value = option.value; paint(); onChange?.(value); });
        return { option, button };
    });
    function paint() {
        for (const { option, button } of buttons)
            button.setAttribute('aria-checked', String(option.value === value));
    }
    paint();
    return {
        node: h('div', { class: `sx-radio-group${grid ? ' sx-radio-grid' : ''}`, attrs: { role: 'radiogroup', 'aria-label': label } }, buttons.map(item => item.button)),
        get value() { return value; },
    };
}
