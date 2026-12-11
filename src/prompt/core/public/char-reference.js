import { sxT } from "../../../textTable.js?v=0.30.0";
(() => {
    "use strict";
    const MAX_FILE_BYTES = 20 * 1024 * 1024;
    const MAX_JSON_BYTES = 2 * 1024 * 1024;
    const MAX_CONTEXT_CHARS = 120000;
    const MAX_SOURCES = 6;
    const fields = ["name", "nickname", "description", "personality", "scenario", "first_mes", "mes_example", "creator_notes"];
    const isObject = v => v !== null && typeof v === "object" && !Array.isArray(v);
    const fail = message => { throw new Error(message); };
    function string(value, label, max = 200000) {
        if (value == null)
            return "";
        if (typeof value !== "string" || value.length > max)
            fail(("" + String(label) + sxT("1BY1jdZw1F6gsHYKgcEt0bLEqVf")));
        return value.trim();
    }
    function strings(value, label, max = 100, itemMax = 200000) {
        if (value == null)
            return [];
        if (!Array.isArray(value) || value.length > max)
            fail(("" + String(label) + sxT("j-SmBz-cWuVpSg76gcEt0bLEqVf")));
        return value.map(v => string(v, label, itemMax)).filter(Boolean);
    }
    function looseList(value, { max = 100, itemMax = 500, split = true } = {}) {
        if (value == null)
            return [];
        let list;
        if (typeof value === "string")
            list = split ? value.split(new RegExp(sxT("8jv76uurrWvUuhxzvPG"), "")) : [value];
        else if (Array.isArray(value))
            list = value;
        else
            return [];
        const seen = new Set();
        const out = [];
        for (const item of list) {
            if (typeof item !== "string" && typeof item !== "number")
                continue;
            const text = String(item).trim();
            if (!text || text.length > itemMax || seen.has(text))
                continue;
            seen.add(text);
            out.push(text);
            if (out.length >= max)
                break;
        }
        return out;
    }
    function characterData(data) {
        if (!isObject(data))
            fail(sxT("7Ltlv4D4eLEdg6DshuBUSdDl"));
        const out = {};
        for (const field of fields)
            out[field] = string(data[field], field);
        out.tags = looseList(data.tags);
        out.alternate_greetings = looseList(data.alternate_greetings, { itemMax: 200000, split: false });
        out.group_only_greetings = looseList(data.group_only_greetings, { itemMax: 200000, split: false });
        return out;
    }
    function bookEntries(book) {
        if (book == null)
            return [];
        const raw = Array.isArray(book) ? book : book.entries;
        if (!Array.isArray(raw) && !isObject(raw))
            fail(sxT("iQLCGDuhrqgx-rf0u8AFY97QEHogRZ5gjMGVw9SUagiv_3G-d8v"));
        const items = Array.isArray(raw) ? raw : Object.values(raw);
        if (items.length > 1000)
            fail(sxT("PLP_5-zDvPFdB75TOrkaM8G5Mt6kTbn7qXomqv2HqE1yjfeeOTBT7DY5"));
        return items.map((item, i) => {
            if (!isObject(item))
                fail((sxT("5Ib50bg3EfQfzw") + String(i + 1) + sxT("srzt7FCos7KpZXbshmG")));
            return {
                title: String(item.comment || item.name || (sxT("yzn01Vla") + String(i + 1))).trim().slice(0, 500),
                content: string(item.content, sxT("5Ib50bg3d6NYa4")),
                keys: looseList(item.keys ?? item.key),
                constant: item.constant === true,
                enabled: item.enabled !== false && item.disable !== true
            };
        }).filter(item => item.content);
    }
    function parseJson(data, fileName) {
        if (!isObject(data) && !Array.isArray(data))
            fail(sxT("UYlGqHz3oCPHGQsUF4bGvBtMW3W6YZ84X8fJoVU3"));
        let card = null;
        if (data.spec === "chara_card_v2" || data.spec === "chara_card_v3")
            card = data.data;
        else if (isObject(data.data) && (data.data.description || data.data.personality))
            card = data.data;
        else if (isObject(data) && (typeof data.description === "string" || typeof data.personality === "string") && typeof data.name === "string" && !data.entries)
            card = data;
        const warnings = [];
        if (card !== null) {
            const character = characterData(card);
            const entries = bookEntries(card.character_book);
            if (card.system_prompt || card.post_history_instructions || card.extensions || data.extensions) {
                warnings.push(sxT("W7gtH9oMILkhd7anN6H7f22Ntw6eBaY9aEckpOYXRuHHk4jvjQzrNFWlntRI1XT6_ACKZKkaYw5_8R3r8LSOQLQd5jNvAUCvxfe3Yk-PjHsjqw"));
            }
            if (card.extensions?.world)
                warnings.push(sxT("e78yBjVqZC2WovH4xR2J_-9-6PHijISBHKYw2WSFHoF-huJpisY9avUfClBc8Q5dop7RiQZBM4Q2VWSa6GZR9DMWyJlMR7lSrHwfjI"));
            if (!character.description && !character.personality && !character.scenario && !character.first_mes && !entries.length)
                fail(sxT("9RxSnvY9onR9-oB3o5WU0imBstsVcikSZIwA04"));
            return { kind: "character", name: character.name || fileName, fileName, character, entries, warnings };
        }
        const book = data.character_book || data;
        const entries = bookEntries(book);
        if (!entries.length)
            fail(sxT("J6RIxN-yIohS_6FpGTv2MgOZ8LNF_4"));
        return { kind: "worldbook", name: string(book.name || fileName, sxT("5Ib50bg3j_VUx4"), 500), fileName, entries, warnings };
    }
    const crcTable = Array.from({ length: 256 }, (_, i) => {
        let c = i;
        for (let k = 0; k < 8; k++)
            c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        return c >>> 0;
    });
    function crc32(bytes) {
        let c = 0xffffffff;
        for (const b of bytes)
            c = crcTable[(c ^ b) & 255] ^ (c >>> 8);
        return (c ^ 0xffffffff) >>> 0;
    }
    const decodeUtf8 = bytes => new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    function pngJson(bytes) {
        const signature = [137, 80, 78, 71, 13, 10, 26, 10];
        if (!signature.every((v, i) => bytes[i] === v))
            fail(sxT("K5R_iNZpoYXvF0NgQzDmZP3kZzEBEdjOTXQA04"));
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        const metadata = new Map();
        let offset = 8, ended = false, first = true;
        while (offset < bytes.length) {
            if (offset + 12 > bytes.length)
                fail(sxT("9i2ofNTVnHNws-XjRFvTxbpzqVf"));
            const length = view.getUint32(offset);
            const end = offset + 12 + length;
            if (end > bytes.length)
                fail(sxT("RXf5e420iQUYvMGTSh1D60LIpjbq5VLo"));
            const type = String.fromCharCode(...bytes.subarray(offset + 4, offset + 8));
            if (first && (type !== "IHDR" || length !== 13))
                fail(sxT("RXf5e420iQEqN7aEFk1qRMDGvJTiYlLo"));
            first = false;
            if (crc32(bytes.subarray(offset + 4, end - 4)) !== view.getUint32(end - 4))
                fail(sxT("bQmLByAulb1Q9acY08cBDWOUD28_RgJ8jsnOQ78asK9FXzkJQqKl0CS2HEf7lV9NtN7-p4"));
            if (type === "tEXt") {
                const chunk = bytes.subarray(offset + 8, end - 4);
                const separator = chunk.indexOf(0);
                if (separator > 0 && separator <= 79) {
                    const key = String.fromCharCode(...chunk.subarray(0, separator)).toLowerCase();
                    if (key === "chara" || key === "ccv3") {
                        if (metadata.has(key))
                            fail(sxT("Yfduj9hbX0hnFPtqmONB6_uqEMiNT9BTeClI2utNXsLDzSIed8v"));
                        if (chunk.length > MAX_JSON_BYTES * 1.4)
                            fail(sxT("bQmLByAulbKfeQCvu3uJji50CTOzObS7TueOcx3VsapQUDdoklQw6k2bjcP8I-cxQNv-p4"));
                        metadata.set(key, chunk.subarray(separator + 1));
                    }
                }
            }
            offset = end;
            if (type === "IEND") {
                if (length !== 0 || offset !== bytes.length)
                    fail(sxT("QpJWB8e_MsWQSkjpAKbm04SrT82F_4"));
                ended = true;
                break;
            }
        }
        if (!ended)
            fail(sxT("sn32BZYO2iQLOSIsuIpv2Oao7GzWNZ6oEAA8Le5ibna"));
        const encoded = metadata.get("ccv3") || metadata.get("chara");
        if (!encoded)
            fail(sxT("HcVD3czdcOVPwmV6gCiD4bt5Tww2ckh6GztFErWUddechzzsN7qxnde0enm4yRSnVrAUtw-hRIocsPgYLK97Ffje_0kjayhF9OruvWssyrglu0ToAddygBWph31eTX4JBOcR9T99pcgezWnurWmbEuSy-loJxTDo3fVfK4"));
        let raw;
        try {
            const base64 = decodeUtf8(encoded).replace(/\s/g, "");
            if (!/^[A-Za-z0-9+/]*={0,2}$/.test(base64) || base64.length % 4 === 1)
                fail("invalid");
            raw = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
        }
        catch {
            fail(sxT("FT1m456BEcOM9ua0VbarUPy8QuVp067Yy6fS28vF_hQ8kXz6J0QJ5LMaH3SYA4"));
        }
        if (raw.length > MAX_JSON_BYTES)
            fail(sxT("o9bRrK4GzL2EV3BbrABLFTVxDYjqyS6Xj1A00TR4GtcFqOcHAkQokxRrI35xBjUi"));
        return decodeUtf8(raw);
    }
    function parseFile(bytes, fileName = sxT("AZq4kyD4eLEUEhMJqV8U88sg")) {
        if (!(bytes instanceof Uint8Array) || bytes.length > MAX_FILE_BYTES)
            fail(sxT("PUGL6lNmP_KHhX-3UfmPParVYPKGbQ8BiGVdAhezbna"));
        fileName = string(fileName, sxT("tFR_EjW4"), 500);
        let text;
        if (/\.png$/i.test(fileName))
            text = pngJson(bytes);
        else if (/\.json$/i.test(fileName)) {
            if (bytes.length > MAX_JSON_BYTES)
                fail(sxT("DyP8t6vePue-TlNPBbC6QHEdkGusRM_qnG7QcvMQPPLki_USz69KVFIG_7FiWvFzT08PX-T8aDQ"));
            text = decodeUtf8(bytes);
        }
        else
            fail(sxT("UyJOeSDUlb2M_JROpES3byWXpIjDwphmASx-TPUpLY7V9w0o-8Dn5Pln68G7lV9NtN7-p4"));
        let data;
        try {
            data = JSON.parse(text.replace(/^\uFEFF/, ""));
        }
        catch {
            fail(sxT("D7ZoS9D4dTA_zju7hOXqxuz-WbVk-su4yM8IN-xs9T7Tm4"));
        }
        return validateSources([parseJson(data, fileName)])[0];
    }
    function validateSources(sources) {
        if (!Array.isArray(sources) || sources.length > MAX_SOURCES)
            fail((sxT("BXw2YBCdkliCQH_CxlG") + String(MAX_SOURCES) + sxT("27-BGgf0wEyBqw")));
        if (JSON.stringify(sources).length > 3000000)
            fail(sxT("OdZubZMGgexyy7zMlB26ktyuPQqzYS8CAHrlCPU3"));
        return sources.map(source => {
            if (!isObject(source) || !["character", "worldbook"].includes(source.kind))
                fail(sxT("uBikRHMGgexV2QBFI-JbvnyuPQqsVq4H-iaibPU3"));
            if (!Array.isArray(source.entries) || source.entries.length > 1000)
                fail(sxT("r0R2NrVGqAG6sxasatDjWU2Rpjbq5VLo"));
            const result = {
                kind: source.kind, name: string(source.name, sxT("agIEMPzW9F9"), 500),
                fileName: string(source.fileName, sxT("tFR_EjW4"), 500),
                entries: source.entries.map(e => {
                    if (!isObject(e))
                        fail(sxT("4hI0vWReVgKdg6DshuBUSdDl"));
                    return { title: string(e.title, sxT("6ptNgV3u_MI"), 500), content: string(e.content, sxT("6ptNgKj6pCa")),
                        keys: strings(e.keys, sxT("O1OJSnRc"), 100, 500), constant: e.constant === true, enabled: e.enabled !== false };
                }),
                warnings: strings(source.warnings, sxT("SeZqdNpbLz9"), 20, 1000)
            };
            if (source.kind === "character")
                result.character = characterData(source.character);
            return result;
        });
    }
    function normalizeReferences(sources = []) {
        const result = validateSources(sources).map(({ warnings, ...source }) => ({
            ...source, entries: source.entries.filter(e => e.enabled).map(({ enabled, ...entry }) => entry)
        })).filter(source => source.character || source.entries.length);
        if (JSON.stringify(result).length > MAX_CONTEXT_CHARS)
            fail(sxT("QvJ_kvgHdsgItBLe-QbJLqWnCzKS39UCy_h34zxfJPoHTJotazYz9BHbwlbB4Cf2Y85oHRAv7Nr7WTV3srA5WVb07IaSQj9TovZEpdczVGA5oGrs0BmgLI"));
        return result;
    }
    function buildReferencePrompts(sources, worldMode) {
        const references = normalizeReferences(sources);
        if (worldMode === "reference" && !references.length)
            fail(sxT("Y0DMasqKzHdJOZ0lXJ4w_UzgYjdEagHwkFURZNWsblLJik-rGjYEGgRx_7dNnQre8g25D42faDQ"));
        if (!references.length)
            return { system: "", user: "" };
        return {
            system: (sxT("YWO3k62BRlwEJfrF-UpepnewUegSYv6WKfoCwZebnn89DHjdzeBe5U2gvmdOmHBm4Y4Urny1YeRIGvSxklRa1_O2XrrXVOIHzDD9jve7ZvrfsrDvP_OL9n6UU12PeR983bv48L0G57PsQS4vCKQE_GilDARid_9h28b58BDADwlxAwf5kKC6E1rTvgzySTKfo4cNL_pVLR9sJbTkgVzb6ODdcET-pzc0cqE8_UZVoW_APkq3Y1y9GI2yQrUp8DTX1-YpEaGgeED3fq8yvCXzTjPrY8lQBG2-5cl1RnBCFvGXBqI3YkYjvnA5pVHwuGxza5-Ui-iWPGEAdjJ-mFTFCzFrwa60dtKyGZzrH4v7W8Vs2mlLc7v7vcSs1eGTWIATVPgOBAdQpTsIDqtRKIpwMv9v0TWCLslXJg7WSF3iRGYlYPQba9bYO70ZIkjJ8BpdblS2XvD6HFwf8GCbp7or75dsvkrP6tXaosrm0nIdI8K0zeIBcqjpqGyAzMT3O6FfkpngY4YR8-YAb_584y6Y3Ke1NQuMI0NhFyTmMHS91PLqeXdENYxq1sU8eenIsog_ai-3oUMjJrXpG2PMXysrmoQTygj85WFBdSV7xYF3F3rmA_ILLbXd9A5RAjOrHA1hCqoIzgiC8TLv_0rFVbUNXGX2VTeK-_66WiWLxx_SH5f8ceEgbMp0sP63sqt2fW86txXRfJfHBBa6FmUpCwr88tPwYZX2OhoFT7moAjx8Q5epsv90U6movNWdnM6-FjIXrT0FoHbT_L3AKR7HhT8E1NXd21NgrF1bA104qitNQR8WioFOTB8B51Pj7DqyrP9qf0wCVpKsf_a1uJgKZFzJBOB5PY4RNbQR6BIhGvxDsEJbsVAmTEQxT-5uht1X4RTZnuPXCxDd9gLLRStSoH-nubVtt1t2k3BmV_N9551Ylk8n0ZgYN5hKt3j20PbDJs_asQAvY7bXTqCZjtMQ2VcnUyoWjvmanOF1A6x3-cispY2OfUl21OxA-PPE8N64ovFntFDwifCs7yDQIJUTRVKeLWs_FO6FmcakLVgbAgWrx85cW3V7TI2W8fny") + String(worldMode === "reference" ? sxT("-8HXIBIWbJVi9CHGZphr4iNjpoK58DP12UMBAa7CvfUft6VU7UkJ5k9Ee3EwnWgECdstAy3rZx88NMKN_0fccvPYBrzJDx2s9y3qZzCAuKVd5xGixMRNiWTuHC9z8mqiLPeSzDKlvLs3P36_AMsWSYJVCvMcqCO6b_JdtcJEcShTLfSt9MNhcI11q7OEBwYqbE1iMo2Hu2XYwInCYmzukeX1QCHh24") : sxT("qk2htlPBRykrfPh9v2IZt6mKmvIbn-2bn9wubGDwghWVuk5bt8vFOJESSyxU08IOkGZE4F1feCkiL-OPkwGH2m2BRf64CSTEHONbuq8TGxgJBhTL5m16nd2PqguU-bSLp07niU_c")) + sxT("_zOCTQWWHnkP4GnhB1Vyb_c4YNXT3_Hiiadii4Apoz2BRpaTaJ3EGVqgIZJZuJSKTC0rVUldA5oHxpSXzg0SMwo2MiI99K5djk4PAcI1gyzOMz-cMXOO8Q0U07qyTnjcCSORmIKGd458JPbVEok")),
            user: sxT("9fyJ3oJK35yUbDklbYDI_dwHul2M9thXRjhr_m05ZEgBgr4rq8Wb_6tc65df3bCe") + JSON.stringify({ references })
        };
    }
    function cleanGreeting(text) {
        return String(text ?? "")
            .replace(/<(style|script)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
            .replace(/<br\s*\/?>/gi, "\n")
            .replace(/<\/(?:p|div|li|h[1-6]|tr|details|summary)\s*>/gi, "\n")
            .replace(/<\/?[a-zA-Z][^>]*>/g, "")
            .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&")
            .replace(/[ \t]+\n/g, "\n")
            .replace(/\n{3,}/g, "\n\n")
            .trim();
    }
    function greetingTitle(text) {
        const lines = String(text ?? "").split("\n").map(line => line.trim()).filter(Boolean);
        if (lines.length < 2)
            return "";
        const bare = lines[0].replace(/^#+\s*/, "").replace(/^\*+|\*+$/g, "").replace(new RegExp(sxT("bvcZiq9Eu9h5oolW2adhNv7QSXIg23iyjX8dNHhDI279k4"), ""), "$1")
            .replace(new RegExp(sxT("AZE6SFX7OfmR2cupiOQk-gXaF_BBjSPmUy618EXk2Sh2mYYGCEE15qEC3t0dAaczVQ62lK490CIexC8cWZ7PQZ9nkU7J7xhFbSTeodLk"), "i"), "").trim();
        return bare && bare.length <= 24 && !new RegExp(sxT("0BfgI9M2Y5b1EuVJa38B8Cdg"), "").test(bare) ? bare : "";
    }
    function readableGreeting(text, charName) {
        return String(text ?? "").replace(/\{\{char\}\}|<BOT>/gi, charName || sxT("jD4")).replace(/\{\{user\}\}|<USER>/gi, sxT("8L7"));
    }
    globalThis.SuxiangReferences = Object.freeze({ MAX_FILE_BYTES, MAX_CONTEXT_CHARS, MAX_SOURCES,
        parseFile, validateSources, normalizeReferences, buildReferencePrompts, cleanGreeting, greetingTitle, readableGreeting });
})();
