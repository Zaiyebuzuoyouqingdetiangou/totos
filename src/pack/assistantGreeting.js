import { sxT } from "../textTable.js?v=0.60.1";
import { i as isPromptExtractionAttempt } from "./helper.js?v=0.60.1";
import { w as withoutGreetings } from "./opening.js?v=0.60.1";
import "./ball.js?v=0.60.1";
import "./idle.js?v=0.60.1";
import "./boot.js?v=0.60.1";
import "./chat.js?v=0.60.1";
import "./panel.js?v=0.60.1";
const { normalizeReferences } = globalThis.SuxiangReferences;
const GREETING_LIMITS = Object.freeze({ samples: 3, sample: 6000, samplesTotal: 14000, persona: 8000, name: 60, trope: 1000, change: 1000, avoid: 2, avoidEach: 1500, previous: 16000, output: 20000 });
const GREETING_MAX_TOKENS = 6000;
const SYSTEM = (sxT("OhLHXALYIo3fq4bb3pnO5p9D_hqtv4fDPxRT415eWlXoKEz12IiHqTlP41mzGbShn6Ut1pR9uXovwIjkkoOxXx4Cr5NV0_LpANBxMomg65wRPTkZcI0uUKlzYT3aH0regaoivmSiUl5sfq-BCZ9qqXk8-U2F_n6tKAJo9xp-DDtkUcTpTHuVZfBBU--9NoCTOzvy9-9XLRvgn3sAPTmubWLLHUJZ6Dmy_2sQc5RV4X9Q8JUdIBjG3s4qsA0EoB0A2FiLplCtArHxMhPa5tQV6TLNMwdZFSf4nF3N4RuMb0cO3ufD4auqQwQLPRv_j5tjNd4x7Mo92r5pa4TEMcm2D1SWdj5p2jgyyWe8r2x-CCykaFzhdY8qXvFeBETnZU9bM_NvC19GOVsEg0JPgrP7mIqT51H6sKFZICkbOYe0CP0RdUAU4pZ6wt85-DGSRxpZHWaTz1_IzaB1Ewk14GAo_leXALI-qoa-z8g1MYKXHf8gITFY9tQSu5Hmk6DspjL6bQy5mJeuboZHsOOxCgaiPIztfWYayM3OUmFM3eilazzEfmytTxTDHYc3fKTNNPBOZfR60UYAXST5jisaVOyWW_ie_iguDHxxebBu0JqItjRTioFUG_lWilC_g3ZbfNaVZAFu5MNseZQIQoYFBi6QHKB2-BagnOEyq-0NUkjUuJ_0XG-bYifE1owm4ZDNtc4UOjVoI-6qNntOCVQh-bjAvmLgO2VOnhxQdzpiZxj4vdfzgVjZojypJjF6rA5jFbfFIxKAd8ZoS4sV3wFxj-szS_reuKGK7xZo21iARgnQ1aWhKm9FlJ_ZaB8gToLDZOUrVq_zDr5RKD2b4U18CF4JZbLJF9Hs-XELqpztT8_yaDUgMxjvrqE3am_yZuEUBYDxdVOKurIeh2JTKKP5y5kuun9wu5m3PLJM089EDRSLvJAa_6do5RbHs-rAvdWvzbZJG03550frhr1RBRAdJ7flyKWaHbtdpM47U0xqw88YwsUwGiVOXXHAGj7UItdtbnY-OyB-RssohkRfC3apslBdrvb2NGhA7PtHFrcgPoFHfWq9TKkgj01tXzyb62Ou53ALSt5yBt4i2qKF1i0ua4PoZJkahVm_d0tGylLQjtfvy6h8SEugNgi4cEUudDoNL9kjHysmuYV9Dw2tycrMIdX9wTZDN5YcSQRDr3fniY9npD04YHIj8fZOgkOnUH5dHf243wNcRXBF3AuwjJAmhE1MmGQkuKMIugEMGSOQvIk4-Jnue0FnZOHpCajgBNYfjIBYcDM5gL-KhU30-yit3IRqF-mZcKc3xeoCDAJeC-H0OR6zIaiQjhWzKAGEFwZ6bgQli6M-PyhcV5q4kJ2epNlLz6ncSgYg7fe2vEBYKszia-vzZNq07H2RC6QId3vEV5HM6NQeAr6s9vLUvaalkef5QX9moEOMXOGnKW_5hz5ttAM0YcpNEtMGAdEAFry6JL-uX-N24OsAz5_3T_S8Uj1GHMI_Z0xISJNDTJF_TkHaV_xHXLz6f9RbyGhdJd5EB3OorLGTid6dI3aLT_s896kImK2FSY-oYc2V7ttSQ2yHDKIqKg-fxw0AxcDVedHB5IS6x5vARwIt-fkSWzyPshILH4nVcPCU0obYgB2ZibAocbI8A7W5_V-lJxZbJSz5ZE8x8FULaw4mWjTO0rCvcfC4a_0kI_JHLJlh3t5UJLmLX8BCQiprSE-yXk6N0bHv9am1VLqC2eS5fxwD50AEEd6-dC2eVH7Cp1HrgNVGb7ObvjxUHRN3rfiK3d1W8NW53K9twqC_y86dqB87erfP2tWFU1-fl-gIp6jiZgauei0Bo72wi7t1zUHMf8GFRe6Qg6v3NAFnEM4U8-GBysCwXd5MSyrfsiiCdDSTIOyccy8gLoJH5x7-3PJG1Po5V2yGx5-9UTRUNqYGRsDmwsO-rLZgJQreobFXX-lVrmMV4lFPop1gzCalUrCvF0XOvJ7oy80_ofVgPKbwAzke_Q7d10akn2r--cuwy9olR2sGIHm-NReYTEyn2NqmTB3u8XYM8Xgu_ilHgB4K0G-MmizyCE3WaQFOI437XhosjG1OICplotZUuyDkt99yv2sS6iX3pKIXD7wIPAlleM6O1F_KR3gwVEW0aKdBvC0dHSd_GTJSfMN8N3eM5Anckus8uLCVgQGYYMfAWsMTNXBfKa7Y6Ds6pOzNL5X5zerlkh-teV_4Je2R4l8HZ2myB8PMJs9JhC_2F4PP7-VNHjpAkE80tnw2LMfQWKf-1zYRlp8z5vh2vO7sNNHAEMxeituG-FHXjGxPMW91nBCAkMDPpoaCbWnhBwpwnW79yMFbolyhqEd6feHtK6yUMlNxswXqi1FBtiE_0f-JoeGw9i5yKbnj_FzcvU5pIdtxPePNz0Kr-yrjrIZvSp5J54QbjxEjl67E3xZQmRxDt8Az-RUVXKGCOyAhrGVKIZ2UNzmCBe4pq5crhuJvgU_qiQui50FKTl-qHZM--U7TLpYDiYsz2unHQL-d1G83b-iEBmGCEbA4iKSfbEREkJx0pmhonUhg0Vh38hfP4d8OXrOiw2BeAOeAOYRjIdASTxVSJMeQKTkZUZWuD7-cHrQZNNuMQmXbQ8VxyxCq1y7OMwiGy2KIBhdVhKqG81YV_i4Uj8d0FmXbF9ni-aUjXlxhltZNvyBSqAKKHIDhHzTQdeg-c7veFelyiw_dX_uyzRyAi1RhJ9ONOGrjCEnQFIlGtfr-BK71c35IrSrwY6RYPCpyZN2B-HkeivrrxQmocSJyG-C7wc9Y00Y5p-wlnbr1DAFtW6YxupcoHeciLgSScW3oL7nbumbTt7z1rf-Dq0AqybJykPXE02XLM-O3_s6JoBiQ8-WU2mHBKeI1WelTjDHk8ZlrqjwhQoPsd4Re7mHwCsK792i4pXHDEGg_9asFDT81HC9r"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
function sampleText(raw) {
    return String(raw ?? "")
        .replace(/<(style|script)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
        .replace(/<!--[\s\S]*?-->/g, "")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}
function cleanSamples(samples) {
    const list = (Array.isArray(samples) ? samples : []).map(item => sampleText(typeof item === "object" && item ? item.text : item)).filter(Boolean).slice(0, GREETING_LIMITS.samples);
    let room = GREETING_LIMITS.samplesTotal;
    return list.map(text => {
        const kept = text.slice(0, Math.max(0, Math.min(GREETING_LIMITS.sample, room)));
        room -= kept.length;
        return kept;
    }).filter(Boolean);
}
function buildGreetingRequest({ references, persona = {}, samples = [], trope = "", avoid = [], revise = null } = {}) {
    const card = normalizeReferences(withoutGreetings(Array.isArray(references) ? references : []));
    if (!card.some(source => source.character))
        throw new Error(sxT("e9zt4Nbepeg9pudmnE6LXEFffsIwLsRqTtOXyiSm71u7q9TQU-MBsDY5"));
    const wish = clip(trope, GREETING_LIMITS.trope);
    const how = revise ? clip(revise.how, GREETING_LIMITS.change) : "";
    if ([wish, how].some(text => text && isPromptExtractionAttempt(text)))
        throw new Error(sxT("YnIAWkFHAdNr2WOvc_CsZwLQte1KgWf9ECDZv-v9WhlB5DwjM900ZiCr3rI"));
    const data = {
        card,
        persona: { name: clip(persona?.name, GREETING_LIMITS.name), text: clip(persona?.text, GREETING_LIMITS.persona) },
        samples: cleanSamples(samples),
        trope: wish,
    };
    if (revise) {
        const text = clip(revise.text, GREETING_LIMITS.previous);
        if (!text)
            throw new Error(sxT("eK0zbCxJw1d_D_FZ2y8inTjP0VsF_4"));
        if (!how)
            throw new Error(sxT("C4YC5RIislvGz_BGhmG"));
        data.revise = { text, how };
    }
    else {
        const earlier = (Array.isArray(avoid) ? avoid : []).map(text => clip(text, GREETING_LIMITS.avoidEach)).filter(Boolean).slice(-GREETING_LIMITS.avoid);
        if (earlier.length)
            data.avoid = earlier;
    }
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: GREETING_MAX_TOKENS };
}
function finalizeGreeting(raw) {
    let text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").trim();
    const fenced = text.match(/^```[a-zA-Z]*\n([\s\S]*?)\n```$/);
    if (fenced)
        text = fenced[1].trim();
    text = text
        .replace(new RegExp(sxT("T8rfMnU57bJaEOd8JgpCxtd4EBm2-ohXcvNTXUIvS9aDNW8Oi921oQkG5NB9nCEZ2gw1udxdeWDylTNhs3PbhKSmqLOjl-moSdXSaEqmaQJFRRVlsnxepGdj6xQrbydvRdcDFW801dL1emJXg6SQUvwKK_rV32IsRCKsYjrGhHrQQ22nUj1Ax78d7Szzf4"), ""), "")
        .replace(new RegExp(sxT("xIBhCXTMP1J5_HqdoeI_EGSrQ3rD6B9AQdJMdVdbHYSb8y_97Agt5G9dV784DdLeAmVEyNoiGao_xsdMQagY-_Rxu-xEYhgRf-OXZSELd6MjOEWltPZdpZjHnf3GYMoqJ9v"), ""), "")
        .trim();
    if (!text)
        throw new Error(sxT("Fu0tlrmtXeJoUliMR2VrvtyuPQ4sPPlrwhquhgU3"));
    return text.slice(0, GREETING_LIMITS.output);
}
export { GREETING_LIMITS, GREETING_MAX_TOKENS, buildGreetingRequest, finalizeGreeting, sampleText };
