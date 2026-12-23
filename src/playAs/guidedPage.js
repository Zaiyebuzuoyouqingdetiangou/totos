import { sxT } from "../textTable.js?v=0.58.2";
import { getGuided, setGuided } from "../guided/state.js?v=0.58.2";
import { bigText, button } from "../guided/parts.js?v=0.58.2";
import { startPlayPath } from "../guided/run.js?v=0.58.2";
import { whoPicker } from "./pick.js?v=0.58.2";
export function playPage(kit) {
    const snap = getGuided();
    const extra = bigText({ value: snap.extra, label: sxT("vvx4MYkWs-67uy"), rows: 2, max: 2000, placeholder: sxT("wRh9Vei83--uSx7OAjRWusxzjE-ZPByRwauzKkCV1tQfUu5ocbA8t2L_iCWTvkjMoiyD9Z3ImdDO6Jk5VOb2QTTQ-Ho4vy"), onInput: value => setGuided({ extra: value }) });
    const go = button(sxT("GutXkv2r"), () => kit.run(() => startPlayPath(getGuided().who, extra.value), go), true);
    return { ask: sxT("pJLyRg_ScbU"), body: [whoPicker({ who: snap.who, onChange: who => setGuided({ who }) }), extra], foot: [kit.conn(go)] };
}
