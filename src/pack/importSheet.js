import { sxT } from "../textTable.js?v=0.68.0";
import { u as listPersonas, a9 as createPersona, e as errorText, a1 as refreshPersonaList, V as formatCount, L as h, a4 as personaSummary } from "./idle.js?v=0.68.0";
import { o as openSheet } from "./panel.js?v=0.68.0";
import { M as MAX_BYTES, p as parsePack } from "./format.js?v=0.68.0";
import { b as saveNewBook } from "./copy.js?v=0.68.0";
import "./boot.js?v=0.68.0";
import "./chat.js?v=0.68.0";
import "./ball.js?v=0.68.0";
import "./statusBarClean.js?v=0.68.0";
import "./write.js?v=0.68.0";
import "./personaLinks.js?v=0.68.0";
import "./split.js?v=0.68.0";
import "./avatarPrompt.js?v=0.68.0";
function blobOf(dataUrl) {
    const [, type, body] = dataUrl.match(/^data:(image\/(?:png|jpeg));base64,(.+)$/) || [];
    if (!body)
        return null;
    const bytes = Uint8Array.from(atob(body), char => char.charCodeAt(0));
    return new Blob([bytes], { type });
}
async function unpackPersona(item) {
    const book = item.book ? await saveNewBook(item.book.name, item.book.data) : '';
    const title = item.title || (listPersonas().some(persona => persona.name === item.name) ? sxT("luhFSzsW") : '');
    const id = await createPersona({ name: item.name, description: item.description, title, lorebook: book, avatar: blobOf(item.avatar), place: item.place });
    let trouble = '';
    if (item.status) {
        try {
            const { installStatus } = await import("./install.js?v=0.68.0");
            await installStatus({ personaId: id, ...item.status });
        }
        catch (error) {
            trouble = (sxT("MW7nruwoFg_3U6TX6ka") + String(errorText(error)));
        }
    }
    if (item.play)
        try {
            await (await import("./chat.js?v=0.68.0").then(n => n.di)).setLink(id, item.play);
        }
        catch { }
    try {
        await refreshPersonaList(id);
    }
    catch { }
    return { id, name: item.name, trouble };
}
function personCard(item) {
    const inside = [
        (sxT("hFpkzgla") + String(formatCount(item.description.trim().length)) + sxT("v_cnTw")),
        item.book ? (sxT("4Y-GgqRkwe4") + String(Object.keys(item.book.data.entries).length) + sxT("v_cczw")) : '',
        item.status ? (sxT("GQu3Wlruhn4") + String(item.status.plan.looks[0].name) + sxT("Xqk")) : '',
    ].filter(Boolean).join(' · ');
    return h('div', { class: 'sx-pack-head' }, item.avatar ? h('img', { class: 'sx-looks-pic', src: item.avatar, alt: '', decoding: 'async' }) : h('span', { class: 'sx-looks-pic sx-pack-letter', text: item.name.slice(0, 1), attrs: { 'aria-hidden': 'true' } }), h('div', null, h('b', { class: 'sx-pack-name', text: item.name }), item.title ? h('small', { class: 'sx-pack-sub', text: item.title }) : null, h('p', { class: 'sx-looks-say', text: personaSummary('', item.description) || sxT("Fp0FMHrb9WU") }), h('p', { class: 'sx-looks-say', text: inside })));
}
async function openPackFile(file, { onDone }) {
    if (file.size > MAX_BYTES)
        throw new Error(sxT("nmxS0QiyDTMGdbK50fDAmxRso_xRk8d5laK7QTeQBPhyQd1yd8v"));
    const { personas } = parsePack(await file.text());
    openSheet(personas.length > 1 ? (sxT("luhFSPla") + String(personas.length) + sxT("z-LBnUOkVTf")) : sxT("Mnd3JZEdDNt8DdKN"), close => {
        const note = h('p', { class: 'sx-note', attrs: { role: 'status' } });
        const cancel = h('button', { type: 'button', class: 'sx-btn', text: sxT("KhwDAy"), on: { click: close } });
        const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("Ntq5JW2gpX9") });
        let next = 0;
        const troubles = [];
        go.addEventListener('click', async () => {
            go.disabled = cancel.disabled = true;
            note.dataset.kind = '';
            try {
                for (; next < personas.length; next += 1) {
                    note.textContent = (sxT("WueDVrg9") + String(personas[next].name) + sxT("PFu8CI"));
                    const { trouble } = await unpackPersona(personas[next]);
                    if (trouble)
                        troubles.push(trouble);
                }
                close();
                onDone([("" + String(personas.map(item => (sxT("XOk") + String(item.name) + sxT("Xqk"))).join(sxT("4qk"))) + sxT("jWZG8jHvlACBqw")), ...troubles].join(''));
            }
            catch (error) {
                note.textContent = errorText(error, sxT("8vXWjccbW9mlEqAPlRiBL4FXqVf"));
                note.dataset.kind = 'error';
                go.disabled = cancel.disabled = false;
            }
        });
        return [
            ...personas.map(personCard),
            personas.some(item => item.code) ? h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: sxT("hHb3bAPvdGqvuJzGFkznkkP5LW8QK7oRbOlQmo9-WBHQftAIJh5NA9wf6MRT78Spc4x7e-a7Pa8MYvyMxHf") }) : null,
            note, h('div', { class: 'sx-btn-row' }, cancel, go),
        ];
    });
}
export { openPackFile };
