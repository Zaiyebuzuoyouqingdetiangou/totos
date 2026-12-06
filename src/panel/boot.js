import { openPanel } from "./panel.js?v=0.7.0";
import { initPill } from "../generate/pill.js?v=0.7.0";
import { takeInflight } from "../generate/inflight.js?v=0.7.0";
import { getJob, loadOutput } from "../generate/job.js?v=0.7.0";
let first = true;
export async function openFromEntry(view) {
    if (first) {
        first = false;
        initPill(() => openPanel('stage'));
        const unfinished = takeInflight();
        if (unfinished && getJob().status === 'idle') {
            loadOutput(unfinished.output, { status: 'interrupted', symbol: unfinished.symbol || '' });
            view = 'stage';
        }
    }
    if (view === 'assistant')
        await openPanel('side', 'assistant');
    else
        await openPanel(view);
}
