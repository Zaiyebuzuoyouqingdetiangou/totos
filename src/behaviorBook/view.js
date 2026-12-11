import { sxT } from "../textTable.js?v=0.31.1";
import { h, icon, replace } from "../shared/dom.js?v=0.31.1";
import { getBehavior, watchBehavior, startBehavior, stopBehavior, isStale } from "./job.js?v=0.31.1";
import { formatCount, errorText } from "../shared/text.js?v=0.31.1";
function ruleCard(rule, open) {
    return h('details', { class: 'sx-card sx-group sx-rule', open }, h('summary', null, h('span', { class: 'sx-group-title', text: rule.title }), icon('right', 16)), h('div', { class: 'sx-rule-body' }, h('div', { class: 'sx-chips' }, rule.keys.map(key => h('span', { class: 'sx-chip', text: key }))), h('p', { text: rule.behavior }), h('small', { text: rule.variation })));
}
export function renderBehaviorTab({ getProfile }) {
    const status = h('p', { class: 'sx-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const body = h('div', { class: 'sx-body sx-bb-body' });
    const foot = h('footer', { class: 'sx-foot' });
    let notice = { text: '', kind: '' };
    let shown = null;
    async function generate() {
        notice = { text: '', kind: '' };
        try {
            await startBehavior(getProfile());
        }
        catch (error) {
            notice = { text: errorText(error), kind: 'error' };
            paint(getBehavior());
        }
    }
    let paintedRunning = false;
    function paint(job) {
        const hasProfile = !!getProfile().trim();
        if (job.status === 'running') {
            status.textContent = (sxT("GQ4zp6qC74H3EcYJRW-Nvv_g") + String(formatCount(job.chars)) + sxT("v_cnTw"));
            status.dataset.kind = '';
            if (paintedRunning)
                return;
            paintedRunning = true;
        }
        else {
            paintedRunning = false;
        }
        if (job.status === 'running') {
        }
        else if (notice.text) {
            status.textContent = notice.text;
            status.dataset.kind = notice.kind;
        }
        else if (job.error) {
            status.textContent = job.status === 'done' ? ("" + String(job.error) + sxT("2Kwd5TdiSQbE9EWl6XWdY_J8")) : job.error;
            status.dataset.kind = 'error';
        }
        else if (job.status === 'done') {
            status.textContent = ("" + String(job.rules.length) + sxT("v_cczw") + String(isStale(getProfile()) ? sxT("f_NCIQDRm7pcrYnBtmUhEQQW7erxqlEwi2xAxnygIjmI-kdgQwreFw") : ''));
            status.dataset.kind = '';
        }
        else {
            status.textContent = '';
        }
        if (job.status === 'done') {
            if (shown !== job.rules) {
                shown = job.rules;
                replace(body, job.rules.map((rule, index) => ruleCard(rule, index === 0)));
                body.scrollTop = 0;
            }
        }
        else {
            shown = null;
            replace(body, h('p', { class: 'sx-empty', text: job.status === 'running' ? sxT("6JSv-d6gOQ4") : hasProfile ? sxT("sDo7V9qecQtGdKJw65ajY_Dl") : sxT("BUC1xzVCdIeIPH6Ax1ZgFijuLQ2F_4") }));
        }
        if (job.status === 'running') {
            const stop = h('button', { type: 'button', class: 'sx-btn', text: sxT("xZcCBw") });
            stop.addEventListener('click', () => stopBehavior());
            replace(foot, h('div', { class: 'sx-row-btns' }, stop));
        }
        else if (job.status === 'done') {
            const again = h('button', { type: 'button', class: 'sx-btn', text: sxT("DDwaMsrXCfQ"), disabled: !hasProfile });
            again.addEventListener('click', generate);
            const write = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("COnL-og33fKeuy") });
            write.addEventListener('click', async () => {
                write.disabled = true;
                try {
                    const { writeBehaviorBook } = await import("./write.js?v=0.31.1");
                    notice = { text: await writeBehaviorBook(getBehavior().entries), kind: 'ok' };
                }
                catch (error) {
                    notice = { text: errorText(error, sxT("COnL-wZ251wBqw")), kind: 'error' };
                }
                paint(getBehavior());
            });
            replace(foot, h('div', { class: 'sx-row-btns' }, again, write));
        }
        else {
            const start = h('button', { type: 'button', class: 'sx-btn sx-btn-primary', text: sxT("t28krSc2YbD9Uz3BT1w"), disabled: !hasProfile });
            start.addEventListener('click', generate);
            replace(foot, h('div', { class: 'sx-row-btns' }, start));
        }
    }
    const unwatch = watchBehavior(job => { if (job.status === 'running')
        notice = { text: '', kind: '' }; paint(job); });
    paint(getBehavior());
    return { status, body, foot, repaint: () => paint(getBehavior()), dispose: unwatch };
}
