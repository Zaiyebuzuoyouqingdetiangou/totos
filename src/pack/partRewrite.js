import { sxT } from "../textTable.js?v=0.81.0";
import { P as PERSONA_WRITE_RULE } from "./helper.js?v=0.81.0";
import { cX as wholeObject } from "./chat.js?v=0.81.0";
import "./idle.js?v=0.81.0";
import "./boot.js?v=0.81.0";
import "./panel.js?v=0.81.0";
import "./ball.js?v=0.81.0";
const PART_LIMITS = Object.freeze({ profile: 60000, part: 12000, want: 1000, pick: 400, tried: 3 });
const SYSTEM = (sxT("c9lnKwONbKhpl-u1CeO2ltYxO4eIF-UzIfEYOJm9gQ_5AYtdDnIIwrMrwtnlEY4fJSbfb02JX78V8jD_ogbrPOjU-6oHWZ6jwJRJnC_hy7Nhyya7Om7PRmP4tHdSVEFe4OgQJOcB9wva3mjp48D0IgYTFvLvW_QVSz4rw4pl_uJO-KLVJZ_CQYMtjmMJP-8rtbCIS_9DanLOS7zyj5RaQkBrD79vqw_JaGKpIo5MFFcYZZZSIP1tx3qB1yjFsktIGMfrVqucJDjk5-HwRjM2aU59bG4JYHW9ZCD2Wg-SQOfzSkq36JLoSugGpTdjKA7X-pjZpIpUQSqceAqr26bI-JNoifMOccSsZoS8kgWot3wXRs9qL5QKy4tvGKN6PHzRTtJTSERqLLRtyrBfZeEtAfVCjlyYj99fZ5qdYt6nSrug0io7C3IXAV11osidE_FNDs8JG9gnfsEMYcig-hRBktZEnIYwK0Zkg1yTSIMHR0BSX6VTbgJjmtqdlkZrQbepU526Ze9izhiDPJzvLz3w5UvSaY5zCGAlTJ0KBBa6k1rKVbDxVwBLppSyGn60W0rx2BFwaSJcPXmgQa7oHkrrR5lQpo-xOv8kUrYDsRQRANiTxZ8tQf4vA77p7CtDiP9JdHIMHYP12QLl3lUbKmw15S3QOKgbrUbr5V5vaqRT9bSoT8jYz8f7r2AOMFJ6w-Ua6_gQ2j9pNbGKRxyfI-xC0ZjUuqIM9L4-k39umI_mvFLoCZv4tlHfcDabEWl1q080TKmjyjvw0Emghoi-e_om0hJIW-_foteVfIX4Xcid-oIlV6KzwDBgCO-kYqjKrU4HQNcnEy3gFs-Mfe0N_xxny-sFyyb9JCaQRSwdKn1v6oL54xtUMpAaCkld7REHAZan0vU0Z6TvhSlkLEYzexM4OkrCNOlY4xmjCAzzL9kiuW973pyEEHG86nYZvfe24Uo7wRJssEgEy-DV9XHYIW_m26nMv5hUM3jGD_XtFZ3rivKg2kNnr2_fm3y1YfKOcpZKSI-Fqc4sc9PBpjcXxDKJCd1djEl785d9pIRZrZ-Bs9dYFQjdEE88X4RWwyWn8Qr-c3FG5KIYV5-j677gedNXXrTXZfEouBIoVKWvwlf4KaiTf2SzE3Z33nwTg8pgINfhxhNIiY71Kmqe8I") + String(PERSONA_WRITE_RULE) + sxT("gY4qt0Q_-jiIunaQp3mZ2c_S2kNMevgWR1TWErqQFmWc1UbbLFoL3tnpSqZvGSwcvM9H_oUurnZzXfmzQSA_l3_Yt3IWo43OQyda0HlLKo3z-ta-rzq9J29y3CpIWO1qNqNbZ0cM7pyt6feLBKwYTVMLt8g_1uNEKaD3hxTpcctjwJKq7bhBjUwYIUN3Hsae45dVtGSpH5qK8uFUqFTb922xfaiyOGA85PdbnSHyJfrIsD-epN6Gcb3nLrZE-0DjQhWhcEMTlmzMWeYgCysIUg5estm9IAl0q7zpphU0ND4pdQyyqeshF60g-f492wXUv3uwJYnvak6l9LgIZdeNbjJo4TMMu7Zsfh0SAFLlLj35398NsT6v77sooIoOmD_ZVUTwoVbDQDjOCgXTmt5qDElzzo2xIZ7a"));
const text = (value, max) => String(value ?? "").trim().slice(0, max);
function buildPartRequest({ profile, part, want, pick = "", tried = [] }) {
    const whole = String(profile ?? "");
    const piece = String(part ?? "");
    if (!whole.trim() || !piece.trim())
        throw new Error(sxT("68qY2mOXNC6kXMjN8aZZO4"));
    if (whole.length > PART_LIMITS.profile)
        throw new Error(sxT("AizPxwG4iV5v06hdWJtZMhm8cycajURF_YKTHX6hShtSk4assJjr0rBiPqTYA4"));
    if (piece.length > PART_LIMITS.part)
        throw new Error(sxT("RLV6aKugIo4OATZ3Y0CuK-cnYy3G1TwDQS4OY8E15QEjWA7c4lY20vdC_kyfOQNJ6WUgK3YF5zahPnoPXCtyO9q7f7pc3XZc"));
    const wish = text(want, PART_LIMITS.want);
    if (!wish)
        throw new Error(sxT("C4NKtqIislvGz_BGhmG"));
    const words = text(pick, PART_LIMITS.pick);
    const before = (Array.isArray(tried) ? tried : []).map(item => String(item ?? "").trim()).filter(Boolean).slice(-PART_LIMITS.tried);
    return {
        systemPrompt: SYSTEM,
        userPrompt: JSON.stringify({ profile: whole, part: piece, want: wish, ...(words && words !== piece.trim() ? { pick: words } : {}), ...(before.length ? { tried: before } : {}) }),
    };
}
const HEADING = new RegExp(sxT("ukMPgL5QCeLoPPHO4bkslFtACEMFh88m-YWkwc86HfSHp4PWKJ0Gq2uj5EAn1TbDOi4NHGP9QHF7hRA5NjN5sHTsNeqsiIiXVF0JP0CGdAf6hF_7JUQvC3KE19d5g9KVZ3XgZd3TYb6QbXxivUZ_NFxT87AS9fzNZNJCu9ZhKjXYI-ui_dLkuG_YFq8"), "m");
const BULLET = new RegExp(sxT("7a3qzQjpqAXBKl1q7MwDmUKmTkd_ayYAQcOVq5yuaknsaxGkwTMD0UYMP6Dbijm43FX-666gRasvD1xkzS7-eC2D"), "");
const LABEL = new RegExp(sxT("RJF8vcFMCww85zahQzy3SbnHHcqH1iartbo0wFPkf0lUNKTsEU3POyMpAIZTNrfQxasSNp36BdMapm7PHVpwDCRHwub125xP6i3TFNF16GZ3xKp5xPwlD2JtVFqgob7p5sfAqjOVaqnNYx7BRIe5Cca-5pc4E2rf"), "");
function parsePartReply(raw, part) {
    const piece = String(part ?? "").trim();
    let out = String(raw ?? "").replace(/\r\n?/g, "\n").trim();
    const fence = out.match(/^```[^\n]*\n([\s\S]*?)\n?```$/);
    if (fence)
        out = fence[1].trim();
    if (/^\{[\s\S]*\}$/.test(out) && !piece.startsWith("{")) {
        let data = null;
        try {
            data = JSON.parse(out);
        }
        catch {
            data = wholeObject(out);
        }
        if (data) {
            const value = [data.part, data.text, data.after, data.content].find(item => typeof item === "string" && item.trim());
            if (!value)
                throw new Error(sxT("CJcWMz_XeRXAH3O4Kw2X8QqM4vtYj0BUeClI2iNNi8FNQgvwd8v"));
            out = value.trim();
        }
    }
    const quoted = out.match(new RegExp(sxT("bo5nWp9Qe6iYF1YTlbp5Mu851pC7TLIMbCFGMSVS0HZZFzgu0gWSw9xA"), ""));
    if (quoted && !new RegExp(sxT("YvThz0HOZf14345q"), "").test(piece) && !new RegExp(sxT("8jv9Oc6izOzFoCcFvPG"), "").test(quoted[1]))
        out = quoted[1].trim();
    if (!out)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    if (!HEADING.test(piece)) {
        const lines = out.split("\n");
        if (HEADING.test(lines[0]))
            out = lines.slice(1).join("\n").trim();
        if (HEADING.test(out))
            throw new Error(sxT("T0gRiFeDhJUg8v2BUDUSok7qS53QpaeuIhY-9tcH66oThjXQU-sq1TxgzBYFEvigVXpU-ZpiV74W-uK0Hsrv4ffhKN9"));
        if (!out)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    }
    const single = !piece.includes("\n");
    const bullet = piece.match(BULLET)?.[1] || "";
    let body = out;
    const mine = out.match(BULLET)?.[1] || "";
    if (single && bullet && mine)
        body = out.slice(mine.length);
    if (single) {
        const label = piece.slice(bullet.length).match(LABEL)?.[0] || "";
        if (label && !LABEL.test(body))
            body = `${label.trimEnd()} ${body}`;
    }
    return single ? `${bullet || mine}${body}` : out;
}
export { PART_LIMITS, buildPartRequest, parsePartReply };
