import { sxT } from "../textTable.js?v=0.81.0";
import { z as personaById, L as h, V as formatCount, X as currentPersona, e as errorText } from "./idle.js?v=0.81.0";
import { o as openSheet, r as radioGroup, t as tapTwice } from "./panel.js?v=0.81.0";
import { e as getSettings, d as saveDraft } from "./boot.js?v=0.81.0";
import { b as currentCardAvatar, Z as listCharacters } from "./chat.js?v=0.81.0";
import { personasLinkedTo, linkedCards } from "./personaLinks.js?v=0.81.0";
import { planWrite } from "./split.js?v=0.81.0";
import { b as backupFor, u as undoWriteOf, a as undoInfo, c as undoLastWrite, d as writePersona } from "./write.js?v=0.81.0";
import "./ball.js?v=0.81.0";
import "./avatarPrompt.js?v=0.81.0";
const sameName = (a, b) => {
    const [x, y] = [a, b].map(name => String(name || '').replace(/\s+/g, '').toLowerCase());
    return !!x && !!y && (x === y || (Math.min(x.length, y.length) > 1 && (x.includes(y) || y.includes(x))));
};
function openWriteSheet(output, say, task = null, source = null) {
    const settings = getSettings();
    const plan = planWrite(output);
    const canSplit = plan.core.length > 0 && plan.rest.length > 0;
    const slim = task?.kind === 'slim' && personaById(task.personaId) ? task : null;
    const from = !task && source?.kind === 'persona' && personaById(source.id) ? source : null;
    const lore = !task && source?.kind === 'lore' && source.uid !== null ? source : null;
    const toCard = (task?.kind === 'move' || task?.kind === 'adapt') && !!task.cardAvatar;
    const cardAvatar = toCard ? task.cardAvatar : slim ? '' : currentCardAvatar();
    const card = cardAvatar ? { avatar: cardAvatar, name: listCharacters().find(item => item.avatar === cardAvatar)?.name || task?.cardName || '' } : null;
    openSheet(sxT("MSxqdvOkVTf"), close => {
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const preview = h('div', { class: 'sx-split' });
        const targetHost = h('div');
        const undoHost = h('div', { class: 'sx-stack' });
        const modeLabel = h('span', { class: 'sx-label', text: sxT("HEV4EU2r") });
        let target = null;
        let currentId = '';
        let first = '';
        const mode = radioGroup(sxT("HEV4EU2r"), [
            { value: 'full', title: sxT("sn7Gn-_yNLz8DdKN"), sub: (sxT("FJ0uaI") + String(formatCount(plan.fullText.length)) + sxT("apJZ8frq8yvSU3n1QqXgiyjczjodL4")) },
            ...(canSplit ? [{ value: 'split', title: sxT("ZrB2Ep4nUfPrVrWu2YHwHqRKSQZW4OPf"), sub: (sxT("HYfi8FRQwe4") + String(formatCount(plan.coreText.length)) + sxT("k_F2SL9zRyn2EColB4vjYU_g") + String(plan.rest.length) + sxT("v_cczw")) }] : []),
        ], canSplit && settings.write.mode === 'split' ? 'split' : 'full', paintPreview);
        function chips(sections, kind) {
            return h('div', { class: 'sx-chips' }, sections.map(section => h('span', { class: 'sx-chip', dataset: { kind }, text: section.title })));
        }
        const back = () => target?.value === 'persona' || target?.value === 'lore';
        function paintPreview() {
            modeLabel.hidden = mode.node.hidden = back();
            const split = !back() && mode.value === 'split';
            preview.hidden = !split;
            if (!split)
                return;
            preview.replaceChildren(h('div', { class: 'sx-split-row' }, h('span', { text: sxT("ei94Dw") }), chips(plan.core, 'core')), h('div', { class: 'sx-split-row' }, h('span', { text: sxT("F5A71XBi") }), chips(plan.rest, 'rest')));
        }
        paintPreview();
        const linkBox = h('input', { type: 'checkbox', checked: card ? (typeof settings.write.link === 'boolean' ? settings.write.link : !personasLinkedTo(card.avatar).length) : false });
        let linkTouched = false;
        linkBox.addEventListener('change', () => { linkTouched = true; });
        const linkRow = card?.name ? h('label', { class: 'sx-switch-row' }, h('span', { text: (sxT("UZde-isZhn4") + String(card.name) + sxT("zLzWECQM5JYQN5NkZW7")) }), h('span', { class: 'sx-switch' }, linkBox, h('span'))) : null;
        const paintLink = () => {
            if (!linkRow)
                return;
            const id = target?.value === 'current' ? currentId : target?.value === 'from' ? from.id : '';
            linkRow.hidden = back() || (target?.value === 'from' && id !== currentId) || (!!id && linkedCards(id).includes(card.avatar));
        };
        currentPersona().then(async (persona) => {
            currentId = persona?.id || '';
            const sameAsSlim = persona && persona.id === (slim?.personaId || from?.id);
            const options = [
                ...(from ? [{ value: 'from', title: (sxT("BBKLZjg9") + String(from.name) + sxT("Xqk")), sub: sxT("BpdAX-Ns_f0LP-2awFdjJR6s1CcM0CYOvLDJeKBaDlMEHI") }] : []),
                ...(lore ? [{ value: 'lore', title: (sxT("BBKLZjg9") + String(lore.title) + sxT("Xqk")), sub: (sxT("4Y-GgqRkhn4") + String(lore.book) + sxT("q56f_cNs_f0LP-2awFdjJGF-1CcM0CYOvLDJeKBaDlMEHI")) }] : []),
                ...(slim ? [{ value: 'persona', title: (sxT("BBKLZjg9") + String(slim.personaName || sxT("WEHjZbW4")) + sxT("Xqk")), sub: sxT("Njmx2kxrd4qVevf2BZGydT35bnNnY8Hf") }] : []),
                ...(persona && !sameAsSlim ? [{ value: 'current', title: (sxT("dKO_-Gl3JXQ4qw") + String(persona.name || sxT("WEHjZbW4")) + sxT("Xqk")), sub: sxT("Njmx2kxrd4qVevf2BZGydT35bnNnY8Hf") }] : []),
                { value: 'new', title: (sxT("LTZtfGl3JXQ4qw") + String(plan.name || sxT("76I2E_Fc")) + sxT("Xqk")), sub: '' },
            ];
            const isHer = persona && settings.write.target !== 'new' && (!plan.name || !String(persona.description || '').trim() || sameName(persona.name, plan.name));
            first = slim ? 'persona' : from ? 'from' : lore ? 'lore' : toCard ? 'new' : isHer ? 'current' : 'new';
            target = radioGroup(sxT("MSoadpOWHM7"), options, first, () => { paintPreview(); paintLink(); });
            targetHost.replaceChildren(target.node);
            paintPreview();
            paintLink();
            const undos = [];
            const undoButton = (name, undo) => {
                const button = h('button', { type: 'button', class: 'sx-btn', text: (sxT("gXcDQ_7mzgMpNY_C8aG") + String(name) + sxT("Xqk")) });
                button.addEventListener('click', async () => {
                    if (!tapTwice(button, sxT("5prpO0i-mk6sUQ2l")))
                        return;
                    try {
                        const message = await undo();
                        close();
                        say(message, 'ok');
                    }
                    catch (error) {
                        note.textContent = errorText(error);
                    }
                });
                undos.push(button);
            };
            if (from && !sameAsSlim && await backupFor(from.id))
                undoButton(from.name, () => undoWriteOf(from.id));
            if (lore) {
                const { entryBackup, undoEntry } = await import("./writeBack.js?v=0.81.0");
                if (await entryBackup(lore))
                    undoButton(lore.title, () => undoEntry(lore));
            }
            const mine = await undoInfo();
            if (mine)
                undoButton(mine.persona.name, undoLastWrite);
            undoHost.replaceChildren(...undos);
        });
        const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("uQm48d6gq57") });
        confirm.addEventListener('click', async () => {
            if (!target)
                return;
            note.textContent = '';
            confirm.disabled = true;
            if (!task && target.value !== first && ['current', 'new'].includes(target.value))
                settings.write.target = target.value;
            if (!back())
                settings.write.mode = mode.value;
            if (linkTouched)
                settings.write.link = linkBox.checked;
            saveDraft('write');
            try {
                const message = target.value === 'lore' ? await (await import("./writeBack.js?v=0.81.0")).writeEntryBack(lore, plan.fullText) : await writePersona({
                    output, target: target.value === 'from' ? 'persona' : target.value, mode: back() ? 'full' : mode.value, switchTo: settings.write.switchTo !== false,
                    personaId: slim?.personaId || from?.id || '', rename: target.value === 'from', keepBook: back(), group: toCard ? card?.name || '' : '',
                    linkTo: linkRow && !linkRow.hidden && linkBox.checked ? card : null,
                });
                close();
                say(message, 'ok');
            }
            catch (error) {
                note.textContent = errorText(error, sxT("COnL-wZ251wBqw"));
                confirm.disabled = false;
            }
        });
        return [
            h('span', { class: 'sx-label', text: sxT("MSoadpOWHM7") }), targetHost,
            modeLabel, mode.node,
            preview, linkRow, note, confirm, undoHost,
        ];
    });
}
export { openWriteSheet };
