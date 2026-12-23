import { sxT } from "../../../textTable.js?v=0.58.2";
import { buildSystemPrompt } from "../prompt.js?v=0.58.2";
import { cleanCustomLength } from "./length.js?v=0.58.2";
import { isPromptExtractionAttempt, cleanGeneratedContent } from "./sanitize.js?v=0.58.2";
import { settleSelfName } from "./selfName.js?v=0.58.2";
import { splitLongParagraphs } from "./paragraphs.js?v=0.58.2";
import { normalizeGenderMode, cleanCustomGender, applyGender, buildGenderPrompt, genderUserLine } from "./gender.js?v=0.58.2";
import { normalizeTarget, applyTarget, buildTargetPrompt, targetUserLine, settleTargetSelf } from "./charTarget.js?v=0.58.2";
import { normalizeSpecialWorld, buildSpecialWorldPrompt, specialWorldUserLine } from "./worldview.js?v=0.58.2";
import { normalizeOpening, withoutGreetings, resolveSceneModes, buildOpeningPrompts, OPENING_SYMBOL } from "./opening.js?v=0.58.2";
import { normalizePlayAs, withoutSelfRelation, buildPlayPrompts, playUserLine, PLAY_SYMBOL } from "./playAs.js?v=0.58.2";
import { normalizeVerse, buildVersePrompt, verseUserLine } from "./verse.js?v=0.58.2";
import { normalizeAvatarFormat, buildAvatarPromptSection, avatarUserLine } from "./avatarPrompt.js?v=0.58.2";
import "../public/char-reference.js?v=0.58.2";
import "../public/relationship-context.js?v=0.58.2";
const { normalizeRelationshipContext, buildRelationshipPrompts } = globalThis.SuxiangRelationships;
const { normalizeReferences, buildReferencePrompts } = globalThis.SuxiangReferences;
const PLAYER = sxT("rRaz0fRF894");
export const MAX_INPUT_CHARS = 12000;
export const CONTINUE_CONTEXT_CHARS = 36000;
export function getMaxOutputTokens(outputLengthMode = "medium", customLength) {
    if (outputLengthMode === "custom") {
        const chars = cleanCustomLength(customLength);
        return chars <= 5000 ? 8000 : chars <= 9000 ? 14000 : 32000;
    }
    if (outputLengthMode === "short")
        return 8000;
    if (outputLengthMode === "long")
        return 32000;
    return 14000;
}
export function getModeLabels({ healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium", customLength }) {
    const healthModeLabel = healthMode === "tragic" ? sxT("FWyoNIvi19XHz5dg8Wa") : healthMode === "scene" ? sxT("bgxgBx7z4PW-ApxqEeC12E0pGMl8xfFPTz1VRrOI_0jv1Z24XlZ8uhIQmCR0fEQ6opyL2Uq1Olnce3cFR_vAQ01WTC48SzRuagGNOdUdUmylYG-LoJKuWm9h_im") : sxT("lwBcNkaCX8Aiz5dg8Wa");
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
        elite: sxT("8smX3ZtFTTy"),
        scene: sxT("Op7t1OzpTSdvoMqyHnhrukgWnISUfYAvj7M8Yb5i4z2t-44PruJKOx6hxVT_8CNZDzf")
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
        on: sxT("3LHtQKaKUfrlv4CdeQgl6P0ygtUw5_Vp"),
        scene: sxT("yn7J9eWgO3iF1vQxA_eVW1TNJ1yP6VLOwt0wsG25NtOsImGjDAj9s420Zn96mDUSLXIKZU7AotNzi9DsQPC0Qaa6F9LmN-6dPN928ONCyuT_2I")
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
        outputLengthModeLabel: outputLengthMode === "custom" ? (sxT("077Ki52S5Rz7SgYq") + String(cleanCustomLength(customLength)) + sxT("z-Ltn53xzcf")) : outputLengthModeMap[outputLengthMode] || sxT("BZ-F9H3zt5k")
    };
}
export function buildUserPrompt(symbol, healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium", customLength) {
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
        outputLengthMode,
        customLength
    });
    return (sxT("UoIoaYj6I7QglvczYoEb1uLMSeTCg526MhV1urrk8-L_OMkRR8RBJMaTAnID077ihAucqCoXu5PoAtZ56wuF2uL4OHx9dVqwKmf9ZVDtKWCBaeeF2G0EGKvJHjJ4gw6VXJ8vfy4j6hvoJRGkcI_P6GITQRYMWWajOBkzrF0RiyXkpy_mBCemc3eSm0ohAUrijjIFkGt4q3Q8k2yFIMtu-Rz9o6Q6Aa4WaKwr4qYbEuxsQpD-KT1zk2wNHcitP56Q9N7G3qXi-x8JJUaoPrDJswQkIPFcZsDOEKsLWYmfMcDyXCHPC4J-jVsi4cQH-DVua5SV7VCvx0prAEXeZUgVkQqYzxNUK9nqiVSMHTdeS48e2XiPWUlJPC7VcWFXyTDXWOM5uTo7GHe3JhFoOypTRbFUkEqaB23ToC2qCtadqkPaFnFalPT_XJlf9GUVkX8BnND6jU_IA9TYc0O7rIa39GbF2Z51_mnDQndsburdcGTutjVwLs0ZkJMehhN3WnRLkm-KnG9u8M6bNI1up5NxK-jztJ13NoDTUhB-ph811n9TSYy9KjS1IYaPR9W2ty") + String(healthModeLabel) + sxT("uJ87xAHCncW2EjJGbTQ_FN0hcr2jzy") + String(traumaModeLabel) + sxT("fYLxCUfPX37WyIW7xXT0D6_KDg3LPshPuSrnb0ce") + String(momaModeLabel) + sxT("uJ87xAHCncW2EjJGBOqnGW34EjBjzy") + String(villainessModeLabel) + sxT("2S1mK6XbM2QtPOHIg6AT8_WRPZw") + String(worldModeLabel) + sxT("uJ87xAHCncW2EjJGhcVLGrpHwl0jzy") + String(wealthModeLabel) + sxT("uJ87xAHCncW2EjJGWwS8u6rYwr0jzy") + String(detailModeLabel) + sxT("7tFfo-Bnu3AmB62zn-7iwXwfeZnjawOVery") + String(adultBodyModeLabel) + sxT("7tFfo-Bnu3AmB62zS4wiwYAreZn_dkOmery") + String(nonHumanModeLabel) + sxT("uJ87xAHCncW2EjJGPWMWMcoJ60Tjzy") + String(analysisModeLabel) + sxT("uJ87xAHCncW2EjJGVA5IeFqHGj0jzy") + String(outputLengthModeLabel) + sxT("klXhJ8PQQ-cVaQWBytDibW9_SUuIYdxIhlznHGMwh7-fqUJwjkd18Sy_Al_-134iDfsHVMkg2-2fVZXSRRfppYRw2EJf_J6I364Htzy4fyyU8cQ9HxamdM1ahkt7vFDsceikF5cjNKM6R-LKGfspdUfO_c2Vbk3DxufhMEx2Pr0X92NjLyI_u4YpjV0Fih76bXw0as-q0uVBTJ_CGZLX6X4kU-DnWkDUfOd5GpGvm5ILZ6qopE1DbrISSErcrfr7Y0qzkVLTVCxw1nIIf2GJTWEyPXLZvFube1CJIg03ala32lLhnpxkJrltFm7Liq2G39VRTSGRs0W_mU9LMe7hvAl5kGHM0ixz8NjJSnVRICsom60ii54TMCVmAV3hh5SNPYT9r0H-vyITZMMkR_bQTruMCuSgbboDBTBbaAFKJpgSYiUwMEbv8RLtYmVKUjohGsZM-ihEJeCF4S4-t1UTqJ01wMQPn9H3ItACCtWGRDToOix5p8ZOVl3YPpE5lPmq6WIIGxKhKmkDYVETd5tgkohJqvQR4ALIy0jRo3F_cuJTXSafFVMD-VdviT-9nmqtWtUQ1V_qVb7qHPNEUGbXgDlDGU8Ri_0-jJE3HNHetOTRP4N93z18rBRtQ5JkGM1aVMIBHXkKec0uhPa6m2hnYMYOmtiLsmPz8Qs16F480U14eJwmw9gTX6XrlzxDnpwJlFqAhnOZcSDoXSkKWUF0wMfTkf-3uzoZwaj9utUCt2LbhEwm7swK93baeNjBPxqOtOyHjK2XzzOpsGEnNi7uOReX0s4XquJDq12UYtfq8ImNf5W-5gj3J2gcmRvFM7eFWPA-RMJJcRDiLWEzbk4lb7r14eLmnl1R089cF6u5BIvIBoJ5rYCVmoTmSyw4XSKrkOfX0KTCA6fQcvG_FQra1elD1TXbwLBA2EW02-l7tYWrnDBskPgfEJuwgLGDI55gzxiX4z4PLcH_-hT1rqoAA_rvpJ8Ib4scUFoYit9lv5sWiMbAVAqIWUpsh3GQQEOdmHYA6zTzC3UTgJnu-tigyBQMKUpUk4hmjlbL3s29oP5m8BQBL-WaNj562Fyd15RPygjk1ejO5LlS2DHxNeXv10IqiN4XCCrnZZmMXs5jo78Qz-fdlrW8dXvE-S9liv9xc4LmojDE8Sq_ATb-3fPWY8xUpdk7IBY_FcIe8Ye_iAq4u-e09d78S7QU9gaINiBIj8d1qXMzavdpxThfrJMmZ195js28jCjI5cPXMQ08yo-85rSFALHcqaLSpJCjRwtDTZ2ql83D2MtHgzpB8KkZFrOdAfVtKsfeEJqY9Af0rEhgzeBlQSjkwBzdTP_MuSSTiH0hwpTcETrBf95e9kF80XqyTh4LsDnhioKehYtu2t9G-nj4IEbutFhCPfUgDpmhRsnQiyeni4OV-CoqYwphEDkSOtKJ7wkJIZMRAqzQtTL_V2fNBEyJCHWS__4oWOwNwimk5eBil37cfcGAutvMg-YEM1La2HLeK1a6a5IKVXQkGM4d-N7f0isnOJqKxAOwmC_bdEK8g3P19p5Vd9snQoY45HfPO10qVsHw3BByGYripitQxzVCQmeiGiFnUHC4ma31tvGonc5GZxLtw1AaYVd7nEmy0yEzRFx41GSyJE7CKL7yvz6TbCD74FJnYIagLWa0LyPoO9RrPdbU5-3DhpMwLK8BAJZ1JnPWnCkV58MPsWZQRb6OZAMny8B3sV_1tWPZtRJ4-TZo8SLvvAlYwzJdhwPeRm2KTHEeXvbbX2o7i8FKlJ3jjxxoccM-p6b4nQcVS8byNyj0hMJXq5Dz6IeJROUOAbhiQrIRvz7ruyvyrmKtAAPDWVCmlKm4YEidJeONWbxltHlTdXf6pGAQ4XRxAjPSFV_Vta9DRVU75bJkG9F17tWcJveBHnc2byz4Li3_8F2e38LxNZsjhiRS9rXYFFRq0UUTgairhnVUaLY6nU7CVS6D1-V7UeUfW69TilW8FUHUaxgDRvwKKQzsKdmOAV8-FYbvzt8cURbMTCxELpie3oImiBKNcNp04sJ6yDP1BZsrQLN1pS8ZObsoJr3VmENq3dQfDoWxcU8EVNFMVmSZSiFsAqebG1DlSr_Qsq1eaHnNpMRSBBtadaK4EDN12W98rlJcnkxD46z8JNo6SyYxEUbNFMoY5CXqNTWpdzzfzP16T6p4pR0hb3SwJa97e660tcIkP6qmDSbRTDsUS6kK026NQucx0dhN8zd5_ZX8gxfwuCfZ6nhMcmAXm2cGKg2SY7CY3RqxuKC96TYOK_l6CoC0CkmAEQyBp8_oDxu90eFqhadUfx42OOGRziiuXP7EXWGMotWaObYQsXCIP0RYi5R8zPQNj9tvsUTwUqKb5VwJ9eHE8pOebi8yENUbJRsPw23rYSh_iV5cHAUPy165vgtmH6yrTTlQq28TNlHEmA_7VnF75QMFtJ6vSeqsYn_bq7KiCvO02IpwYPpJT40n_vXOg6SKg_n0IIa9XsK5azaPQ-FJaXRfC1BuzxoKdP9HRe21Mj6rSb5oJ9QHmOeoVZ-lVbBs16UJteM8kwZaibLwL_R4b9HmBouSoK0BzjPtFRepCSSVXIUvflXm63Hda-z5kEsO-49clZ_EO8oMooLDfjoq8pXiWW2aGaxfOKBigTlBVk1DHDbz_PkcW3MHZeKhfdrf5363XWjZJh1ld_zdsCql8CRjd72pf40kPWMfKlbwdQfp3PvmtFg1rHM-vADxIqIKFeEhKwx3MEYQpy6nQu1Bz74P5LyfAT_gHPXS2tOny2lITi3CRcdVuepJ7Ca-akm4neF-O5yWB171E-8AUJGvmu3HIw3fglF7vrmoh2dnM43TA5589dfAI7gWtlvvWcf8FL7pOyTU9Ywb3JrLiEjaRH9SRwk9ZHzgn_ySLTnS7OZV8gxjKzLNbuf8CQ7RVWAlxhr_z9Wslov6siX7NzO4ayPTgbDJlMomqwRGdUCT7gAabfOOTuud8Pcm_jv2Q1n_Vgh8kSzI_87MlcmZ_M8q4mivA9dTqwUG2ducoQXgDB_T-aRgGN0bFd5jsunjN1_ecmi22j2vAMx1uUaiy-oyf543Cc-mILHw9WgpiqqvPkFliVxzQfUUrNr9PpMiQb7VK9UJTcMBFszxFJuvntJbiovWAWKIMmN8XbTj0IGa7MWCzjq_m-OP0JcDA9QcnWCnZA5sHv54n1ONTobxEvYswmBfxAvsia8DcmQ4ZzCGimw3caJmczeRzDOljSRQhKYjjZQdm1leh17CswkyZpu-FyJw1BsYGgLWEDBnPf1v2AZTHAElf24bB-VDGC1_BE6nzoKvGNKfn8TBy8iZH3Kl6cRKrKiZ2mLz8ydbof79sZCiH7o0l-A6hNzHjynV00obtPGKVvVCybTUfHwQ5WasmGnQPYkZCcaZcYFWF2j8ERK3gEpCAarBUNb9cW7q0DEBhLf-uMKQEXkDqArOFRV2DLRynXc4mMOKxAfCIDm-sReHv5n-uPton2jZearLKRH_v7LsfLn-Gx1vxnZfZHYye-zELd03kAH2sbAJ0Sfs2NJJIBJRkmBpiN9rdTC2jNvZyWLaHx5qKMWTEXpTR6fg4FY7NofMj9seiZupwSihpV8oJ1L1cYJK7FhfBmQ14XlvWtH0ekIf1UwpSK9q-VZEx7nR9-tUAk9gRsmFlyek8DpvPERllAsyrn6aqd_40Iq-NmSuqgaXcpTzI92K3bTB63O2pSTwfEwV-e7r6aZtxryE7YdNKVweogVNCp4GLatQ65at7aNb428Aq4w-nJRuYI5Y4t203fhYlYDhPdAuwR5qRvLzTiMirBNp10l9BqJUrZW1ZwmUoSUuhnSWaqjUTfAOB1tMuqnmoYiJSHa2VApQmUu-Nzn6n7xmeNnT34Hx1Lb9GjEynNBnyN7-5w6w3S376MZbG7edpGKVyR2tuwDzq9hLatqZkgpRWZ5r74n5daBE5YgTHmb-WHrpop5xwCEDlCMG2ymPTXXV8chsu-kr9mFEvADOOf7HG_NPo5u3hwzccpdLG1-pOXMk7upUt0WFwKdj5zxQF4vVZTKazYo78oSto-zSZiaIc77YpMjTlSzlgncUJiDsx3TXKZMffg8ZJ-y8Z0_uYypjYgmK1QKMWYrfwCvc_JAt-hunHsLYiNFK0CVAwTumDnechjwZMyzJjbwdi7Bvj1ONutj1eP4K_wmcT0SIqVpOwD-cPN2RAOVMmSgDLWyK9xZjgXtH3CJyBQ1XYtNCYMZAPhOJfu9B8Q7oLbjMCV0xGxL7X2d7Cz4e8sEtZnEMCot5tQsGwA6NqvT4LpyxPQ8EC-FRQeTFMiPIKEP_bknULpUVMNROD8JPMgj6lCfs7qK6Tad4E5kDQIiBbeAV5DmdqYGWwHLP3Hk72525-65ku8I_iPxPql6kn7MPHQvgCfwJRAH-Txi45JfROczg7vh9R2IhvnBYrCIOTaKSbRe2fmI8x9GIFiQf4PYWSx4eRH7IV7q5wllxc5V5STi1TYoUD7o_DX13yEHRLiwI119UHWfe5ExEjzirmKyfyua-1UYJ06Vfdx-no7sJXUKyuwNOZOHG2i7Jais_UUWXhoPhxEo9--THlit-z0PiOQBcAUvObUwEMnpTakoJTHU2J1s8twws_p7dI3yu7bCgdZEU4nFwHQWLSGKDynPEbd6A0pGqnGlDDQ_DrHTZQCh0875YHlb7tQiMW37gyVcbgRE4prDThrJuhefvN6svdiRvge04nTQS_0xaNNWhaiwLkpQPZnXm4eySGDIxlXTpVqJCgIkAvQ9L3ql7S4HDkXIBglkVqK7IB8C-LKJ6WSOBAuXY4QqBA5rWkKn5ZU8YvcK7dqkrsYRIneOEdzVkRZjgpRs1eDssKlYyNXylEBQS1Q9-XQ4q9z9qdi_erZcJ0Otq7TrSpZ9UyGPDpRLxoPmxLX0k0G68Cyn7D6to2c6KTMaUeJLXVPZaShOC0-1f0Qf8V2b_KPBWKfJaZ4A4CyC16-c5KZh7JQ4bHrbGN55LLswrQ1cPNlDxvkV5jshfrNCsB0yH-EBq2VNS7MnVniC9ryfHEwNmpZpj5vFURAcPgjLozTo5tl3IprZmKP0hJNgToQmpkKwaz5k53S8sOjZT_Fp3KHxaL72bv6Bb1gsn-7KkepYBthnflwCRtwIxDDcF8Mob9WxXQSdWdvJS5jqU4ygNl8n6eVXotAESEGUtT61MpIrCLPPoD67HJBHt37r19oRDMtPgo0wzZfGO_ZgKfp_lEdjQpTrmBfVy0QKc8wHwOix1mo7rQDGQRdBfaFEM6rbUlxrcYjlEKL8NY54xqI-sInM7e6dPrcM1K2HWyX9GyYzznbDqPU7nM-IhOtCuTdT5Xp-DLxhuTB8gHbid6ofrevx6wHygNiXWKEoQoXYKIro0d-wMSVQZ3lPPVRm1Chw6JxRodDOhdBFPjIHKW5-AVz_5X1bbFmzjDFzE-xHO7vkTxCL0VXIJFKlR27VFGBVrvcAnDxVrxcqZXOUygXSjuowglfIwpdZnXeKtHX9QWWX5_OuANEhD8CF-z_7LBjTaCE0gtg5b1LsTttDG8JfnODcKvSIU4uq5a50fyT9cetM_t1C5D9lIEBZZIlOwZ4qE93PPOAHVXvOKw33fY6w064wIcMuCzysVwenYA9TlQ_fpHv988KVRZC9_ocBX6nBDPfxLW26QHTMpuvRHQRhnW-dnAUcvIUCeiLCHQFXdNipefQ7VzGM4_hmRsklVjnlWVaw5az6XobklkgsoBu83-wLsYr4PZSkzNSi_vijnEGQzKwp7ykRvW48qSzUUEcZpzyGX6IxuWti7d5uoUYaWGqcRVMvw4trqIU2-Q5gXZYAE0_I9nDSe5Tk-4H-58cBYFILT82IFXNnMc57l4zpc5nX2c6rGaZW8kzBkHzPv1Jpx_8TpRwSQo6x1yz1YA6PcgyxIhlP9NsGmJpq-FjfLu3d-3zXN0oxoob9WbKM4MnEGC1_4mfMTTLiQ_WHvXQ4bi4wdLeYB8a8YawscGpSB_TzaXn0VQ1sqVQvXgem5IShehpzGeQvI5ek-DiVBnKphpsSMFkBkNbQ8Q6-FkPDkPT0kCjgogIOGhSMK-Rjwpz1e6iltfJAUIUCtCiGGqbpn_USwq4K321_vzxenD_b92uKoyEdulxQ1RCqbP9UU5FgvEzNTuJcagBrvNMVZV8HSAGnljAxXaUMEZVjxsvYPEWQm8PxJYR8gtuaOXanGvjjVFGPYk5CNijU") + String(nonHumanMode === "scene" ? sxT("T9jz94YZv9TP0fYyaSm3aBSuwPR6TnsdWy6l-IH6vJQhhIhLro0wBX56R4LuzoFWVcPmUJ3oNhI6DUgN9ZQuKYuyF79GSJ1oBm2dNCgaHernjclJ6YdUsm8WoTOrbBWz_A8bzEPW_9bbRK7gLjIVAD9Xz9sKo5c69fdGgtgW_3S7Zo-dbqqInPL3fE0rdBYHIxdt5jBzevtaOBmeryD1izh6") : "") + sxT("fOorhpeMbBTn9UeK4ZryZgPfi3yrMo4avMBg3TPuVcS2GrZh1aoFDsY8neKVcD3AXS06eOZ-XBn5Dr1XOuUVpUgkpoRAZXEjkpsTgkekyaTwkqzupIsFz7w2pW8Js8EapdGz1D1okV1KUnsK-S8BPyINR2wZVHwSoQfgQK5pKHH6I1cXbAgOU9B_BLCH5AsSB2Uq7XZLro6UhWXDPtMZ3dyoycqantTBtr59WINUGDVJN9AffCZPf42PLPoG5qOHk39KrNGWp26EUWeRWLel0WbQos2PE3t66dvt4sfn1RehqJQ5oXpRVkzfB-iVJG0zoU0a-I6ZL2LMTOfsJMDD1mwEmdwLrOTW6Wif4mofOp4je402_9DOYa6A8Av8g6ZL559GzHC9znJXwcodHFdBNMhkRwiUqqmOd3VWu15zlPJAewMk4Oj9Q9gyjtiL6AUutRwp7d_aj650mG4E4E8oAqFe7qRClOz9_DQvdfnl4ZFPY5JBSYKmXS_0fnzVxNtmSAvZEmwQMRcvChCdbZBofZlU9ERJXgcHby_eU_vON73vQjv0VtuT5GHAceNgTefFZ3q_eKxRcpyRxqO6LP4lJv0DKDp3WWNA-F2oTWdTEUlSskLkkP9CC09qSEG9rNcfZVIx6whwrxlFuwzbFbQYJp-ZaxL4prHE7zIrXbbZAMQvGn95CQtQTWefpPNUWgmvDKMHez_ZGAmTGuwt6o1yNUrnfdcx7PBgxG1_99ye1NMl1Gzgo3j1lLUP_YrzvTklOJg44qGeofvQnZBi2Kyfu1KZct-yxEWa7F5v5rTWJkrJILdJBStcUCiyx1AddMPjuIz1sGAp_Ue3OFqsVRN61j-TZzTF9VDAzEV_hGYDM96C95qpAC69cUn3AcpRJuBD-MQjJJ9pxsJD4n-c93OxGeKFJ3FpcqAbbSBQEe0NeLimUssMqEhvpxTz3PPMWRf2HfBAJiFb0ZDV6Qq1dubSd_eLIeM0in_BK405IF-tUP_fXsT_e7XQP8LjLI1_NAd1vOPbAIDkXUXzDtvvC3b-8rMSH7Oq1KNCPMmTuujODXtNIUIgq1Jye99oDruCaAxPDkShf9_QcM4gpFr51q7Qo1wJ4A1Ql1lOvQtOyELVHA-BEkVlJ4TiUaBuaHJMqc31unB05XldDvqJVkZIhFsOsSSUrDFJERhXE6wJfHQhW4fs7YQN5MndMG3gKWFlqmiWr3WA0ttckSZrAdNBDSAPJUqitjQ") + String(analysisMode === "off" ? sxT("aU-yjI2hH_EOhkrVAQBIYR8QnYxuFkd5la1m2Z_UHxqHqIafG7y") : sxT("aU-yjfoNbcpOhkrVAQBIYR8QnYxuFkd5la1m2Z_UHxqHqIafG7y")) + sxT("zXGKknOF_ZaJkwk__Vfo8p3-f4cPcs84VCDCz79WO7C1TLpQ3suMjGkM5wd_qoFO9nfLHNJPNOGf_jlzYioqQMgFoxUNl4Tzl0x42A-4HPECrto5_C2ma1iaWCK7R9Bc7rukIeK1Sxwxb-M0Hbx6yLqU2qralcOUKm6_TTZv4UNSpT2mW1sN2oRigxAWCqBxo7Waylh0SeXaSLzLtC5G146wQ-TTg_6F22-dzbwdJB9mJbs_vfqGSjAMsShOwrtMT285UdT0wjvR5DyCFyqskj7x73S7zbqUDiiPvV-ayOMsRcXhOJjNCZ_7M7CZMHFBJfh1d1Fcp2Vo5QWrA3LLXgGClN2EJg3GbGUP_Bx1wEuloVg3G8QH9IGoiuLZaw0PC9UX_r0gSuqXzqDbguaFrERKrRDmXX0KZgumD6qmilFsQHYsCXJKQ38uuRJ4dw_rZ-r9wtE4xE5e4Xej0B5hcdgYEmnLUW0OTvuozBkAVRZfQDrYjPkry3u0kQYmtIgLk6-jrzHeEQbeEWvETKA0I4teby2_7Nl9weReCkCH9FfGjCrUJf5E0L8Y6Vu-b21ZR3N0dtD2IXfbWhlwn0Hzt6kaEIoTCJOAwid2P8ImWPAXjRBVfeiC3b4wMh-95IKSIepXSK4h2DmGUcJRxS0DfsqKhDgkNL2rlSrfiXo2sowBJkDMEvIz3uk--jYj1TJQY4Mc7bzbzGnQGZAGoCpfKerbyqSJfSKsyVyw5OF9BLO-wyoxxyCHshAAYdolg4EAUotINT0Gay0KsSAeMHFk9WLa0_bn8fYDAGkPTLzmkYZcBDdJLvvxBhl9eUphLs902ctRk9MqVivnj9F6WdlSc38aFMCzyNGDobRIBHMrtzOozsuINA5ovqoV3M8JRmm2V9xH9os1tr9lcJ4th7d_dt5LWTb1Bk9i4zPkExfvcbqDfJ93FGxexJAI8L9lqd8xzOOG7hJfcx1eSJV7whZtRltbvXElxRcTP8NbR2CwzousQXOn6diPzFIY-SrDjMFKoxvUMro-NVaJvUsHugnAIG5knftW_0s0IeRQV0_Y6JhzZdhXzASg7T5YWy8gOYUaeZJduoTmxRUDB32Wh2CDygvHCe7KUejyYmH9rwebyUjaEuxNGn4a5qy5hV2ZXdvwOB-0_1QzQIOpxU8P") + String(symbol) + sxT("birY2B3ySe35xo3pODmZyJrcYFQ2h59N8Lv2kEop0TpFMFS9MEwUFu0Jicgqd_mZv3St2gjN9F0rQCq8NoykBk7kK7dgPlxTGevQXY_LjkLIryiivE6dzJnOiOIx5KYw3XeF8y3epFBl8uOgXe1RD8pI2RGLrTixJZR-S16zdgbxyrL5WQ043HbTQdsJUB-fLT1_khjN-4VSAZyqwAG8ocxaNF1yJW9T7-oxK3l2snuUuSd3AMIHdnl6CyQfn6LAsVTA1gob4ail00LjEZ6MsKR96s_mz9ylKy8RoT9vec2GqmROatSmXyl8qF6VMhMDUjApJK_JnlOQb0ivzonEAg6U77SXlpX9I_Xb4HIk7JBsrHdkyB1psa1_goMGDZ2crkKHn85sIA0p1vIoIFsbP7PkLCDLCS_B9829koJcDy7Gf286"));
}
export function tailText(text, maxChars = CONTINUE_CONTEXT_CHARS) {
    const raw = String(text || "");
    if (raw.length <= maxChars)
        return raw;
    return raw.slice(raw.length - maxChars);
}
export function buildContinuePrompt({ symbol, previousOutput, healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium", customLength }) {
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
        outputLengthMode,
        customLength
    });
    return (sxT("CNQZoQGyTjIATqmYeSoxMvXfYOs-wadlGZWUT-Nl47ojdflt2AFzergyuI6cu02Z4AKWUxOy0Br627ZtpM9-BL-aDY99CzsKM3tTUojv9ukbrMKea1omffRti9exnANuKQ895JgM9XGcMAVMZ8t3KtiNH_xuAol6yTGEWhvzKRGFL1-aMH6eobguf79SLmuyW1QNSqkoL6RT37-1oJp97uMLzYM5rwUWrxGX1yeOSxalID58mGzbWcU0md6ZG_MzcOHks4yY0IhnvAoZrZ-OP0cr8a75vljaZqz7w0TXWj3zL_TasBXWXubzQBBE6bpnx2doGDtCqtzPe2kzls7C5taHXrkujugRY6A4jeX0dtx43SC7QpmzCRcSu2alpLmAs5UvitCdXcuM0sXisE5S6R2dPZS7lGKvDBk9X2AOxbZYKeZnRfZCitAREd4c7FzCWVr30VsDDVxvXfcg5PvpWTJQoekhe_hlewLpatF1Ux6u1swiIlb1pJ4SCa1equJB8QPGwhT7I-XmI6y91dAqbXQ0CKfU7ELvStHQJe3jiSjoMlifH7OCVgHZPTsifklCnOv0XpG4k0auDSb6TSQcZxthkhX74tM6uokKjp5Q-ib7LN3XiOYUbHNpdlknNQ4SudwGCabw3FIpwN-KBRtGNkIQ-qv93LeLbDBBgKuLFbfur6Cuh91RjEKf1ubtP4WA1kLDwTtixLxgzWPxVM5P1yqWTGaDuX_yL5_8BdVvKs5L9Kyujc45OMulSISEJjjJ-kLV1PIZH0BXo7MPjA70xHVqYZ6R_JjaH_5yk83hz0ofpKMgmt12ZUdCDgihVF6-ceybtbYtRLo4odfziDFHNatJfyE4rZlJPJKxv0APwlmxxJl5xjgO7Hu9r2rMbAW3E7-Gd_P9YDmkKkVvqh1jk-UbR1yG8b7UEbqiYOi51lbZq4J9qcsEqqMdug42vuJ6IC91005mrO9JopRgnAN_sPJI9ptbrvGA2FmC4ObKjdkNiu8LrZ7NtvNW22wfCh0nT-naEiCArwSvANWUiVK1nAB2UgEnQ13aRWS7Srtsm2x_SXfx_qyZb15qS4bLYccSTqWhVbLud6JC9hq6epzf61c_xUYbXBIiO4Hn2ZN4eG7ZXdK6c17G2Z6JxJdNLBJ7OX2reGtLQise7bo1gUOmKiIxymaby-wGgLG73saJnubfGUzkWjvkON8vjSZOJY45C1S9Pk71KvU7dojlkF4Ew9U0nEPAtZyi10_lMeAx5XwFe2Y4_O98Vn4F328kPzJ9jxCO8qtm7UXKuxJRtX2UXiZl_j_y52Px9lQMo9ct8e1isFMoGlGnTOp0UNvHksQOUpDhTKVtxw1szNuqwqajCYWS8c-MY29irTfTRIsowI_056FA1ic1QJml9u_H5KeHvlOsYqgHhxkPub12zCX2wxZm5Ca1Tp9Q_w9sNN_VHX3JjtxL6XcGDCFOry77xjm8NSv0aAssFZpAa-je_lvFWNEEZDlwJSif1_0sn-zODOa_YKxxbclh-5p8ccjfGmAHrn6IaBlVqjdMr3VNglI7Vxkk-SCmvfAKyxs3tBvGk9yPNidH8ABsZFccqXf-7OjZLSFiYwBwKmewy-K2btKrb9KAefoo5XHZQO7rDFEgZSV5L8L6vAU7nhzVijE97rjJ4JfwzXlc5cQbYr_zkjWs8TgA7OV9fhE4Nk-jSQ74DNBKHHt7kX82aVI-uLn14Xvybg4rhEEeleKPmDEMIL9DU1qMDimM0p2CUOrzrC9PyQW6WkF4uux_3FLBv-MsFTEwx429HAUFFqyputXmN_hbkTGIL_DXmpLiww1ynFHZB-bFV2Y4eWeuXdDkYKK38R1jA41YuTw9BfNLxoeN44p5walQK3GiNxPNQJ-MguQjuLvvG4tHpe1imCeAhHEaLijtD7M9vbxiRuZMrxPrZrC9XqncZjZUvWXt2OSgq756zdQIj2u4V1JC5FnoGirT7dH9m-DKvn9syccisQ12c8yC79PR8ywDiHTC9B4xamdUr9IXioDMHTnE6qfgtRFkBawyCBZ1RpBUH6eJac3YK71exifdrPPnGCRwXxVsG0Xz5j-7sx583t_kCdlAo0xK8TFY_1WK4zOy--KKZ-BLORC") + String(analysisMode === "off" ? sxT("Fp9V-ebQ2Ft9_-iw6LRLdhHEIF5_Pq6bUNOc4coiZQOpKCvNRUgdpuE5-FwNwDrwhTybVh4d581I26L81cLc5xoJ5OzLIw") : sxT("NXl1vzNzDeHOJr2_1jmO3xC8a_FQpOKpR3_lu-2tGCnDMIcOVDbpOwYl-x3VEqlPUbklUiC5BA-9d0zqPNcCNDzhKN9")) + sxT("2S1LfPM9xu-QTegmsqYHO1XlXmf") + String(symbol) + sxT("2uf-fdNXUjlfc9WTbOKCA-b8") + String(healthModeLabel) + sxT("uvXhJ7Ndxs6k1mI_") + String(traumaModeLabel) + sxT("2SyYk5-l2uYOXaAPxOomoxKZPZw") + String(momaModeLabel) + sxT("uvTDbRLk1Y11y7I_") + String(villainessModeLabel) + sxT("k9f3GgAusX4L2I") + String(worldModeLabel) + sxT("uvXWdSeSdp6rS9I_") + String(wealthModeLabel) + sxT("uv4soBOMzY6729I_") + String(detailModeLabel) + sxT("zEPWDcpXz2Ne2vFvcsgMWy") + String(adultBodyModeLabel) + sxT("zEsfYApXfvde2vT05sHMWy") + String(nonHumanModeLabel) + sxT("uvTOhnSl7Lb2UmI_") + String(analysisModeLabel) + sxT("uvqxdJ2yzJug29I_") + String(outputLengthModeLabel) + sxT("yICX9fKIcJBHmUFBiPR4bJgcsTE73U8sRT_6Co83RrCWU-rCJHtdm3Oxn3CgK3YID2w") + String(tailText(previousOutput)) + sxT("VMFZeYyF-AguzvcdOYn9gbe-up7lYDj6"));
}
export function buildRewritePrompt({ symbol, previousOutput, rewriteInstruction, healthMode = "healthy", traumaMode = "off", worldMode = "modern_cn", customWorld = "", wealthMode = "middle", momaMode = "off", villainessMode = "off", detailMode = "standard", adultBodyMode = "aesthetic", nonHumanMode = "off", analysisMode = "on", outputLengthMode = "medium", customLength }) {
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
        outputLengthMode,
        customLength
    });
    return (sxT("XS6K2Xd4EvgUpOoT2M8alB3HOKmJcbohG4N3RmtUrqnwxRVHLOuZVf4jhUx8SBv1TdystDAjgj7bOjyzOQrm6vmT_NcAjCl94qPi1T4RpgRnZOxl8H2_vj9MvCeTaPAdJfhxFGnyP-lXKfFOXlrAvgXURb2l7jo2ADkzrLr3bSLlHXzSSw5u_CTiL-Vgd82VK3-60K5Fv9y83DUAczwhEscxEKCcheab7lc80S5vG6-7Wn0ESVbf277odSWtV7UpKn-vY3agOnYtbkCdqXqqst5mtdx0QxpG3blMLO7mbjyipK5yTjPIoUA76W0NhzE9ezMRxwL7a259brb1qgRMnEiP_IwXf3c47ztSZTrp66u26zUm5fGw9e83_VK6AC438dTjSq21GLeLK2GMP55_dszAeOrl7cfPsPjI4Og7xG3_3wpMhnXSAawhXtSKeCjsVjwU_gqdVFWWk7cgNX_GjDRnpw_jfSg9SH9uSamnXaT9ao1jOKK6R_YOgMkb_wpEtZpQKAAFwaCTsvpUdXZ2g-bdSUSvpTCaPm9Yvormy5xkK-PgXkckNGQZF_5ygTWazrDePpQ34287RT5-fI1ihi7n0XlXaMKFTqYeA-bba6JZqjfUFnp4dPqlScebfbS0h2ZKEzSgqfGDiEB3lUbELcXuObccOc0_XQ0kSTG5B8v-2Sela4C-OYo5wEZOCP5bajfMIJ_BFC5Gx4bnT5cCUPNmRC8YOZQne9-P1_KgOCYM_QXZEr6Y5UtZbePVeVYrd4jmArGl90x2D7z4LhzVn9GqxQg2cC3II1NStxr4OO4uiQcgtYSHOM9fPlBU4KoIPeg3BTu6DbwP-YpLoZLJGSKgA7rjrskSa53ctmS5htJ_meCIDkgImFJRjeejizBFQz-tw5g52LlI5uX0n6TtixYkW01WZIeE42QYbAP_SRZ40fNu4Rh7JzGYHPGXIDXbcqSmHvUhnqiiyE_DXYHyjdOg0Fu-s5tqt2nPqlmoYKoLXdsN6mCEcyu5u1GcPyPNkyWtj9arB-QFhNEp84WYHCRkBpqfBdV_Y7prdL6Luf6q_1QLrCBI76aY91QCzcqo0yrKO2qdCbw4FNAjwphVJg1unF3JqeVouH1uq_GrbN7nKlH6F8wdYmonw0LJMI78ubQc33auR7UnRKgXgK68ivojsFV5NE8hh8tHF3A-RUJ-XzITPbvg4Fg6urB76F-fOTNsqoc7DAFc8YWokmbhgzAZN4N7XA7fV2_HPYc9ZJZZ6VetIuF4fhzo4Qa7kWX91OSNa8Otukk1txh-kCoYx7MITmrmibbJenltu-eoty3Ilmekr-xBGck9VQc5b3OrhdL0JYj3lyikM57r6zeGeqZSR75pMe2PDgEtMFYfDahWObid_z3ZwfDGMetKvEasYHEHP7r7PaT0rDt7pmkNyQDE_dhJDZeNk8WQ49gXcZceCfwbG0aJvPdjNvNHILUVQw73d_NrxULUE28fYObgDHJGmThyLUsCaxF07PbJJwrd7IEg7Ss5lP_UQDqkSxaEKzhv7LtXyXlzbOo74gkWSaregG3C23-TbqSEutQnnhagXbDob7LXhbX-aX43BDxWSMzmqOKzkiy4zzwhYcElryJJWw7rb-proTLbSMPsNzq2LaaH5ENbYiHov0XfwqBCc0-f1O8tIn12Jlz0pL-wW7LIvOFpIkjBR2rqafDzd3YQr45ONIU6DvcDu1qqRwZpEsl53HeTmomfkDBoAmTIRxypaFbR75DIRfjB26Z8J_k-T9UNqy5Cyok0DuHxRjulBy7wu4yrEoEuPgvxB2a8-ZRGdyEFOJC_dDV1jnDFzjwW50QKlKBe5xv3Gh-ALyC6Gx_MqAaLx0Uq8EYrhzlW7SP5c84CwNdV3mNOOoBufNwqb_hXxJpSYENLZopu7KY7tLp9_hmcFeWus7-oWURLNmnkfS2IjnBoVnvOYF3wIBiLkOt5m7rwC3gWhTJzpWvEaNLduXdb-UHr7aNTmg7RjBfprU4VSCqvnvrpMzGeLx4rionh3yuDBsr6-8LmFyPXp3vIMrPa1763Xa3pvb0-4rjdhAxrkc3ywI-g1-0Xi71RWAqM0ZVdsLaGcWbCQHr05KAUqYIvYgvguKoPQAw2aIjvn9Al1X0bBV2hjdbyJdqqWtGbm9Bbe96cF_50J6jz4AFb6NV7nxtG42c7QvmgLD6y__FMx72arg_rKSRCLyIv7-xXwiY0Jpzi-r1kv4M2_PIP_LHaLjwVQPOSqMXopYX4T8ltyhwmrZUddmY-8SBFNQ1e5ziVvfIpD48P-ak3A_BE6CJt5LO-Kl77d1Yv0gOmYzBeXRJ3P6JaPsXfi8KCK_VMvx0Df-is8dOoKawbmpsrMeNG8uggBx_Rdm6_417tVihsOR4nlIdwOEaP7Ra94PB-jPvJqJo69lbyXu5d2dk9i9GzCK-6h1M9jBDNGICKAHJ_dhPhvC00nVO1SKS0dQvPa_tf2nNVI-dsP7p0b8fiRvfM_PlpsrYvTpOKSCWqPF032Z41gIoNZNTatnFvDBxwDZl7bxagy06PLbKHn8EgsjZQamGbUTn35IYMgH_LRCMOS30GO8rjnZ5ucY4Ppb44teatVgvAufhwAiMoXUSp0hrXnNmXhpMSLJNRskDcD71nwDlzTCadVyyA0hKSFoOgUzqktwA30mHO9Cjw0aVRz1DFNkPWRkjMPtM7nK3mCcOTHUsDIzJvp9HZXwFcWB5RZ12VMcF0xfnNl1Pv-3x0njTIIWSIRpot59Qjai9lbunlfL4VHsddRygrYjonbQqGbNIc5LoATcPsDUel5MQb33Nx6ZTZ_yt7IZsWzJnDe4TcIEqtma5BiPO4B1nWBDhpAFSxPg3ncW09J9dQpYZlPCY0zGkW-aZpHWAisc1QA7poGG7TCKbNNSJDNVG-GePQNnc3Uzi-8jrdF1U-dUFP8s2TRtTQpb4OCBbL5FTVDvUYHEPpFQmzkuKjcWr4hzgN9CGq_58eAil3SIvj-dc8rBgl-PLj2vGDVU42QJNqu7nX0Y0eBnsxHOzVFNF62J8cid1E5k09d8Sep-igo4f5k7sC8L7wAMT3iZLL424RsedHBPh7lV24JfobHkRMZ0MQnLN2DaopiwTTPRC3XWuqDgiqA_vb809ohkP29VcfIyIz9aTbsb7TwrIkE7Yo0oZPur5BBCRJx4FOCGHcM5-KInFesD9H9exGd2CWahkbIh9fNzsDkDx19GuEmta5wdZS7ZzN3cFXZFsLvXl1v9m52iEaRVXjIuHyYdWQEUUa7x2If0KZb8M0bYdzwgac4kGLz-aJXQ6EWJWcMNLb2Xr5qqUJTpid2Vo5sF7InW0niZKvk4duma2jPWsT4idWRYv4Dw-_V9tK0qHFfdCDj8uWeer1Ix4U6pt4JAFijrEtMEzg5sfdv4WaS68KgtZod1QV0anu_abm-77o-vSFxZ8Qz2Z9Fu2XtBCDpDBvEVG3nQrW6W_07_7L-Q6m-9doRFdHxskcpPnR1XWcBRnWCvdpeDrDFhZtMMf1SjcMjeNP9sQJ1KWazDfhSKUs_0PEDKf12J-in38WwnMcirHQ3MjuRwCT4nLU0oILGveJH9SomPaZ4buexc6k4Em5TyUWAN8d3pgNtJdC0hKiWwVc-Qbpd_chcT4UUwNLnPhwhKIQhFDyRpSzgz0bBwJyLS5M8aIjGocxdp7u0-lVsqNQ9TB6Hd6LHAimeiK12fNoHl9dXrfkLRlVMCUFZQjZ1XFyZYgcty3l1CAOyVdJsREgb0wiVYPH2KJQAxXFTHYBz6OiDvzGLx1FaLenDBHdb5OG8I_8zQK6UoZO8S85SdKaR5hQZ98JzeiNHBQxIh2o4rpqg0X1wCmXWP1Op0pcqK8WGSAOZYRDtunl5BDssTu5TVdtBtrYlAcRKX-vtlBTy0RIdjI7Ex6MFrTJLaWbUV25nB7W0qDbCBrLgVdxsUQowDRFkjM46L0Fr9Pa1_MBhwp_wBxb7k_cQcEbUY3a") + String(symbol || sxT("WEn8DfSh")) + sxT("2uf-fdNXUjlfc9WTbOKCA-b8") + String(healthModeLabel) + sxT("uvXhJ7Ndxs6k1mI_") + String(traumaModeLabel) + sxT("2SyYk5-l2uYOXaAPxOomoxKZPZw") + String(momaModeLabel) + sxT("uvTDbRLk1Y11y7I_") + String(villainessModeLabel) + sxT("k9f3GgAusX4L2I") + String(worldModeLabel) + sxT("uvXWdSeSdp6rS9I_") + String(wealthModeLabel) + sxT("uv4soBOMzY6729I_") + String(detailModeLabel) + sxT("zEPWDcpXz2Ne2vFvcsgMWy") + String(adultBodyModeLabel) + sxT("zEsfYApXfvde2vT05sHMWy") + String(nonHumanModeLabel) + sxT("uvTOhnSl7Lb2UmI_") + String(analysisModeLabel) + sxT("uvqxdJ2yzJug29I_") + String(outputLengthModeLabel) + sxT("2S1Lfv5Tf6XMU_H1TRxvuMXlXmf") + String(rewriteInstruction) + sxT("A3TqZDoSbySkdZ-UIFIyDrgDDTob1YJMOcWFzaT1w5u1m0sjODvbGQ_cNzmECQWU9lfffXff5GSDnbshYAraHxhhfsK-4pOvgGdfJnSSqRD_vkMw2KNvrzSQ6btf5PfwFflrpBZRP2Y0R9bGvuUVizy6szULehZvikmVj1-w6ggsOI") + String(tailText(previousOutput)) + sxT("WAkEI6Ewg4INj728OZ_dKKuAISi-OIw4ynJO-bII1gPvjGDhsuYZtuZLqejjtZW07UuGXoTbiljGbck8wRUXRp981VvwyLTDi1e92r937jUKrcR4eyB5-eU3pFZTl9ve_wyYTdBUM-Wfxz2RZNL2ir0fCOTyeeSKGudKhq2jYLmnz84laGNa6bO_6pI_dk7FKkTmb9BLpkOV7XnplBy8JeCGWedtA4eqdd84QytNcW5neiBL24XT0w"));
}
export function normalizeModes({ healthMode, traumaMode, worldMode, customWorld, wealthMode, momaMode, villainessMode, detailMode, adultBodyMode, nonHumanMode, analysisMode, outputLengthMode, customLength }) {
    const safeHealthMode = healthMode === "tragic" || healthMode === "scene" ? healthMode : "healthy";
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
        "elite",
        "scene"
    ]);
    const allowedDetailModes = new Set(["simple", "standard", "detailed", "ultra"]);
    const allowedAdultBodyModes = new Set(["off", "aesthetic", "detailed", "explicit"]);
    const allowedNonHumanModes = new Set(["off", "on", "scene"]);
    const allowedOutputLengthModes = new Set(["short", "medium", "long", "custom"]);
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
        safeOutputLengthMode: allowedOutputLengthModes.has(outputLengthMode) ? outputLengthMode : "medium",
        safeCustomLength: cleanCustomLength(customLength)
    };
}
const MODE_KEYS = ["healthMode", "traumaMode", "worldMode", "customWorld", "wealthMode", "momaMode", "villainessMode", "detailMode", "adultBodyMode", "nonHumanMode", "analysisMode", "outputLengthMode", "customLength"];
export function buildPersonaRequest(kind, input = {}) {
    const { previousOutput, rewriteInstruction } = input;
    const play = normalizePlayAs(input.playAs);
    const relationshipContext = withoutSelfRelation(input.relationshipContext ?? {}, play);
    const opening = normalizeOpening(input.opening);
    const charReferences = opening ? withoutGreetings(input.charReferences || []) : (input.charReferences || []);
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
    const safe = normalizeModes(resolveSceneModes(input, opening));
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
        outputLengthMode: safe.safeOutputLengthMode,
        customLength: safe.safeCustomLength
    };
    let symbol = kind === "rewrite" ? String(input.symbol || sxT("_vo2mZxG2_qivo46aqYTgW09Cok")).trim() : input.symbol;
    const noSymbol = !String(symbol ?? "").trim();
    if (noSymbol && opening)
        symbol = OPENING_SYMBOL;
    if (noSymbol && play)
        symbol = PLAY_SYMBOL;
    if (!symbol)
        throw new Error(sxT("5a1GBJeTOqc1zjNf5L-9CACGjjGCRCADZhkDu1nAg7mTm4"));
    if (isPromptExtractionAttempt(symbol)) {
        throw new Error(sxT("Vv8vJbvGgidl3WBbKh3cFqA56dus8Sp7pecBWYF-W_G7trJi0rkGjb6GO_Vevjm4VJSN47Zdf2vTaMtStcrpUBus"));
    }
    if (symbol.length > MAX_INPUT_CHARS)
        throw new Error((sxT("OZwa_CZVU6oUDT-mfRO_iso62tNsQjuW") + String(MAX_INPUT_CHARS) + sxT("27F9FEH3l_IBqw")));
    const target = normalizeTarget(input.target);
    const greeting = target === "char" && input.greeting === true;
    const keep = (text) => (target === "char" ? String(text ?? "").replaceAll("{{user}}", PLAYER) : text);
    let taskPrompt;
    if (kind === "continue")
        taskPrompt = buildContinuePrompt({ symbol: keep(symbol), previousOutput: keep(previousOutput), ...modes });
    else if (kind === "rewrite")
        taskPrompt = buildRewritePrompt({ symbol: keep(symbol), previousOutput: keep(previousOutput), rewriteInstruction: keep(rewriteInstruction), ...modes });
    else
        taskPrompt = buildUserPrompt(keep(symbol), ...MODE_KEYS.map((key) => modes[key]));
    const operationMode = kind === "continue" ? "continue" : kind === "rewrite" ? "rewrite" : "full";
    const enforceStartsFromBase = kind !== "continue";
    const referencePrompts = buildReferencePrompts(charReferences, modes.worldMode);
    const relationshipPrompts = buildRelationshipPrompts(relationshipContext, normalizeReferences(charReferences));
    const genderMode = normalizeGenderMode(input.genderMode);
    const customGender = genderMode === "custom" ? cleanCustomGender(input.customGender) : "";
    if (genderMode === "custom" && !customGender)
        throw new Error(sxT("Li-ZR4RreTMBmXq7Fz7wGbqJW8xTutNDAsf6X4TEc7kTQ0axd8v"));
    if (customGender && isPromptExtractionAttempt(customGender))
        throw new Error(sxT("982puIY45p7zPUUwBgXvbUmCVu794fgOEojsDdM7hvHUM2kG"));
    modes.genderMode = genderMode;
    if (customGender)
        modes.customGender = customGender;
    const specialWorld = normalizeSpecialWorld(input, { hasReferences: normalizeReferences(charReferences).length > 0 });
    if (specialWorld && [specialWorld.trait, specialWorld.rulesText].some((text) => text && isPromptExtractionAttempt(text))) {
        throw new Error(sxT("C3mkkQzD_8zHAezxC4mADxT255T-Ig3AT-dmqsSnLBEQXjS33qEv1sY5"));
    }
    modes.specialWorld = specialWorld;
    const openingPrompts = buildOpeningPrompts(opening, { kind, noSymbol: noSymbol && !play });
    const playPrompts = buildPlayPrompts(play, { kind, noSymbol, opening: !!opening });
    modes.opening = !!opening;
    const verse = normalizeVerse(input.verse);
    const avatar = normalizeAvatarFormat(input.avatar);
    if (target === "char") {
        modes.target = target;
        modes.greeting = greeting;
    }
    const systemPrompt = applyTarget(applyGender(buildSystemPrompt({ ...modes, operationMode }) + referencePrompts.system + relationshipPrompts.system + openingPrompts.system + playPrompts.system, genderMode)
        + buildGenderPrompt(genderMode, customGender)
        + buildSpecialWorldPrompt(specialWorld)
        + buildVersePrompt(verse, modes.analysisMode)
        + buildAvatarPromptSection(avatar, modes.analysisMode), target)
        + buildTargetPrompt(target, { greeting, analysisMode: modes.analysisMode });
    return {
        systemPrompt,
        userPrompt: playUserLine(play) + targetUserLine(target, { greeting, kind, analysisMode: modes.analysisMode }) + genderUserLine(genderMode, customGender) + specialWorldUserLine(specialWorld) + verseUserLine(verse, kind, modes.analysisMode) + avatarUserLine(avatar, kind, modes.analysisMode) + applyTarget(applyGender(taskPrompt, genderMode), target).replaceAll(PLAYER, "{{user}}") + referencePrompts.user + relationshipPrompts.user + openingPrompts.user + playPrompts.user,
        maxOutputTokens: getMaxOutputTokens(modes.outputLengthMode, modes.customLength),
        symbol,
        modes,
        finalize: (raw) => splitLongParagraphs(settleTargetSelf(settleSelfName(cleanGeneratedContent(raw, { enforceStartsFromBase, analysisMode: modes.analysisMode }), {
            previous: kind === "generate" ? "" : String(previousOutput || ""),
            continues: kind === "continue",
            self: target === "char" ? "{{char}}" : "{{user}}"
        }), target, { previous: kind === "generate" ? "" : String(previousOutput || ""), continues: kind === "continue" }))
    };
}
