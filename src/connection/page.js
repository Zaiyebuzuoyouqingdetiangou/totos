import { sxT } from "../textTable.js?v=0.58.1";
import { h, iconButton } from "../shared/dom.js?v=0.58.1";
import { getSettings, saveSettings } from "../settings.js?v=0.58.1";
import { listProfiles, currentConnectionInfo, cleanUrl, cleanKey } from "./payload.js?v=0.58.1";
import { fetchModels, testConnection } from "./models.js?v=0.58.1";
import { errorText } from "../shared/text.js?v=0.58.1";
import { normalizeAntiAuditMode } from "./toolWrap.js?v=0.58.1";
import { renderParams } from "./paramsView.js?v=0.58.1";
const ANTI_AUDIT_NOTES = {
    tool_a: sxT("LN7WrUvVG2pdFuHmmQ4cDlY1YyRqcpiooanrBwAmp4rnUdg33FsSUMRs0EGXaPq6wrCySo_NMpELDx55g-5-ucQSiVOheGBMjlfOyDcjyHBWSTb958lnQQ3D39RjM9z3QLagPigFSQa"),
    tool_b: sxT("aUYVaz4-uYUqIYYovuPzts58y5DcMJzxZ_GPdkig-L8owOzAkeZAreZSe36ZGlk5fbstpWXPN_GjKObIFMrcUWEe93C2femSMjK3cwmGsn6a-BE-TL6hIZZb0mb-JM_UV3aQav_c"),
    tool_c: sxT("yHoRKlASUIx76HEoRV0BTzUo50hmNoR_yvRZXPwzZ8ScHdPjCf97uZ_o1FX1x56lHLlefGdwa0DFvFNeDQ1EbtelIOTaFqXNB3O46embBvygjg8xBUO4sPo5wozJV9sW7-EPs4"),
    off: sxT("rG7Qu8PSJigFUbys1eHGLJkOPFE4oh46sb9Am-E8I55r60gZct_cjSdcUJfzaKglM3xB4bKjT9fqUL-7"),
};
export function renderConnectionPage(api) {
    const { connection } = getSettings();
    const body = h('div', { class: 'sx-body' });
    const status = h('p', { class: 'sx-note', attrs: { role: 'status', 'aria-live': 'polite' } });
    const say = (text, kind = '') => { status.textContent = text; status.dataset.kind = kind; };
    let models = [];
    const useTavern = () => connection.source !== 'manual';
    function sourceToggle() {
        const make = (label, pressed, pick) => {
            const button = h('button', { type: 'button', text: label, attrs: { 'aria-pressed': String(pressed) } });
            button.addEventListener('click', () => { pick(); models = []; say(''); saveSettings(); paint(); });
            return button;
        };
        return h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("2PGqWf6xhcU") } }, make(sxT("QrrsHpoU_kfUs5uW"), useTavern(), () => { if (!useTavern())
            connection.source = 'current'; }), make(sxT("4fHTfbx1cEH-JI"), !useTavern(), () => { connection.source = 'manual'; }));
    }
    function tavernFields() {
        const profiles = listProfiles();
        const info = currentConnectionInfo();
        if (connection.source === 'profile' && !profiles.some(profile => profile.id === connection.profileId))
            connection.source = 'current';
        const select = h('select', { class: 'sx-field', attrs: { 'aria-label': sxT("yXZJdql3qXinbI") } }, h('option', { value: '', text: (sxT("hGS5So60FA-OUGqJBZ6Cry") + String(info.model ? sxT("T67") + info.model + sxT("Tz7") : '')) }), profiles.map(profile => h('option', { value: profile.id, text: `${profile.name}${profile.model ? sxT("T67") + profile.model + sxT("Tz7") : ''}` })));
        select.value = connection.source === 'profile' ? connection.profileId : '';
        select.addEventListener('change', () => {
            connection.source = select.value ? 'profile' : 'current';
            connection.profileId = select.value;
            connection.model = '';
            models = [];
            saveSettings();
            paint();
        });
        return [
            h('span', { class: 'sx-label', text: sxT("yXZJdql3qXinbI") }),
            select,
            connection.source === 'current' && !info.usable ? h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: info.reason }) : null,
        ];
    }
    function manualFields() {
        const url = h('input', { class: 'sx-field', type: 'text', value: connection.manualUrl || '', placeholder: sxT("KQ0Z3UXF-i9sVrfWuOlGzQJWtH8Nbk7RYXMb5khBba11AYhEoj_xS6IA6bVOHIEvXKrWskE8yUR6csa1OtVgII"), attrs: { inputmode: 'url', autocapitalize: 'off', spellcheck: 'false', 'aria-label': sxT("vUTwzW5Rmd1oyKNL") } });
        const key = h('input', { class: 'sx-field', type: 'password', value: connection.manualKey || '', placeholder: 'API Key', attrs: { autocomplete: 'off', 'aria-label': 'API Key' } });
        url.addEventListener('change', () => { connection.manualUrl = url.value = cleanUrl(url.value); saveSettings(); });
        key.addEventListener('change', () => { connection.manualKey = key.value = cleanKey(key.value); saveSettings(); });
        return [h('span', { class: 'sx-label', text: sxT("FGO64w") }), url, key];
    }
    function modelFields() {
        const manual = !useTavern();
        const field = manual ? 'manualModel' : 'model';
        const input = h('input', {
            class: 'sx-field', type: 'text', value: connection[field] || '',
            placeholder: manual ? sxT("i5BVhAWrpbDtCovHAKrpk0jPjKSBqk69HzeNXllClxa") : sxT("w_k_OcLlLZh7jPNjiqyrhlaMTiI_OYKvBcw"),
            attrs: { autocapitalize: 'off', spellcheck: 'false', 'aria-label': sxT("IzCXZ3W4") },
        });
        input.addEventListener('change', () => { connection[field] = input.value.trim(); saveSettings(); });
        const picker = models.length
            ? h('select', { class: 'sx-field', attrs: { 'aria-label': sxT("UpUZDlOcszH8Z8EkNigyp4") } }, h('option', { value: '', text: (sxT("iz_kSVla") + String(models.length) + sxT("k_fA5sRgdjjuT0dnHc0cUB8V")) }), models.map(name => h('option', { value: name, text: name })))
            : null;
        picker?.addEventListener('change', () => { if (picker.value) {
            connection[field] = input.value = picker.value;
            saveSettings();
        } });
        const pull = h('button', { type: 'button', class: 'sx-btn', text: sxT("Vp62d3ECScC"), disabled: connection.source === 'profile' });
        pull.addEventListener('click', async () => {
            pull.disabled = true;
            say(sxT("L1I4QWQ8yaqq7jsiojG"));
            try {
                models = await fetchModels();
                say((sxT("iz_kSVla") + String(models.length) + sxT("27fJGRZqaukBqw")), 'ok');
                paint();
            }
            catch (error) {
                say(errorText(error), 'error');
                pull.disabled = false;
            }
        });
        const test = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("lJRK8eTpKUv") });
        test.addEventListener('click', async () => {
            test.disabled = true;
            say(sxT("W24hdVxsX1Qerw"));
            const result = await testConnection();
            say(result.message, result.ok ? 'ok' : 'error');
            test.disabled = false;
        });
        const stream = h('input', { type: 'checkbox', checked: connection.stream !== false, attrs: { 'aria-label': sxT("bpWHFdDp0A7") } });
        stream.addEventListener('change', () => { connection.stream = stream.checked; saveSettings(); });
        const mode = normalizeAntiAuditMode(connection.antiAuditMode);
        const antiAuditNote = h('p', { class: 'sx-note', text: `${ANTI_AUDIT_NOTES[mode]}${connection.source === 'profile' ? sxT("6MoXWa2Pt5J7HW0V0Rn6GJqH2oLI_z88tjyiXrELDsf1ErqYf9y") : ''}` });
        const antiAudit = h('select', { class: 'sx-field', attrs: { 'aria-label': sxT("c293FJZy8EyXiI") } }, h('option', { value: 'tool_a', text: sxT("ZPb5MsQvdvWmKZwFmdW7RsMAxEvp4WYnNzQl0yncl3ksnh2_wO-l_fdRLeBSDCH6MNvlgTGn") }), h('option', { value: 'tool_b', text: sxT("oo_oW5Jw3c8uFm5T94zxVTSnq_pkTO4MNvFKMSxS3dlL_LeRXOAI7si6") }), h('option', { value: 'tool_c', text: sxT("oT_oW5Jw3c8uFm5T94zxVTSnq_pkTO4MNvdd_qB4khZ7RBx_H2nXXNuK") }), h('option', { value: 'off', text: sxT("xG4cY912455BZEbUpNMyWy") }));
        antiAudit.value = mode;
        antiAudit.addEventListener('change', () => {
            connection.antiAuditMode = normalizeAntiAuditMode(antiAudit.value);
            antiAuditNote.textContent = `${ANTI_AUDIT_NOTES[connection.antiAuditMode]}${connection.source === 'profile' ? sxT("6MoXWa2Pt5J7HW0V0Rn6GJqH2oLI_z88tjyiXrELDsf1ErqYf9y") : ''}`;
            saveSettings();
        });
        return [
            h('span', { class: 'sx-label', text: sxT("vGmjqw") }),
            picker, input,
            h('div', { class: 'sx-row-btns' }, pull, test),
            status,
            h('div', { class: 'sx-card' }, h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: sxT("v-fMJ3kKbM3xi0dOjWsM6T3DVPS0zy") }), h('span', { class: 'sx-switch' }, stream, h('span')))),
            h('span', { class: 'sx-label', text: sxT("pAwS8s13rwja2FHRVAE5efncw0L0zy") }),
            antiAudit,
            antiAuditNote,
            ...renderParams(),
        ];
    }
    function paint() {
        const children = [sourceToggle(), ...(useTavern() ? tavernFields() : manualFields()), ...modelFields()];
        body.replaceChildren(...children.filter(Boolean));
    }
    paint();
    const node = h('div', { class: 'sx-page', style: { display: 'contents' } }, h('header', { class: 'sx-head' }, iconButton('back', sxT("KDRIq4"), () => api.back(), 'sx-back'), h('h2', { text: sxT("zfoLM1P3_EBP8I") }), iconButton('close', sxT("8YJxKy"), () => api.close())), body);
    return { node, dispose() { } };
}
