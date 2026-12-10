import { sxT } from "../../../textTable.js?v=0.19.1";
const VILLAINESS_MODE_PROFILES = Object.freeze({
    light: Object.freeze({
        label: sxT("isI8X4"),
        directionRule: sxT("8jSiU_eNmJ3lRZVQlcQSpRk44eaiPoFBSTCLo_J4UvqLyygacGrqH-QuEXRBfoMFb0TQRSMTmekKCI"),
        amplitude: sxT("4sjUNYQ5hrnz9ZljZ0-JEieVF-ufeBSmGuoeezKDsZgkhjoBO0xn4I-wOSCVio49SOvLFZ7eFoQYEW2B6tKQcO-ODcwlmAAq1VSotpY2ksP_N95JVQ89bOyjU0Q")
    }),
    standard: Object.freeze({
        label: sxT("rQEk4y"),
        directionRule: sxT("DHKcG-tVWY7HKH9U5NnSgi7uf6RP8GQcM5mu4DJW7rA5aY5LcQkJWxmLo4noPa2V9M2YraRnOaTIvD-7"),
        amplitude: sxT("b8b4af2-Yy5l1Yg5FfhprT47APAX3jqpsfChuF4bJwqdn0_Ls87an-LTaSW91cotJ4GmxN-CBz13BtajhUl_Llintm-By1Zc")
    }),
    strong: Object.freeze({
        label: sxT("NhRDQI"),
        directionRule: sxT("DHylfJtWWY7HKI4_eN_gw74p5zdBHrQHkdMANL_FECZ_kxMSGpURMVZzB5ppqKd28Cadp43fkacQ7L-7"),
        amplitude: sxT("hq0E2FlHAw_pqBoJS4_oz3LmldnxY6BKBNNOMfifnZcm4rt0k9kfrv02JDQcO972BO__uI7P3p4k40s4wW2RoKcdvwg7Ym7TabmV2D_T9m-2GoHmyXkaVWSc")
    })
});
const VILLAINESS_SHARED_RULES = (sxT("-34w3Y9ndjW8RYE-3VwNWa07Fr47Ry58nboKAs6SuhdwBJ6yN_XO_qZEbWLnWDjYVBjmluyR-IsZ7z7u1mTEn8vLcA1IT-wiJx5m5FXL7cRB68IAaLc9lJCHorB4Kek4lGbqI4QKlbh2p9EnJ0ty57w8o3V1TS7GjtsGviWVHbOvREhqDaxqmjsLAQYHM_QjvrsjBBNfvXv5z7nfNg9foQmD-e1zatPWFbgxOZsA2R-c_5FWyw9o4COtvGCrArBRuPKEvxYfhLI7twI2oAI2LzJJnmkLwX3cwkKVNvaj9y8CE9OLqj0r22WPE95bKThqlUIxnEnIEnhQ5kyAqX-GCXySe84ueaDUIGu7MHeJ_W78SE8Ar49lCk8iV9JdPWsR8q3QI2fjG-nnInrv1oBF9OVj_q0W7ZyLUWfpNi5LWPLqocF3oeSsHQKgSkvv2VXyV_5V_oeGDfjQwh5WTmg1siogUTwWkxszA0m2ziEyweyoH-uyaAFni8ygscBL5yfC7kJqSAl6nUL4Hds3V91PSEn0WJdBbiP8ztSmK6aoAZOQOClRN9Qwuqf3UnWyuqO5Mmuc_5KRNlTd6mjoJgNwg0OZGK2lPlDmjzqfVbKwAodfwB8ImyiONNI5n5dy_fJw-zgPbVtBnP8stYLAD59ZgGI9UHZtCJ4JQnw94RcNPLHIHF9m32wdKwasGOXbvRL7w2fNtJmEtd12ZmlHXwYdrsHxT9mh_sl7FXymOyNxfiaHLrTVKyS9ROA13lBsEoWzfZ0HtSnGF5ec38c_sWgfag4CxCh5pMGALSuyDGhel6bAxCJ-KxCs1iRhsRxPkWZ0tVo5zTZBLw2pHvNmYC-odbmKviLGNX3N0xPXjZQ1z6QHjCdgU-x-HD2bc_JcwhPavFSdZLkMUoIRmVCrXCiINL6s9YN4NpzUSXqbQLykJ8Ug_EnRxnexeldgaIxhzJPFPqVAOd0aWAQ-m1gQ7drKX2pPBBc36LSEr0a_hl8XaK52DD5rCiNlbLCM8KGYLtgA0NzXGrzjFb4zNl84dC4uG-pAXscG1mZqlDT_WITxGAjkHqa8gMUMqrX3MHin5LwddzWAZr8oy4la5mOH8L81iaxdZnGcnc4JV1GR8XEOJIUjmIQ6JIinKb09DONHz8tVGSkNTMhAmeJLQox7oz4CH6vAFIWsu8UBgszCXr0ftV60GynMnFESg_WSoRZksnimn6etFjzXytwCzCGrzmuOUkCZdTZDD6mL_kxPLpHo99PEcGWFtmqeZQmoj50wT_daSLeUMhEOTeQzmZ7m4vN8idRMYY0977T0-iOkUTsdUb2vqR9yWf03zji4pVwRjEy0MaP4EGKe62nb50ZlWwoY48f8KfeHS3AbPm68b93nf7r-MMw0aw4-ihu01RAh-dzwl_uZpdtW65oqAXBuw4sMLerqD048P3bvgK-q1HcAYtW0P8pv_MbiioPLL1eDmSGA2O2Wigxbs7LNMgSAgxnegaSyWRxYtV8cLTDoChI2cJI_6Yc_2wt2t3RYwV3U4xU8mrXLBmnf9x9g8-GW3W4_wwLIoipwm3yvZtmZ91SkeI14gXjO1tX5GeGLLjnmUAPdgS_dkw85_fW_4i_2zQgJrT76Dvp47zpm6xPahBEwwVDOOyM6_AXEuAupwScXPLybl-wMc4-DHwyRUdLGJp63FIOc1XgqUjWPIqvCRey6YhzqVs_1UNBV5n0W0Ka5deBb1C1tGaj4P5mROcMPApmcEqXBsnLzLQiyr8tcklyBwabsF6vm4zaifxmmzP8lMqwAMm5NU1yJ_V6aubuq_AFwaNavYaN3tT-64uNOM3IC-HByD1XxnzZjx58nYBcFE9sqAKI9_31xROCBYN7mnznYo1vubikgPrCoHp7LDsKFiLHa6yewZ1gwuY-vL6Yc008PQPtSnoHjjvwF0SKCdCCZj5qbOygIcha3a0xUa46kdR8shM7wpMpuv0bpT44AXaDEyLApJZzce4GfO-o-XKLJ8Txt0n44nMeBHuYNQqV8P6t3GtMwWurZ6T_OBzgo0wc3whksurQ6B_TNbQwcovMTlHCzxnlQx2vNB8Z5KJqvPXo0vOtat9KGgXkScQvrz1SMSh5V5BjLNvUqIuF_lrs9XR98D3AHmvX473qwSBVXyvfS7gj-2S5y-JHlLut3JLHFSgLIcpLjW92CL_-6PIGW3PVdvQeoySZFuzmQkqHIBzkoUqkv27pgrFi7KIXHVwignF7nZOSGHXmTWdW2CLOwIrRn9ytWoiR5iIOQxC8ULoWBKX5_56Mr-bJj5gcojfFz7Kw1gzX4c4ifiLH09lCaXRcRG0nfzPIcqbbspwZ9Uh3nOXYf2Bs3GiBZLxZD4ZJVanQrGoIEeMrGjMwtS9RaGi2k3Gqtobk4RP7J_iTzi2KCcvSiwWAXi1D29RR72_rBEpvcVpG0iuV_LffGqC2F-GAgc-hGpj23nJpd1CKk4VXzfiIPTLydpva9hWzEen0VmtZ6Km-Jd_sea2DQxOsq9ure_acMdu-FXem"));
export function buildVillainessPrompt(mode = "off") {
    const normalizedMode = String(mode ?? "").trim();
    const profile = Object.prototype.hasOwnProperty.call(VILLAINESS_MODE_PROFILES, normalizedMode)
        ? VILLAINESS_MODE_PROFILES[normalizedMode]
        : null;
    if (!profile)
        return "";
    return (sxT("Ib2KgEDIxh46Cv8292qab8pT_VhJVPk5ohCKg33a8MCBG9mwrbG7Lja-nwc3iWFw3JdbZ6htzU6DH-3fFoGmmswOh64GQWP1F0MaHN5RRCYxsCOVmZy1Tax2Tv5IY8lay4n8dAeozyoFVMD8M89ds6FjMWAbMXUZnIrZL44vJImRNZQqCPE7xUmaAHcw2Dp36tcgJMQ6JnPW8hCEQ8TpFEnymOCqB6HO8iN0S19-e9SmZi-IR-A_oHbnyrlMPohUuRcazve0oYArl_aYdYk2zJKr3fvcQR2UHkVjIQ5hzF5Vc8-56CP7bYKLyL_OKptF0yUhR9KSsS00bxzW5eEx5f7MqHgyc4") + String(profile.label) + sxT("HKwrU5-jDpmq8i0mN3MfqxPdrIySJzZ5Ft1KIyXwdSOL7X6UQpKkjVlN3K_BXG09Q110IFI7X7hS9Sz7OGf") + String(VILLAINESS_SHARED_RULES.trim()) + sxT("fYLKqeUSonAK52ef54PDvbOGU30OfenBo5poqbmb") + String(profile.directionRule) + "\n- " + String(profile.amplitude) + sxT("WZofKxTomeONcZqCUSOd_2wtXi7zzXz9qV0aAKAZPgKkf5CQ5zgGATiBINRg76JgLl0pf9NIbvh_Af9PjibliTxAxm8dZ5VcXUvj_SgPfN--kpPCe-AbVae55axyoZHYCS6AN4")).trim();
}
export const PROMPT_PART_VILLAINESS = buildVillainessPrompt("standard");
