import { sxT } from "../textTable.js?v=0.67.0";
import { L as h, e as errorText } from "../pack/idle.js?v=0.67.0";
import { o as openSheet, C as CUSTOM_GENDER_HINT, u as CUSTOM_GENDER_MAX, r as radioGroup, v as MODE_FIELDS } from "../pack/panel.js?v=0.67.0";
import { e as getSettings, v as saveSettingsLater, d as saveSettings } from "../pack/boot.js?v=0.67.0";
import { l as listCharacters, n as currentCardAvatar, _ as openCharacter } from "../pack/chat.js?v=0.67.0";
import "../pack/ball.js?v=0.67.0";
function avatarOf(url, name, round = false) {
    const letter = h('span', { class: `sx-gd-av${round ? ' sx-gd-av-round' : ''}`, attrs: { 'aria-hidden': 'true' }, text: (name || sxT("PF7")).trim().slice(0, 1) });
    const image = h('img', { class: `sx-gd-av${round ? ' sx-gd-av-round' : ''}`, alt: '', loading: 'lazy', decoding: 'async', width: 40, height: 40 });
    image.addEventListener('error', () => image.replaceWith(letter), { once: true });
    image.src = url;
    return image;
}
const cardAvatarUrl = avatar => `/thumbnail?type=avatar&file=${encodeURIComponent(avatar)}`;
function openCardPicker(onDone) {
    openSheet(sxT("6ti9njpn45v"), close => {
        const cards = listCharacters();
        if (!cards.length)
            return [h('p', { class: 'sx-note', text: sxT("91jiNof0lMjq7pcKLOxU37FZqVf") })];
        const now = currentCardAvatar();
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const search = h('input', { type: 'search', class: 'sx-field', placeholder: sxT("-6gnS3W4"), attrs: { 'aria-label': sxT("-6gnS3W4") } });
        const list = h('div', { class: 'sx-gd-list' });
        const paint = () => {
            const query = search.value.trim().toLowerCase();
            const shown = cards.filter(card => !query || card.name.toLowerCase().includes(query));
            list.replaceChildren(...shown.map(card => {
                const row = h('button', { type: 'button', class: 'sx-gd-row', attrs: { 'aria-current': String(card.avatar === now) } }, avatarOf(cardAvatarUrl(card.avatar), card.name), h('span', { class: 'sx-gd-row-text' }, h('b', { text: card.name }), card.avatar === now ? h('small', { text: sxT("nGiv-eupw-U") }) : null));
                row.addEventListener('click', async () => {
                    note.textContent = '';
                    row.disabled = true;
                    try {
                        await openCharacter(card.avatar);
                        close();
                        onDone?.();
                    }
                    catch (error) {
                        note.textContent = errorText(error);
                        row.disabled = false;
                    }
                });
                return row;
            }));
            if (!shown.length)
                list.append(h('p', { class: 'sx-note', text: sxT("8vXbjy19l1VNvJATVv8N87FZqVf") }));
        };
        search.addEventListener('input', paint);
        paint();
        return [cards.length > 8 ? search : null, note, list];
    });
}
function openGenderPicker(onDone) {
    const settings = getSettings();
    openSheet(sxT("zQub44"), close => {
        const own = h('textarea', { class: 'sx-field', rows: 2, maxLength: CUSTOM_GENDER_MAX, value: settings.modes.customGender || '', placeholder: CUSTOM_GENDER_HINT, attrs: { 'aria-label': sxT("BitGJAbd3ZVrEP0x") } });
        own.addEventListener('input', () => { settings.modes.customGender = own.value; saveSettingsLater(); });
        const done = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("hHkkP4") });
        const custom = h('div', { class: 'sx-gd-own' }, own, done);
        const finish = () => { close(); onDone?.(); };
        done.addEventListener('click', () => { settings.modes.customGender = own.value.trim(); saveSettings(); finish(); });
        custom.hidden = settings.modes.genderMode !== 'custom';
        const group = radioGroup(sxT("zQub44"), MODE_FIELDS.genderMode.options.map(([value, title]) => ({ value, title })), settings.modes.genderMode, value => {
            settings.modes.genderMode = value;
            saveSettings();
            custom.hidden = value !== 'custom';
            if (value === 'custom') {
                own.focus();
                return;
            }
            finish();
        }, { grid: true });
        return [group.node, custom];
    });
}
export { avatarOf, openCardPicker, openGenderPicker };
