import { sxT } from "../textTable.js?v=0.6.0";
import { getJob, watchJob } from "./job.js?v=0.6.0";
import { isPanelOpen, watchPanel } from "../panel/panel.js?v=0.6.0";
import { formatCount } from "../shared/text.js?v=0.6.0";
import { toast } from "../host/context.js?v=0.6.0";
let pill = null;
let frame = 0;
let pendingDone = false;
let told = '';
function show(text, state) {
    pill.textContent = text;
    pill.dataset.state = state;
    if (pill.dataset.open === 'true')
        return;
    pill.dataset.open = 'true';
    try {
        pill.showPopover?.();
    }
    catch { }
}
function hide() {
    if (!pill || pill.dataset.open !== 'true')
        return;
    pill.dataset.open = 'false';
    try {
        pill.hidePopover?.();
    }
    catch { }
}
function paint() {
    frame = 0;
    const job = getJob();
    if (isPanelOpen()) {
        pendingDone = false;
        hide();
        return;
    }
    if (job.status === 'running') {
        pendingDone = true;
        told = '';
        show((sxT("hQ9N1LwzNS1JR5J2csgJ64") + String(formatCount(job.text.length)) + sxT("v_cnTw")), 'running');
        return;
    }
    if (!pendingDone) {
        hide();
        return;
    }
    if (told !== job.status) {
        told = job.status;
        if (job.status === 'done')
            toast('success', sxT("UzuTfs243A-Ihvei1M41yLGp1AlCQe3oOdnWL-ASbna"));
        else if (job.status === 'error' || job.status === 'interrupted')
            toast('warning', sxT("KQbdlOSIAIx-H0_Dwzvr8XgVACwEjzsn6ZBxzTTPVLu-Tj9vd8v"));
    }
    if (job.status === 'done')
        show(sxT("oUBUouxYKvvELUse2UG0wtz6w8bM-bsVd6w"), 'done');
    else if (job.status === 'error')
        show(sxT("7CbyaQBVmzh3mxLVFv03Fw1jHWTyRRxunc4sVy"), 'error');
    else if (job.status === 'interrupted' || job.status === 'stopped')
        show(sxT("7CbyaQBVmzh3mwuvfX-Q-NUDHWTyRRxunc4sVy"), 'error');
    else
        hide();
}
export function initPill(onOpen) {
    if (pill)
        return;
    pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'sx-root sx-pill';
    pill.setAttribute('popover', 'manual');
    pill.dataset.open = 'false';
    pill.addEventListener('click', () => { pendingDone = false; hide(); onOpen(); });
    document.body.append(pill);
    watchJob(job => { if (!frame)
        frame = setTimeout(paint, job.status === 'running' ? 500 : 0); });
    watchPanel(() => paint());
}
