import { sxT } from "../textTable.js?v=0.23.2";
let started = false;
let checkedOld = false;
const ctx = () => globalThis.SillyTavern?.getContext?.() || null;
const records = () => ctx()?.extensionSettings?.totos?.statusBars || {};
export function foldOlder() {
    const all = [...document.querySelectorAll('#chat [data-sxcode] > details')];
    for (const details of all.slice(0, -1))
        details.open = false;
}
function onClick(event) {
    const dot = event.target instanceof Element ? event.target.closest('[data-sxlook]') : null;
    const box = dot?.closest('[data-sxcode]');
    if (!box)
        return;
    event.preventDefault();
    event.stopPropagation();
    const code = box.getAttribute('data-sxcode');
    const look = Number(dot.getAttribute('data-sxlook'));
    import("./live.js?v=0.23.2").then(module => module.pickLook(code, look)).catch(error => console.warn(sxT("NtJE8xlQULRZ3LOfxR4b9ZJURso5eI"), error));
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
    import("./live.js?v=0.23.2").then(module => module.rescue(id)).catch(error => console.warn(sxT("NtJE8xlQULRZ3LOfxR4b9ZJUkPB5eI"), error));
}
function onChatChanged() {
    if (checkedOld)
        return;
    checkedOld = true;
    import("./store.js?v=0.23.2").then(store => store.hasOldInstalls() && import("./install.js?v=0.23.2").then(install => install.upgradeOldInstalls()))
        .catch(error => console.warn(sxT("7J3F8yDgFNtsQW74U1JDks4l7OxpBvOFz_UVLXmrIC9"), error));
}
export function startStatusBars() {
    if (started || !Object.keys(records()).length)
        return;
    const context = ctx();
    const source = context?.eventSource;
    const types = context?.eventTypes;
    if (typeof source?.on !== 'function' || !types)
        return;
    started = true;
    document.addEventListener('click', onClick, true);
    if (types.CHARACTER_MESSAGE_RENDERED)
        source.on(types.CHARACTER_MESSAGE_RENDERED, onRendered);
    if (types.CHAT_CHANGED)
        source.on(types.CHAT_CHANGED, onChatChanged);
}
