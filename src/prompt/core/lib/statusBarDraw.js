import { sxT } from "../../../textTable.js?v=0.21.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.21.0";
import { cleanStatusCss, cleanStatusHtml } from "./statusBarClean.js?v=0.21.0";
import { STATUS_LIMITS } from "./statusBar.js?v=0.21.0";
export const STATUS_DRAW_MAX_TOKENS = 16000;
export const STATUS_SIZES = Object.freeze({ css: 3500, full: 4500, strip: 600, item: 400 });
const SLACK = { css: 1.6, full: 1.6, strip: 2, item: 2 };
export const STATUS_SLOTS = Object.freeze([sxT("p8Nr44"), sxT("EGNjN4"), sxT("p8tNKy"), sxT("0NgP2I"), sxT("GpoLqw"), sxT("FJ99Tw"), sxT("8e8"), sxT("yMbwS9BP"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8"), sxT("Zxbxz-BN"), sxT("ig_AaI"), sxT("hDDbS8eEhv8"), sxT("ig_vaI"), sxT("hDDLS8eEhv8")]);
const SYSTEM = (sxT("qq44BRtbthAaL7I1SFKmbYFnPCiDhS2RGjGbqcF_vfBj0paPWB7dA-UAKwBW2uoCd-PR12mA2-_WST8lJxJP3ZmgDBnHNXUQ01zZpLmh61vqLhIjVQnKXQqzS20p98rtv4-4Dx5ay9O7U5kIKmdemW-3tCjKbSpJUdGYgDnHFBVyV5JNs0OaLQUQ6i2NVcWHhoMbrjYY2FFtUAO3jyDGiShKHuynMVsVltUxZyfSfo_4V05XXh8GZdSNt_dlFIz7GsCbm16gazCFnlNl4OpVc4yJazHGZ0JqHwpbT6rVVPjGverQXB9DwsmOPiy3YLywkS4GEAEK8-X67mLRdGYRKgatDt-DY9VwO33K5XNpzAbCklFbDObH7s1G7KbBYAUHVt9tjKtRUlEpthMzWsx68K7DaI_DUXZMTP_UBgGuBsDwlK6ZAWVpa59xR98aabRF-T9ZBTxkZ8YqhDznYyy9MbIntcx7PkwNSy1CIfkrMB1FMEtBMWkC7Tpvdyz0DePLhc1XboEZ6D0lH9ZSefynTRZJBGQ9bFAthXMOCm7Oaf0g30I_MubMg8-X6UmyQ3WxpJ-f_54DhQO6PpmPTD6QL9-LrRYGG4qGkg6FbpumffL_SR6VKCEunRoLCB0qaNHqn31cGlvjt2UPxz3O0jj1TdBXtsdEhZcC6-eFJFtIhdIV1xV5svDBF_IK5bcOHIVmRBrT6bFjEDt6l9nfJUIZ-wCYyauCEF91XzD5IrNL6jK1QjacOrP3TDGYYRrYwQQdhRHWyo09hciQ5BpWoTxKrWTj0uZx-Ijj2u7zMrvlf6Tw9QJMbO1FkJUmTE1GTwjLZotEqdk-BfEzkqqrPnHPndYq5hxnnuTrdT7FMqKZqlstNjEB5pHrFAwcWmojz6bSh21qow1RtDyr73YOlt5fY9a5z9ca3bQ1Rw7-GlfJj6tFUVw8gNkYrbmYLRUHBuhnzh6hVUBY0GLpAqjiW1FswyAJRPlSU_DB-wnNyHNLv1qMxh3VBNX8RyKqmRAIBjsqWNjW0LWqjKipn1RQAENRtY21GyYzZXnjJWhOHptu-zl32oFC-PT2nfhPxCIMQNOYVhw8g3wZ8Hjhb1JMl-BlqOrgW7AJifgnjUgZMwiigoBpiFaMdNxO3zk4EKYE1ifADb_5OzXPPGk7_ERIhOVnGFM4KMio9fSAyEwfuMVfhEWYYvnlzgVOAqiiaC_E7Y6Sro7V-Hwxes75oBD7ySGqXidiQFcv1ph_8nSsEGruTJZ_6bVM9XB8oGbhx98bElC1p_uGdmrAjGn9uPFLkPr1rFcL0EU160sRPzdz85thgCqD51nWQyrq7uWkCb64249wuIG-OdJpdRpmE24AVXHvwb3Sg4GCdB3Yq_erQCCGyeIvzr5xkwN9vG25SOcIuquEpWctItsRy-f58X0q-Euku2T7j95mfjMP1gdEB0osJANJud0_KxSkg_Zz2iGtUQ2l1Uz5FhK_-h4rhq-1vSXNs40hDaLj1JL6VgQFHrgQ9w97QMX6yJDBsfWLhSRr5TSmUZqmwmV_WUUYe8sEN7MsVUDq3ggOY_H-zMU8I0WnYo-I4sPjvRJjK2wnSsUckuPz-4Jau9g4KkKnELZp3EZlCk0tu244sQJcB7xKwKwu_lOzZXb0JHRTkvlphVl908sfSaks-RYhnwSJFyxABjmMCNvkKFEUZFyMSRq_H89zysERcnn7886Wj4I9hwhfOTtv_Ad092594n9bv1fLwu3NTIZCoYukmectSVVNbyMYo4D5r5UMdQIjDHK2fK29bKqGV-qTsutpUTblfK4N1E_XtcDG4TNVtRZ5eeJAM2ItELrH7WmUYMTSLqWBcLaIZxRet64k9_FeIoUfVzDehrrNSwOSfu7m_XNK0wBhvjoWRPWlCvufSQ-h5uvJamxe109YklQv8bIO-bxqLTKactoykMLSMQTPrVPMcGOnXm_1oRbsgRlqK2W7qyY35-wukTS3cOp7BBzNnu2O-ia1QryJFBcwOb1B0l7bRStD3Emhnl2HxupVsh6djXnmH8yk-1nz8FrZM1Ea6MS6dDhncBNtpsUHF9sV3oG-Y972kEpwqnARoOkkxqx5RMaPD_ksiwnSEQv41joPga3_glEWPRQe4zBkIThznfp31krIXVtO9mh5HuQElzoHngc1FnV35dGxMGJTJhkTU-j-w4qtulv5EEKO11hhvTpWZQrBAcnf-5_wlEoYTiakExVsxld-HBBXndUnGsn7bNv11iwLxvyByZBNwdNm0oQnOqQZJBfz0F71xp1CkS-RDwHDZvFC0_k-mm267Iq7uwIeaSZv-o4s4zJrZGYGPtfQjWYgoZmtznlGhxAelU02hJ-gvIzS5XswqB3w3L7ovO4NaWWNr7xNN4s_9HtG5IIpd2JTAUVtOa28BsxjE__OV3Y7hy_LeqItevzXQ1RC-2Ne8YTCnzp2jE80UsLcMSDScaWKyIuOtt3aNt_0VRISYqhvDF4vhrwF9P83RnP_cQ0uq9lSqEXlsAddzUcpgmxdhmCgio2TPQR_n31BdQUPzHXz2WvFWNexxGYps9oEnAZwYFmavGV0ee7Ya0INULDyjoS6Huck2hglteJ7a0OLLsunYUGkII6B5B1EGib4ne_fh9TLO0ljmBKve7FLKcg_PtU7QxdKmrJfshTlFjYOeZfgZ7ohdtvcGjaRzqfVXN1RvGfSQ1qr5gsPLynqQfSbMqimElmJ4faoutSXas3VcmvmOKkpuLSXXVAvjjsZqQ7kAcxBVvjs2gtzTIq76oWk3eB5PXdbae6W0YkaOHnzHx148bfSoRrXFBD7kTZhGuazxk3d-9OZfmQVphDq7lh4aZ-f5i2xz2JF0D6H4oB4tvyJZ4iYE6mgpj0CJLl3IzuDERpUGUQ9GxEac5kOsYnql-x5YQDX2GWwjaPT6MSYihm7I7hjQh1reI3NCIVXQUkQGUoYXASf0UsRfSLlYTMAdr2VWmCB95GVG9mutXGlMDtK5N-hwa8soBFK0tQ0JfLNtWAdVbhMALr3Lour3XUZcoGB7FOEGFkIrjKN8_Hyme6xmlhJQbY0KCiFFwzwEgiN-K-Ml8zmGXTdzeXoxHIUTPUCV-9nthonc6TO4vgcA-OBqITRxzRvLUBdXtJMNgYs2BHhLY6H-iccmNw7BtNs6zeWO8K0Cilug6SEuHK4_judanTa_hE9BhQ_h8xxLH98sqh1s4c7kdBunXfljTDP531yw3FoqnFCyvjH4RLpEzbY1WThKkMDPvyP5TEbpESsawoarptRNvfIedyhFAcjMvL8FK7705QKBh4EvselDux42nfjocEuzhQAE-zd53_IT7lTrFsX0crFbGEEegQr5TbQ0M5_Sy_oqEQXWDnkvXFK-yLilSdAMum3_-H7k82-u3qS6ntWpPQs5ol2x2wRkLvSGX4hN7StAYoYFB0AEGNvgLrE-x4ORO6_DyczKojzy1K2xPsNWMldTRO1zRNagu78FohGzNOsZ6QspYTs-FKYlgB9tm5mSNclCQ_CZjxnIVxD3HRo4ky6OAMJzjKGlywoPZL9wYQFdJU4bEmQb9H_Q0Gzg8IAmN3F58JLx5Zs2Zyf0vrSGNrayN3ABh81ERPq_7TApSjUAEeC4dNDHCSP7yOSl0M54YAFe14kOKgyJFQS6DNblYJs7cI_DnVU60P2Qf9rWj98dQjI9Ctv4i-y205QdJZqxba9-hDHLisVLfWjTKuIoD9QHeXr71bj6hQ9I-Akloro_Tq7GGg3KwWIar-TGgg313P8nN2_jzqhYhfdr9UbcoALLLlXQZqp6LjMVDhDRT_xVKK8Y-7jeftn4ZodgOZSCqKT6TxmFM3RKNe7cc1GPRrzE804mNllY0hPY03nfmd6GIhUl63ZF7fah5SmPMCE9diRIUcj4o-IaxBCMm-qLomspLJF8bJXiDZXPws6tmwJGfu0C1aB9VMrzYo1XPEuxFa0kfKUQH_0xypJDgBZzAeXaL7VbnQeFsZaBUMGvy1DdK0tdKM2GnqNB6dBW96M6NwO11hW2J2CrJkxExuH0CDvJ1wQSmu_yv2393Bu0Ijkl8x-p2Hyba0LP7d50-c38JpF2yupk4mGHekQGTxQDrIH09Af0-ks5G5n9q3xJdWM_oVyO7q2TUKncpO9EgQ3hRzde0uoZuxmMEj0xB6gIzZPOtklqfDfKoPdQMMw9qrhHlA1rcfUrH1uiSf_twY21rSrKdA0iMDr4fYSR96RFyktv-Xg8nDTRnP4nzA1_huBUPSLq8Zq-WaUw-dSpDBIWD-ntllcaYEQpE5KK82H0r7UHdcnX2j9ft-m0S1IPiSESwn7TleDrHgpY-4LJzW8LSgKEdTFU9cb_TCM2KcHf0LJ0D7cwh7jc7It1ukvpdC_ZKVLBZmfGkd2u2ZSBoujSAt3ZBHjSO7oQNCUfrxda70qJCr9-gkl6qsB8_QipoOdWoXS1chyY109lnFIIEq26R4rKZ26qF9-giBu_aWguzzHvuazT_XH3kSIZOipwg1gSqkJtQ0cBwZAXrcpWa4ZpuWxm83q4rHFwmimvFNeqYgy5gVoxq6miegz93g1Fs0OFzDn2opWNZxlPTnnwJ8CQFV-pzF0dCC2djnkx8r8I_eCNr2FB0VtH7cqCDT7RIWrVBDDDwqZqwCMRHxB2MYQIZ1JoW0j88bAehxoez1MO95hqA17QrzOd6dgKqxteBqHyZLkPs7ChaJqZ5s9ozySjjyaQ3ZzCIWWsre1uoMsyL41-PzW9CLbdm650_3PLutK_yaDx3qZ6Z8sb8ilF953XkMie4MshrR53gdxc48xOcJfMLifu_e3Glwpcvo2wALVCj7PGv965WmAW7YB1nSeDSw7VlRcY0tMpcxuCVgMwYPIfCBzbHmG1aoaGABJRKcqKKngAUXRg9QmktrhYhvhC25YETmWdFka_T-XGqu3gvaCuFmtAMu5NW74XMl2T3xgPSWKOURMl9nKHXt4JoaxXQByRIWPR5C1b9v3eOvLPrKf1QCkbGVD13keai4BxCUNjFAn2c_bTWmi7LmXg3xko32_Ky4pMw1UWQKFTybAg2opVRicsF_iS6_8m8Kbr8T5ZfptotyNspjO9NAGoDyFNOYAIoa-fZAMkZAC2cNYMQ0FqMNx86wQM6ZBlKT3vwtRNWXWzflM5KD6Z3xjW0SDaVv5lN57DU4_EHRUv8QKW3WrgPQAPHNpJODWnV2AidtgsYPzqpEuMBoO8WaGnHa19F4saBXr0upXK8zKCJ1wv-BpPzK4lU50A0Jpljz8DnRRrZBFu5PALgIzXOxqAFxYkH5U1Ex6GS5pTzqKuT_Y5v3MhXvXbHdPsA8MnQcZgnzfSJOgqgP-Z6YUvKsxY9IP4h_KsMYd3soSX7BL4YcHuRboizvserKrf-IEmjCXhCYrMXzonlAJT0zAIHoED8E0HHHNsks-sF3d9lsfTW095jumkh7zQyZRGFLZCb3kB7ESDsiF1imqTvcN3POfSNHJVKz-OhdH6mfZWbuIVN2kjndduCmS588CuuxfAyFUjYKcEkDgcSPJdSrAl6MuVCdTC2yeTy3gRqEgqcz0AZYcAjuZf3PvThgND1QYdSJDmme4RgisOdJqK4KgL_W7dWsb1H819KRKBSHxbx_sF8CL_YXvK_hWOFI3jP26X6b9ZzTBC6V5DQ6zY4sOoItQL43RBMOzPWpePKL_gS3ztGOzqeZ3w5KZiKC0blnkCEEd3cvKWOrw0kNN9csMTX-33ItkpZzSEX1zZnJfVnmWgtqxvh8y3P9cIV0emFgQxD2SgN8haaMlyqlZktjMm3Q57xg5YuZVYg6gX4cJWrvoM474hbATvA21NBFHVPxBShxHcjxzaUDu8d1uABkwfokseTOqP1TumuwjofAi_dL9erO5XMX2P9hl9cvKMhJCzRT1CGFTOQ_omCHaDLy65gkzpX7w7AauFbRI01FHGXjDZ_FXndt2ZIMWZDxJtEI8g6tQuFv_MDSYxiv_sP_d7DU-X_TzcDA6mX1bgPR7HlhTpRHhngOkCZPGcpCWYBjyF1fcUi9UzZMKc7AZo_SZl0CABD2aesGpdBUniuj28nQTGsx_OqtOybmuT--eA55ZrGgu1vDotBkVEuzqapxvpnXhrVTNKIFSeNfyxkWqS9JOwg-lyMGORnGOJFSg-vY_4RyKCl1mPwC80q8nNTMA4H9RLafRw2cBq8Gu56lF_fvVKAnLBWmVlMctZWK0fsmWaZfkF0lATt2mG_QZs33fDLYunqiYyK4FGzoIUgLuDTVcitioJISmEAS_1YpL0f1nikI-mIngk3vdoEk0_8ICNWJz3opWZ4sqTaCN7kjryE6y_JVGJzqxoPeiwx29FzSUvlp8Nm_HqZuR6yM-RoYvR86-vfoxl_cjtjr03_6jqDimXe9S2_5lCY4Iv4YvAfITg1oQA9Sbs3DxDTlfWgIwigzvgFW6HtDUiI") + String(STATUS_SIZES.css) + sxT("8tVcciEQLEiMmb5T2N-kZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.full) + sxT("0HlflcTiBUskGAM2SLAxduXRjwdHxim4KPBkW3mb") + String(STATUS_SIZES.strip) + sxT("8tVcciEQLEifmbZTyi-pZq6kIFU7d7MCHdkFe4") + String(STATUS_SIZES.item) + sxT("WcEDWtO3uXkGD1UGaNgmTTRLfuyhazH8Kwhyl_FoQeZCUG64FWthxNtt9EP6bBJTXS14KmArEHsV7N8OJAoPZT9WsGJe3csu_SQp1EF3Hg56NQMiqH-slSJ1Rd_kPkFB-6jlyXhVZljdfGMZ1bW8NPcbleEBSLmBeFGamxUJhkMe8v5ThqCw_iZBSp2NT97t"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function buildStatusDrawRequest({ plan, look = 0, persona = {}, wish = "" } = {}) {
    const chosen = plan?.looks?.[look];
    if (!chosen || !Array.isArray(plan?.items) || !plan.items.length)
        throw new Error(sxT("h0v1OvCD8t3h7-A-uPCmF4fsJHohkoEEtTmZSd5FwBv2iWkG"));
    const want = clip(wish, STATUS_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const data = {
        plan: { items: plan.items.map(({ only, ...item }) => item), looks: plan.looks },
        look: chosen,
        persona: { name: clip(persona?.name, STATUS_LIMITS.name), text: clip(persona?.text, 8000) },
    };
    if (want)
        data.wish = want;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_DRAW_MAX_TOKENS };
}
const pick = (text, tag) => {
    const found = [...text.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)<\\/${tag}>`, "gi"))];
    return found.length ? found[found.length - 1][1].replace(/^\s*```[\w-]*\s*|\s*```\s*$/g, "").trim() : null;
};
const has = (html, slot) => html.includes(`[[${slot}]]`);
export function parseStatusDraw(raw, plan) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "");
    const parts = { css: pick(text, "css"), full: pick(text, "full"), strip: pick(text, "strip"), item: pick(text, "item") };
    const missing = Object.entries(parts).filter(([, value]) => !value).map(([key]) => key);
    if (missing.length)
        throw new Error((sxT("_F9TpGYw4fxFvchPIDNcoeK0taf") + String(missing.join(sxT("4qk"))) + sxT("2RwnxhSs5JFnI4FL6XWusBDl")));
    const full = cleanStatusHtml(parts.full);
    const strip = cleanStatusHtml(parts.strip);
    const item = cleanStatusHtml(parts.item);
    const css = cleanStatusCss([parts.css, full.css, strip.css, item.css].join("\n"));
    const out = { css, full: full.html, strip: strip.html, item: item.html };
    if (!has(out.full, sxT("EGNjN4")))
        throw new Error(sxT("vht_A0KenxqorlsrV2pwxur21CuYw8GOfmBenhdQ7jITm4"));
    if (!has(out.item, sxT("0NgP2I")))
        throw new Error(sxT("1sQ6x4OcQULx1SS5zy4sZo3BR-4Y0hy2_-bby-v9irysZeyILihdZbvJ3rI"));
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
    for (const [key, size] of Object.entries(STATUS_SIZES)) {
        if (out[key].length > size * SLACK[key])
            throw new Error(sxT("etuUVkckrJbgmhM37Y09TQ9Uqq7TjOpz0nalGjMbUDim8I_c6ogfUy"));
    }
    if (!out.css)
        throw new Error(sxT("MJ3vcefDcHwOQmHT7JUad-aNLScc6FwtGuji1KGJwBBiuTkG"));
    return out;
}
