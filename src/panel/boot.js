import { openPanel } from "./panel.js?v=0.17.3";
import { initPill } from "../generate/pill.js?v=0.17.3";
import { takeInflight } from "../generate/inflight.js?v=0.17.3";
import { getJob, loadOutput } from "../generate/job.js?v=0.17.3";
import { ensureStyle } from "../shared/styleCheck.js?v=0.17.3";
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
