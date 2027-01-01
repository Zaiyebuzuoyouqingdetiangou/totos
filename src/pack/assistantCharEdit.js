import { sxT } from "../textTable.js?v=0.85.0";
import { r as readReply, C as CUT_REPLY } from "./ball.js?v=0.85.0";
import { m as applySupplement, f as fitParts, n as cleanCardParts, S as SUPPLEMENT_LIMITS, p as recentWindow, b as cleanEdit, d as fitEdit } from "./helper.js?v=0.85.0";
import "./idle.js?v=0.85.0";
import "./boot.js?v=0.85.0";
import "./chat.js?v=0.85.0";
import "./panel.js?v=0.85.0";
const CHAR_EDIT_NAME = sxT("YpX1fGbN-6k");
const LATEST = "latest";
const CHAR_EDIT_LIMITS = Object.freeze({ edits: 12, follow: 8, say: 300, grow: 200, note: 160, left: 200, done: 30, latest: 8000, heavy: 2 });
const clip = (value, max) => String(value ?? "").slice(0, max);
const line = (value, max) => clip(String(value ?? "").replace(/\s+/g, " ").trim(), max);
function systemPrompt({ name, known, self, card, hasWorld, hasLatest, hasDone }) {
    const sees = [sxT("pwCn939drEVDFamxj4J5QqXfsT5dGrE6j7M8Yb5i4z2t-44PruJKOJvF9e8l6_NdmKw")];
    if (hasWorld)
        sees.push((sxT("aU-yjghbwLiykqC0uQBMYeKJ4vYRkheGolw5ridFJ8EIQ9wjEU8") + String(known ? sxT("zNKVBVQHbDw4zMqvgTC") : "") + sxT("4Kk") + String(self ? sxT("K3hT5kjZ4aiQuwAWI9-6NQfQf1Iq2Me4eXJT6noI-0kTm4") : (sxT("K3hT5kjZ4aiQuwAWI9-6NQfQf1Iq2Me4eXiPGx_yUaCvm4") + String(card) + sxT("1F-UAL3oab3uTF_lLK41YdDl")))));
    if (hasLatest)
        sees.push(sxT("ozXrZACrTucXG6Kh2-fQ1ybGtEFvJNfVKAbaNdtYKoA2aQXcoWkiFAhQGnfYayAl1jw2hqvbjaKWE0-7"));
    return (sxT("QtrtwBIyeq6Wm6N-uAEepFL0KMyzM4P67QZ0ig7AEovhYdKSFMizIIgN-WT-WpeQOfQvFkEIXvNWD2nt4qCcz3Wo_-1C0ARj75cYzITbJjBw5VRXW-U") + String(name) + sxT("PFuU8I") + String(known ? sxT("AJ3aBpHO2itKC7Qxjz4IyEwCR2m8QUJq5INFCmYXx3G") : sxT("PGx5fvshJWMjWAEwnfDAmxp5nYoFRZYgKXnMwI5hCtPBsMQmGay")) + sxT("7yvAOc9I3jvzzoDEZJV9XbcgS2ogHlkiiqSFX5LAOnkRpSTpNwUfSNx4XX4GGPrLEOVTi2jTObsvTsrHHmEtKYFP0DkP3qPSSFUzQmeRAHCdFRf_BLAwoB6_nJyfpRlzL4RNV-jozNGeayiRH5P_rKZxky51NuPtD-V9E4") + String(sees.join("\n")) + sxT("poZCa1OhaTQlBXJ60Hllq2SwlV3bkNsDdgtBvrWIrTqTLwxJcL_Vs1HD0RixgV_Q6iXF2IoUD4lVLRdJZZmb-a412A3YbsJFU9wlY6H_ZAPrACxQTZfBWGKaRezHg4") + String(hasLatest ? sxT("C5XiJTdXal1WDIuc") : "") + sxT("wOCJBbQyqw2l2WdK4PA1e05HppBOcEJ5apXITkcnGfHq7u3a3dOz_khh94rn2mxZsfMEPLp0Drg-zbZLmInq22n2RH9az_RYOqOFX8VJnr9Vfe9c-7Yz1O4i1sXDpdzJa4E-etJKEUZgPMni3W0L7wOc3evLHrtuoznyCWK_HzrJjprKVkk3H5PkPYhVr9vpL4gx00fT0sMF63Stuk1SrMilcPsOIzjJKa4DZI05D0B8S3HSMYdtsEVlNcfnMWaiIsVkUfvvDCFaj1a296_IECSJJPRpjwJKqyzS6MmgyPMi-ywrj4wUtgl6_3CBKXPrPcoaRAFgTKFR-1KDItEprncwRzp152fo") + String(["parts", hasWorld ? "world" : "", hasLatest ? "latest" : ""].filter(Boolean).join(sxT("4qk"))) + sxT("wh_Znzd6xtUc2fDIGwUPUY05DpwZLP_g0-M0vniuKu30fXBS2N9M4Zlx-FcxbFp6lELWqs5h-GJuN53UWfUF9G6yllTexqQoTUcX7__k") + String(CHAR_EDIT_LIMITS.edits) + sxT("xSn5acO5p1PLYGF6OJNMMefEPSs6G6G6c-yZAIWVdl1p1v3Tb4lWqxR0sVsqwyjEQYt00NobLHUn42k1DyM_N_sl_7qQsCAu7juoy0jXbhWBcVddAkkqq1Bhlc29tyqOukrkdcarArXwYn42ZfbHwnGzq7bTgRMEI9NUaMrNUOw_rOvlXZ-mBku3Tuwr7vRJSbh7Y6Gi9cmXFL4yv8a9EpqyYMrL1WHVkYY-F2RZoWQ8l5TGkiAw3dXgHzUgCJWzvcqMhWgdwfq258s6KUecPTafIMmYGzGeiU3-WNNTA1tMuPaBbG8oAyLyr0LbVz0Y9VhTqV0NQsJfe6IzTFKq2ZkXJCFXnAlSHKPcLOpIFYSHaetgSrQ81w4FgaGU--4cCMXVpVQ3-e8Q6KtvLcseKfaEAk4qfZZNbciyvlo1i7kr22_94rzOuRaQm-Sg9QERfvIdbvLpkiwWQWSj0rLemF1zRbTcsqDRUiRmjstl9eAIItT-8dGEIuIKvlzOwwgggkWWl9QcjkF0k2MRypLqzFpeb5cPxTpSPp-cgItGaskHz7RCl-Dc0GdMLHMp81uNWOp6XYnVBjCdFy_CV4cDJ4BMVF46RzIFYUR6bUpDx7aZZ5c1f2GtOMQEoqGj5ng6RYgwRukAlqlrDyheI--GGm5i8w80iyHqg-7IiNgVZU0Zn2Ld6L0ByUT8T7a06DHPuMvcFVzUwIg5Q2MstD0LhWcGEjSRH7xpFnfP6aQu9yZTjt6yZFr0FxaY8OBPOtx9fBjjs792zN29VSfhX1OlLURFMMqgEmVbOlvKDi91kdhVBtFhwPOe5Ml6hsUr4rnvs4C4DX04GUKMH2EWdYm279h8RMVD_tvVHAUDo_BVdh3LWdYv5HayqedC03acjFGVGSNUHa-q3pc7FiTr9l5lyylEVPK6ZEIby0SRoUvocI1VxtUcSqSJTBJOw8XTUrLGE0elBCRUaC9e2ZdhKtatOxrhaCrB9HGvIR1_gjlxkJFrgnaSLTjNKH3Vmx1hlYQ5OMnMHjcQLzHAe63TJ_KzG1-f2kj98BgRPfzVbTIYsN8iOesStqsZKGCJwnOiDvLD2kslsnzSwdjVALaPd7Op3YRPI9Qy_bWmahlUZoHgUjBubXSiTdKM6weV9U-jqkItaRTWvyHIIgQqjGYLzz6E7xnoFiesV3lPVYKQkYcrXJDbn5DR4qdbh4cMUx6Z4_MW1gKbK3Vix-AW-Puu4lZAvDsV5wL_a3uWAU9yNgge5nkijyaHvkowcMSwsiEULJFe_p7Qy5fsFg8VZyDP3cQ0MumlaKImNQO7cHGBLjQJI5QwaOHEYJl7jQTMWcHt1Bdd2FWEh2iwWxZmxnJnECWSL8ab") + String(hasDone ? sxT("WZoVKxSo2AdQQxaAgWR5g9OHNjcaPf6_ILlQTEV9CDM0BRswseeiX4MGyhJuPYQyA9rT42YdzJQbLulkEkjlcnY4vLiDRBwqm5enDWlLvwa85pqFdvot_vD8mb4yWularAqPs4") : "") + sxT("FLQRq7MowwjcN3B98cRMvB96GMoEdLX8b4TAMjKvGZkLA8fhhr1sr5nDtRF0MM1kRDyrWP8dJEjoY8VEu9Hx41t7_Lfu1b1CLX89Qet3LOzte4R0yr9_bK-eSmwbD8TCv3e4qxe2GaLjP1GebQ__AVN4LVVFJiZA78tQBsRrnuf9xcXoU2fLHbddxNqGDTb3E63yrwPIvsuBazXKFqqFnHqFL-7_HehHX8jqB-fcsiQ2VpuotxMc16PdMGQUhJ8_qvVgZw_n3o_TnADA6xogGY8YjHipQDV3CKmR47nNmf8mSdnoOjyN8DxlGRtT9wss7bONHyADeFifU6HLVFtSc5egb07LGOf4-4gwajMbDi2Ywv9RA3rpWnOqBxCL6djeApNhL38GYvMBuFdqK_12bN18Yr1oS_zZP4633Yf5cuTTOoEyjrbS8_T2nDM6ZUR2iwv_3fUAiNBLgCE7K0dsmGQ12ZtbGNsEjrMAxbbb0DonXoiNhZaQMxy6angawOBvraiEXmBifZaxLtsUmyAcOkIvUg8vf0mrbbqXIiKA_9jT4Ch5YY0cCN6XgL6rj_BJpEbIzAnQidFYpWKioDW-VUGizhtXwvP5VcCioqd2DgPlReDJzlYzqDWIMRoKeh8_ooHDk_qq_PSRs_hE5MaUxwS_QQC0daDR8yLmQ7s3oTesjMthbgBKwPpx90dbG0VWkOpsWb3b5SjWQ31Y2bZD7C8sj3NtZyX1COmPhPcds2EDgvQfNiB0mbtmje31GsMuunDAcsBLWLGh2rZ36qDoPD4O4EFeJMkoCAamcMG1xoj57yvweOituUBPK4PN1tVnLgJEGFz8QapFrYb12N5SW055gw1aoI-L03DM3OCnTV9tyQHIofhpKH9wbKUSD2ZjGq4_HxXomvz1maiC6zvSZc9HaREkfFRttb6HPUSCPV8RZ6N8YjPNqcRTl1NvnphI3Mw7NG0Ya9RGQbLutdMmnd1YDceGU1y4xbzwDsA_SLJDBG8pn_j4XXjlQaMZkxYL7hKqPqqBLXZMky"));
}
function buildCharEditRequest({ who, card = "", parts, world = [], latest = null, chat = [], done = [], ask = "" }) {
    const name = line(who?.name, 40);
    if (!name)
        throw new Error(sxT("8GuqBhzCPDKxubzwVTOPsdDl"));
    const { list, left } = fitParts(parts, { empty: sxT("s0wA5AzXMGsNu-D5XI1lr_Dl"), long: sxT("XhOhp-PGEIOOXW-mBNLrPvWtUkkWYVLo") });
    const places = cleanCardParts(world);
    const mine = (Array.isArray(who.parts) ? who.parts : []).filter((id) => places.some((part) => part.id === id));
    const now = latest && String(latest.text ?? "").trim() ? { id: LATEST, who: latest.who === "user" ? "user" : "char", name: line(latest.name, 40), text: clip(latest.text, CHAR_EDIT_LIMITS.latest) } : null;
    const before = (Array.isArray(done) ? done : []).filter((item) => item?.was && item?.now).slice(-CHAR_EDIT_LIMITS.done).map((item) => ({ was: line(item.was, 200), now: line(item.now, 300) }));
    const words = clip(String(ask ?? "").trim(), SUPPLEMENT_LIMITS.message);
    return {
        systemPrompt: systemPrompt({ name, known: !!mine.length, self: !!who.self, card: line(card, 80) || sxT("uXNGpMoP"), hasWorld: !!places.length, hasLatest: !!now, hasDone: !!before.length }),
        userPrompt: JSON.stringify({ who: { name, ...(mine.length ? { parts: mine } : {}) }, parts: list, ...(places.length ? { world: places } : {}), chat: recentWindow(chat), ...(now ? { latest: now } : {}), ...(before.length ? { done: before } : {}), ...(words ? { user: words } : {}) }),
        left,
    };
}
const MARK = /^[\p{P}\p{S}\p{Z}\s]$/u;
function strokesOf(before, after) {
    const [a, b] = [[...String(before ?? "")], [...String(after ?? "")]];
    let head = 0;
    while (head < Math.min(a.length, b.length) && a[head] === b[head])
        head += 1;
    let tail = 0;
    while (tail < Math.min(a.length, b.length) - head && a[a.length - 1 - tail] === b[b.length - 1 - tail])
        tail += 1;
    const [x, y] = [a.slice(head, a.length - tail), b.slice(head, b.length - tail)];
    if (x.length * y.length > 4000 || Math.abs(x.length - y.length) > 40)
        return { count: Infinity, pieces: [] };
    const cost = Array.from({ length: x.length + 1 }, (_, i) => Array.from({ length: y.length + 1 }, (_, j) => (i && j ? 0 : i + j)));
    for (let i = 1; i <= x.length; i += 1)
        for (let j = 1; j <= y.length; j += 1)
            cost[i][j] = Math.min(cost[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1), cost[i - 1][j] + 1, cost[i][j - 1] + 1);
    const steps = [];
    for (let i = x.length, j = y.length; i || j;) {
        if (i && j && cost[i][j] === cost[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)) {
            i -= 1;
            j -= 1;
            steps.push([x[i], y[j]]);
        }
        else if (i && cost[i][j] === cost[i - 1][j] + 1) {
            i -= 1;
            steps.push([x[i], ""]);
        }
        else {
            j -= 1;
            steps.push(["", y[j]]);
        }
    }
    const pieces = [];
    const put = (kind, old, now) => {
        const last = pieces[pieces.length - 1];
        if (kind === "same" && last?.kind === "same") {
            last.old += old;
            last.now += now;
        }
        else
            pieces.push({ kind, old, now });
    };
    if (head)
        put("same", a.slice(0, head).join(""), a.slice(0, head).join(""));
    let count = 0;
    for (const [old, now] of steps.reverse()) {
        put(old === now ? "same" : !old ? "add" : !now ? "cut" : "swap", old, now);
        if (old !== now && [old, now].some((char) => char && !MARK.test(char)))
            count += 1;
    }
    if (tail)
        put("same", a.slice(a.length - tail).join(""), a.slice(a.length - tail).join(""));
    return { count, pieces };
}
const STOP = new RegExp(sxT("8jveOuerTBKquulzvPG"), "");
const OPEN = sxT("QcP_WmGERQ1KuTy-ZyMnO4");
const SHUT = sxT("QAP5WmfER81yuTm-ZIMGO4");
function depthAt(text, at) {
    let depth = 0;
    for (let i = text.lastIndexOf("\n", at - 1) + 1; i < at; i += 1) {
        if (OPEN.includes(text[i]))
            depth += 1;
        else if (SHUT.includes(text[i]))
            depth = Math.max(0, depth - 1);
    }
    return depth;
}
const isStop = (text, i) => STOP.test(text[i]) || (text[i] === "." && /^(?:\s|$)/.test(text.slice(i + 1, i + 2)) && /[a-z)"']/i.test(text[i - 1] || ""));
function sentenceEnd(text, at) {
    const source = String(text ?? "");
    let depth = depthAt(source, at);
    if (!depth && at > 0 && isStop(source, at - 1))
        return at;
    for (let i = at; i < source.length; i += 1) {
        if (source[i] === "\n") {
            let end = i;
            while (end > at && /[^\S\n]/.test(source[end - 1]))
                end -= 1;
            return end;
        }
        if (OPEN.includes(source[i]))
            depth += 1;
        else if (SHUT.includes(source[i]))
            depth = Math.max(0, depth - 1);
        else if (!depth && isStop(source, i)) {
            let end = i + 1;
            while (end < source.length && (STOP.test(source[end]) || source[end] === "…" || SHUT.includes(source[end])))
                end += 1;
            return end;
        }
    }
    return source.length;
}
function sentenceAt(text, from, to) {
    const source = String(text ?? "");
    let start = from;
    while (start > 0 && source[start - 1] !== "\n" && !(isStop(source, start - 1) && !depthAt(source, start)))
        start -= 1;
    while (start < from && /\s/.test(source[start]))
        start += 1;
    return [start, sentenceEnd(source, to)];
}
const count = (text, piece) => {
    let n = 0;
    for (let at = text.indexOf(piece); at >= 0; at = text.indexOf(piece, at + 1))
        n += 1;
    return n;
};
function pin(text, edit, at) {
    const to = at + edit.before.length;
    let from = at;
    while (from > 0 && at - from < 400 && count(text, text.slice(from, to)) > 1)
        from -= 1;
    const more = text.slice(from, at);
    return { ...edit, before: more + edit.before, after: more + edit.after, ...(more ? { head: more.length } : {}) };
}
function splitGrow(edit) {
    if (edit.after.length < edit.before.length + 4)
        return edit;
    for (const size of [edit.before.length, edit.before.length + 1, edit.before.length - 1]) {
        const [after, rest] = [edit.after.slice(0, size), edit.after.slice(size).trim()];
        if (rest && new RegExp(sxT("M1F107nJbVqibDFRGUd7mU1BE1516rBW"), "").test(after) && strokesOf(edit.before, after).count === 1)
            return { ...edit, after, grow: edit.grow || rest };
    }
    return edit;
}
function parseCharEditReply(raw, partIds = []) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("d56zLQDywpPXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got) {
        if (!got.prose)
            throw new Error(sxT("d56zLQDywpPXX8byd0KlROY1YlSScYKzftv"));
        return { say: got.prose.slice(0, 2000), edits: [], left: null, cut: false };
    }
    if (!got.data)
        throw new Error(CUT_REPLY);
    const { data, cut } = got;
    const say = line(data.say, CHAR_EDIT_LIMITS.say);
    const edits = (Array.isArray(data.edits) ? data.edits : []).map((item) => {
        const edit = cleanEdit(item, partIds);
        return edit?.after ? splitGrow({ part: edit.part, before: edit.before, after: edit.after, grow: line(item.grow, CHAR_EDIT_LIMITS.grow), note: line(item.note, CHAR_EDIT_LIMITS.note), deny: line(item.deny, CHAR_EDIT_LIMITS.note),
            follow: (Array.isArray(item.follow) ? item.follow : []).map((one) => cleanEdit(one, partIds)).filter(Boolean).slice(0, CHAR_EDIT_LIMITS.follow).map(({ part, before, after }) => ({ part, before, after })) }) : null;
    }).filter(Boolean).slice(0, CHAR_EDIT_LIMITS.edits);
    const kept = data.left && typeof data.left === "object" ? { part: line(data.left.part, 80), text: line(data.left.text, CHAR_EDIT_LIMITS.left), note: line(data.left.note, CHAR_EDIT_LIMITS.note) } : null;
    if (!say && !edits.length)
        throw new Error(cut ? CUT_REPLY : sxT("T0DfQDx4v-l5QbWuoL47fRJj5GSAPVLo"));
    return { say, edits, left: kept?.text ? kept : null, cut };
}
function fitCharEdits(edits, textOf) {
    const taken = new Map();
    const free = (part, from, to) => !(taken.get(part) || []).some(([start, end]) => from < end && start < to);
    const take = (part, from, to) => taken.set(part, [...(taken.get(part) || []), [from, to]]);
    const place = (edit) => {
        const text = String(textOf(edit.part) ?? "");
        const fit = fitEdit(text, edit, { exact: true });
        if (!fit)
            return null;
        for (let at = text.indexOf(fit.before); at >= 0; at = text.indexOf(fit.before, at + 1))
            if (free(edit.part, at, at + fit.before.length))
                return { text, at, edit: fit };
        return null;
    };
    let lost = 0;
    const good = [];
    for (const raw of Array.isArray(edits) ? edits : []) {
        const found = place(raw);
        const strokes = found ? strokesOf(found.edit.before, found.edit.after) : { count: 0 };
        if (!strokes.count || strokes.count > CHAR_EDIT_LIMITS.heavy) {
            lost += 1;
            continue;
        }
        const { text, at, edit } = found;
        take(edit.part, at, at + edit.before.length);
        const [start, end] = sentenceAt(text, at, at + edit.before.length);
        good.push({ ...pin(text, edit, at), pieces: strokes.pieces, heavy: strokes.count > 1, lead: text.slice(start, at), tail: text.slice(at + edit.before.length, Math.max(end, at + edit.before.length)) });
    }
    for (const item of good) {
        item.follow = item.follow.map((raw) => {
            const found = place(raw);
            if (!found || found.edit.after === found.edit.before)
                return null;
            take(raw.part, found.at, found.at + found.edit.before.length);
            return pin(found.text, found.edit, found.at);
        }).filter(Boolean);
    }
    return { lost, edits: good };
}
function writeCharEdit(text, { before, after, grow = "", head = 0 }) {
    const source = String(text ?? "");
    const at = source.indexOf(before);
    if (at < 0)
        return null;
    const next = source.slice(0, at) + after + source.slice(at + before.length);
    const [from, to] = sentenceAt(source, at + head, at + before.length);
    const [start, end] = sentenceAt(next, at + head, at + after.length);
    const was = source.slice(from, to);
    if (!grow)
        return { steps: [next], was, now: next.slice(start, end) };
    const gap = /[\w.!?"')]$/.test(next.slice(0, end)) && /^[A-Za-z"'(]/.test(grow) ? " " : "";
    return { steps: [next, next.slice(0, end) + gap + grow + next.slice(end)], was, now: next.slice(start, end) + gap + grow };
}
function saidNow(text, { after, grow = "", head = 0 }) {
    const source = String(text ?? "");
    const at = source.indexOf(after);
    if (at < 0)
        return "";
    const [from, to] = sentenceAt(source, at + head, at + after.length);
    return source.slice(from, to) + (grow && source.slice(to).trimStart().startsWith(grow) ? grow : "");
}
const writeFollow = applySupplement;
export { CHAR_EDIT_LIMITS, CHAR_EDIT_NAME, LATEST, buildCharEditRequest, fitCharEdits, parseCharEditReply, saidNow, sentenceAt, sentenceEnd, strokesOf, writeCharEdit, writeFollow };
