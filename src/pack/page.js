import { sxT } from "../textTable.js?v=0.86.0";
import { e as errorText, N as h, S as icon, O as iconButton } from "./idle.js?v=0.86.0";
import { e as getSettings, r as requestHeaders, d as saveDraft, f as saveSettings } from "./boot.js?v=0.86.0";
import { cc as backendPayload, al as sendChat, cd as DEFAULT_PARAMS, ce as EFFORTS, cf as EXCLUDABLE, cg as COMMON_EXCLUDED, ch as readParams, ci as readExtra, cj as effortClash, ck as listProfiles, cl as currentConnectionInfo, aX as cleanUrl, cm as cleanKey, cn as normalizeAntiAuditMode } from "./chat.js?v=0.86.0";
import { r as recall, c as channelOf, f as forgetChannels } from "./channelMemory.js?v=0.86.0";
async function fetchModels() {
    const { connection } = getSettings();
    if (connection.source === 'profile')
        throw new Error(sxT("9Chvbp-GoGULf20HKsvmRYh3fRQ4t864eJcUczRNFqfoybVPKi6uTIiyGpzAPc3xIYNFYimzYRh6M2LcZTMoV_us"));
    const payload = backendPayload();
    delete payload.model;
    const response = await fetch('/api/backends/chat-completions/status', {
        method: 'POST',
        headers: requestHeaders(),
        cache: 'no-cache',
        body: JSON.stringify(payload),
    });
    let data = null;
    try {
        data = await response.json();
    }
    catch {
        data = null;
    }
    if (!response.ok || data?.error) {
        throw new Error(String(data?.error?.message || data?.message || sxT("eSFnTM3c4TKkY0_yWCBpjKDX4bTJHlcl2sP5cgD6uZaTm4")).slice(0, 300));
    }
    const list = Array.isArray(data?.data) ? data.data : Array.isArray(data?.models) ? data.models : Array.isArray(data) ? data : [];
    const names = list.map(item => (typeof item === 'string' ? item : item?.id || item?.name)).filter(name => typeof name === 'string' && name);
    if (!names.length)
        throw new Error(sxT("agwIoCqaHFoWtldxrvQdjFoIq-ite8qggdMtr4dFBHo4PcyzGaz3Etvm3rI"));
    return [...new Set(names)].sort((a, b) => a.localeCompare(b));
}
async function testConnection() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60000);
    try {
        await sendChat({ system: sxT("GSwNjtuT3L9J046oVow84_Dl"), user: sxT("zsXAkJ6hAbzod5WlQ2jtgnY_"), maxTokens: 64, signal: controller.signal, exact: true });
        return { ok: true, message: sxT("zfoLMj14kdCBqw") };
    }
    catch (error) {
        if (error?.reason === 'thinking')
            return { ok: true, message: sxT("JXGuJJUBAp5XljbEfoDhmKdDUaxXPYmdwgpD_gU3") };
        if (error?.reason === 'empty' && !controller.signal.aborted)
            return { ok: false, message: sxT("SWeNJU1nGHSuB9SBZ3IbFXXZSFmXzISaXfo2bXFyHwPBDMbn3adueSWBo8QGpNJRKdXNWnGrK2Yw3LeDoUdA5dus") };
        return { ok: false, message: controller.signal.aborted ? sxT("Wz6i5dcpIBq5S15SI-nwwYpDqVf") : errorText(error, sxT("zfoLMyZ251wBqw")) };
    }
    finally {
        clearTimeout(timer);
    }
}
function renderParams() {
    const { connection } = getSettings();
    const params = connection.params = { ...DEFAULT_PARAMS, ...(connection.params || {}) };
    const note = text => h('p', { class: 'sx-note', text });
    const errorLine = () => h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'alert' } });
    const item = (label, control, help, error) => h('div', { class: 'sx-param' }, h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: label }), control), note(help), error);
    const say = (line, run) => {
        try {
            run();
            line.textContent = '';
        }
        catch (error) {
            line.textContent = error.message;
        }
    };
    const save = () => { saveDraft('connection'); check(); };
    const effortError = errorLine();
    const effort = h('select', { attrs: { 'aria-label': sxT("-niWgaOnKAk") } }, EFFORTS.map(([value, text]) => h('option', { value, text })));
    effort.value = params.effort || '';
    effort.addEventListener('change', () => { params.effort = effort.value; save(); });
    const maxError = errorLine();
    const max = h('input', { class: 'sx-field sx-num', type: 'number', placeholder: '64000', value: params.maxOutput ? String(params.maxOutput) : '',
        attrs: { inputmode: 'numeric', min: '256', max: '131072', 'aria-label': sxT("rnNXfBDp0A7") } });
    max.addEventListener('change', () => { params.maxOutput = max.value.trim() ? Number(max.value) : 0; save(); });
    const tempError = errorLine();
    const temperature = h('input', { class: 'sx-field sx-num', type: 'number', placeholder: sxT("onY7N4"), value: String(params.temperature ?? ''),
        attrs: { inputmode: 'decimal', min: '0', max: '2', step: '0.1', 'aria-label': sxT("BG98X4") } });
    temperature.addEventListener('change', () => { params.temperature = temperature.value.trim(); save(); });
    const boxes = EXCLUDABLE.map(([key, label]) => {
        const box = h('input', { type: 'checkbox', checked: params.excluded.includes(key), attrs: { 'aria-label': (sxT("HAzJS3O7") + String(label)) } });
        box.dataset.param = key;
        box.addEventListener('change', () => saveExcluded());
        return h('div', { class: 'sx-check' }, h('label', null, box, h('span', { text: `${label} · ${key}` })));
    });
    const inputs = () => boxes.map(row => row.querySelector('input'));
    function saveExcluded() {
        params.excluded = inputs().filter(box => box.checked).map(box => box.dataset.param);
        saveDraft('connection');
    }
    const pick = keys => {
        for (const box of inputs())
            box.checked = keys.includes(box.dataset.param);
        saveExcluded();
    };
    const common = h('button', { type: 'button', class: 'sx-btn', text: sxT("ujXFurS5Dn9pyWFJ") });
    common.addEventListener('click', () => pick(COMMON_EXCLUDED));
    const none = h('button', { type: 'button', class: 'sx-btn', text: sxT("ntzQL2iX_kFyE1Jl") });
    none.addEventListener('click', () => pick([]));
    const extraError = errorLine();
    const extra = h('textarea', { class: 'sx-field', rows: 4, placeholder: sxT("49tgp6I4G5ZpVYDFmexLI6KAPviUi2UMjjNcYF9aKxEVMOBiyF9QUx_ObZBvZDBABxyo2iTeIM3BwI"),
        attrs: { autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false', 'aria-label': sxT("a0v7dZK37fa") } });
    extra.value = params.extra || '';
    extra.addEventListener('input', () => check());
    extra.addEventListener('change', () => { params.extra = extra.value; save(); });
    const clear = h('button', { type: 'button', class: 'sx-btn', text: sxT("6SSSxTtVaHkIK2N9") });
    clear.addEventListener('click', () => { extra.value = ''; params.extra = ''; save(); });
    function check() {
        say(maxError, () => readParams({ maxOutput: params.maxOutput }));
        say(tempError, () => readParams({ temperature: params.temperature }));
        let typed = {};
        say(extraError, () => {
            typed = readExtra(extra.value);
            const clash = effortClash(effort.value, typed);
            if (clash)
                throw new Error(clash);
        });
        effortError.textContent = effortClash(effort.value, typed);
    }
    const more = h('details', { class: 'sx-group sx-param-more' }, h('summary', null, h('span', { class: 'sx-group-title', text: sxT("FAdocZ3QEhLRO_WOjvSmZtpkIFEz8smXe1tE1w") }), icon('right', 16)), h('div', { class: 'sx-param-body' }, note(sxT("uhPoDmCI0jDNK1qfpm-qyfgpEzUwmxJwZOJHcK72rn1QMIiD9TlfUy")), h('span', { class: 'sx-label', text: sxT("m-ZffsP9rZAzYFowHdLmZqOkIFU7dqyTiA77by") })), ...boxes, h('div', { class: 'sx-param-body' }, h('div', { class: 'sx-row-btns' }, common, none), h('span', { class: 'sx-label', text: sxT("q4fG6sP9rZAzY0XTES-hZs6kHWX0nJw97Kf7by") }), extra, extraError, note(sxT("W_1O86ui-ao3kzNhq4hrZl2KDq2QjS-mpI688UgknthRmAxGAzEy546C-S0qAahz9G6Nlmv9i9ce4_PIRgkGFIR_EPq7lpBDEMqEyCDQ")), h('div', { class: 'sx-row-btns' }, clear)));
    check();
    return [
        h('span', { class: 'sx-label', text: sxT("T8TmWZK37fa") }),
        h('div', { class: 'sx-card sx-params' }, item(sxT("-niWgaOnKAk"), effort, sxT("XyyCrSqzmiyws5IS0wFsNIZeb-zLs0yNLh2laiWzWf3-a7dTQxdsFL1a5C_SWI_WymcsVuMwNvzWLo3w3HYCOgEHqFmzB0PjWzf"), effortError), item(sxT("rnNXfBDp0A7"), max, sxT("VA2OZiiY62WuDOBNw_nzu14ZtHJ3sc1uLIRLgVskBquXCISsqIIguzd8rNtFEP9bgPOLb4hJqteyQmrEcy-afI"), maxError), item(sxT("BG98X4"), temperature, sxT("lcIWwoB-GEzv0WPwL8z-Qoe1jfkwaRBsrkUmQR9GLY7R-waw18VL5q1nJ8HDjdVbFe7-p4"), tempError), more),
    ];
}
function renderHelper(repaint) {
    const { connection } = getSettings();
    if (!connection.helper || typeof connection.helper !== 'object')
        connection.helper = { on: false, profileId: '' };
    const { helper } = connection;
    const profiles = listProfiles();
    const toggle = h('input', { type: 'checkbox', checked: helper.on === true, attrs: { 'aria-label': sxT("vGV4kituFzgp2opRBZ6Cry") } });
    toggle.addEventListener('change', () => { helper.on = toggle.checked; saveDraft('connection'); repaint(); });
    const row = h('div', { class: 'sx-card' }, h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: sxT("vGV4kituFzgp2opRBZ6Cry") }), h('span', { class: 'sx-switch' }, toggle, h('span'))));
    if (!helper.on)
        return [h('span', { class: 'sx-label', text: sxT("PYdvT4") }), row];
    if (!profiles.length) {
        return [h('span', { class: 'sx-label', text: sxT("PYdvT4") }), row,
            h('p', { class: 'sx-note', text: sxT("wnQjSCv25h0T3nvtx-v8Kg9NdXQxphRyr6htQhu2d_gdUH8E3zXxehb8n7JDD-_e-Ct2GkmTmK_l4gZF6HJ0Z0GripBn-JPOotRwIzk8e8eRsUHzGAs29dG3Z3Sl-gXAxgv") })];
    }
    const known = profiles.some(profile => profile.id === helper.profileId);
    const select = h('select', { class: 'sx-field', attrs: { 'aria-label': sxT("zyUiYUvA5a6NzyOT2q9") } }, h('option', { value: '', text: sxT("vCvGBU7m2J1rsn6C4ya") }), profiles.map(profile => h('option', { value: profile.id, text: `${profile.name}${profile.model ? (sxT("T67") + String(profile.model) + sxT("Tz7")) : ''}` })));
    select.value = known ? helper.profileId : '';
    select.addEventListener('change', () => { helper.profileId = select.value; saveDraft('connection'); repaint(); });
    return [h('span', { class: 'sx-label', text: sxT("PYdvT4") }), row, select,
        h('p', { class: 'sx-note', text: known ? sxT("SRI-i7ldzE14GvnR1bidqnYzkfWkOaT74SokIG40ZITcu7HpidI5CKeClUomwiI8hZy-p4") : sxT("m9Iqq4T6BZgSSwLZeIlkudbaUDN9OL5jIgIO-ORLEsUTm4") })];
}
function unused(connection) {
    if (connection.source === 'profile')
        return sxT("6MoXWa2Pt5J7HW0V0Rn6GJqH2oLI_z88tjyiXrELDsf1ErqYf9y");
    if (connection.source !== 'manual')
        return sxT("4EXRjzReg8vFyaT9tU_WrrT_xCHCc_LfHiRAC4iC1ATsTiTbyuX3C09y");
    return recall(channelOf(connection)).mode === 'off' ? sxT("OZiyd5yVIJzK3WTmwgeigxVZ_cQEz3iw44-c8oRhP5FGXVp00rkY2M2A3kSpL2ERxJpYtQyk-yk6o-T6-2Gs0uKt") : '';
}
function renderAntiTruncation() {
    const { connection } = getSettings();
    const toggle = h('input', { type: 'checkbox', checked: connection.antiTruncation === true, attrs: { 'aria-label': sxT("zF_WD5WK") } });
    const more = h('p', { class: 'sx-note' });
    const refresh = () => { more.textContent = toggle.checked ? (sxT("ujt2cn4idLF_btSSb9WjXSsEiMnQh3c9MVpSZwzOg5wYz0u1Pzmeyl40kDCinvPIPgmHze_yaDQ") + String(unused(connection))) : ''; };
    toggle.addEventListener('change', () => {
        connection.antiTruncation = toggle.checked;
        if (toggle.checked)
            forgetChannels();
        saveDraft('connection');
        refresh();
    });
    refresh();
    return {
        nodes: [
            h('div', { class: 'sx-card' }, h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: sxT("zF_WD5WK") }), h('span', { class: 'sx-switch' }, toggle, h('span')))),
            h('p', { class: 'sx-note', text: sxT("FpNBEybtZk2mp136ZblmeqguvxyVG5QvHKu-mGu5EJYDUpWsyYont-zimgIE6V0YmKw") }),
            more,
        ],
        refresh,
    };
}
const ANTI_AUDIT_NOTES = {
    tool_a: sxT("LN7WrUvVG2pdFuHmmQ4cDlY1YyRqcpiooanrBwAmp4rnUdg33FsSUMRs0EGXaPq6wrCySo_NMpELDx55g-5-ucQSiVOheGBMjlfOyDcjyHBWSTb958lnQQ3D39RjM9z3QLagPigFSQa"),
    tool_b: sxT("aUYVaz4-uYUqIYYovuPzts58y5DcMJzxZ_GPdkig-L8owOzAkeZAreZSe36ZGlk5fbstpWXPN_GjKObIFMrcUWEe93C2femSMjK3cwmGsn6a-BE-TL6hIZZb0mb-JM_UV3aQav_c"),
    tool_c: sxT("yHoRKlASUIx76HEoRV0BTzUo50hmNoR_yvRZXPwzZ8ScHdPjCf97uZ_o1FX1x56lHLlefGdwa0DFvFNeDQ1EbtelIOTaFqXNB3O46embBvygjg8xBUO4sPo5wozJV9sW7-EPs4"),
    tool_d: sxT("8mjz9BkrNBXpwThMib0FDhqbD0V1vHd5WXL108AdN8FRr-TPflH-KyDsCgBHJrIDVc7XKT5M5UMYEa2vPD7MZ_gBvjX72Q86bLgku8-9mzI7DmM7yEQhhN5YjwOtEvWXz4NBzBs490b97vqn7MUNCs9Xd1__YLDxfpou1ZYka9_EI1jqLY4ucnsDBBKMcqRKLd8G1RzbzUlv1SR1vlgovzZF"),
    off: sxT("rG7Qu8PSJigFUbys1eHGLJkOPFE4oh46sb9Am-E8I55r60gZct_cjSdcUJfzaKglM3xB4bKjT9fqUL-7"),
};
function renderConnectionPage(api) {
    const { connection } = getSettings();
    const body = h('div', { class: 'sx-body' });
    const status = h('p', { class: 'sx-note', attrs: { role: 'status', 'aria-live': 'polite' } });
    const say = (text, kind = '') => { status.textContent = text; status.dataset.kind = kind; };
    let models = [];
    let refreshAntiTruncation = () => { };
    body.addEventListener('change', () => refreshAntiTruncation());
    const useTavern = () => connection.source !== 'manual';
    function sourceToggle() {
        const make = (label, pressed, pick) => {
            const button = h('button', { type: 'button', text: label, attrs: { 'aria-pressed': String(pressed) } });
            button.addEventListener('click', () => { pick(); models = []; say(''); saveDraft('connection'); paint(); });
            return button;
        };
        return h('div', { class: 'sx-seg', attrs: { role: 'group', 'aria-label': sxT("2PGqWf6xhcU") } }, make(sxT("QrrsHpoU_kfUs5uW"), useTavern(), () => {
            if (!useTavern())
                connection.source = 'current';
        }), make(sxT("4fHTfbx1cEH-JI"), !useTavern(), () => { connection.source = 'manual'; }));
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
            saveDraft('connection');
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
        url.addEventListener('change', () => { connection.manualUrl = url.value = cleanUrl(url.value); saveDraft('connection'); });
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
        input.addEventListener('change', () => { connection[field] = input.value.trim(); saveDraft('connection'); });
        const picker = models.length
            ? h('select', { class: 'sx-field', attrs: { 'aria-label': sxT("UpUZDlOcszH8Z8EkNigyp4") } }, h('option', { value: '', text: (sxT("iz_kSVla") + String(models.length) + sxT("k_fA5sRgdjjuT0dnHc0cUB8V")) }), models.map(name => h('option', { value: name, text: name })))
            : null;
        picker?.addEventListener('change', () => {
            if (picker.value) {
                connection[field] = input.value = picker.value;
                saveDraft('connection');
            }
        });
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
        stream.addEventListener('change', () => { connection.stream = stream.checked; saveDraft('connection'); });
        const mode = normalizeAntiAuditMode(connection.antiAuditMode);
        const antiAuditNote = h('p', { class: 'sx-note', text: `${ANTI_AUDIT_NOTES[mode]}${connection.source === 'profile' ? sxT("6MoXWa2Pt5J7HW0V0Rn6GJqH2oLI_z88tjyiXrELDsf1ErqYf9y") : ''}` });
        const antiAudit = h('select', { class: 'sx-field', attrs: { 'aria-label': sxT("c293FJZy8EyXiI") } }, h('option', { value: 'tool_a', text: sxT("ZPb5MsQvdvWmKZwFmdW7RsMAxEvp4WYnNzQl0yncl3ksnh2_wO-l_fdRLeBSDCH6MNvlgTGn") }), h('option', { value: 'tool_b', text: sxT("oo_oW5Jw3c8uFm5T94zxVTSnq_pkTO4MNvFKMSxS3dlL_LeRXOAI7si6") }), h('option', { value: 'tool_c', text: sxT("oT_oW5Jw3c8uFm5T94zxVTSnq_pkTO4MNvdd_qB4khZ7RBx_H2nXXNuK") }), h('option', { value: 'tool_d', text: sxT("j_QYIvZtoIqLgpwinVbbyz7ZnoueW3wuF0eVCklak3Vm-q_1HW5-dy") }), h('option', { value: 'off', text: sxT("xG4cY912455BZEbUpNMyWy") }));
        antiAudit.value = mode;
        const antiTruncation = renderAntiTruncation();
        refreshAntiTruncation = antiTruncation.refresh;
        antiAudit.addEventListener('change', () => {
            connection.antiAuditMode = normalizeAntiAuditMode(antiAudit.value);
            antiAuditNote.textContent = `${ANTI_AUDIT_NOTES[connection.antiAuditMode]}${connection.source === 'profile' ? sxT("6MoXWa2Pt5J7HW0V0Rn6GJqH2oLI_z88tjyiXrELDsf1ErqYf9y") : ''}`;
            saveDraft('connection');
        });
        return [
            h('span', { class: 'sx-label', text: sxT("vGmjqw") }),
            picker, input,
            h('div', { class: 'sx-row-btns' }, pull, test),
            status,
            ...renderHelper(paint),
            h('div', { class: 'sx-card' }, h('label', { class: 'sx-row' }, h('span', { class: 'sx-row-label', text: sxT("v-fMJ3kKbM3xi0dOjWsM6T3DVPS0zy") }), h('span', { class: 'sx-switch' }, stream, h('span')))),
            h('span', { class: 'sx-label', text: sxT("pAwS8s13rwja2FHRVAE5efncw0L0zy") }),
            antiAudit,
            antiAuditNote,
            ...antiTruncation.nodes,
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
export { renderConnectionPage };
