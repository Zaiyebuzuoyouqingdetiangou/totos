import { openPanel } from "./panel.js?v=0.56.0";
import { initPill } from "../generate/pill.js?v=0.56.0";
import { takeInflight } from "../generate/inflight.js?v=0.56.0";
import { getJob, loadOutput } from "../generate/job.js?v=0.56.0";
import { ensureStyle } from "../shared/styleCheck.js?v=0.56.0";
let first = true;
export async function openFromEntry(view) {
    await ensureStyle();
    if (first) {
        first = false;
        initPill(where => (where === 'assistant' ? openPanel('side', 'assistant')
            : ['tidy', 'looks'].includes(where) ? openPanel('side', 'library', where)
                : openPanel('stage', 'main', where === 'stage' ? '' : where)));
        const unfinished = await takeInflight();
        if (unfinished && getJob().status === 'idle') {
            loadOutput(unfinished.output, { status: 'interrupted', symbol: unfinished.symbol || '' });
            view = 'stage';
        }
    }
    await openPanel(view);
}
