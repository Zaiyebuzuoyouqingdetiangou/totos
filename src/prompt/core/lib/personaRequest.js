import { sxT } from "../../../textTable.js?v=0.10.0";
import { buildSystemPrompt } from "../prompt.js?v=0.10.0";
import { isPromptExtractionAttempt, cleanGeneratedContent } from "./sanitize.js?v=0.10.0";
import { normalizeGenderMode, applyGender, buildGenderPrompt, genderUserLine } from "./gender.js?v=0.10.0";
import { normalizeSpecialWorld, buildSpecialWorldPrompt, specialWorldUserLine } from "./worldview.js?v=0.10.0";
import "../public/char-reference.js?v=0.10.0";
import "../public/relationship-context.js?v=0.10.0";
const { normalizeRelationshipContext, buildRelationshipPrompts } = globalThis.SuxiangRelationships;
const { normalizeReferences, buildReferencePrompts } = globalThis.SuxiangReferences;
export const MAX_INPUT_CHARS = 12000;
export const CONTINUE_CONTEXT_CHARS = 36000;
export function getMaxOutputTokens(outputLengthMode = "medium") {
    if (outputLengthMode === "short")
        return 8000;
    if (outputLengthMode === "long")
        return 32000;
    return 14000;
}
export function getModeLabels({ healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium" }) {
    const healthModeLabel = healthMode === "tragic" ? sxT("FWyoNIvi19XHz5dg8Wa") : sxT("lwBcNkaCX8Aiz5dg8Wa");
    const traumaModeLabel = traumaMode === "on" && healthMode === "tragic"
        ? sxT("sfOHiE_JbkyELVcZ3nvuCfPhOGq5O2BFNAI") : sxT("x6BgCG-TcQxRgIHTWSdmZtC75NiVIyI9j_elUy");
    const momaModeLabel = momaMode === "on"
        ? sxT("OYsEcB89YJ7SNmoFz9CNHGp44G4b4TVvP2DiKFMSFAFFlMnY") : sxT("dSNEcB89YJ7SNmoFz9CNHGp44G4b4TVvP2DiKFMSFAFFlMnY");
    const villainessModeMap = {
        off: sxT("4J7FGKTqIhlCK7Bb"),
        light: sxT("TaE0iqTqIhlCK7Bb"),
        standard: sxT("6iIsJKTqIhlCK7Bb"),
        strong: sxT("otUQORTqIhlCK7Bb")
    };
    const worldModeMap = {
        modern_cn: sxT("yHvMu7d-XZHr1OOl"),
        modern_hk: sxT("nGJPn_u-xCk"),
        modern_jp: sxT("nGJPnpFxxfC"),
        modern_kr: sxT("nGJPnpuRg58"),
        reference: sxT("T8TSlxQNgpvso2i67O6iVAjymTZrKD5VTMtvE7cIbdvh6BSO"),
        modern_west: sxT("nGJPnj36ZzU"),
        future_city: sxT("AtYqMGB08Ak"),
        cyberpunk: sxT("xlM_dgbONc7"),
        space_colony: sxT("VQjIts9zPyn2EcW4XI1rT-ZY"),
        future_zaibatsu: sxT("S6yT7Gk6zJpIZ_om61a"),
        western_fantasy: sxT("hsZrX4"),
        ancient_cn: sxT("UeJPnjzkhcU"),
        medieval_europe: sxT("Kwa3Gnlbnx4HlI"),
        cultivation: sxT("5iWRtw"),
        xianxia: sxT("2e9uPw"),
        apocalypse: sxT("BQTGP4"),
        fictional_city: sxT("GtYu9kB08Ak"),
        custom: sxT("C1s4tVMjC9tDzpikH5v")
    };
    const wealthModeMap = {
        poor: sxT("mZBCDswzfS1JRmnImjDCtw"),
        ordinary: sxT("utB_uaRxq57"),
        middle: sxT("BZfXnmjv_Af"),
        affluent: sxT("U8GgvDwzfS1JRE2jtLgrt4"),
        elite: sxT("8smX3ZtFTTy")
    };
    const detailModeMap = {
        simple: sxT("9p25Ay"),
        standard: sxT("rQEk4y"),
        detailed: sxT("ELKkY4"),
        ultra: sxT("tXqdvnBe")
    };
    const adultBodyModeMap = {
        off: sxT("1eaSKj3-UlBaHg3lt19e7DZk"),
        aesthetic: sxT("SY5RzfjZQsMGdV3lt10C4ghD"),
        detailed: sxT("8hXgBUjZQsMGdV3lt10C4ghD"),
        explicit: sxT("zpj8KvjZQsMGdV3lt10C4ghD")
    };
    const nonHumanModeMap = {
        off: sxT("_30ToE01_oxvpQ0WezkNltLtl4OdCbAC860LrQogZQZfPZ6bjo06G5FIpsI"),
        on: sxT("3LHtQKaKUfrlv4CdeQgl6P0ygtUw5_Vp")
    };
    const outputLengthModeMap = {
        short: sxT("xvnAyRTN"),
        medium: sxT("BZ-F9H3zt5k"),
        long: sxT("VWRAyRTN")
    };
    const analysisModeMap = {
        off: sxT("zODZ_R7HO9d8X1375Om"),
        on: sxT("kaUSJ1upTnGqPCN0")
    };
    const safeCustomWorld = String(customWorld || "").trim();
    const worldModeLabel = worldMode === "custom"
        ? (sxT("6HziS6uT_cV-2aRitZPMWy") + String(safeCustomWorld || sxT("GlMoVfF-vJK69GYArciy1UUSH9_o3rzfbMS0oJKvJLkfVsXbJ8MTe3JdKxMRMAcGuahALJhmFs4jzI"))) : worldModeMap[worldMode] || sxT("yHvMu7d-XZHr1OOl");
    return {
        healthModeLabel,
        traumaModeLabel,
        momaModeLabel,
        villainessModeLabel: villainessModeMap[villainessMode] || sxT("4J7FGKTqIhlCK7Bb"),
        worldModeLabel,
        wealthModeLabel: wealthModeMap[wealthMode] || sxT("BZfXnmjv_Af"),
        detailModeLabel: detailModeMap[detailMode] || sxT("rQEk4y"),
        adultBodyModeLabel: adultBodyModeMap[adultBodyMode] || sxT("SY5RzfjZQsMGdV3lt10C4ghD"),
        nonHumanModeLabel: nonHumanModeMap[nonHumanMode] || sxT("_30ToE01_oxvpQ0WezkNltLtl4OdCbAC860LrQogZQZfPZ6bjo06G5FIpsI"),
        analysisModeLabel: analysisModeMap[analysisMode] || sxT("kaUSJ1upTnGqPCN0"),
        outputLengthModeLabel: outputLengthModeMap[outputLengthMode] || sxT("BZ-F9H3zt5k")
    };
}
export function buildUserPrompt(symbol, healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium") {
    const { healthModeLabel, traumaModeLabel, momaModeLabel, villainessModeLabel, worldModeLabel, wealthModeLabel, detailModeLabel, adultBodyModeLabel, nonHumanModeLabel, analysisModeLabel, outputLengthModeLabel } = getModeLabels({
        healthMode,
        traumaMode,
        worldMode,
        customWorld,
        wealthMode,
        momaMode,
        villainessMode,
        detailMode,
        adultBodyMode,
        nonHumanMode,
        analysisMode,
        outputLengthMode
    });
    return (sxT("UoIoaYj6I7QglvczYoEb1uLMSeTCg526MhV1urrk8-L_OMkRR8RBJMaTAnID077ihAucqCoXu5PoAtZ56wuF2uL4OHx9dVqwKmf9ZVDtKWCBaeeF2G0EGKvJHjJ4gw6VXJ8vfy4j6hvoJRGkcI_P6GITQRYMWWajOBkzrF0RiyXkpy_mBCemc3eSm0ohAUrijjIFkGt4q3Q8k2yFIMtu-Rz9o6Q6Aa4WaKwr4qYbEuxsQpD-KT1zk2wNHcitP56Q9N7G3qXi-x8JJUaoPrDJswQkIPFcZsDOEKsLWYmfMcDyXCHPC4J-jVsi4cQH-DVua5SV7VCvx0prAEXeZUgVkQqYzxNUK9nqiVSMHTdeS48e2XiPWUlJPC7VcWFXyTDXWOM5uTo7GHe3JhFoOypTRbFUkEqaB23ToC2qCtadqkPaFnFalPT_XJlf9GUVkX8BnND6jU_IA9TYc0O7rIa39GbF2Z51_mnDQndsburdcGTutjVwLs0ZkJMehhN3WnRLkm-KnG9u8M6bNI1up5NxK-jztJ13NoDTUhB-ph811n9TSYy9KjS1IYaPR9W2ty") + String(healthModeLabel) + sxT("uJ87xAHCncW2EjJGbTQ_FN0hcr2jzy") + String(traumaModeLabel) + sxT("fYLxCUfPX37WyIW7xXT0D6_KDg3LPshPuSrnb0ce") + String(momaModeLabel) + sxT("uJ87xAHCncW2EjJGBOqnGW34EjBjzy") + String(villainessModeLabel) + sxT("2S1mK6XbM2QtPOHIg6AT8_WRPZw") + String(worldModeLabel) + sxT("uJ87xAHCncW2EjJGhcVLGrpHwl0jzy") + String(wealthModeLabel) + sxT("uJ87xAHCncW2EjJGWwS8u6rYwr0jzy") + String(detailModeLabel) + sxT("7tFfo-Bnu3AmB62zn-7iwXwfeZnjawOVery") + String(adultBodyModeLabel) + sxT("7tFfo-Bnu3AmB62zS4wiwYAreZn_dkOmery") + String(nonHumanModeLabel) + sxT("uJ87xAHCncW2EjJGPWMWMcoJ60Tjzy") + String(analysisModeLabel) + sxT("uJ87xAHCncW2EjJGVA5IeFqHGj0jzy") + String(outputLengthModeLabel) + sxT("uZzxjr382O5vxGfLo0xchOdh7x9qvG1z0PzSQYoOtiZif6ij9NrG8Oj_HYOIQuuPLbY2CyinodYIMWqxVnQ4qQFDejEYoc5xf5Bvaq_9GEOgjyZSqWyonIlNf6WPsgoa7u8I6En3emt8IWjyGVViTMbRl4h8O-GZxpdAsiSCsmuzBfkCowXgkKmbK-sP8ky7soC1su2xMu7b5XK3A9AaaNUwIzCH2ITnLfnIYLig4wLla08wGlctfaSEpHZNUSjtgP9aHaoYGxkW_X0L-uqMmVCzuqM7OceoopAq7wy_3PRBVbjNNZPTPbPiu1clvrXhGo4Vzhdc6RnqLyoC0yMo6vF5HKNhsQnnQ2VMhNkYteiXA6l0tWwanVNyL7LkZVkTlnoSqkVWih0562okiPSPz2BQytILq8kIq3vm2HzsVOdiO13n6D-6FXM9m_4EeYlaNuDAok7GVRigUsHPX4eKlb9uMrcbqkxTCswqgH3cohd0-Cf1QzXMnk4q3CkiOYPtmlIxV5CzLnoXXj5E4643e7Zb7f0ZDeoNqjnpSMvL-DBbtPt3qjFx1MwHjddoUmgB7I8mjEITOcbemrs3iFhFd5Cu1_xk-zwB94lGbg8U9nKTdOGPAsn0fACcTfserMp3zO2ZZuK_HGifIQ-ZUFY2zy_1AJvErmD7ZnLvK4l8s8VeoMJViLtamFLT2odlnUuWskFWi_ec1sg0tFci6M3ErfOJ4VsS8zZ33cPmMFx4Xva4mHdHzSH64o984PNw7P0DbuGirAP_E7k95Xuouw36brAEMHc6YqFeTi8-BsItB5o5uYOkHmvcMiFEc1DtiTvKo6JMlXwKFBrwlBhjICicwtL7kFBvdteBMS5xcOBAsu3C7QmSVE4X7hgqETnp8PGCK3ikESaR0tFM4g42IZWJLDC4HSv-CX7Rtnb0vfewgiZHUs1cIMYcaSxlCEdG9GVU3Kg_-vrqkxHgaIC4hEX63tuZHqb0p6xwYSJ_GTBzxpPs5osZ0jTxqiccUn40bnKnRBTsUeKoG7EPI7Z-_bxDsu7kDJcumH1WYe7OgYGE1xQUh-opy2BA5THWVG3yDTr_hSzkwoh-0OVncxo56xlHuvAzQ-53WxQTUZKasSpeMcHd-gTAmLzaQ0jEFuc10KyFn0HXsV4zx3xblysvc-wNENhrEaCxSLgdkYK38qX6zgKGmJXuai1tjU2xh80IuQtsz6I03OJsIeNYs9tsnHICJdbS26FcOX5ZzyqMCHAyWGN9pIRBuLgi2TpCOIKSQeHLYU2jSbT04xRRV0ueCy7k_HwZ6uAtVVc-Fx_gUid6KEf3zkyppFQiszmx0pt6sXyKR6_58N4Ii3h8KfzGkDFRndeuDQ3EZskgP7Fa_LRzuUqYvVGlt8VBieTWxDWCBF17QYl8CpAaw5qtCkvGz9N5PHEboQp_xwyPSuwTJmlu7flk-6ewBR-oZ_Vi50iiWn2FbW-QlH1Zpti0MTahDKqnW7Gf-el2ka_tritGhTa4SEnEo-wDKrEom6lokrXXiD-pXN-gfaZzwVA90YRLj0U6CrSJzwKJLcVDbEa2j4dPB9lhRQmyWU5WC7NmkjVDhOlZFztne6GAfaNzalbrERjrc_EhT4-Ej0Iej7o-ALq4CUNRSex5djk_zJM7k07B1kZ-wHcPU2yQPKpiB1n9v5zh1Jeq9aLyKgITGEkSrkkxeUPq2-O3TiKQf9tpJ6AGEzxwC9d2D53dO2f5ohw2J55DPkk4Wuvu9dTYdxD9BW6sUCjhcEffMY_hJwnSKOWhL0N0XLgYfzCCBTfgK0v1eucz3ORWSx8dHJCZtf0eAokVXgJynLY9RcN2e23RERs5S9wO4s9R08cOGoOeNNxe_NNqB5mu54BYVojnnAomUtpL9O0ulsNAyif1LmJjmOsiutymucRCYrZM2XOWaUrsZ9V-OCP3WlJWr6h7vwl_Vz5qO_JhQFDqYq9gRCbVI1EuyW7P4C4PTbQRzEmPgdjpvJ9q-FYpG-UFN150v5_k3pO80FIqxI520HnhBybbGlpOEJWuHUzuZziP1SbW_ZrdF_oDXQ8Fql3hZR0pBtn8e2ldf2n-BLX9Ojop2GkTJgPYv3sG66hpGLAFaSsgGMgrxJepskMwnGsrF9PNVZtgr_QWmcL94uIAPMyIZ8YaSD3Hbnw2DJMmXE89gidSu01cQRcn7A7xD5nFsGjoFg7yVa6ODUi2F-hfdFwnqdKZiwL1X4cAP-2L9mLVDmnUmGFhX8tZy_4ovwhrLH-Pgz2n7mfm5aPBriFMM0klUfEK2fzeBpUbHHE_6Tx9FCUn2pZPtirCnuE6K8UwsHfXGpGvOXblCX7VakQqiJdorzmTRQ9kpq3KoRy807gh8ktQpnMrEEBW3SsYm9_V5EPt11W9fGAAERELhTTyxlRl2TmUmX242tnZUJXRQ_ImtiBGk4Z1MThiKCI6E_M0OkwYs5DhdedxkxXoRFBjm4-p8Vm8O7yRyOscy9DjdIp0YIEsdIq4oDE0Fr8DBr5Bn5Y786Wn8B5_jftbrXxjkN12YI8lWjszOUCJPGtojwP2-VkP8VGh8C_VNaM3fUo12lSgdKhPS6KrRSB2WrHaaKYZRmhGdYG9qzmclHDcU_Duf-EEnDw1s66FCnx2Sk-1srD9hLVaLz20ZW9pcUTT70xdJI6TfUHcTH2p8_FfjCzhIJgukPgjEUrjb5W8DfyPnQIqgaYn1PF6G7aoxSi6brz7-ixPjpETmNrQXsQV6FJu7DUBsOu0Ah-bQbKYQqDcpPaA8ScujNtSlkqgaqnEYToXWFUtSOtHYEwq9jZTVPtVhVQp6hzJ7Xp5dbD5ma2G5WLa-rHyuXBydNrHTaJGrGojZW2J623P-ZaqkshTpxcOLYbxXVg9ZWfkBOVcaqsiX-c1TrAYIDVWW7fRyuEsvps84n0EI09-u7JSorZ2GWOI1bqNEdJwKv_QPy8lbUBqsDYnsoV2CqGAMJ4RMmsXU_dFKIP2tX_3zSy03UfKjAy4porOIVX_U2dm_o-N5L9JMFU9cG0j0xNyH6zl_ubXP-nVqwiH0-XTBz-3LFAH5Ki5W-XF4pgSBSKw83H0bFbWWz1c3JIgceSF10UGOpelFkBl0cVVrp1dIVZP0LhdXmMIJ4lGrXvUi232dxjl-OZm7HSTCx7UvyM4qMlG0bf9OML1xjBR9I211UvZBX9H2joZe49cO9ufFYYa1K4ywwsG4J2VsG5V3lPb8tsWSBv_yT5jhO1pyhDNWIJGIsbuWqSopI7y7bS0QVGwNxNGpir1425FZLGMQAl0NhXkDWbwGB_idvCy9DnDGY6KDD7qgtad-DEf_0eTdwyUzU2k5fAgqv_THvCCt7GRgC6zSmG0psPtQmfe5nKD-sKgkzBRyH1nYxpJENVMPqgG4dOEiIyWwAZmz70mIHcnTOFkm_fhJdq0wOgPWFLwHlleuE36INn8JXibDaDRxjuuk-pu98Ddxzxzl0bd1h9xPRC2Ncsqu8iy-29dgYMwdeXLGChzb6PTY9B-OJ05fo4Utqz1JjdG1uEUVkuqs5oKv2xY030nTW_7Wt-g-saIEv7fq1bX0-qyxcuC8AoZQzyufiOTjMnM-QXTQJC9ieCyBqjez0ucZVMUvSQK3m4DUSefxbi5V-HwNh2hThmPnhcXi4I3-0Q5O2xCK3NxDGMp3v10mU9-IjzE0Hy7mSIw5aSBK9PbV--8teF_ePx0YT2Pbi7Ddu3zRExbvDaLOl-O9-_Chp6v3qF2BO4YcM_pa-UJVdxpnitw2X3rC7oPWcTwW2HeZgexZSZ6w_f1n2QYybx3iWacyVBbcu8qobcR83O54AF9R48T-0uMThWbsJQ82f84E1u267Uith2NUX6_Opm2PFP11APZtD_gAQKPHJXo-5yoOxwE6-9jfX3HUVzh4zU5nf124o8TYUxpsq6SMmj_MlTGG_0NeXJybA-D2RaqM9JVAyJ5wvxEWcP-q4zlQdLmgyd5zbn-dRP9ih_ZyG7Q5IZgesI_6l5fScSemHwkwoiNAvpkTbBCc_TPHeLDG7KzuDYEX84V1-jdqR0x8y0s8LDdsEnZteVYuC3uEeVhYuENyjxIs0LUbR2LiF3twFWNSsjDtMtcWdQMCbZa6dz9V8E_KCRrU9XuLNdZDJheebaqk80zkHjDlXe5PVsyaQlxxWDpgvInm0MfF52DrxkeMsxOtnPn1IZD8VERZMuP9n5zzDsWQbjRzGlDLIQeQVBDxWQteGmqEkzy5nGL9P7rUIbKnbhn5C7z8HmpPAE1zI3fZLXH1eqc5vlxpVF4JD0zkM2DJY-z-pn6ErFt-EBJmusGx6YsWmeSJZZM--QvlsZqHGZn8bd-oiXM_NAioXosd5JxOxIzu0pMNruS3xiUxnTxzCxNaYWGKkc0OREVwiq8087j1vaR-16Jb7Rov2QQWKCC4qLTnC28fYtOFD45zpDxE-5gqDTLj6zFDYvBTjHd1s5q5kwgxY_oPH6X4mH0FIYW_BG4IxvB2wn-VHCgjgxxnGDXk3pTam9875qWQtHjozUr_vxaaAFev2o9IaCAZFQoGI8zozxJNYWZKHF65_QMLp45ECTc4GSceX05Tmqo7ThRdU47GhFnYx3r3hjR_qExGoy0ugeAuoU8YZCsPlbyrvvHYj7Y8zTpjqXroVKcWAanmxxWtr-U0KEtY6rsbXstSrd3m56xrj6pDKYGjLPjfzqdaEfcqHqion3rJpZIBv7iWu0J_COBp8FJxxmShLmrFWdmsqdMWtXS2b4WaVAulfNX9Z5LoeRGCPjZgAYttn-qPhhL15jM2Axt3tLEbDc4vzvRExu_Q8zhZkjIvUKJR5FjkDa2nr1c9fefbXXWMXqW9jrna97mp4BgCjpx1CHnbGKsPSYulV7EzTdmE8GU1FOU5ebwPAD_tUvikmO6Bc7hRDNNji3IuRxSmt8NpaUTqntWbELCB54XZAOWEID4UBnH6I5fQUGdo09cq3gTN_C8U5Vkfg3ds67_Fw_MGay5JO-qKeDu2QTGdOqAMbe5TuXRUNbpzTR9U04cx0dP8vNI1U87MKxFKt-BkWAv8HZPpoZcpYIqywPGrezb-Dph_ioy3CmxaIP435e_76ReRXtXbT6ZGmElHRpgrn70g2HyASFLGCJ2H9KgM60sPZSNVw593_tcY5RaPmjA4ybp3-_c3r6HIZL8zR5aFjf3rNjCYq0qtEt0L_lprp7AjE2bIevkyTgzp-8kiroraN3VAaIflTL25nZMSMFam_2H-zb4GnaH0pRYzSZKi8X7NPEdEcJq-celShkou2f5b9FWsZnOdMa8iOw7k6LPQh8feE1miP3uax70BVLAuzOLeVZhhqkeVe6uW39iBJRsEbYHnU6Nmp95GwRFgr079QbCUgF2ng7e0gpyhJUm6TakoHwM3ep5bLY7hy-wP-GBn9uroIUdbpzmaJq6FMXJ3TnOI2KnnwlzfNTQviW-9d8YjGq0UfonlrTmU8mbKbRxAMaJ49WLH--MJ04xpcNIFTksJfEDAxCrmAselJuuMMplV5mXZ0XNqbLZD1RNu510mRRaG6TZS4RNrxaX7XoSM9-ph41jAB48K3RwtQtG3Sa8Ox22GKvz6dAF3BMQDfP4cwINYOwkkHBQnemcHmuYybXOXj_bgDgMP3JhjBJIZvGZkZLeb35_NRgo_PRERrEQt9SedhYnTLwZLYTgUKGqWQfHMCDK405UgV7kLft2ZZ7gd4puBylvIuV0BQkqvQCHLLImm_bJYPHQtIt8sjJXvANMjs8JUyiiNIDSyj8RwcNcTnvDeqqzZsFxfwM1jbUGkVZWkm7AiKVLKUVrG6A9Plt5MWUmRTBNdhlq1UxGsTNYCw2Wra5bRiJYs4EXj-lqFljVHOGku-6sydciE-H7Tk1la-T21XGnr0McGwxDpMYXjKAvJO-hcw61HfklmMW_0ifJ89IRhq98lUv80HIGK1pLpbq3aItfiiy3-XN1TiF9toD4R6vWsmGSk_a06xzwN7hKF2z7IElhkb4E6yVMoPR-_3EIBQaVbJro-f0rw9Ys99pRKwhlK_N91KS_PFiJJo2z7HK7Z-kk_9IjymyVduk5nqcr67e4H5QBNT8hDyvhrWEbueEO-nNqXJeDhghv-qoEyIfc2NoyRabn7ckuZY0zAUpz0jushSQEZWhvlYIg4q59kjvH30pcaKebo5SUGanAAZh3b3qIvozCCshrW6SZzNAe_Yu4yBvJMxvQ9Ly6U6_h3avShl5MPLQ_-rErt9MBrh4dGsPTKg8hIB5leBZw3eqdTcJ2fZua54nAlEhsSper7UPAoJD25h27TmBV9vKwXes-s56heo6RM4NYSxpLdcHe4vTPqE5TTKUz3XroqjBcoseUI-eVhamM6KoqwOSZ6I9xqWULsyIYj8z7vh82hZHkPIEDfmIgbxy2ENPXFNDUvkUmU0tYSAZUDjqO84NwFvfroc66LrobKaAlPquIGdshixyMRfczI2qQHFMWg3_TFLsmKVAuEkwFWQxApQbncgCgeaCi_hyzrhF-yiBJTvX_gb8Q3kOsH1ngI3OWXA5w61resl0svo-FAZDKuoMg8O9JUuFqgXYFLLdmoRm-vmzXWdBNr93sh1b2xGTLE-oWGZ_IUEqYFCCmnUWVVcV3Odd3s33O_3erFrCYixb5aQ9ULJtO8lzbx3xm-qIrZcAJ-H3-sibL9LqxhQfmun4bIwgP6NhIuPCF77h4PE1Z8lB_v1BPdSFSIj-UxEjqRrXuMHfsmN3aEETmhrI23Bbnxy9ZfMS3yfjt1FGbdcy-rDFLLhFASmr9PgxBpcQxHy8j5nkwZbm2sI4K5VTFaERsNwEg-4oV2miJp2sJQQpKokw-OhHu5_yc08YNnfRzqshyJwiRDrZYvRv_eIxM_1INAdwzXT7YXaLcVAJYIjIKDDH-0QbfsaSlHO2UgQMRILy4SZp30WRox62AFjkTvTreF17AtyRrbmLLW2eZtdvUxBXfjoj44VE1nRtvKN9DgNoeRv8mZ7vExbmDMQHaLb6cKn-ZnK_LMAgEf6NieM19d_IiRqxZSjuRndF-2vajFfmIfbI5mVcb3q8gKY-vR9sVts96FEMVGoU7ItM6MesO_sx9SLp0rnNf1QBZIzkt_P-MAWi1xWFKk6Sc6kJNRMdHAvRPviQBnIyzD_syRXE55NRx2kXCpalXiyLCIHXmlbyY5_r6cm7Gzc1yE5uBA-DLGYDvQ3us4XOWTuWIBA3W20VhZ1CBA7ZQyasLLvC2DUCcVJD1TInTVmNiiGxFKd7bpMCMBWwYl-aXlyLlz7r59Z1FslYGm7OCI3heoy-2JuItqhs3zI") + String(analysisMode === "off" ? sxT("aU-yjI2hH_EOhkrVAQBIYR8QnYxuFkd5la1m2Z_UHxqHqIafG7y") : sxT("aU-yjfoNbcpOhkrVAQBIYR8QnYxuFkd5la1m2Z_UHxqHqIafG7y")) + sxT("zXGKknOF_ZaJkwk__Vfo8p3-f4cPcs84VCDCz79WO7C1TLpQ3suMjGkM5wd_qoFO9nfLHNJPNOGf_jlzYioqQMgFoxUNl4Tzl0x42A-4HPECrto5_C2ma1iaWCK7R9Bc7rukIeK1Sxwxb-M0Hbx6yLqU2qralcOUKm6_TTZv4UNSpT2mW1sN2oRigxAWCqBxo7Waylh0SeXaSLzLtC5G146wQ-TTg_6F22-dzbwdJB9mJbs_vfqGSjAMsShOwrtMT285UdT0wjvR5DyCFyqskj7x73S7zbqUDiiPvV-ayOMsRcXhOJjNCZ_7M7CZMHFBJfh1d1Fcp2Vo5QWrA3LLXgGClN2EJg3GbGUP_Bx1wEuloVg3G8QH9IGoiuLZaw0PC9UX_r0gSuqXzqDbguaFrERKrRDmXX0KZgumD6qmilFsQHYsCXJKQ38uuRJ4dw_rZ-r9wtE4xE5e4Xej0B5hcdgYEmnLUW0OTvuozBkAVRZfQDrYjPkry3u0kQYmtIgLk6-jrzHeEQbeEWvETKA0I4teby2_7Nl9weReCkCH9FfGjCrUJf5E0L8Y6Vu-b21ZR3N0dtD2IXfbWhlwn0Hzt6kaEIoTCJOAwid2P8ImWPAXjRBVfeiC3b4wMh-95IKSIepXSK4h2DmGUcJRxS0DfsqKhDgkNL2rlSrfiXo2sowBJkDMEvIz3uk--jYj1TJQY4Mc7bzbzGnQGZAGoCpfKerbyqSJfSKsyVyw5OF9BLO-wyoxxyCHshAAYdolg4EAUotINT0Gay0KsSAeMHFk9WLa0_bn8fYDAGkPTLzmkYZcBDdJLvvxBhl9eUphLs902ctRk9MqVivnj9F6WdlSc38aFMCzyNGDobRIBHMrtzOozsuINA5ovqoV3M8JRmm2V9xH9os1tr9lcJ4th7d_dt5LWTb1Bk9i4zPkExfvcbqDfJ93FGxexJAI8L9lqd8xzOOG7hJfcx1eSJV7whZtRltbvXElxRcTP8NbR2CwzousQXOn6diPzFIY-SrDjMFKoxvUMro-NVaJvUsHugnAIG5knftW_0s0IeRQV0_Y6JhzZdhXzASg7T5YWy8gOYUaeZJduoTmxRUDB32Wh2CDygvHCe7KUejyYmH9rwebyUjaEuxNGn4a5qy5hV2ZXdvwOB-0_1QzQIOpxU8P") + String(symbol) + sxT("birY2B3ySe35xo3pODmZyJrcYFQ2h59N8Lv2kEop0TpFMFS9MEwUFu0Jicgqd_mZv3St2gjN9F0rQCq8NoykBk7kK7dgPlxTGevQXY_LjkLIryiivE6dzJnOiOIx5KYw3XeF8y3epFBl8uOgXe1RD8pI2RGLrTixJZR-S16zdgbxyrL5WQ043HbTQdsJUB-fLT1_khjN-4VSAZyqwAG8ocxaNF1yJW9T7-oxK3l2snuUuSd3AMIHdnl6CyQfn6LAsVTA1gob4ail00LjEZ6MsKR96s_mz9ylKy8RoT9vec2GqmROatSmXyl8qF6VMhMDUjApJK_JnlOQb0ivzonEAg6U77SXlpX9I_Xb4HIk7JBsrHdkyB1psa1_goMGDZ2crkKHn85sIA0p1vIoIFsbP7PkLCDLCS_B9829koJcDy7Gf286"));
}
export function tailText(text, maxChars = CONTINUE_CONTEXT_CHARS) {
    const raw = String(text || "");
    if (raw.length <= maxChars)
        return raw;
    return raw.slice(raw.length - maxChars);
}
export function buildContinuePrompt({ symbol, previousOutput, healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium" }) {
    const { healthModeLabel, traumaModeLabel, momaModeLabel, villainessModeLabel, worldModeLabel, wealthModeLabel, detailModeLabel, adultBodyModeLabel, nonHumanModeLabel, analysisModeLabel, outputLengthModeLabel } = getModeLabels({
        healthMode,
        traumaMode,
        worldMode,
        customWorld,
        wealthMode,
        momaMode,
        villainessMode,
        detailMode,
        adultBodyMode,
        nonHumanMode,
        analysisMode,
        outputLengthMode
    });
    return (sxT("_n-OA4HATliRSzr250IX8eFrGxJ2osi4ysfCClBZTpxXluOsDRqK_fi1ySL2doAghDircblllxcpuR8lUzR-unfFpk8z6uxHkrYNMrbJT2MX7f6vQkhZ6La82eLFQ61wNp7JqzEDNUhWJlz-W31zmc-y8iQreCMT0rEBA3j63TxEHU8aSUDMVAWOd4TA3H8uwGS-8_A7RQl1dgJmDf4aDdGuoTkyQJSB14Q1bPvwGga9Gpsm1WXOf7egkkwJFWyR3JTjsa94Pz8JGq3Y3NiDfnr9cxISZoVpTqg0NacZAJ5EAhGRd9C5zMPVWSry5A0Bdv6QxlmAw2cLngGKrS5Plvi4wrgj0hyVmFzCbYH8ZTW7YAWKWPPFEH7uF1kazlYjs3P5QrnirxqxZNqY-IhVDwkTK4piYHOAK-TAAQKzR4zl8nY2b7wMLOL9-O7OJDaew283WfTILTfMG4B6iSF6zwr5OJaGjRyZ2bUq0NM-ccZyMXu0gcPDsHYXJEA5wTYFzu0ZRf3-zF0Emxw0eXIwI1vjcCkmgKiVfJE9O3Kvpe0_OFHpATFb6Qr2xvo9pWPhwXfugrE56XHpuXPqeGyMwNUyfvcsAIY_hTD-obvOC7tZ0soSQF1SYy1_azGr6ATEB8wHR9mRYmtA-6GjtsB7fyIwHMkubMnb6OfSJ96tKBK1gyAs7s6eWE_VuA1MjoyxIvcvaGPRx_yEv1Dk1onS9SIeqXx8qAvJHjopKbYlpR48nR00VnOEnoorRt24UbtmbtvgCgqb0OlOrzUJFGMlys2htw39-Sbp7lEHHm5FCyqeMZZS1fyhu5YKHIboIQBORPLP-I3EgCx9u4EZvwGYujedWkEABOyJEwbdXtYA6oqtnAL8S7k6kq6UolTm5dxzjb0TfrdnAHM1UPzIi-2eZT5yJlKI88XRA59ezBg1qUX5qhiZN0jLEj8GHjNHVPlMxKF8OeA7iKhCMR90iX2RfleVHubx-TIvglUBo0pc0tjUxNL0omG3loadAmPG5p67gFGLW-lLrCVAHLbxHiNcfLcUnSA5gFM1UxC1FwKAuTDkLSoFEukkJSonfGfjdFSw_yg7yC0edOlstX1Q08oBzV_J6lqdLgOQskMVHf4iy6wkQNXIlJQWjj306Jcq2xQ_l22GSBAoT7gPRnvBErCRSMSFD8o5mBk7oKwxuzO66jyITkJi8ggm4Lcgl3ee7ywrwEtamtl7M_LS5HdtH2vmT8o5S_EI4WZooRBYJ6INVdz5P0Li-q406pOg2lLtqUEaPqaUPQdUwBxSzHtJ1xwhdGh0_THWXnEf63yM1vOKPfwLyAxECrj6MueZH2Ffn4QrgWg8LjzUxT9pw81jbXF5yFVx3FmPTExzNWRyhNMTVk-IM0j5Z53W_AZX_dsutlNe42NSVGES68IY1suJk0FxjokWjR4xHU-Qv1Y8E133_oxm2doLTz7IHWZfRQ0KiUbxFzj4pasMCFlKQkR6GTV8zFK-1XTT237PhjsWqx1dfBmafm52zNod3qx0ksN0teNrlt8seFS1Hs1sbUv4L9iGysmA8Tu298o_BqcAxVH4E6cheMagYQr-aVpRvtgrYvFkte7vnsnlHo2Az5qozBBYdQKTrqlp3f6zvqJeV9BLci1KevnJOG4Uf45tdCtppW4Rv3oxqMD0gfuE_dhWWGyQUIOM-ta4UPcipB73tAI9S90aDTMi7xQWecmoP_nKHpgJwatI2hrhHHWKJU_rcOii4IZodwp_Ft_3i9RwwFjZCyipGvTSnX8C6bkDqcLK9XDnLLUgUovcg63uGcZ7w2CY3pCFwK6AAo_z4FbmdGCVid_G7C34jpxycOd0-9yz8FFAKpEdmVxHmnj-zWBlL64Fp1arVMNvvMQEBCN8Pqv4T79jFG3hGNilorTDUq47PVIObIP7jTX7mnOtS-sGWmR-8gYLrbRkF102che5a0WbMl_UOPyEzwnDt4IqJQS3QSUeizjfrEUJUn_3vjcgnuKHpbmVzY3TYKCZs3qiiM7xUtapjUPBS08ukTBgwZSqDy") + String(analysisMode === "off" ? sxT("Fp9V-ebQ2Ft9_-iw6LRLdhHEIF5_Pq6bUNOc4coiZQOpKCvNRUgdpuE5-FwNwDrwhTybVh4d581I26L81cLc5xoJ5OzLIw") : sxT("NXl1vzNzDeHOJr2_1jmO3xC8a_FQpOKpR3_lu-2tGCnDMIcOVDbpOwYl-x3VEqlPUbklUiC5BA-9d0zqPNcCNDzhKN9")) + sxT("2S1LfPM9xu-QTegmsqYHO1XlXmf") + String(symbol) + sxT("2uf-fdNXUjlfc9WTbOKCA-b8") + String(healthModeLabel) + sxT("uvXhJ7Ndxs6k1mI_") + String(traumaModeLabel) + sxT("2SyYk5-l2uYOXaAPxOomoxKZPZw") + String(momaModeLabel) + sxT("uvTDbRLk1Y11y7I_") + String(villainessModeLabel) + sxT("k9f3GgAusX4L2I") + String(worldModeLabel) + sxT("uvXWdSeSdp6rS9I_") + String(wealthModeLabel) + sxT("uv4soBOMzY6729I_") + String(detailModeLabel) + sxT("zEPWDcpXz2Ne2vFvcsgMWy") + String(adultBodyModeLabel) + sxT("zEsfYApXfvde2vT05sHMWy") + String(nonHumanModeLabel) + sxT("uvTOhnSl7Lb2UmI_") + String(analysisModeLabel) + sxT("uvqxdJ2yzJug29I_") + String(outputLengthModeLabel) + sxT("yICX9fKIcJBHmUFBiPR4bJgcsTE73U8sRT_6Co83RrCWU-rCJHtdm3Oxn3CgK3YID2w") + String(tailText(previousOutput)) + sxT("VMFZeYyF-AguzvcdOYn9gbe-up7lYDj6"));
}
export function buildRewritePrompt({ symbol, previousOutput, rewriteInstruction, healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium" }) {
    const { healthModeLabel, traumaModeLabel, momaModeLabel, villainessModeLabel, worldModeLabel, wealthModeLabel, detailModeLabel, adultBodyModeLabel, nonHumanModeLabel, analysisModeLabel, outputLengthModeLabel } = getModeLabels({
        healthMode,
        traumaMode,
        worldMode,
        customWorld,
        wealthMode,
        momaMode,
        villainessMode,
        detailMode,
        adultBodyMode,
        nonHumanMode,
        analysisMode,
        outputLengthMode
    });
    return (sxT("zbMi75BfN3JQhyrGTrxBy6NMzYLhwACs_9bcPwaFnty3FLJPgDWrK6j9uqziAEZ8Ftebkf_zukmNTzKn5t1YdMWd-nwiLGoYfw4DbjHklz2bH-Dt_-8ndep4ZC1WQCxuWel4LP0Wl0Kc9XmxmF6UZMmRcdMKsT8ckMyzvytu3rxf6yGzhMTetTH6Ga90zr4A3pd91pQgfiCCIdiwPBw-xEwBNnMnu249j-fJ-GaVULvmmaI9U4JxrjDfOuKklKln_OqUBpuSSTlBKJmBn0KbZqkPTWINfKFQLra4AhDddlIkRMUHdAAyAQ1WtVTYv35WJN6Dm0fBbJtNRhKiRhQX7ZRxyfhG3FIiv4QT3wm-housx9STDJbnTYDG5K7HGU-UviF3lF4w4kXxZ_62iEOzNA4zH0E0tsNFIuzSe3dMdqP08vBPnf75oh605nBNkJZlnW9MNJ1veSMHOh14R84B0XmpZ02NzQTA6bXCecdJwKY92H3qIwx3pV83YXWH8AQZm48m_uLW4V7cIhgnjXq7NKUxRwUbPyhlHI_CxrIkNJeBqC_WMuMhcdM4V2pQG5yM-W0mtEK4mwojdc0YNuqZwB3HivZ8YF53GpZKdN2bh_tAIjCG7aq9QkWR1Tv05AjOyyO8a8zJm0iIgLH4t1fB1rAUf994cQx75GhGd6mrcdLe4xXCMChl09j4UOQr_gO9CzLGCWSOansPoYvyFFe87U5ghgF_c_gcDndwaco8vfadx_BWJi6Y8377pIcm7c6SHUvwNuQ7CW1WHCg2vdVhTEW92tt9yXwQ4fTG_MBc8nU62L4qzdzMkZo2kQa70Q-lkwA1HPr5V217LVfLQi0kllxGb1ZwcomRy1qcAHFz7WwltQ3T3S_QK7-KhOWPSh9V3gJw-EnRmW4W_UZEI4jxKxtCJUDdgvobLyRzJOnvP6by2z3TluCrjvuJ_4lwhO51SLN4RhtqKWLL07z8xjofbB4Kvs-6mCk1hLeNGiDYGkHALUnPVGyCUtA-utcVQ71RxD4lP9Ysu6E7o694pupX1swfZ_C5UQOzsmZ2cINP_xT21csfJ25KilTrFwio_IGCZLGV_18xH70jB9OrSZq9eqZL4QS6AAS-XPdgB8D01DrMti4rZVH8RyggWxApIMqa3gSks60yuBJnLBvCrJIjXzR3L1VllTiHeLOJLWNYSqlcZbzxxrJCpver_jdyHC-cLUgwjTi7Ss6JiRaLUHRrXVfAdPlS9IFrnMzr797h8vGXVWhMlqLtOcx3J_5UO0UTwIERuJ1u_VbhoDZ1CHJpVykh8VVIlMkLAWOcPaKuoXqUd3Cl5BxeuJfZbthM249TIRwgBNRDMuqphyJNG3CCT6xZOD-iIN25G6mjVChhuOu0ve0xU7RgPPq1ZQ7iQPOEvPWXvsRNovnaRu_f174GuUHgvkIMXutVRR7evG3g7ytAnuGAuAneM4Hg43u-C4kKS2yYqUkMTyreaix8GnY_5QgOc7pYNwdq_MTgpluDpoX1OvEdbJUakeLk1JlzuX5n_y5qs9AHTOurlY9uuBH6kWLRFGLPfWt3uUqz8OnbNgPHAgzfWqBEscqfjXbZJXubSDIP7nJrzq1xD1rap5HunNmICj8z3YqI-NcOPWj03hgdKG9ymFfkiSj4nOn3kEapXm4pkD68C3a4Jx2-jkIRVggJb43AGoain1ItLLmNqqkgWWhGESx42aO7LiTwiQydSMBmKy5EsgbSjN5_NnEBiY3VV7yOHG-167eLFUUPjVmMHxBn0eeAQVW9lQbLKWE6rC2YXJ6Cy6XN7MqRhdG29XKTV0Z7r0n9L-O_9_mWkQCaCDJPXGUlrQHk7DYRLhJsO893WGKhvRyWhyZ5oY9mrcT2H_0pw4fI1k3zC_tGe90j0HBARFdS_4_C3YfU0t8nNbnz-lN-QPFWP22ZMCncj_48tA7kc4G_nU4tbPfVxpDB9bDY_JMA5U0fN7vNRDAM5GSoQ5d67nJ5TFqrmrx24QRN7D9-9P5_Jdk0qvqMGC1GtIMtirqnHV1FHFag8s8VKGYXXM3F-y7gpOzp0fedVYzQ4CYSrEmI_zYPxv-KLlhGC5VvwSbK5uvhfKQHnT01tHWBgUMi-nT04RqclZ0Ky_sqxTiKE9swdgy3_eGwx05qMc2iDN4gIxNqvuqq3b-EB6ZD4xraxuMTvZHugcJLoXlwsmv8S7XK5KF3pNKIY1NfGvjcVsYBr8YM3pkRfqmyl924NG-vjQFQzXofDgIAWUeme4GmoTbRg0xpbLlVVnAa-6Vc49UuCyxhYudlO6z64d5dcOd31MrCPhspKWIESbb9RxNL4RzoCpiYkwgpOyoyvTD_bJi2Ig8BrH21JHXYKx5u06wF0GErcPvbL9928-d1VG0Q7hEvQ4DyDaUf3oWLzmRaJs0TyAaKzij1h50rucCgpGBbxBmSoSTejVBmfLVSWaG4SGmbuVpM3YLmW3STqo57YWbuf7gYMN0xgOWoZHZtLEC8ScASFmQSOD5ANlcCId_v0zXF4ioijX6H5WO2VHB44gNjYRJqlKU02SsW8B6nCHobkScsEu9bAMxSwWv2oCFPDqIbLGspBrs8UXg8g7L3q3kFlE11lExWQIrVZIrC073lwzBmU3CGsFzcp9EsKHw1dNm7CKnNknqD9QznflrcLs5QDaW_oX7mVF9ZuEKVR47Ok6nZczYxezatDQDFyOTdvahD-I_zalwv8BCMsoSxbr0GZZqj_1h53VQGJ4eACz9BSximIKHf0yPy40QfVcM39dfqHlj6xsESyHs8__1YLzZomhTtAE8HhWnCn_CEtV9gcg9QI8fSjrMDR_XYNIHZ38DoMN1KZiEVWVjxV6JzZvBUvyB8bMDWyf35hAU67gafMZs9mPoDlCKM8TUvvO-SZngwQg7bWse-2YpJ8TgDBJqILVyaO_666AU9U8GYLn6zg3dShTEyyQCy8p79OnBBUPlhU7ADYhHdDE04LWT1QCphCtwIrx4WmWgF") + String(symbol || sxT("WEn8DfSh")) + sxT("2uf-fdNXUjlfc9WTbOKCA-b8") + String(healthModeLabel) + sxT("uvXhJ7Ndxs6k1mI_") + String(traumaModeLabel) + sxT("2SyYk5-l2uYOXaAPxOomoxKZPZw") + String(momaModeLabel) + sxT("uvTDbRLk1Y11y7I_") + String(villainessModeLabel) + sxT("k9f3GgAusX4L2I") + String(worldModeLabel) + sxT("uvXWdSeSdp6rS9I_") + String(wealthModeLabel) + sxT("uv4soBOMzY6729I_") + String(detailModeLabel) + sxT("zEPWDcpXz2Ne2vFvcsgMWy") + String(adultBodyModeLabel) + sxT("zEsfYApXfvde2vT05sHMWy") + String(nonHumanModeLabel) + sxT("uvTOhnSl7Lb2UmI_") + String(analysisModeLabel) + sxT("uvqxdJ2yzJug29I_") + String(outputLengthModeLabel) + sxT("2S1Lfv5Tf6XMU_H1TRxvuMXlXmf") + String(rewriteInstruction) + sxT("A3TqZDoSbySkdZ-UIFIyDrgDDTob1YJMOcWFzaT1w5u1m0sjODvbGQ_cNzmECQWU9lfffXff5GSDnbshYAraHxhhfsK-4pOvgGdfJnSSqRD_vkMw2KNvrzSQ6btf5PfwFflrpBZRP2Y0R9bGvuUVizy6szULehZvikmVj1-w6ggsOI") + String(tailText(previousOutput)) + sxT("WAkEI6Ewg4INj728OZ_dKKuAISi-OIw4ynJO-bII1gPvjGDhsuYZtuZLqejjtZW07UuGXoTbiljGbck8wRUXRp981VvwyLTDi1e92r937jUKrcR4eyB5-eU3pFZTl9ve_wyYTdBUM-Wfxz2RZNL2ir0fCOTyeeSKGudKhq2jYLmnz84laGNa6bO_6pI_dk7FKkTmb9BLpkOV7XnplBy8JeCGWedtA4eqdd84QytNcW5neiBL24XT0w"));
}
export function normalizeModes({ healthMode, traumaMode, worldMode, customWorld, wealthMode, momaMode, villainessMode, detailMode, adultBodyMode, nonHumanMode, analysisMode, outputLengthMode }) {
    const safeHealthMode = healthMode === "tragic" ? "tragic" : "healthy";
    const safeTraumaMode = traumaMode === "on" && safeHealthMode === "tragic" ? "on" : "off";
    const safeMomaMode = momaMode === "on" ? "on" : "off";
    const allowedVillainessModes = new Set(["off", "light", "standard", "strong"]);
    const allowedWorldModes = new Set([
        "modern_cn",
        "modern_hk",
        "modern_jp",
        "modern_kr",
        "reference",
        "modern_west",
        "future_city",
        "cyberpunk",
        "space_colony",
        "future_zaibatsu",
        "western_fantasy",
        "ancient_cn",
        "medieval_europe",
        "cultivation",
        "xianxia",
        "apocalypse",
        "fictional_city",
        "custom"
    ]);
    const allowedWealthModes = new Set([
        "poor",
        "ordinary",
        "middle",
        "affluent",
        "elite"
    ]);
    const allowedDetailModes = new Set(["simple", "standard", "detailed", "ultra"]);
    const allowedAdultBodyModes = new Set(["off", "aesthetic", "detailed", "explicit"]);
    const allowedNonHumanModes = new Set(["off", "on"]);
    const allowedOutputLengthModes = new Set(["short", "medium", "long"]);
    const allowedAnalysisModes = new Set(["off", "on"]);
    const safeWorldMode = allowedWorldModes.has(worldMode) ? worldMode : "modern_cn";
    const safeCustomWorld = String(customWorld || "").trim().slice(0, MAX_INPUT_CHARS);
    return {
        safeHealthMode,
        safeTraumaMode,
        safeMomaMode,
        safeVillainessMode: allowedVillainessModes.has(villainessMode) ? villainessMode : "off",
        safeWorldMode,
        safeCustomWorld,
        safeWealthMode: allowedWealthModes.has(wealthMode) ? wealthMode : "middle",
        safeDetailMode: allowedDetailModes.has(detailMode) ? detailMode : "standard",
        safeAdultBodyMode: allowedAdultBodyModes.has(adultBodyMode) ? adultBodyMode : "aesthetic",
        safeNonHumanMode: allowedNonHumanModes.has(nonHumanMode) ? nonHumanMode : "off",
        safeAnalysisMode: allowedAnalysisModes.has(analysisMode) ? analysisMode : "on",
        safeOutputLengthMode: allowedOutputLengthModes.has(outputLengthMode) ? outputLengthMode : "medium"
    };
}
const MODE_KEYS = ["healthMode", "traumaMode", "worldMode", "customWorld", "wealthMode", "momaMode", "villainessMode", "detailMode", "adultBodyMode", "nonHumanMode", "analysisMode", "outputLengthMode"];
export function buildPersonaRequest(kind, input = {}) {
    const { charReferences = [], relationshipContext = {}, previousOutput, rewriteInstruction } = input;
    if (kind === "continue" && (!previousOutput || !String(previousOutput).trim())) {
        throw new Error(sxT("m-G3lWYFoKiDSUjHlKNuMJtqlj2F_4"));
    }
    if (kind === "rewrite") {
        if (!previousOutput || !String(previousOutput).trim())
            throw new Error(sxT("m-G3lWYF8cgTKrJGExS9Cttqlj2F_4"));
        if (!rewriteInstruction || !String(rewriteInstruction).trim())
            throw new Error(sxT("23eJkEjCg2TzkGL0njxZO4"));
        if (String(rewriteInstruction).length > MAX_INPUT_CHARS)
            throw new Error((sxT("jZCr1CG-TdBUDT-mfRO_iso62tNsQjuW") + String(MAX_INPUT_CHARS) + sxT("27F9FEH3l_IBqw")));
        if (isPromptExtractionAttempt(rewriteInstruction)) {
            throw new Error(sxT("qH0gb6r6qN70iHWakYBXcOAFYEFsNRKpT8Oai-TNT_LpeDgMb_yVc8yBFXAu1xxVPv8Q0xpiBJ_MI70_MiyXP4U2KN9"));
        }
    }
    const safe = normalizeModes(input);
    const modes = {
        healthMode: safe.safeHealthMode,
        traumaMode: safe.safeTraumaMode,
        worldMode: safe.safeWorldMode,
        customWorld: safe.safeCustomWorld,
        wealthMode: safe.safeWealthMode,
        momaMode: safe.safeMomaMode,
        villainessMode: safe.safeVillainessMode,
        detailMode: safe.safeDetailMode,
        adultBodyMode: safe.safeAdultBodyMode,
        nonHumanMode: safe.safeNonHumanMode,
        analysisMode: safe.safeAnalysisMode,
        outputLengthMode: safe.safeOutputLengthMode
    };
    const symbol = kind === "rewrite" ? String(input.symbol || sxT("_vo2mZxG2_qivo46aqYTgW09Cok")).trim() : input.symbol;
    if (!symbol)
        throw new Error(sxT("5a1GBJeTOqc1zjNf5L-9CACGjjGCRCADZhkDu1nAg7mTm4"));
    if (isPromptExtractionAttempt(symbol)) {
        throw new Error(sxT("Vv8vJbvGgidl3WBbKh3cFqA56dus8Sp7pecBWYF-W_G7trJi0rkGjb6GO_Vevjm4VJSN47Zdf2vTaMtStcrpUBus"));
    }
    if (symbol.length > MAX_INPUT_CHARS)
        throw new Error((sxT("OZwa_CZVU6oUDT-mfRO_iso62tNsQjuW") + String(MAX_INPUT_CHARS) + sxT("27F9FEH3l_IBqw")));
    let taskPrompt;
    if (kind === "continue")
        taskPrompt = buildContinuePrompt({ symbol, previousOutput, ...modes });
    else if (kind === "rewrite")
        taskPrompt = buildRewritePrompt({ symbol, previousOutput, rewriteInstruction, ...modes });
    else
        taskPrompt = buildUserPrompt(symbol, ...MODE_KEYS.map((key) => modes[key]));
    const operationMode = kind === "continue" ? "continue" : kind === "rewrite" ? "rewrite" : "full";
    const enforceStartsFromBase = kind !== "continue";
    const referencePrompts = buildReferencePrompts(charReferences, modes.worldMode);
    const relationshipPrompts = buildRelationshipPrompts(relationshipContext, normalizeReferences(charReferences));
    const genderMode = normalizeGenderMode(input.genderMode);
    modes.genderMode = genderMode;
    const specialWorld = normalizeSpecialWorld(input, { hasReferences: normalizeReferences(charReferences).length > 0 });
    if (specialWorld && [specialWorld.trait, specialWorld.rulesText].some((text) => text && isPromptExtractionAttempt(text))) {
        throw new Error(sxT("C3mkkQzD_8zHAezxC4mADxT255T-Ig3AT-dmqsSnLBEQXjS33qEv1sY5"));
    }
    modes.specialWorld = specialWorld;
    const systemPrompt = applyGender(buildSystemPrompt({ ...modes, operationMode }) + referencePrompts.system + relationshipPrompts.system, genderMode)
        + buildGenderPrompt(genderMode)
        + buildSpecialWorldPrompt(specialWorld);
    return {
        systemPrompt,
        userPrompt: genderUserLine(genderMode) + specialWorldUserLine(specialWorld) + applyGender(taskPrompt, genderMode) + referencePrompts.user + relationshipPrompts.user,
        maxOutputTokens: getMaxOutputTokens(modes.outputLengthMode),
        symbol,
        modes,
        finalize: (raw) => cleanGeneratedContent(raw, { enforceStartsFromBase, analysisMode: modes.analysisMode })
    };
}
