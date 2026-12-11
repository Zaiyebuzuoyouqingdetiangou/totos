import { sxT } from "../textTable.js?v=0.32.0";
import { getSettings, saveSettingsLater } from "../settings.js?v=0.32.0";
export const THEME_CHOICES = Object.freeze([['host', sxT("2lM9gW2gpX9")], ['light', sxT("rHFwg1Fh7TQ")], ['dark', sxT("rHFwgkEh7TQ")]]);
export function themeChoice() {
    const value = getSettings().theme;
    return THEME_CHOICES.some(([key]) => key === value) ? value : 'host';
}
export function setThemeChoice(value) {
    if (!THEME_CHOICES.some(([key]) => key === value))
        return;
    getSettings().theme = value;
    saveSettingsLater();
    applyThemeAll();
}
export function parseColor(text) {
    const value = String(text || '').trim();
    const hex = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})([0-9a-f]{2})?$/i);
    if (hex) {
        const digits = hex[1].length === 3 ? [...hex[1]].map(c => c + c).join('') : hex[1];
        return [0, 2, 4].map(at => parseInt(digits.slice(at, at + 2), 16));
    }
    const rgb = value.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
    return rgb ? rgb.slice(1, 4).map(Number) : null;
}
export function lightness([r, g, b]) {
    const lin = c => { const v = c / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
export function hostTheme() {
    try {
        const raw = getComputedStyle(document.documentElement).getPropertyValue('--SmartThemeBodyColor')
            || getComputedStyle(document.body).color;
        const rgb = parseColor(raw);
        return rgb && lightness(rgb) < 0.18 ? 'light' : 'dark';
    }
    catch {
        return 'dark';
    }
}
export function resolvedTheme() {
    const choice = themeChoice();
    return choice === 'host' ? hostTheme() : choice;
}
export function applyTheme(node) {
    if (node?.dataset)
        node.dataset.sxTheme = resolvedTheme();
}
export function applyThemeAll() {
    const theme = resolvedTheme();
    for (const node of document.querySelectorAll('.sx-root'))
        node.dataset.sxTheme = theme;
}
