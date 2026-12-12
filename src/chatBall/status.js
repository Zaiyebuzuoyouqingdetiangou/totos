import { sxT } from "../textTable.js?v=0.37.0";
import { rabbitState } from "./start.js?v=0.37.0";
import { styleVersion } from "../shared/styleCheck.js?v=0.37.0";
const REASONS = {
    missing: sxT("4zsND3_i"), removed: sxT("7xDwbPIxjiQEZnewrO2fS3S-gnAnDeG4-nyAWAFh"), moved: sxT("cZzi_f5w0d2zsaQXvtocfB06uQSuQUZP"),
    closed: sxT("330EjG27EAHAkgBWIrE5BI"), style: sxT("X1fgNMAjBPLPPtN5Swy"), hidden: sxT("9EfcPuw3Dt8lEY_eS1w"), empty: sxT("Fp0cgQOgqUC"), offscreen: sxT("S6k8tSw0w9jDQYRiS1w"),
};
export function rabbitProblem() {
    const state = rabbitState();
    if (!state.wanted && !state.startError)
        return '';
    const covered = state.last.startsWith('covered:') ? (sxT("DaWjHIOD_Nt0k3ZK") + String(state.last.slice(8)) + sxT("sUb2g1rppBk")) : '';
    const parts = [
        state.startError ? (sxT("lJOGJtT7TYVZ4aI_") + String(state.startError.slice(0, 80))) : '',
        state.missedStart ? sxT("3u7xb4G4neVtykiU3p1nDpT_d3z1Bj8HtPJjo5Fh") : '',
        covered || REASONS[state.last] || '',
    ].filter(Boolean);
    if (!parts.length)
        return '';
    const ios = /OS (\d+)_(\d+)[_ ].*like Mac OS X/.exec(navigator.userAgent || '');
    const where = [ios ? `iOS ${ios[1]}.${ios[2]}` : '', state.layer ? sxT("Jl5UXI") : sxT("Sh79Tw"), (sxT("3FLPpgla") + String(styleVersion() || sxT("kaf")))].filter(Boolean).join(' · ');
    return ("" + String(parts.join(sxT("sF7"))) + sxT("T67") + String(where) + sxT("Tz7"));
}
