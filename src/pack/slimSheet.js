import { sxT } from "../textTable.js?v=0.59.0";
import { A as h } from "./idle.js?v=0.59.0";
import { o as openSheet } from "./panel.js?v=0.59.0";
import { i as formatCount, g as errorText } from "./chat.js?v=0.59.0";
import { t as tapTwice } from "./helper.js?v=0.59.0";
import { M as countTokens } from "./boot.js?v=0.59.0";
import "./ball.js?v=0.59.0";
const DEFAULT_TARGET = 1500;
function check(input, title, sub, extra) {
    const node = h('label', { class: 'sx-tool-check', dataset: { on: String(input.checked) } }, input, h('span', null, h('b', { text: title }), h('small', { text: sub }), extra));
    input.addEventListener('change', () => { node.dataset.on = String(input.checked); });
    return node;
}
const chips = (titles, kind) => h('div', { class: 'sx-chips' }, titles.map(text => h('span', { class: 'sx-chip', dataset: { kind }, text })));
function openSlimSheet(persona, { api, onDone }) {
    const name = persona.name || sxT("WEHjZbW4");
    let alive = true;
    openSheet((sxT("2n028I") + String(name) + sxT("HQDd15pi")), close => {
        const host = h('div', { class: 'sx-tool-stack' }, h('p', { class: 'sx-note', text: sxT("WueX1gAm") }));
        async function build() {
            const slim = await import("./slim.js?v=0.59.0");
            const plan = await slim.slimPlan(persona.id);
            if (!alive)
                return;
            if (!plan?.now) {
                host.replaceChildren(h('p', { class: 'sx-note', text: plan ? sxT("sTAD53VpBX9kUX5SI-nq66egqVf") : sxT("yKOdClSr1aIjX4nev4nfg_P4EhdN8qFGftv") }));
                return;
            }
            const nowText = h('span', null, sxT("7CSIZgla"), h('b', { text: formatCount(plan.now) }), sxT("v_cnTw"));
            const nowRow = h('div', { class: 'sx-meter-row' }, nowText, h('span', { text: sxT("E1Rt70vluPB6Sc2xYwm") }));
            countTokens(plan.description).then(count => {
                if (alive && count !== null)
                    nowText.append((sxT("HaQdKVla") + String(formatCount(count)) + sxT("IhjrvgB-")));
            });
            const afterCount = h('b');
            const afterSide = h('span');
            const fill = h('i');
            const meter = h('div', { class: 'sx-meter' }, nowRow, h('div', { class: 'sx-meter-bar' }, fill), h('div', { class: 'sx-meter-row' }, h('span', null, sxT("1MD5FycjGovfzw"), afterCount, sxT("v_cnTw")), afterSide));
            const splitBox = h('input', { type: 'checkbox', checked: plan.canSplit });
            const condenseBox = h('input', { type: 'checkbox', checked: !plan.canSplit });
            const target = h('input', { type: 'number', inputMode: 'numeric', min: slim.SLIM_LIMITS.slimMin, max: slim.SLIM_LIMITS.slimMax, step: 100, value: String(DEFAULT_TARGET), attrs: { 'aria-label': sxT("fy48t57Mq9UVQM_XSTf") } });
            const note = h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' } });
            const go = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("zJ7bV4") });
            function paint() {
                const kept = plan.canSplit && splitBox.checked ? plan.keep : plan.now;
                const after = condenseBox.checked ? Math.min(kept, slim.slimTarget(target.value)) : kept;
                afterCount.textContent = formatCount(after);
                afterSide.textContent = plan.canSplit && splitBox.checked ? sxT("qtsJuhiTyHS-Egoc") : '';
                fill.style.width = `${Math.max(2, Math.round(after / plan.now * 100))}%`;
                go.disabled = !(plan.canSplit && splitBox.checked) && !condenseBox.checked;
            }
            for (const node of [splitBox, condenseBox])
                node.addEventListener('change', paint);
            target.addEventListener('input', paint);
            const splitRow = plan.canSplit ? check(splitBox, sxT("1ea6ZsrkFP2a3y3L8MIcrQgn"), (sxT("o5Z-JnxYRX5RDD2bI_7Lqsrq-mWA24") + String(plan.rest.length) + sxT("P6ryBlnGO2A-2aRiIVhjO4") + String(plan.book) + sxT("DwFEby70uzmDzlQ5FNLYmUSyxmQckPLo")), h('div', { class: 'sx-split' }, h('div', { class: 'sx-split-row' }, h('span', { text: sxT("ei94Dw") }), chips(plan.core, 'core')), h('div', { class: 'sx-split-row' }, h('span', { text: sxT("F5A71XBi") }), chips(plan.rest.map(section => section.title), 'rest')))) : null;
            const condenseRow = check(condenseBox, sxT("wC4Uf4VKJvLvxI"), sxT("OcIRL5WcvcreVovDtKFJyky4P71njeJ4qdJyFHHRbna"), h('span', { class: 'sx-tool-num' }, sxT("0YoB44"), target, sxT("EdJFEETr")));
            go.addEventListener('click', async () => {
                note.textContent = '';
                go.disabled = true;
                let done = '';
                try {
                    if (plan.canSplit && splitBox.checked) {
                        done = await slim.slimBySplit(persona.id);
                        onDone(done);
                    }
                    if (condenseBox.checked) {
                        go.textContent = sxT("AetWdP3-OQ4");
                        await slim.startCondense(persona.id, target.value);
                        close();
                        api?.showStage();
                        return;
                    }
                    close();
                }
                catch (error) {
                    if (done && alive) {
                        await build();
                        host.prepend(h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: errorText(error) }));
                        return;
                    }
                    note.textContent = errorText(error);
                    go.textContent = sxT("zJ7bV4");
                    paint();
                }
            });
            const undo = plan.undo ? h('button', { type: 'button', class: 'sx-btn', text: plan.undo === 'slim' ? sxT("jewu8s2-mkc7k-3A") : sxT("jewu8s2-mk6ZKxuw") }) : null;
            undo?.addEventListener('click', async () => {
                if (!tapTwice(undo, sxT("5prpO0i-mk6sUQ2l")))
                    return;
                undo.disabled = true;
                try {
                    const message = await slim.undoSlim(persona.id);
                    close();
                    onDone(message);
                }
                catch (error) {
                    note.textContent = errorText(error);
                    undo.disabled = false;
                }
            });
            host.replaceChildren(...[meter, splitRow, condenseRow, h('p', { class: 'sx-note', text: sxT("U9mSpIhm4zpUXe9-fRO0fTiyLeOyQgLo") }), note, go, undo].filter(Boolean));
            paint();
        }
        build().catch(error => {
            if (alive)
                host.replaceChildren(h('p', { class: 'sx-note', dataset: { kind: 'error' }, text: errorText(error) }));
        });
        return [host];
    }, { onClose() { alive = false; } });
}
export { openSlimSheet };
