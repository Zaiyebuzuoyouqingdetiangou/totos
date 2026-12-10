import { sxT } from "../../../textTable.js?v=0.23.1";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.23.1";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.23.1";
import { STATUS_LIMITS } from "./statusBar.js?v=0.23.1";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 3500, full: 4500, strip: 600, item: 400 });
export const STATUS_CAPS = Object.freeze({ css: 12000, full: 10000, strip: 1200, item: 800 });
const PART_NAMES = Object.freeze({ css: sxT("tQ_KXw"), full: sxT("tp14iuNlal1WDILL"), strip: sxT("ONLVdpT7al1WDRpt"), item: sxT("3SlYxNny6nHWDWFJ") });
export const STATUS_SLOTS = Object.freeze([sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
export const STATUS_DRAW_RULES = (sxT("gFX1OY8vDdLBhFhp4H_EBbxBQwsEvH7xXuLC5XQmVK7lyfO1dPwOsrFcW2GYKwEbqz1kWVYZnw-gKxXtGuNpyXAHoqRT1M73NlYtSas29jpGUGVv1F7bK-nJss7o7JZPsAiL7sRxv1L1dO1Llwybiz68jRuztSvbEix_RFHwXetpc012sxN-RBQQ5iZW8IWZ4Hqz-tFnWLP0IGmSwlGIcBE0J-7XXroNd0eJix41VJhUNF8g1gqLy16mlV45m7Fdt0afzzoQ4U-pFExkUyqywgSU0vEGfo7EbQkufvZqW726990Itl4Lf0wpsuVi-68j_IgQvw5-OKhz2uxbfVRPDurBLlrYfXltaIwmnlBzeE9zTeXVlB0dmLFTQOvD4ILxYvNvsaz_3gAe0FwMCvOrxwFQd6mOkH_dqVlFCchY2EK3SHdwx25uJEHFAy5EwcnoUPjq3BOKqw2RrVJFLI6WXtnlpLjjlxxXY2MBWGGNkTEKW41PD_KQsYb5zou7VzaKjpGLA0nECQ6gcxCqaJsTD3yh88ylO_PVa1SdBgKt1K2sMSWubOpF8ophtw1k00ZOtO9EbBwmDLzfKIJPWtMTZS9S8db6E7iNBbPRYKfn06J0wuKbuM8JV--aTksCWwQ1KIy9PJkNuBSclSDTxWEYO2vZS9cEGqB0pihfSY0EaDzCxl9k1iZXBFYvMFCP7zWD_Ur7uU-2bPu-Ul1Oeuz5D9rMhrrp7gaNIRFLkGHp6jwL6vfxOsW8z1K3r77ulk061VBn2fZtqi2_yUXoo5LZw2c0b8siV1zYKFmCsNjCw9Lzxmeq89fDoN4D0vmdFbbHszWNxmJPGCPCNlSjXKEL5xrRkAPhoBmpHvepd90TXBuTUHpdaa6Zv-1DB62-H8_QaQfLq2ssmQeLaXBfV90ChqMqUnXBnGDdCvj3wdoXorE-E56finoKpnF3LLpODF3y2X-TXsxTWNkK_LQ1bWdVC57rEobNyM-hsYqLahlLyXRIfdr7hUprM7WyO0ktGF0bWYO7ZLFXMHzVCaPswsENDJLYEMf-qch7l63hVJlQFVbE1MIGSVFmMl0-O_RW-a3htvQAMDv--cVXLqYc1TxDnWhHwSuDcQRu3fep3pfNxde3zQ9zGXf-Q0lY_FKoqmxDUQAlm_huc1WuhZ98Xt8y4l97LEYmFxx_KL9N3BgYNZ4o7cQJap3swD7PzalPlCt6LJ5_Iwk6Y9XhYp8FI_Qk7eGJ6SNbQ3_8E2qJAESGVk6VHaKPS9gayFKZSXOYFt1j9RH8thaElLXYydByNMAanoStsaXLMeOreBIYkSaMHA5jK0viPz6QbcNnhaHYICIdDOBiB1tCcdn8D0OCKJ8rCHEWhfVrMJ7P_sPkfUVF1xZpbPT7HxwFpyK92Z5R_-_QoyuA0jyaESX94RdNj3hlijwAMy0jUxYsdk-5u9ZfqJdXVWnxNVXNvNMIshdO1MlnOigzcoXW36dkh8wlSovmHzR_Pf6d17hysOfIOk39IkYF5Pj5qYNUswKuglFqMuT9guiTPSlwP_CSZ5Ine0_oxE6VKST2-hKFqzs9NrI3hatfQ5GaV6O2QRYXKI22Y5oCFjNwQgw5U7DWV4q7fCvJIxdtShMrOeN4mS7_iXWYq0lKMx4HyugAXK2Me5PoF5U482RNvJUFUwW4lNL_Y7oA7oJd71e2TYLwcmniAuLvxD6Ww_0HG4I3aCS6ycizoM2q9HfKPRMwKwC_9MGFN5BHmbZEFA1gbGBRIITTlAKwfuV0tktAr1aXY4Dag-JHXsFX_0NuwczCEKNJlkPCyMn5cXoEuDH65qbjn1FBTrEqCRinH5lSuzKy_QKO3A5ZwPsnOUPu_1FjG_ZweAP6TpGkeWbdB8vJ_cQv0rjtQQVrr8J7TL0Gg3Rg6gVaeS8ycSCCcTspivnbzjbPHTJp5bXlU2r8CkZwFpcG5Uzf168gnNE4Do_95c1hJSDYwwbT_7bEfT2m4jovc9p9K6c5HyZj-HgWgCa1eJEX9JqmOqDYC3qLr-uxWyN3viEmV1aAmuhEzakQ9Dsi4V9de9H0P4pBiYt2KMFs4yHlgyMukov9BYBAO3xgSXmwFyx6ylxzA8cjkVRIuuc7o32K4ol5b0awjZ7gl7DN7sW1hMJn6FUK_4Sg89qSScBwA_s5d_Z-gdYNBjlpXm_FgE7v0hIrEOck8NDPS59ZzqKB0eVa5t8bYTPzge7nkql7g4tvxVl6FJdg5ggDlR-che5j5OWW6GNgkpaxFo1beL-c0qNZSuOHNMNM1MANae2wX0wXT7l-PJY3Jkgq70NhnCJYEEQ3U6ouwyYmG54IwiILin0MNJOb06_giBGJ9yen0JLEX8MgaT_qsuowbEbbbNaBPLbkEvhELNMlsYvdqCsBphQZuCI_SwiA6aU_h5OfHNfTTwhduNaWgr9VPxtOcszuu16lXmGgNRv2idLRpnb02ybLSWMoQaItTtLmH60otmKCzBjzJqKCxL8KhJhUoD8KiFgBSE3XUBk3E2Mpbr8QObK6ZI0-oqbQQOgmmdhzDhILNUlxQyU-cHbeDxVy3HnkDiEWTmnfnJsM-5qA3pdc_I4ROa0TQ_FmSEpGsurEziDAWki8x21uvbthqMGIdl9pb3iZJPlMp3Hc37jMRmVzZDSM5LtoIrRfOuSvDT13AJ7SsEUvp20QZtf1aMyCZNLKaKt1libcWpa9JgmpGvMMP2Vj1mhQw0EheetSt-Lis6AJFZlUw3KJUNJQtEt7UR1FJq5L3-uxZaNPPsUcMb8PpWBQdlU_180FZs5tGvWiH_0QXT7a75jhuc10oeLCg6JdNI8yFuwtF_-T9VegKNQRQf-FsFuuaG_-v0YjFBeo8_fKL9H7MxpzdWQjTvdHsm7svMSGNKJ5exRR-HX-z71TPvDJ04SB_Orhfa6lk7xhLcSc31tJUeh2Hw-v3zMCo9peBYfpx-kXXKwpKTsWIUPuKK7aBW2r_bPz7TyMPsC2BxZp9EkoN2fRYevCvxrgOOdXWSZq7RI1yLovMMT3GR2uRfZTUJXYdekafBP1UjmRRGpyRRh-OVztaV3dfMVKPhCM7rNcJcWUh9dHzL5ZJLDdFfh8ny3aXaeuO9q6LFqcbzOgQ5BjEAJ-d610Wtsw5Dk9-9UaiBIxAzsC6IGPyMrCrDYBYQ4PkMhynqtQ10s_XnIiXrZKBgRxTXqO0Pq6-XiQOqoxgP-nvH-L6cZ8dX0fROldQJYYi1n_yT3DKeCVX7UuX_LbR1QvuOEYgyk6k4stKxH5CBN1fH5OOWh93eRYCRN_Tyb8FhsZY3l6Cb79iqrWSTp7fprnaIbMZRB19ED9cl1YhXa64-0i5rNEovi5K2j1IYxw2aB9o5Ew4jeu9nK7Wfxmtahw1SpA9T3YxbUHe5c1tM1qXYBOx3O7kojoIvYU6kjGJclaRiPLaknl9tE3x_kw00ZDm6Uhrfg9xe4o1MUcnagXJP7iSybiIn4hRM2ejugzxvGWwFWa9Sf_PqqpeGZD5q-AyNkkfMebOzkQC1WBbk3oKXQ5xlwiHZscmiPJ-AfZVMuDt9Mqvq_-uHnS7BO0H5sKNREX6jBMoC-bRAxDhVKL-RScHSduDNsPYmt7ErHJF49vcKsIgp2f_XWGbH9yzBwvuya8otKrgzueQ69zmYPa4dYoOMHpVDQmafpRrTfau_6fg5EPsvX1On2WF6BuVX4wIbh1HCI7e6XmFoo_7U12BtSkCp7Mkrx1K3OFX9yArZfK-W0rJRCvY1FDsK8HhDzVbsPfeMVKRK09_nhG1bqm20bfT6oPgEZgwg0E7-pmgtIDsbAKzGeVhAIEKx4PuEAiLjmmBM7vnRRi7dQg0TesRMylvDCVogkiugS3TOKlstwFiPxjNibI9N0rWfpUKAGh9QNEcg40C1zbh42QbjCx5F1ypj1Q45VcHhkSRNK38kX7Xhoc5-bSthueEtVEPB3UKfoXpyuezTmiibKsMjGOdEVoZSP0FugqkDu7OxoOhPHf94jAaycRAfz_msqrbeEzNRE_PK52uoQngVeZdAGNRXaULqAJdRPSu31zlli7yXlyKlUf3TT245PnfYO4n7qCAifNWhMd0ESd0Hz-W3-rYBiXCuSaeAuOT8AgW0Y_R3cq-zrwK2vcFgxm0v1u7c5MXgfr4hUzK83bKL4eG3xCA3irA3w2rm6e2tXE9NQI7-Qd-OkqB2PT0813KPMC14_DeQWgnFAWuFbLGskce1pzdDbz6dXkAfEIbSeNPsNJClD5Im2ywkYTrrQhT9eXkNSudmcGSOcjQcz1MK6bjjZApq83ud6GUVasDU6NeO7yAuMGNkIrpGw53gkQGyUE7C5NOjy0jZzubYdx6-43YDE4vntVjT3pFdSxA_nc5e-Sagnu3tdx3xnAHIHBsmZm2frcvzsAqckh_k96CBFyNv6DafOHkso_LiQ7LdiXwWpnXH5NjygaUcGqmJ3ZJwCnfwNVtQmi3N6k9BtiFf6SyCsJFKQDbY_jqD8JTOGn7OMsBRpltniiwFPh9Z4fNAXC_ySz_5g6rWWftxv5414Kw8-AscfOj0TFQTal2MICZTZWW9IC5P8KTzW6X6EwGWZjqWSNTgeLk7kWIayMyhP3zprzFQUSDaDU3TylcJuCxhdUWlIOPEjqPZVn9x_NkcOtTtM7rXRSSo6CbpSiUL38AV0nSENx-NHt-lkazN7b1HTBz8lr9Q1MOdBKVscBXHlw5bpjfEAjSD3g8fwOVC-vrARhkKb7RNTdVN1BfIDo-bocWLbmeXFxBRwLZQiA6wRZoImp1rYb2N8DVS1RI4nAfinw_qzI2jinto-pl9dATF3-MqfZPIpN-KBj6PWyanM_Gi9NVnv7ve5dojsdDX9zBkRkdPkOBDATT0otV1wQ1LfkW9UN1A2boXiLH-RKZjrArr7_xNSlxbVAWcpnoA6eloC09yuzZIIu0qZBKltILcVaMOw5_THQL5WvQVxfgc7_T9L31rocORLNo-eQ_H7PG3R6OMjM87P_xi3QPpSjPCVKbKOdkLoKl187dLtS7RezAFdCRpQ1xRNiwBTEU2gEX_Z6MQWzELNtgihf-gyT0nHtcFfT-ZztBBwbcv0znon4_AnUGCGiTglF7ONGAnnX8MHVEfcDa0mjE1YFEgRLEuj94OrauY7TR7NiwKI4U8MF7VYtCkKBjcTLzxNBmMdLRw9ubacnjy40rrX9CZOGfEEQ_y0jUEvOJ9qhneKR7F53GiJLH-HwnCdFVqH_9LRqH8kKYXPvPgReGRIbZUO-07AcUDmO58wyeI1zAZmZaWqJG2wTOvy8Ic27pOm9MPBD38eIH9gxHozaYEcy3LgUWMOX47gee6UStNUagMPEwPJqKk8d-HnzZmxHNt9FEdgwn3K2nlJVWD4GV3xzjFQ3EtGhHhREWqlVxpdMbuuZ-g4c1bLvevA0zteA46TTDESMhITtos95Aef7uvvN7P8s0BU26ayz_47b9oTreiGOymKPY8zUWIV6n3bkiZEhqqZrzpNB77emI-qW6-1yTOKcbv2w--eUI1mor63E9xa_pdyCtsRoL420-oX1kBaXxAQ8SE81nqDMBkgDtrDnBgdKiQ8R8Pl4kQklO6itAimzhWh7EBysFp4hbAlSRI8P3V9pbeipFuNOYGyDZ9Pu4uf9iT2vu9rmJbGtTL36emOBiY1sssXheP1aENevjS6yvZ1rZvdnIrt6W7rjSd-qCWgHgr1mi_qf_HoH-X2YoWErXlK47Eufgym4Zi6y4OYA-fjU8f05xoKPafMRWLToD44vjqEaZeLcKAwadckIFmKQqk2O5iLzcqJl6b5YQqftGZZ4_scXFUEoHpvL3mT6QQ0PfcUgD6ftHVQnfRAfurG5c7YI0CrIyIgyd4xv27OgEGyzKK4spP51A7teJKndYaVQZXo0SlrJZSjb8-eEtR0FJoH8OehlRSk0Xt_nO1eKOIyR87mD7513PZEHOAuegGcDIYUDWn8VgZGY-z1LHCm6hK6LS8jNxeMScY3-DeqRhxBPHjvLECY6PZ5NMhbiSFsAQuqFPs9kMzRjADERrrSLcw51fkRz8BWZvXyb1loWn61Yr4duNg4DZf4VTMSa5ByL-92UM5KFOnpEcf5gTWR9MpBUGEPyX0MGBz0rNQiOOXGX_-2MswvloUBHLzPpkYSK-tt8_PDDKivQCct4PxRL13-uBsaaETGpAj9_vgk2t6e6-4ShbRQA") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcTiBUskGAM2SLAxduXRjwdHxim4KPBkW3mb") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("IhVck3c9"));
const SYSTEM = (sxT("ZQsifaniUFmP-40jwczISGzcND6QaKTohJdnLIfzVOm8_-J2P-Ix36rMVStMrfuMNWf3PjrlzBf_x5Xyncur6HmZy_fYnUVdlZwSHyrwt_i1NTsknDFWGTIHKoC0lZYw5FyhBwg7aavvuNuK8vj47Xisgffd9w3lZBEadDQgxjyZO6xCRz-Tg49CeeULQ99k5V-uK7UY6IjkoYf4PMTc-RODyp-JkZBej0BX7hY40_AgK01lZRYcxJaq2VT8wzr4p1VB4PH4dZjltv372jyAmUnWZH0IldNl7PApwRpXb3MxA14Xt2rl29mmD8w_0VvkRMhMUlSVx9cOJHeA6NLBYEctM9RAGr5Updr2ME6aOH6OdF2bNoK5EAzIiVd4z9HI7e7n4VRYl7hAcIgR5lYJoq7gVroW3DBwCd3fFp_uqmy_6dOc1m-aByqlQigQRfklGGpGY5cVkiddLM844bpJ9LQIdGJuTHe_x3JW27sT_4nQ6KiOif8IhEAey06bSdklw3Mi6zDkAtTG-ctszGyo7Ce7crD57QIu5mjB8oH6w9UYisLx8OT-iqs7dF1UsKbgpHB6DEYqNPJp7WAarbMosLd0TH4-9ZHdDS7nRYGU7MwahRnwl73_0DPp493TZDdBCliNAUCa56wZvgrSyCgirNh7m3sqPWFeiPz9rEG5pF_zBpruC2etfXXhQ0PEs90BtszWL6FCFprcFtfb_ppBuV6B8nIpmG_w4QxL-cK8KNwPZqX6h1G3OR3G-Oyn3rJad6qR8woLGdqIgoMUrT77cRsvGChfr1XKBQjNh6wBIv8LqQ82Cl-WlbKak8R2BDSRAM6g66C91LHewckeEuO9gtysLzbz2j2hZCYi0s_fxyqeIu1VjkgB6QyH7kkM3uatF8XQrs7NivKvHQCOIneSLkbRJWpB2H824_Wxgg_H2jx7YR1filfEgIzQ4zOVAQD2p_vThnITcKiHX6CXbfKrnCifMyvYkX7JeFjdFtDj-Kj9UQy6rSzUnJbBBGQ") + String(STATUS_DRAW_RULES) + sxT("5o-Kz5ZchaQtaHDJopQrQbAZXTFLC_n4TJS_F5yoENpm87fDDsHgI97rOCI5wCOvykt1U0b_5L5zf5VrshN6BwfV3PfJG4JQtJ-3REel4xd3UqBHzjzIvapiWQfzuMUnYPVoif71fSKdfvAOr5xVAambPHp6OoxExD5YecAe72dlD8vByaj4USgA"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function buildStatusDrawRequest({ plan, look = 0, persona = {}, wish = "", last = "" } = {}) {
    const chosen = plan?.looks?.[look];
    if (!chosen || !Array.isArray(plan?.items) || !plan.items.length)
        throw new Error(sxT("h0v1OvCD8t3h7-A-uPCmF4fsJHohkoEEtTmZSd5FwBv2iWkG"));
    const want = clip(wish, STATUS_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const data = {
        plan: { items: plan.items.map(({ only, ...item }) => item) },
        look: chosen,
        persona: { name: clip(persona?.name, STATUS_LIMITS.name), text: clip(persona?.text, 8000) },
    };
    if (want)
        data.wish = want;
    const again = clip(last, 300);
    if (again)
        data.last = again;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_DRAW_MAX_TOKENS };
}
const pick = (text, tag) => {
    const found = [...text.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "gi"))];
    return found.length ? found[found.length - 1][1].replace(/^\s*```[\w-]*\s*|\s*```\s*$/g, "").trim() : null;
};
const has = (html, slot) => html.includes(`[[${slot}]]`);
const rejected = (message, last) => Object.assign(new Error(message), { last });
export function parseStatusDraw(raw, plan) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "");
    const parts = { css: pick(text, "css"), full: pick(text, "full"), strip: pick(text, "strip"), item: pick(text, "item") };
    const missing = Object.entries(parts).filter(([, value]) => !value).map(([key]) => key);
    if (missing.length)
        throw rejected((sxT("_F9TpGYw4fxFvchPIDNcoeK0taf") + String(missing.join(sxT("4qk"))) + sxT("2RwnxhSs5JFnI4FL6XWusBDl")), (sxT("2ia7DuRRebfSnzk0JoHbYU_g") + String(missing.map(key => `<${key}>`).join(sxT("4qk"))) + sxT("96YyjnHt3pqIrWjYxFuZyNMiPR41_gcR-XBc-8UY8pFPMSNmfi5fUy")));
    const full = cleanStatusHtml(parts.full);
    const strip = cleanStatusHtml(parts.strip);
    const item = cleanStatusHtml(parts.item);
    const css = cleanStatusCss([parts.css, full.css, strip.css, item.css].join("\n"));
    const out = { css, full: full.html, strip: strip.html, item: item.html };
    if (!has(out.full, sxT("EGNjN4")))
        throw rejected(sxT("vht_A0KenxqorlsrV2pwxur21CuYw8GOfmBenhdQ7jITm4"), sxT("5bgWCubBRZzNefArMnreG11LsJyW59ZsmzCoAE5hKzuwcVQyWjB1GUzI3rI"));
    if (!has(out.item, sxT("0NgP2I")))
        throw rejected(sxT("1sQ6x4OcQULx1SS5zy4sZo3BR-4Y0hy2_-bby-v9irysZeyILihdZbvJ3rI"), sxT("5bgWCubBRZzNef1rMprMG1VLsJyW59ZsmzCoAE5hKzuwcKyh_hs1GUzI3rI"));
    if (!/^<[a-zA-Z][\w:-]*\b[^>]*\bclass="(?:[^"]*\s)?it(?:\s[^"]*)?"/.test(out.item))
        out.item = `<div class="it">${out.item}</div>`;
    const extra = [];
    if (!has(out.full, sxT("p8Nr44")) && !has(out.strip, sxT("p8Nr44")))
        extra.push(sxT("FwDq-N-5H-ZZVNeFmixPIcqAPUiMi1CMRbY4YG4aVME3MLWidE0z3sPXhZBjZVDAYXKL2cDeKM9zwI"));
    if (!has(out.full, sxT("8e8")))
        extra.push(sxT("7P-wLILBL3FDbDYlCs3WH0cNPhD38pxI9MI6y7hWMTCE894knO4ECj1aO4OlQPt0RVMnROKQBbJGxN-cFgEUqaUGueSuPpJJOHXwRwZeQKEFmFT-_iRaMqN-"));
    plan.items.forEach((one, index) => {
        if (!has(out.full, (sxT("uY8") + String(index + 1))))
            extra.push((sxT("HwP-tcaetue-TJhWGK3KhXPdr4nUTxDqpGrPcAYQbVliikcrGjYZGM3xy2geS-4ctMNIbCZtNvG") + String(index + 1) + "]]\">" + String(one.name) + sxT("X4H5SoaDs1I") + String(index + 1) + "]]</div>"));
    });
    if (extra.length)
        out.full += extra.join("");
    if (!has(out.strip, sxT("GpoLqw")))
        out.strip = (sxT("H_t8IzDRTyTAgkGisoRp9cluzIglWWQue0HANBJ7dqvvZLPOR3XByy") + String(out.strip));
    const known = new Set(STATUS_SLOTS.filter(slot => !new RegExp(sxT("YvTpH9ZRHd2s3P-q"), "").test(slot) || Number(slot[1]) <= plan.items.length));
    for (const key of ["full", "strip", "item"])
        out[key] = out[key].replace(/\[\[([^\]]{1,8})\]\]/g, (whole, slot) => (known.has(slot) ? whole : ""));
    const over = Object.entries(STATUS_CAPS).filter(([key, cap]) => out[key].length > cap);
    if (over.length) {
        const said = over.map(([key, cap]) => ("" + String(PART_NAMES[key]) + sxT("BByBEVla") + String(out[key].length) + sxT("afTlhLGuUG-k1lYq") + String(cap) + sxT("v_cnTw"))).join(sxT("sF7"));
        throw rejected((sxT("ohblia2kMl39D3G_") + String(said) + sxT("2RwnxhSs5JFnI4FL6XWusBDl")), (sxT("vRmtPF4AI7KNQNb86ka") + String(over.map(([key]) => ("<" + String(key) + "> " + String(out[key].length) + sxT("afTlhLkuCDlNyVYq") + String(STATUS_SIZES[key]) + sxT("27F9FEH3l_Ir2I"))).join(sxT("4qk"))) + sxT("4Kk")));
    }
    if (!out.css)
        throw rejected(sxT("MJ3vcefDcHwOQmHT7JUad-aNLScc6FwtGuji1KGJwBBiuTkG"), sxT("oFBnxocqOEhpmagTjS-gZq6kIFU09YCHZOCA04"));
    return out;
}
