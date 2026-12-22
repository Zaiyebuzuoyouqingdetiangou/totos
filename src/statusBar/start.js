import { sxT } from "../textTable.js?v=0.58.1";
let started = false;
let checkedOld = false;
const ctx = () => globalThis.SillyTavern?.getContext?.() || null;
const records = () => ctx()?.extensionSettings?.totos?.statusBars || {};
export function foldOlder() {
    const all = [...document.querySelectorAll('#chat [data-sxcode] > details')];
    for (const details of all.slice(0, -1))
        details.open = false;
}
const styleId = code => `totos-sxcss-${code}`;
export function applyStyle(code, css, stamp) {
    let node = document.getElementById(styleId(code));
    if (!node) {
        node = document.createElement('style');
        node.id = styleId(code);
        document.head.append(node);
    }
    node.textContent = css;
    node.dataset.stamp = String(stamp ?? '');
}
export function dropStyle(code) {
    document.getElementById(styleId(code))?.remove();
}
function loadStyles() {
    for (const record of Object.values(records())) {
        if (!record?.code || !record.style || document.getElementById(styleId(record.code))?.dataset.stamp === String(record.style))
            continue;
        fetch(`/user/files/totos-sxcss-${record.code}.json?v=${record.style}`)
            .then(response => (response.ok ? response.json() : Promise.reject(new Error(`HTTP ${response.status}`))))
            .then(data => {
            if (!data?.css)
                throw new Error(sxT("OiMAiwpnV8e8ZFiV"));
            applyStyle(record.code, String(data.css), record.style);
        })
            .catch(() => import("./install.js?v=0.58.1").then(module => module.rebuildStyle(record.code)).catch(error => console.warn(sxT("spVJc3-qBFh3mJ2ynCdhRNmB3hCseLyEiyQPpI"), error)));
    }
}
function flipTod(box, code) {
    const night = (box.querySelector(':scope > details')?.getAttribute('data-night') || '') === '' ? sxT("PlC") : '';
    for (const details of document.querySelectorAll(`#chat [data-sxcode="${code}"] > details`))
        details.setAttribute('data-night', night);
    import("./live.js?v=0.58.1").then(module => module.pickTod(code, night ? 'night' : 'day')).catch(error => console.warn(sxT("NtJE8xlQULRZ3x6Za20Z3SuhZagNHy"), error));
}
const each = (scope, selector, run) => { for (const node of scope.querySelectorAll(selector))
    run(node); };
export function sxNav(target, find = '[data-sxcode]') {
    const hit = target?.closest?.('[data-sxto],[data-sxopen],[data-sxback]');
    const box = hit?.closest(find);
    if (!box)
        return false;
    each(box, '[data-sxin][data-sxon]', node => node.removeAttribute('data-sxon'));
    each(box, '[data-sxoff]:not([data-sxpg])', node => node.removeAttribute('data-sxoff'));
    if (hit.hasAttribute('data-sxto')) {
        const page = hit.getAttribute('data-sxto');
        if (![...box.querySelectorAll('[data-sxpg]')].some(node => node.getAttribute('data-sxpg') === page))
            return true;
        each(box, '[data-sxpg]', node => { const on = node.getAttribute('data-sxpg') === page; node.toggleAttribute('data-sxon', on); node.toggleAttribute('data-sxoff', !on); });
        each(box, '[data-sxto]', node => node.toggleAttribute('data-sxon', node.getAttribute('data-sxto') === page));
    }
    else if (hit.hasAttribute('data-sxopen')) {
        const name = hit.getAttribute('data-sxopen');
        const layer = [...box.querySelectorAll('[data-sxin]')].find(node => node.getAttribute('data-sxin') === name);
        if (!layer)
            return true;
        layer.setAttribute('data-sxon', '');
        if (getComputedStyle(layer).position !== 'absolute')
            for (const beside of layer.parentElement?.children || [])
                if (beside !== layer && !beside.hasAttribute('data-sxin'))
                    beside.setAttribute('data-sxoff', '');
    }
    return true;
}
function onClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (sxNav(target))
        return;
    const tod = target?.closest('[data-sxtod]');
    const dot = tod ? null : target?.closest('[data-sxlook]');
    const box = (tod || dot)?.closest('[data-sxcode]');
    if (!box)
        return;
    event.preventDefault();
    event.stopPropagation();
    const code = box.getAttribute('data-sxcode');
    if (tod) {
        flipTod(box, code);
        return;
    }
    const look = Number(dot.getAttribute('data-sxlook'));
    import("./live.js?v=0.58.1").then(module => module.pickLook(code, look)).catch(error => console.warn(sxT("NtJE8xlQULRZ3LOfxR4b9ZJURso5eI"), error));
}
function onRendered(messageId) {
    foldOlder();
    const id = Number(messageId);
    const chat = ctx()?.chat || [];
    const message = chat[id];
    if (id !== chat.length - 1 || !message || message.is_user || !new RegExp(sxT("xfTCzRlRDBKap3BR"), "").test(message.mes || ''))
        return;
    const block = document.querySelector(`#chat .mes[mesid="${id}"] .mes_text`);
    if (!block || block.querySelector('[data-sxcode]'))
        return;
    import("./live.js?v=0.58.1").then(module => module.rescue(id)).catch(error => console.warn(sxT("NtJE8xlQULRZ3LOfxR4b9ZJUkPB5eI"), error));
}
function onChatChanged() {
    if (checkedOld)
        return;
    checkedOld = true;
    import("./store.js?v=0.58.1").then(store => store.hasOldInstalls() && import("./install.js?v=0.58.1").then(install => install.upgradeOldInstalls()))
        .catch(error => console.warn(sxT("7J3F8yDgFNtsQW74U1JDks4l7OxpBvOFz_UVLXmrIC9"), error));
}
export function startStatusBars() {
    if (Object.values(records()).some(record => record?.store === 'mvu'))
        import("./mvu.js?v=0.58.1").then(module => module.startMvuStatus()).catch(error => console.warn(sxT("spVJc3-qBFh3mJ2ynCdhRNmBuG1sJDyEiyQPpI"), error));
    if (started || !Object.keys(records()).length)
        return;
    const context = ctx();
    const source = context?.eventSource;
    const types = context?.eventTypes;
    if (typeof source?.on !== 'function' || !types)
        return;
    started = true;
    loadStyles();
    document.addEventListener('click', onClick, true);
    if (types.CHARACTER_MESSAGE_RENDERED)
        source.on(types.CHARACTER_MESSAGE_RENDERED, onRendered);
    if (types.CHAT_CHANGED)
        source.on(types.CHAT_CHANGED, onChatChanged);
}
