import { sxT } from "../textTable.js?v=0.80.1";
import { r as readReply, C as CUT_REPLY } from "./ball.js?v=0.80.1";
import { P as PERSONA_WRITE_RULE, S as SUPPLEMENT_LIMITS, e as cleanCard, C as CARD_NOTE, f as cleanEdit, g as fitEdit } from "./helper.js?v=0.80.1";
import "./idle.js?v=0.80.1";
import "./boot.js?v=0.80.1";
import "./chat.js?v=0.80.1";
import "./panel.js?v=0.80.1";
const CREW_NAME = sxT("si0Lf13oDBk");
const CREW_LIMITS = Object.freeze({ people: 4, items: 8, total: 20, name: 10, idea: 60 });
const CREW_PROPS = Object.freeze({ glasses: sxT("YpXWKy"), beret: sxT("-Xq5YDWN"), cap: sxT("MTB7BDWN"), straw: sxT("RQNuNw"), chef: sxT("TuS4pDWN"), band: sxT("eGaM2I"), scarf: sxT("pZr4Xy"), tape: sxT("-Js7XI"), leaf: sxT("L0OQ4w"), flower: sxT("fNy") });
const SYSTEM = (sxT("eHsvoRsNQHAdN4lp3Z1-xRLig2Wx3EvxK6jcVuCwmDGRap9IZVpgnHL2Ey6fLXBpxXWE76CQdS_CA2T2qcQAShJ_L2VkEoBRB-lvlE0evvWu7oQihnY1pB1jFBWXvfSDZrhHshj02TiKlpNt66PRLwvSYVDaCVfW0k6qCCI9Cf0_5P-2W17LiCOWAg3Ew4g-1njB4YoGn7W0EGFmb5rpsJA9e23TU3aw8qwictS3vAr2ldUlq_j7A03Fi1l0plXOKfgYeRFf65XsdKYhGtwSYT8-rp2n2CQehs9PcJxwYrSNFu-G7QTDJEuuCuO707_XaCW_xEtyUqaBgJAdjvReW06XwjpCboXarbBWSePwVtGdcyy_JfuPr69XpL0O1Byjn6BdBhS3C9nA99VBIo6chObRhNhmI_PmPklHJypxjIQhMnzfcuom3NFb3gZx3NN9dho9Z5ZdlMpcL_-omwNZLZ04Xxm6itmF-VzQBxJf33Xvjh2OgYrIIA0hxPxNNCj8GbymNrXXH2T9ar-g8b0FbNQtbu8sWyf-MqwynUBIr2Z-dCuZdqhZvnuz24FzmPpn3iVxqYrJV60EKeZqAkgn5TbVQs0anwSKKBikzX4J9cMiE3Qy1VpPnBHUtAVBKIX6Wk60EqvgLqADPYNzll4kZhSUZu8Da0lUI9AXFFt56iHQM2liETAS1llV7gODrtOKDN439dLAHwZooLtmJPt6OIkiMIB1p7JgFMhjqOid79B8Nhm9bsPdPLS0vOQVVs7RBxmEtVhZBtiOXklSNP5gurr1G4aSMui2AEVIoy") + String(CREW_NAME) + sxT("cGhKbZ6VvMV1HcqZpOldz3eSvJ0n05ntoAkSTJFEQ8eTxJG5gm2Wi7V-x1HYYwidtzFOcbGT2qPhcY1cHCs8uASJ8VXILiOz72eSExAEAryx9NqnbDiJG2qkpfZC4lmuYL99_1P8XpDNa95lXejZxXE-4hL7IDkBfEx6fr62NWFxWdr1AvKAAWk3vGHAGf5BL3nd5At1IiJwCpLV7CXF1kedwd-9ZnU86z2lr_serEofJryxRpzl7yPLdSaxD4LotVbfZqW046xBLIdT88x7vNLEsHKi8KhH106j9ZgqGRoiyesrrmuN2zJgwCOT6oEFddgUq_s2m9ThGJos3gukyvl0ImghdrpdCMcgnlWyR3IkqMt5Y3i3jwgJU4l2zpnPcakJxKaZIdn2xG_9msGqApBdE8V3tOQ8dOL4cm6gVF--ZssO951hOOVxHQcM8WQFJUf4I1LmH0NARSHYHjAoUW8wIuFShE58-e9ZnOJns6vd4c7nY4m-eeevc2yXh423kWM3yu2DyjqSw15keeChpHDB9jaDZNifFP4iuIVkb7kMjQvAznKjlpGyF-PpVonkh00oY3w83kboAZdATQSx1KCXVBkADHCQA-MEwD2-qf7gyEz-fZzNAqzlF03o6eqzSgRMl9rAGcysyAbXpKJ8XSIXkHIj6IvYeZfnyr-sjdys9bI6UOBWB5BY7WU6M1JAWa5KKf5aVyvd6cb_T6nowSqsWje73bLMIYcoyHjOTsPG-wcHLXSWu7cgW6xvtJpV22OESqvzNBnTrqlGZKPfdjvomDFLNbPGGIUxBqrPCLLzuXNZ5WnvqvWAZLGoVNJRJMZBWSMrUCgF9X7DWcPgqi3Pu2bDruu0_cEnuy9UBKhW_9OUD_4955jzM84ItZ5qYbb2-qgABMIDE7r5owgaEUDsQdbt3ZgmBFjn2WbnGG6thCKYJ9RiHBUsOiLzgyZ9NRRoQ18yljpoHti1X82cFybFPPiIMIv-Mt8kECMa84nbiJntFIj76kGbu5_vLYEKbEqqAjby5_OGK0eI983XLi1ZyOrZ2XGBHtvUGNgTVhI9kDo8") + String(PERSONA_WRITE_RULE) + sxT("1x42N-bLAx3salBAdOYiwh5on_5vUiOrLJT2odhoQKsesJRgMRnykrYwQ8tUeLEHDeeWsEZwPLvmIQA_1oyhfJTCH2QL8MvzPkxNMgNtgf5F0NxOrsuUiUT6z7FUWqmjNNBtLZXcvPARQ5-gx2eeYJpaWuM5tHlGPPmlPf5NH2ooVFCrHBSCB64ZLOTnoIADwWqmPPTFWZ16XrXaCLqjkBQ91nnRfI-zjxJKFb2URDVnk87IU1fC-c3QbXdVIoOzJMXtVRC26GQK_FIdTrn7F6cu2_hrprFNZcQEETpmbQEJ4rZyrMztOe1rsPPBbFZzpUYG1PqUgRB8ReRtuMwahvpB2ua_40Drjjj8brcBU_XKnbJEggLdyOfOijgPkcba_-71bqNX6Rsw2JbcD8HRjLrLAWZ6Ue9aJezAnmkDX7vKGb89CEOCJZyHn7qi6dBA_2ZoQqK_Gb5n_sUxn7W_nVjlP-OV-0QWMYMYiD2E1gu5uK5qJ39cXBvnaakv6DfxVxoudEhKNQQXEhWAMsEFC-h46hGSm1Jp0a6AoOVuh7dtsFHmj5QOHXftML_ROJF5wOF48IV9NDlOqhRQea-SItsm7YNt4JLLaHPNgDAA7jTXBHttoclYORnJw5qQq2sIvSSlC4EOpBnlbgNL7UXL_WWq5pP_u7WHhYrR4VrhxO9OJM4o2HgFbRi2Hh8ef5Wg5qpY_ntVcQRGb-EQGkDrYKZBkRytlmr44JneiYcggvD61fgkUjH0sRAW9eFvnN79JN5yHczqHSb6SAkcjwUtqsUTr5N2z0FCSw2aaGmNPyhUOCC6ltj06Nepsn1DT54afmJjZV8Ikd7Aj18N") + String(Object.values(CREW_PROPS).join(sxT("4qk"))) + sxT("m1X7N3lPPbxtGUQrL5PUnDRhD4iZXth1HYT3pYfRk99nGdo5jtTGiXAIeBrSjQVohi_JsWE3JMnBCb4_4L34HrzExXTeyRBNb8TxQdvxp99SqJGsAdH9s4-9GW730O-8nwxygnt4R6hZG77NiF48BhBE8kMniWTiFE9DUmkwzLBlwEfvUOgyQtv2DyWPEs7dLGqFIBceTr05k53BL9RV1PbRQIGGZAW16Ctxngsvk1aWklKYI0gPInBhMkk1lJEinpN9jns7E8gfurKxU_fGnshFWG32obwM6Uwubz0nFoWkbOQWu3u0-SbCC5RZb7wlInDVPPANoVkNrGS4iWQ"));
const clip = (value, max) => String(value ?? "").slice(0, max);
const line = (value, max) => clip(String(value ?? "").replace(/\s+/g, " ").trim(), max);
function buildCrewRequest({ parts, card = null, ask = "", came = [] }) {
    const list = (Array.isArray(parts) ? parts : [])
        .filter((part) => part && typeof part.id === "string" && typeof part.text === "string" && part.text.trim())
        .slice(0, SUPPLEMENT_LIMITS.parts)
        .map((part) => ({ id: part.id, title: clip(part.title, 80), text: part.text }));
    if (!list.length)
        throw new Error(sxT("s0wA5AzXMGsNu-D5XI1lr_Dl"));
    if (list.some((part) => part.text.length > SUPPLEMENT_LIMITS.partText) || list.reduce((sum, part) => sum + part.text.length, 0) > SUPPLEMENT_LIMITS.total)
        throw new Error(sxT("XhOhp-PGEIOOXW-mBNLrPvWtUkkWYVLo"));
    const ref = cleanCard(card);
    const before = [...new Set((Array.isArray(came) ? came : []).map((name) => line(name, CREW_LIMITS.name)).filter(Boolean))].slice(-12);
    return { systemPrompt: ref ? SYSTEM + CARD_NOTE : SYSTEM, userPrompt: JSON.stringify({ parts: list, ...(ref ? { card: ref } : {}), ...(before.length ? { came: before } : {}), user: clip(String(ask ?? "").trim(), 1000) || CREW_NAME }) };
}
function toEdit(item, partIds) {
    if (!item || typeof item !== "object")
        return null;
    const before = String(item.before ?? "");
    const add = String(item.add ?? "");
    if (!add.trim())
        return String(item.after ?? "").trim() ? cleanEdit(item, partIds) : null;
    return cleanEdit({ ...item, after: before + (new RegExp(sxT("7a9jzNbpX-TSKxcq6xOPmU3mPGd0CVYAacwqqSm_qQGkaxmkYoW_0E5MBEVgi2UyFETi6uRgM9sYDDZkiprJeC2D"), "").test(add) ? `\n${add.trim()}` : add.replace(/\s+$/, "")) }, partIds);
}
const PROP_KEYS = Object.keys(CREW_PROPS);
function dress(people) {
    const used = new Set();
    return people.map((one) => {
        const said = PROP_KEYS.find((key) => key === one.prop || CREW_PROPS[key] === one.prop);
        const prop = said && !used.has(said) ? said : PROP_KEYS.find((key) => !used.has(key) && !people.some((other) => other.prop === key || other.prop === CREW_PROPS[key])) || PROP_KEYS.find((key) => !used.has(key));
        used.add(prop);
        return { ...one, prop };
    });
}
function parseCrewReply(raw, partIds = []) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got) {
        if (!got.prose)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: got.prose.slice(0, 4000), people: [], cut: false };
    }
    if (!got.data)
        throw new Error(CUT_REPLY);
    const say = clip(String(got.data.say ?? "").trim(), 1000);
    const list = (value) => (Array.isArray(value) ? value : []).filter((item) => item && typeof item === "object");
    const called = list(got.data.people).slice(0, CREW_LIMITS.people).map((one) => ({ who: line(one.who, CREW_LIMITS.name) || sxT("8E17v6sW"), prop: line(one.prop, 20), idea: line(one.idea, CREW_LIMITS.idea), edits: [] }));
    let total = 0;
    let last = called[0];
    const give = (one, item) => {
        const edit = one && toEdit(item, partIds);
        if (!edit || total >= CREW_LIMITS.total || one.edits.length >= CREW_LIMITS.items)
            return;
        one.edits.push(edit);
        total += 1;
    };
    for (const [index, one] of list(got.data.people).slice(0, CREW_LIMITS.people).entries())
        for (const item of list(one.items))
            give(called[index], item);
    for (const item of list(got.data.items)) {
        last = called.find((one) => one.who === line(item.who, CREW_LIMITS.name)) || last;
        give(last, item);
    }
    const people = called.filter((one) => one.edits.length);
    if (!say && !people.length)
        throw new Error(got.cut ? CUT_REPLY : sxT("Fu0tlPIxDJCLNSBakO9_1pyuPQ4sPPlrwhquhgU3"));
    return { say: say || sxT("aIl7JjHvlACBqw"), people: dress(people), cut: got.cut };
}
const pure = (edit) => edit.after.startsWith(edit.before);
const once = (text, piece) => text.indexOf(piece) >= 0 && text.indexOf(piece) === text.lastIndexOf(piece);
function shorten(text, edit) {
    if (!pure(edit))
        return edit;
    const added = edit.after.slice(edit.before.length);
    const starts = [...edit.before.matchAll(new RegExp(sxT("2BQnfNKu6c54gkfiL6CJ9O0FCrZlWWwuFsHETtRmK2z97WhOpbX7yy"), "g"))].map((mark) => mark.index + mark[0].length).filter((at) => edit.before.slice(at).trim());
    for (const at of starts.reverse()) {
        const before = edit.before.slice(at);
        if (once(text, before))
            return { ...edit, before, after: before + added };
    }
    return edit;
}
function clash(textOf, a, b) {
    if (a.part !== b.part)
        return false;
    const text = String(textOf(a.part) ?? "");
    const [from, other] = [text.indexOf(a.before), text.indexOf(b.before)];
    const [to, end] = [from + a.before.length, other + b.before.length];
    if (pure(a) && pure(b) && to === end)
        return false;
    return from < end && other < to;
}
function fitCrew(people, textOf) {
    let lost = 0;
    const fitted = people.map((one) => {
        const edits = [];
        for (const edit of one.edits) {
            const text = String(textOf(edit.part) ?? "");
            const good = fitEdit(text, edit);
            const fit = good && shorten(text, good);
            if (!fit || edits.some((other) => clash(textOf, other, fit) || (other.part === fit.part && other.after === fit.after))) {
                lost += 1;
                continue;
            }
            edits.push(fit);
        }
        return { ...one, edits };
    }).filter((one) => one.edits.length);
    return { lost, people: fitted.map((one, i) => ({ ...one, rivals: one.edits.map((edit) => fitted.flatMap((other, j) => (i === j ? [] : other.edits.flatMap((foe, k) => (clash(textOf, edit, foe) ? [[j, k]] : []))))) })) };
}
export { CREW_LIMITS, CREW_NAME, CREW_PROPS, buildCrewRequest, fitCrew, parseCrewReply };
