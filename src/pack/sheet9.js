import { sxT } from "../textTable.js?v=0.61.1";
import { N as h } from "./idle.js?v=0.61.1";
import { o as openSheet } from "./panel.js?v=0.61.1";
import { bc as changedParts, bd as restoreVersion, j as errorText, be as listVersions, bf as KEEP } from "./chat.js?v=0.61.1";
import { t as tapTwice } from "./helper.js?v=0.61.1";
import "./boot.js?v=0.61.1";
import "./ball.js?v=0.61.1";
const two = n => String(n).padStart(2, '0');
function when(at) {
    const date = new Date(at);
    const now = new Date();
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const time = `${two(date.getHours())}:${two(date.getMinutes())}`;
    if (at >= day)
        return (sxT("i5BRkPla") + String(time));
    if (at >= day - 86400000)
        return (sxT("W6dRkPla") + String(time));
    return ("" + String(date.getMonth() + 1) + sxT("Ta9") + String(date.getDate()) + sxT("EGNuaI") + String(time));
}
const entryCount = version => Object.keys(version.entries || {}).length;
const sizeLine = version => (version.book ? (sxT("2Qp_-i0T40zdyPYq") + String(entryCount(version)) + sxT("27FoW2g33fKeuy")) : sxT("HYfi8Hrb9WU"));
function fullText(version) {
    const entries = Object.values(version.entries || {}).sort((a, b) => (Number(a?.displayIndex ?? a?.uid) || 0) - (Number(b?.displayIndex ?? b?.uid) || 0));
    return h('div', { class: 'sx-hist-full' }, h('section', { class: 'sx-find-part' }, h('h4', { text: sxT("HYfi8Hrb9WU") }), h('div', { class: 'sx-find-line', text: version.description || sxT("PIHu95n4ijU") })), entries.map(entry => h('section', { class: 'sx-find-part' }, h('h4', { text: (sxT("JQSvwyT-mdKb3PYq") + String(String(entry?.comment || (entry?.key || [])[0] || (sxT("Ap2uaI") + String(entry?.uid) + sxT("v_cczw"))).replace(new RegExp(sxT("8EPWWKbbJzHGFjI-3MMx64"), ""), '')) + String(entry?.disable ? sxT("PIHldXpqijU") : '')) }), h('div', { class: 'sx-find-line', text: String(entry?.content || '') }))));
}
function openHistory(persona, { onRestored } = {}) {
    openSheet(("" + String(persona.name || sxT("ei94Dw")) + sxT("srBc6CFS9aToNnN5wOm")), () => {
        const list = h('div', { class: 'sx-hist-list' }, h('p', { class: 'sx-note', text: sxT("Wun1vgAm") }));
        const status = h('div', { attrs: { role: 'status' } });
        let open = -1;
        let versions = [];
        async function detail(version) {
            const box = h('div', { class: 'sx-hist-detail' }, h('p', { class: 'sx-as-meta', text: sxT("WunCmgAm") }));
            changedParts(persona.id, version).then(n => {
                const look = h('button', { type: 'button', class: 'sx-btn', text: sxT("efHUVNWi") });
                const back = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("WWMFdd89D-67Oy"), disabled: n === 0 });
                const full = h('div');
                look.addEventListener('click', () => { const shown = !!full.firstChild; full.replaceChildren(shown ? '' : fullText(version)); look.textContent = shown ? sxT("efHUVNWi") : sxT("t8YtVy"); });
                back.addEventListener('click', async () => {
                    if (!tapTwice(back, sxT("FwNOqufmzgITsIohjW9")))
                        return;
                    back.disabled = look.disabled = true;
                    try {
                        const { book } = await restoreVersion(persona.id, version);
                        status.replaceChildren(h('p', { class: 'sx-note', text: book === 'gone' ? (sxT("Q-pLCqM9kJMuYG3onBlCg-Iste9cdQ79X2Uq04") + String(version.book) + sxT("rSdD8IdjcGmjXzSjd0KNlcVqcHFjaLDnftv")) : sxT("y7cJ3L1qcY3aq-BamjKnkjlJTybc6oXSE3-GgmO6dRlnstEk8HUvQGp89TVR2F09EMT393vPwa40ECyMxHf") }));
                        open = 0;
                        onRestored?.();
                        await load();
                    }
                    catch (error) {
                        status.replaceChildren(h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: errorText(error) }));
                        back.disabled = look.disabled = false;
                    }
                });
                box.replaceChildren(h('p', { class: 'sx-as-meta', text: n ? (sxT("Jq_XgKcUXFQL2I") + String(n) + sxT("27dsR1Y3D-CZlw")) : sxT("F4u8qfvFrjjq7EeXLRQ") }), h('div', { class: 'sx-row-btns' }, look, back), full);
            }).catch(error => box.replaceChildren(h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: errorText(error) })));
            return box;
        }
        async function paint() {
            if (!versions.length) {
                list.replaceChildren(h('p', { class: 'sx-note', text: sxT("lwJN_kTNKcYKqq3rtYNhXxjuV10csaE-pHAdfhWC6wvD-xs-6IxHn5rErNt7ksm8LmDK0UwA6acUZar74f5afI") }));
                return;
            }
            const rows = [];
            for (const [index, version] of versions.entries()) {
                const row = h('button', { type: 'button', class: 'sx-btn sx-hist-row', attrs: { 'aria-expanded': String(index === open) } }, h('b', { text: when(version.at) }), h('small', { text: ("" + String(version.why) + sxT("Gyb_-R_Hhh9fzw") + String(sizeLine(version))) }));
                row.addEventListener('click', () => { open = open === index ? -1 : index; paint(); });
                rows.push(row);
                if (index === open)
                    rows.push(await detail(version));
            }
            list.replaceChildren(...rows);
        }
        async function load() {
            try {
                versions = await listVersions(persona.id);
            }
            catch (error) {
                list.replaceChildren(h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: errorText(error) }));
                return;
            }
            await paint();
        }
        load();
        return [h('p', { class: 'sx-note', text: (sxT("PRsOwdUC5lE-WZNAUhElgi90Yfxv4HzBnN8rlzpyvAIxHIKH7VO95Wb20rYZPsbbQ8BuYGynRTHCt7TcCAR6VvLD") + String(KEEP) + sxT("lfd8n4IeYrJZ9PFGbAsQLxp5W7fPX9DkVSQHzOSPV0BaBd9Gd8v")) }), status, list];
    });
}
export { openHistory };
