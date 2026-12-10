import { sxT } from "../../../textTable.js?v=0.23.2";
import { extractJson } from "./assistantParse.js?v=0.23.2";
export const DISCUSS_LIMITS = Object.freeze({ profile: 60000, message: 2000, quote: 1200, log: 16, logItem: 2400, revise: 2000 });
const SYSTEM = (sxT("6P11nx_cxKd-cHVd1a4XhXVN10Ku_jHucoAOb13ol_VvS9vxpLssd6YTT2QhOAVglo3oX91aAWgNaTs3hDXK0c6hbojSgO-zdyqSsc2noUA-tkjAKUWmz2MuopV6QoXnfwTlb2N7x5Zs-S1fFl3uvwUO1QwdWvTXK_Ty9wiGQg9EPNlR9syzcMRgOrNgSBRC-qyOBv5yCvrBvi_G1BcHkgCdYAIh6SOk3qW8yWCcZkiLPJPEoIuW-UIzjzHQEqyHKapezgGA0RHcqyiz6Oi5DY2VWZgS2mhN3I4H1Zo6oHTIS7cbyFjtFBHgkoqRgUuwuS1P8VO9snlhwtqEJiWzG5hTyr-LGU47WBmW0jZai4RmPnMDgPMfqaqhs13AeURJZBrx-8wT4w_j0bmqir2BAbrnrmSe-vpcFL7rYisp5D5f-EblQ6yrIrfg8FgeZF5JLJKNnusRy5fcVHE6w7rWsLDCWT-5NjwhN6J5aDvdkMAlUWWWReDuE9nkv0VIgo1LtgYwkh3NQrd4inoszx1YLsQQ-mUpKDY_BOMYrQGNhQe6n2pTwE4I0YdmKn83TmcXMtgxa73_pMTh1LHixLal0tcwjmoW_QdkGZ__McaPhhsVZyR9M01C1HguDt32Gp9Z7EP0jCAO4_fWRip-K3E7hUT4d2fLn_ZqG2V-RIRbHOy7ZKsln9bUJqXJfPa7eHH6ikTRKi0Y6Z4nkyPfUfh7wl-j275Az5LUifrW8GihpDxyL9-7HSCQ3JYrl82aoV1byTd_TedTN2e_EF7b610FYMQ27YfdlZFKY5hnhHWROmZSaQkhTgg14C6zDaI9dpYcQQiTK_XnZI5PW1UwZTcBCrQxL8BbqvDFTSLq4JFbXaBp-Wit7RwmmefxEgRmNlM5mf7OhZe02EMah7x-c1rQVGBEJ_hqsNM07XXrCltvzeROJ9gn_6onmkCVu3IQTZVrSowqib3zXyb-kgg4_IObCiiOn8VBL5vV7VT-huaYqvn7P3LNW8p98L94_O4QgyaS98viCl13NHKIte-eOBtAZzJAzpgJhP23nFonlxyoRhaWf9fovpYjxI7wLWQegTWg6wuKBWwXePZsyFWb7P_JOzOM88MfNJ0WnLJuhRrv8ceZtTkrgyiXOcRUjFsL6TYWIw30QbxQbfWXtXsav_p5ZCuvgQHvR9uz_xzHaXNRFe1uCrxCMcMAOv1N3D1GfN2N4FMDH_UpmDj3SU7t7yV3ZY6SYd-H7DxTZxc9uahgrLH1xun20yNGUcGk0q6ZTwW4RcZJxgfNXRHfVieflOow9ZBQBrANGYFYeE8dx1DEp5FWL80589PCIHEeg8JRiyvKzaInlqpjSJf3RZzDVUzSMXkZwOppGtDcFUzfrY80ivC35zpqx1GlaI0KUC8YGbX61VJh5lCv9uroyTwIu0f0C_E-IdgmnsNM-4vbTh3FenMUcvlNWT6eRx2XHYHteGYWQZhz_NHNFNzCM4f6ScJYToq5VD5enUcl0qoIs3CIpZq4ZuFpNiNaVNF8f4LTlVEY98QRFCQzqgEBk8o9S9Of6nl3yvVcefbPyUBCK-FwPmXbZT7guwcc63qpNpISBbdQNn8nZuGyDeONlt6o3ohnTRhetq1CX71IYIfyhGBQEEOqVWnvATN9K7vxGm0HffwRzxJa4SCFnZLwEg2tsFVOhW5ckiMOp1TQbUKphyB0Ab8VUGtEX01vdw0d8ATPuMAh5KVvMMshv7m"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function buildDiscussRequest({ profile, settings = {}, digest = null, log = [], user, quote = "" }) {
    const text = String(profile ?? "");
    if (!text.trim())
        throw new Error(sxT("eK0zbCxJw1d_DVebEcduMijuLQ2F_4"));
    if (text.length > DISCUSS_LIMITS.profile)
        throw new Error(sxT("waAdDkn0yuc7RDv4VYDSo2VxDYjqySzXK1Bh0Pr4mncq_HCZMw7S782iCmGytrUi"));
    const said = clip(user, DISCUSS_LIMITS.message);
    if (!said)
        throw new Error(sxT("Bn7m-6_OveNeD3XK"));
    const recent = (Array.isArray(log) ? log : []).slice(-DISCUSS_LIMITS.log)
        .map(item => ({ who: item?.who === "user" ? "user" : "xiaowa", text: clip(item?.text, DISCUSS_LIMITS.logItem) }))
        .filter(item => item.text);
    const payload = { settings, profile: text, log: recent, user: said };
    const cited = clip(quote, DISCUSS_LIMITS.quote);
    if (cited)
        payload.quote = cited;
    if (digest && typeof digest === "object")
        payload.card = { digest };
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(payload) };
}
export function parseDiscussReply(raw) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    let data = null;
    try {
        data = extractJson(source);
    }
    catch {
        data = null;
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        const plain = source.replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").trim();
        if (!plain)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: plain.slice(0, 6000), revise: "" };
    }
    const say = clip(data.say, 6000);
    const revise = clip(data.revise, DISCUSS_LIMITS.revise);
    if (!say && !revise)
        throw new Error(sxT("Fu0tlPIxDJCLNSBakO9_1pyuPQ4sPPlrwhquhgU3"));
    return { say: say || sxT("mGQlEaM2_EmITTpRVrVZO4"), revise };
}
