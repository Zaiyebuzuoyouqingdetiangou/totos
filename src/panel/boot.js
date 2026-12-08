import { openPanel } from "./panel.js?v=0.13.4";
import { initPill } from "../generate/pill.js?v=0.13.4";
import { takeInflight } from "../generate/inflight.js?v=0.13.4";
import { getJob, loadOutput } from "../generate/job.js?v=0.13.4";
import { ensureStyle } from "../shared/styleCheck.js?v=0.13.4";
let first = true;
export async function openFromEntry(view) {
    await ensureStyle();
    if (first) {
        first = false;
        initPill(where => (where === 'assistant' ? openPanel('side', 'assistant') : openPanel('stage')));
        const unfinished = takeInflight();
        if (unfinished && getJob().status === 'idle') {
            loadOutput(unfinished.output, { status: 'interrupted', symbol: unfinished.symbol || '' });
            view = 'stage';
        }
    }
    await openPanel(view);
}
