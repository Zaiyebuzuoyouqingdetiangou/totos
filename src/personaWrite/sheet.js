import { sxT } from "../textTable.js?v=0.18.0";
import { h } from "../shared/dom.js?v=0.18.0";
import { openSheet, radioGroup } from "../panel/sheet.js?v=0.18.0";
import { getSettings, saveSettings } from "../settings.js?v=0.18.0";
import { currentPersona, personaById } from "../host/personas.js?v=0.18.0";
import { listCharacters, currentCardAvatar } from "../host/characters.js?v=0.18.0";
import { linkedCards, personasLinkedTo } from "../host/personaLinks.js?v=0.18.0";
import { planWrite } from "./split.js?v=0.18.0";
import { writePersona, undoInfo, undoLastWrite } from "./write.js?v=0.18.0";
import { formatCount, errorText } from "../shared/text.js?v=0.18.0";
import { tapTwice } from "../shared/tapTwice.js?v=0.18.0";
export function openWriteSheet(output, say, task = null) {
    const settings = getSettings();
    const plan = planWrite(output);
    const canSplit = plan.core.length > 0 && plan.rest.length > 0;
    const slim = task?.kind === 'slim' && personaById(task.personaId) ? task : null;
    const toCard = (task?.kind === 'move' || task?.kind === 'adapt') && !!task.cardAvatar;
    const cardAvatar = toCard ? task.cardAvatar : slim ? '' : currentCardAvatar();
    const card = cardAvatar ? { avatar: cardAvatar, name: listCharacters().find(item => item.avatar === cardAvatar)?.name || task?.cardName || '' } : null;
    openSheet(sxT("MSxqdvOkVTf"), close => {
        const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
        const preview = h('div', { class: 'sx-split' });
        const targetHost = h('div');
        const undoHost = h('div');
        const modeLabel = h('span', { class: 'sx-label', text: sxT("HEV4EU2r") });
        let target = null;
        let currentId = '';
        const mode = radioGroup(sxT("HEV4EU2r"), [
            { value: 'full', title: sxT("sn7Gn-_yNLz8DdKN"), sub: (sxT("FJ0uaI") + String(formatCount(plan.fullText.length)) + sxT("apJZ8frq8yvSU3n1QqXgiyjczjodL4")) },
            ...(canSplit ? [{ value: 'split', title: sxT("ZrB2Ep4nUfPrVrWu2YHwHqRKSQZW4OPf"), sub: (sxT("HYfi8FRQwe4") + String(formatCount(plan.coreText.length)) + sxT("k_F2SL9zRyn2EColB4vjYU_g") + String(plan.rest.length) + sxT("v_cczw")) }] : []),
        ], canSplit && settings.write.mode === 'split' ? 'split' : 'full', paintPreview);
        function chips(sections, kind) {
            return h('div', { class: 'sx-chips' }, sections.map(section => h('span', { class: 'sx-chip', dataset: { kind }, text: section.title })));
        }
        const back = () => target?.value === 'persona';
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
            const id = target?.value === 'current' ? currentId : '';
            linkRow.hidden = back() || (!!id && linkedCards(id).includes(card.avatar));
        };
        currentPersona().then(async (persona) => {
            currentId = persona?.id || '';
            const sameAsSlim = slim && persona?.id === slim.personaId;
            const options = [
                ...(slim ? [{ value: 'persona', title: (sxT("BBKLZjg9") + String(slim.personaName || sxT("WEHjZbW4")) + sxT("Xqk")), sub: sxT("Njmx2kxrd4qVevf2BZGydT35bnNnY8Hf") }] : []),
                ...(persona && !sameAsSlim ? [{ value: 'current', title: (sxT("dKO_-Gl3JXQ4qw") + String(persona.name || sxT("WEHjZbW4")) + sxT("Xqk")), sub: sxT("Njmx2kxrd4qVevf2BZGydT35bnNnY8Hf") }] : []),
                { value: 'new', title: (sxT("LTZtfGl3JXQ4qw") + String(plan.name || sxT("76I2E_Fc")) + sxT("Xqk")), sub: '' },
            ];
            const first = slim ? 'persona' : toCard ? 'new' : persona && settings.write.target !== 'new' ? 'current' : 'new';
            target = radioGroup(sxT("MSoadpOWHM7"), options, first, () => { paintPreview(); paintLink(); });
            targetHost.replaceChildren(target.node);
            paintPreview();
            paintLink();
            const undo = await undoInfo();
            if (!undo)
                return;
            const button = h('button', { type: 'button', class: 'sx-btn', text: (sxT("gXcDQ_7mzgMpNY_C8aG") + String(undo.persona.name) + sxT("Xqk")) });
            button.addEventListener('click', async () => {
                if (!tapTwice(button, sxT("5prpO0i-mk6sUQ2l")))
                    return;
                try {
                    const message = await undoLastWrite();
                    close();
                    say(message, 'ok');
                }
                catch (error) {
                    note.textContent = errorText(error);
                }
            });
            undoHost.replaceChildren(button);
        });
        const confirm = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("uQm48d6gq57") });
        confirm.addEventListener('click', async () => {
            if (!target)
                return;
            note.textContent = '';
            confirm.disabled = true;
            if (!task)
                settings.write.target = target.value;
            if (!back())
                settings.write.mode = mode.value;
            if (linkTouched)
                settings.write.link = linkBox.checked;
            saveSettings();
            try {
                const message = await writePersona({
                    output, target: target.value, mode: back() ? 'full' : mode.value, switchTo: settings.write.switchTo !== false,
                    personaId: slim?.personaId || '', keepBook: back(), group: toCard ? card?.name || '' : '',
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
