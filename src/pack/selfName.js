import { sxT } from "../textTable.js?v=0.68.0";
const USER = "{{user}}";
const LATIN = /[A-Za-z0-9_]/;
const PARTICLES = sxT("CjVY8QAxuQB16NBJ-SYaY6MPcqSr4OpbJkY4l3gUlKl6PMJWI2okVREZ2rWT1-fduzPDG8vRg4IkpJTNMxt-ftuUOK-uOM3FKp0k9WKtkf1vvke4zdYv7jnCii-oufUvlaXQwf_wTUcFvaNvPt_uO9-lU86PgAQStaCIOJcNDu2MpXVyBQDMLNn1");
const EXT = `(?![${PARTICLES}])[\\u3400-\\u9fff]`;
const RELATIONS = sxT("V_Fu5Ripam_sHLpHEk2-veocL8APxWL2UPvBf-bEKlhnpIMsdqeKjwUPguBSBxwIQu2l8rA6ICSvLbwb11semGUO9WcvVnFu4_35o4Pu5D62l2bk2Jtbqx6yAuamXmGofS8BWMJZst7hpUoaTXvLqsvRnLvhOsQfZi3dkxQEiBk6p27hxk-8W1ixNzTo-zki6rqUCVKq6W9OcMuFaVJCMhOkO5yBi26yuv8TjhOkYQaJStqsDq0_0C2lH9ycYo5DATtG3BwFHy8lF_bf9_9aRLl2Rpm5tyBS-aBwGuTXuAEHH9uHwWART32cFYWtV2o-FBDNzXGm9KGI3_FKs1IL0c1n7ZWqbPXqLmYulWw-TQRDvZ2G1xUm6uspCYSHNaE7ZZUSV1WAJzv4LaHIA88vd636kb3k2zx45-WYhRZPonQd37abFnwSzj1-OOk");
const HEADING = new RegExp(sxT("vgu7KzVbltMIkH1Lahwh2t9x1c654AWzM2JmqVvrmS-2johMHxZgPhb79Je4mGYhnF3gicLMAZQU2trPIhVUTqArC7VTf1-h_5bzsClCeqdVXyyTYB4MNSTG_W2q_8psxIQoTGjCbghSYmhIgxAWKgcWMDqu3tuwqOQ3PA-2A_hccUp3WCAK_KMjZDPsdiCXAVBXy4"), "");
const FIELD = new RegExp(sxT("NmFM84IBwleOqyis4Lq3Jwsm0OljcQCX4F88fRoupgSejHJ0uS1XKpsj8ZmilgproPeMTH6ZafmofRJ_XHKZH62SSA1SDcKhlDoMlx9TnHh545z5wOmJydaJTUefZkBiNMffUfgNVUOi9yrl4mDN8TWvBIIURFCaBPTzwiOugDmqMHP54WAxbQQTs2IozjWjjkM5BfVB9Qst76fPvbJxhdqRYQD6SKkKY2-bIx0vF92k_4"), "");
const ABOUT_NAME = new Set([sxT("OSjCgpD5UfC"), sxT("zZb1Dw")]);
const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function selfNameOf(profile) {
    let inBase = false;
    for (const line of String(profile ?? "").split(/\r?\n/)) {
        const heading = line.match(HEADING);
        if (heading) {
            if (inBase)
                break;
            inBase = heading[1].trim() === sxT("ZNY99OjuNfI");
            continue;
        }
        if (!inBase)
            continue;
        const field = line.match(FIELD);
        if (!field || field[1].trim() !== sxT("yYS1qI"))
            continue;
        const name = line.slice(field[0].length).replace(/\*\*|__|`/g, "").split(new RegExp(sxT("M1FpbDB0OPqlbm_uRud0kZ5_GM_fOTeW"), ""))[0].trim();
        const plain = name.replace(new RegExp(sxT("0e24ftoVvhQhxZTLjpDMrImGL7f"), "g"), "");
        if (plain.length < 2 || name.length > 20 || name.includes("{{") || new RegExp(sxT("bvuQiX8zsm8xP4xW22Kwlp8QSj_fe61AEXhD6os6E279k4"), "").test(name))
            return "";
        return name;
    }
    return "";
}
function othersStartingWith(name, text) {
    const esc = escapeRegex(name);
    const found = new Set();
    const patterns = [
        `\\*\\*(${esc}${EXT}[\\u3400-\\u9fff]?)\\*\\*`,
        (sxT("4EuLaI") + String(esc) + String(EXT) + sxT("Zu1BNYFO2CQooVL6oOCLVzzyeFPeWaLTTgyPdnSLcSj_4xmG")),
        ("(" + String(esc) + String(EXT) + sxT("aT5dW_4kR-i6Fj5TObktMu852J6RTbmMhff3MEgS5HZcRt5_fQcAwMVA")),
        `(?:${RELATIONS})(${esc}${EXT})`,
        (sxT("NZsCmFsKCMyAW3rsq13hC2h4_B5ypo2wZQbfWui8OMo0ONlKbmWXxLLDFPl2ozNgqqN2v3paa6-e5n_bYu-BN-7LJieF13j-N90BNM8T5fYZiyjG") + String(esc) + String(EXT) + "[\\u3400-\\u9fff]?)(?![\\u3400-\\u9fff])"),
    ];
    for (const source of patterns)
        for (const match of text.matchAll(new RegExp(source, "gu")))
            found.add(match[1]);
    return [...found].sort((a, b) => b.length - a.length);
}
function swap(line, name, to, guard) {
    if (!line.includes(name))
        return line;
    const latinStart = LATIN.test(name[0]);
    const latinEnd = LATIN.test(name[name.length - 1]);
    let out = "";
    let from = 0;
    let at;
    while ((at = line.indexOf(name, from)) !== -1) {
        const before = line[at - 1] || "";
        const after = line[at + name.length] || "";
        const keep = (latinStart && LATIN.test(before)) || (latinEnd && LATIN.test(after)) || guard.some(other => line.startsWith(other, at));
        if (keep) {
            const other = guard.find(item => line.startsWith(item, at));
            const end = at + (other ? other.length : name.length);
            out += line.slice(from, end);
            from = end;
        }
        else {
            out += line.slice(from, at) + to;
            from = at + name.length;
        }
    }
    return out + line.slice(from);
}
function lastHeading(text) {
    let title = "";
    for (const line of String(text ?? "").split(/\r?\n/)) {
        const heading = line.match(HEADING);
        if (heading)
            title = heading[1].trim();
    }
    return title;
}
function settleSelfName(text, { previous = "", continues = false, self = USER } = {}) {
    const content = String(text ?? "");
    if (!content)
        return content;
    const now = selfNameOf(content) || selfNameOf(previous);
    const before = selfNameOf(previous);
    const old = before && before !== now ? before : "";
    const names = [now, old].filter(Boolean).sort((a, b) => b.length - a.length);
    if (!names.length || !names.some(name => content.includes(name)))
        return content;
    const guards = new Map(names.map(name => [name, othersStartingWith(name, `${previous}\n${content}`).filter(other => !names.includes(other))]));
    let section = continues ? lastHeading(previous) : "";
    return content.split("\n").map(line => {
        const heading = line.match(HEADING);
        if (heading) {
            section = heading[1].trim();
            return line;
        }
        const label = line.match(FIELD)?.[1] || "";
        if (label.includes(sxT("XPG")))
            return line;
        if (ABOUT_NAME.has(section))
            return old && now ? swap(line, old, now, guards.get(old)) : line;
        return names.reduce((out, name) => swap(out, name, self, guards.get(name)), line);
    }).join("\n");
}
export { selfNameOf, settleSelfName };
