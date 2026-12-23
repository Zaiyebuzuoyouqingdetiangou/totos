import { sxT } from "../textTable.js?v=0.58.2";
import { h } from "../shared/dom.js?v=0.58.2";
import { tapTwice } from "../shared/tapTwice.js?v=0.58.2";
import { errorText } from "../shared/text.js?v=0.58.2";
import { recordOf } from "./store.js?v=0.58.2";
import { storeSeg } from "./storeSeg.js?v=0.58.2";
const TODS = [['story', sxT("k32214rGr_QjrGqJ7jmzkw")], ['day', sxT("rHFwgpFxNFQ")], ['night', sxT("rHFwgDt-NFQ")]];
export function renderManage(personaId, { say, onChange, names = [] }) {
    const record = recordOf(personaId);
    if (!record)
        return null;
    const run = async (task, done) => {
        try {
            await task(await import("./install.js?v=0.58.2"));
            say(done, 'ok');
        }
        catch (error) {
            say(errorText(error), 'error');
        }
        onChange();
    };
    const on = h('input', { type: 'checkbox', checked: record.on !== false, attrs: { 'aria-label': sxT("t2q68ShShvfzbw") } });
    on.addEventListener('change', () => run(install => install.setStatusOn(personaId, on.checked), on.checked ? sxT("75_Quolpco07mLATRNFhRmcVdtTwnVfMi47A04") : sxT("XJnJF8uhzt0XkXQ0AQBB8YRJPulTuX_nSsWxz7WeWDRmT0ITd8v")));
    const tods = h('div', { class: 'sx-opt-chips', attrs: { role: 'radiogroup', 'aria-label': sxT("EGNWTy") } }, TODS.map(([key, label]) => h('button', {
        type: 'button', class: 'sx-opt-chip', text: label, attrs: { role: 'radio', 'aria-checked': String((record.tod || 'story') === key) },
        on: { click: () => run(install => install.setTod(personaId, key), (sxT("Xok-FwhB2Ff4qw") + String(label) + sxT("HQmBEjc9"))) },
    })));
    const where = storeSeg({ value: record.store === 'mvu' ? 'mvu' : 'text', onPick: way => run(install => install.setStatusStore(personaId, way), way === 'mvu' ? sxT("esxDcqn9oOLnbElWIR3shqcdOyHrcVZoLqT8ESDcHo8j_WEa1ejqZrv6Z0uEIOztTL-ZT3SwaDQ") : sxT("eG6LDo--CAUCX2jYig5UKmMmmf_s6hrwgoxIJHw-r9bIF4_BCygfUy")) });
    const remove = h('button', { type: 'button', class: 'sx-lib-del', text: sxT("s4rvk1YjAbVLTEdF8RQ") });
    remove.addEventListener('click', () => {
        if (!tapTwice(remove, sxT("FwNOqufmzgRfR-ecpq9")))
            return;
        run(install => install.removeStatus(personaId), sxT("MW7nruwozmPns32XhmG"));
    });
    return h('section', { class: 'sx-card sx-st-manage', attrs: { 'aria-label': sxT("1kyEK8sr3dtEUht6prMDP4") } }, h('div', { class: 'sx-st-installed' }, h('b', { text: (sxT("pNRR8bJRhn4") + String(record.name || sxT("1VeBnUOkVTf")) + sxT("PFumP4")) }), h('small', { text: (sxT("6JSv-3JXurU") + String(names[record.look] ? (sxT("XOk") + String(names[record.look]) + sxT("Xqk")) : (sxT("Ap2uaI") + String(record.look + 1) + sxT("v_61Ny")))) })), h('label', { class: 'sx-switch-row' }, h('span', { text: sxT("t2q68ShShvfzbw") }), h('span', { class: 'sx-switch' }, on, h('span'))), where.node, h('div', { class: 'sx-st-row' }, h('span', { class: 'sx-label', text: sxT("EGNWTy") }), tods), remove);
}
