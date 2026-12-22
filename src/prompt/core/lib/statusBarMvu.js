import { sxT } from "../../../textTable.js?v=0.58.0";
import { statusKeep, statusPages } from "./statusBar.js?v=0.58.0";
import { cardLabel, cardValue } from "./cardBar.js?v=0.58.0";
export const statusMvuRoot = name => ("" + String(cardLabel(name, 10) || sxT("77y")) + sxT("tCf_2jom"));
const noteKey = item => { const key = cardLabel(item.note, 8); return key && key !== sxT("Alk") ? key : sxT("pD2yz4"); };
const partKeys = page => page.parts.map((part, i) => cardLabel(part, 12) || (sxT("Yba") + String(i + 1) + sxT("F7a"))).map((key, i, all) => (all.indexOf(key) === i ? key : `${key}${i + 1}`));
const TAIL = Object.freeze({ [sxT("8e8")]: sxT("6lmIgSJ36Av"), [sxT("xi8")]: sxT("mxTkSZ_4") });
const isNight = value => new RegExp(sxT("xcLkfTOwAS4"), "").test(String(value ?? ""));
const schedule = value => String(value ?? "").replace(/["<>\r\n]/g, " ").replace(new RegExp(sxT("gi2-fvDVVhNCcUtnjnVor39GYmf"), "g"), sxT("l67")).trim().slice(0, 400);
export function statusMvuStart(plan) {
    const out = { [sxT("p8Nr44")]: "", [sxT("EGNWTy")]: sxT("p7f"), [sxT("6k2r44")]: "" };
    for (const item of plan.items)
        out[item.name] = { [sxT("Alk")]: item.start, [noteKey(item)]: "" };
    for (const name of statusKeep(plan)) {
        out[name] = "";
        if (TAIL[name])
            out[TAIL[name]] = "";
    }
    for (const page of statusPages(plan)) {
        const start = String(page.start || "").split(sxT("l67"));
        out[page.name] = Object.fromEntries(partKeys(page).map((key, i) => [key, cardValue(start[i])]));
    }
    return out;
}
const gaugeValue = (value, fallback) => {
    const number = Math.round(Number(value));
    return value !== "" && value !== null && Number.isFinite(number) ? Math.min(100, Math.max(0, number)) : fallback;
};
export function tidyStatusMvu(plan, now, before) {
    const start = statusMvuStart(plan);
    const isBox = value => !!value && typeof value === "object" && !Array.isArray(value);
    const from = isBox(now) ? now : {};
    const last = isBox(before) ? before : {};
    const out = {};
    for (const [key, first] of Object.entries(start)) {
        const item = plan.items.find(one => one.name === key);
        if (item) {
            const old = isBox(last[key]) ? last[key][sxT("Alk")] : first[sxT("Alk")];
            const box = isBox(from[key]) ? from[key] : { [sxT("Alk")]: from[key] };
            const note = noteKey(item);
            const word = cardLabel(box[sxT("Alk")], 6);
            out[key] = {
                [sxT("Alk")]: item.kind === sxT("NYa8X4") ? gaugeValue(box[sxT("Alk")], gaugeValue(old, first[sxT("Alk")])) : item.states.includes(word) ? word : item.states.includes(old) ? old : first[sxT("Alk")],
                [note]: cardValue(box[note] ?? (isBox(last[key]) ? last[key][note] : "")),
            };
        }
        else if (isBox(first)) {
            const box = isBox(from[key]) ? from[key] : {};
            out[key] = Object.fromEntries(Object.keys(first).map(part => [part, cardValue(box[part] ?? first[part])]));
        }
        else {
            const value = from[key] ?? last[key] ?? first;
            out[key] = key === sxT("EGNWTy") ? (isNight(value) ? sxT("PlC") : sxT("p7f")) : key === sxT("EGNjN4") ? schedule(value) : cardValue(value);
        }
    }
    return out;
}
export function statusMvuBlock(plan, code, data) {
    const text = key => String(data?.[key] ?? "");
    const lines = [(sxT("bEW1SmUH") + String(text(sxT("p8Nr44"))) + sxT("l67") + String(isNight(text(sxT("EGNWTy"))) ? sxT("PlC") : sxT("p7f"))), ...(text(sxT("6k2r44")) ? [(sxT("K6i1SmUH") + String(text(sxT("6k2r44"))))] : [])];
    for (const item of plan.items) {
        const box = data?.[item.name] || {};
        const note = box[noteKey(item)];
        lines.push(("" + String(item.name) + sxT("sE7") + String(box[sxT("Alk")] ?? item.start) + String(note ? (sxT("l67") + String(note)) : "")));
    }
    for (const name of statusKeep(plan)) {
        if (!text(name))
            continue;
        const tail = TAIL[name] ? text(TAIL[name]) : "";
        lines.push(("" + String(name) + sxT("sE7") + String(text(name)) + String(tail ? (sxT("l67") + String(tail)) : "")));
    }
    for (const page of statusPages(plan)) {
        const parts = partKeys(page).map(key => String(data?.[page.name]?.[key] ?? ""));
        if (parts.some(Boolean))
            lines.push(("" + String(page.name) + sxT("sE7") + String(parts.join(sxT("l67")))));
    }
    return (sxT("N-ao0VELji4") + String(code) + ">\n" + String(lines.join("\n")) + sxT("uvXUz9gROtZMEBlq") + String(code) + ">");
}
export function statusMvuFrom(plan, groups = {}) {
    const get = name => groups[name] || "";
    const names = { [sxT("FJ99Tw")]: "promise", [sxT("8e8")]: "wear", [sxT("dsgFPw")]: "body", [sxT("LQb2yy")]: "hold", [sxT("VH8")]: "eat", [sxT("x07")]: "stay", [sxT("xi8")]: "go" };
    const now = { [sxT("p8Nr44")]: get("when"), [sxT("EGNWTy")]: get("night") ? sxT("PlC") : sxT("p7f"), [sxT("6k2r44")]: get("here") || get("now") };
    plan.items.forEach((item, i) => { now[item.name] = { [sxT("Alk")]: get(`u${i + 1}`), [noteKey(item)]: get(`u${i + 1}x`) }; });
    for (const name of statusKeep(plan)) {
        if (name === sxT("EGNjN4"))
            now[sxT("EGNjN4")] = Array.from({ length: 8 }, (_, i) => (get(`n${i}`) ? `${get(`m${i}`)}${get(`t${i}`) ? `${get(`t${i}`)} ` : ""}${get(`n${i}`)}${get(`b${i}`) || get(`d${i}`)}` : "")).filter(Boolean).join(sxT("l67"));
        else
            now[name] = get(names[name]);
    }
    if (sxT("8e8") in now)
        now[sxT("6lmIgSJ36Av")] = get("wearx");
    if (sxT("xi8") in now)
        now[sxT("mxTkSZ_4")] = get("gox");
    statusPages(plan).forEach((page, p) => { now[page.name] = Object.fromEntries(partKeys(page).map((key, i) => [key, get(`pg${p + 2}s${i + 1}`)])); });
    return tidyStatusMvu(plan, now);
}
export function statusMvuValues(root) {
    return [
        sxT("h-dHjgHbLDiKkqk0hGA_Y9IQ4vtkE6dP-ULgvwuvBPioApVeeGv"),
        "<status_current_variable>",
        (sxT("PFPodSd4sAv7rUnRKxML64") + String(root) + sxT("BcL7Slpnec9")),
        `{{format_message_variable::stat_data.${root}}}`,
        "</status_current_variable>",
    ].join("\n");
}
const end = text => (text ? (new RegExp(sxT("8jveOuerTBKZRGczolG"), "").test(text) ? text : ("" + String(text) + sxT("4Kk"))) : "");
const KEEP_RULES = Object.freeze({
    [sxT("FJ99Tw")]: sxT("J1FDjuwe3n2PfxtxBmneRAqn4f5riPXnKnKZeDNI4x3j5AhyKjLdqOZzl1fMpIvAY9CV8oP0"), [sxT("dsgFPw")]: sxT("g-eSzM9wq-rTv8VTFqSDOMszk02S7x9cBkxZCVU3"), [sxT("LQb2yy")]: sxT("zovwWPIxsk_mN8VTN-uDOMszk02S7x9cBkxZCVU3"),
    [sxT("VH8")]: sxT("wU9BiXZWkJIrgDNverwjIT4c9kBwnZCHZOCA04"), [sxT("x07")]: sxT("PgaH1IxnGFFVeAazFk2k-je-RYGe4gLo"),
    [sxT("8e8")]: sxT("uPwRKbJaUedco3ehQVTPCp5dRe88olUxyCuFxLNaekEeUgZk28HarGtKmgRPwE2LmKw"), [sxT("xi8")]: sxT("9eyVo8YvBbRBeLcbpOuZoStPYy3ng-KWTrEOGQURzFfkYrdxB7izocd4eNIdcQXg1IGXhefTUK-rXH1pxfEy0qo7aDlLmMZc"),
});
export function statusMvuRules(plan, root) {
    const at = path => `/${root}/${path}`;
    const first = plan.items[0];
    const items = plan.items.map(item => ("- " + String(item.name) + sxT("X4e8dbrwwe4") + String(item.kind === sxT("NYa8X4") ? (sxT("CtDGtnA3OEhmmOHT3NdmZNmBmHGrTcjOoL7W1I") + String(item.low) + sxT("cM5Kz3hRyd1T3PDg") + String(item.high)) : ("" + String(item.states.join(sxT("4qk"))) + sxT("27-5cx8ZD-C0uy"))) + sxT("sF7") + String(noteKey(item)) + sxT("DjvXAic4ddYJsRHIWEBqofEZqVf") + String(end(item.moves))));
    const keep = statusKeep(plan).map(name => (name === sxT("EGNjN4")
        ? (sxT("2oDIclAKrMAalSE-DZuhEoqsRdeWEapRAok-RvZhNwgKQrb6CJ-dKQ7MPZhNSCeFy43xms6RgsF_DcMStG1vt8HIYKRCMReucLpdV9nc1feqEbHzjAWnn54uhD8fiBbKxHR8TczeOXs9JWNdZ5E4bBpyy0FQL5LhioyVCzT2") + String(plan.routine ? (sxT("yhl4qG336vsdGAZ2p0APdhXR0rL172wkwhqLlsce") + String(end(plan.routine))) : "")) : ("- " + String(name) + sxT("sE7") + String(KEEP_RULES[name]))));
    const pages = statusPages(plan).map(page => ("- " + String(page.name) + sxT("sE7") + String(end(page.what)) + String(partKeys(page).join(sxT("4qk"))) + sxT("jKcPx-Rnn5jpE9TLEDknK6BzY6tIiu8Uod0GYNW492IaUFCWkmtnKdZF3rI")));
    return [
        sxT("h-dHjgHbLDiKkqk0hGA_Y9IQ4vtkE6dP-UlA7uqNf04TQdYyeGv"),
        (sxT("qCdHjgxblLigk49088A_YRaQzvc0mrSO93tPsJEw3ruoApVeFkv") + String(root) + sxT("fkL05dSKBGsvTEAp5Rkpx71yrx7l4QLbiUngijXBTbqtp-gTuVKPl02Jp5Ej8e6ZdEFfGJXkvEcHVDMPpOjReRpvswkDdu4cBbas6dvp35bXW61-oIK-EhHLep66bKue1GJjxA4s0o2iM0NOHSkwUELel7DEeq4wJnKaWqLmH5zo2Hhr-rzwaOqlORpUvOv3z3kTsy9IgnOxBCNI3dy_hBUGk-JK3klFHawnR7KzlcXijNCAmPWlKseWG-Y3UI")),
        "<UpdateVariable>",
        "<JSONPatch>",
        "[",
        ("  {\"op\":\"replace\",\"path\":\"" + String(at(sxT("p8Nr44"))) + sxT("it9wBEcOgSQPQen349T399zVtPKSbqJHG5d3A8LzuNa")),
        ("  {\"op\":\"replace\",\"path\":\"" + String(at(sxT("6k2r44"))) + sxT("it9wBEcOgSQPQen349T399zVtPKSbqJHG5d3A8LzuNa")),
        `  {"op":"replace","path":"${at(("" + String(first.name) + sxT("ABuT4I")))}","value":${first.kind === sxT("NYa8X4") ? sxT("76Iv12LK") : sxT("zAaaMAn4wN4")}}`,
        "]",
        "</JSONPatch>",
        "</UpdateVariable>",
        sxT("kojKiPvHyUswyIgHmydE_DflVLHfykk3H-2dA6ftERkRk3PnvqaeD8KWmAHphvm2Km6cKgqagOa2h3j7md15chBqyikPtzZsZCGfjI"),
        sxT("IPb5MsaAGpGJBYKSVuP2p6wBH-HKfKWgOojDj8fvXi7dEHcJsjljGhJuLeA6mcxOeiDNCWP0"),
        ...items, ...keep, ...pages,
        sxT("yWZUPuBvVwRkHTRnO9h3rN0IdatsieSBJBj2QHWKfr8nB50l2TsvbLWuUd0bgV0QQNqFe0jXnmfxTmiJFYVe25NU4NG-JsEFE7wcY8g_X86m8g2G_d5FjJ3NCLhxkI"),
    ].join("\n");
}
