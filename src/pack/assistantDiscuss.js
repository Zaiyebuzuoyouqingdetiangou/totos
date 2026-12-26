import { sxT } from "../textTable.js?v=0.67.0";
import { r as readReply, C as CUT_REPLY } from "./ball.js?v=0.67.0";
import { P as PERSONA_WRITE_RULE } from "./helper.js?v=0.67.0";
import "./idle.js?v=0.67.0";
import "./boot.js?v=0.67.0";
import "./chat.js?v=0.67.0";
import "./panel.js?v=0.67.0";
const DISCUSS_LIMITS = Object.freeze({ profile: 60000, message: 2000, quote: 1200, log: 16, logItem: 2400, revise: 2000 });
const SYSTEM = (sxT("sYsxkarfA-hDfSPTD4N19JdpAOQpdEHiiUlgC_FLBidtPt-Fic7FcBPbDql38auPk8tKWSX6LS4h90yqwycEvEJM_XoyfCv8gNThR6L38nQKWNdFTYuzKw3l_FNQO-sQC7ct0_LMi86cCAk-6p3-rPQyZbld7KBn86VQAOFv7FYMaRJTAT8ByVjcsaAYJvRi6W2EltdjwdHOkDBqPaHVTVKeFMjQeQolh6IUmaFUjMow4TYXgi5ejsgn8iw6MhjaGGHk_pC2hOwjI3J-jT4hKjqJTLw8Ulwebiydj5_69uU2h-xx8Mjlmb4SxQeFEe4tepUFIX9_MM2MJnzQcNlZ7XRsBAr0UI9nqmb1LVxCGa_XqLVxoPLeHIVH2LBhPhO6iBV5aStCXDWQpIZDYOuTEl-hVB0xIH_QZPnQNqjdr7_5_UFrQhA1vws44ZwSZeixT4yMIs1fE-akWRwnkcJVnuBzF7BH6KLFJFpO4r8GpgLHWhb7Y5hpK0C9sijqeqbxvvPIZgp-VvUl9qJegx_BWvGLRgbMHtW2A_wg3aYgNKyExRi3YWnDJhBz81t37LA05D-chyOfI7dGWpB2vtWYf1rC2wUyVeugq5kspvr2p3b0-zqc7rViqcKf-AlseoZOGn7hKG1X3BIdhZXhYVJg9IpNZGXUd_c7TwrzlrRZ7vzS9x5rkTrnfEgb0nDYlvPCRjHlUsiin71qSavSVDDhfIlX4Ymb4IZPBip8YDi0m2FmP_0b-klpLvZTwTIa1i2IFbTFVTQ-WK4xL75SjiTHw_VuCkWWWWbQZJsWK21sDwBc_bMrQsDJ2-KHRbYPM0fq20yQZ5nVY9Ywll3mggj7kfvsgd2F-fs8UKrkQekm") + String(PERSONA_WRITE_RULE) + sxT("1Eu2ATRmMdzn-sSWPIczFQCqGPGiYl__4ht3dAwFKnFLcy9PCJlsAY3zI5kBdC-41Su5cUJ7fYdboS2b5PXQycO9TkEXDLuh1nHSa3Jvs-MXpY75O0sEH2H44E120-5A15waiHO2ATZfch1On7M52EGSi4pI0_ljMb7cSwTfivOAc5qzv9NTHch3fIkQzRd9xtTNm_YP_TjPnnmZhtfIzMgvzoj__8fDnBAD-BoUBOdY59b-cCOIg_Op8TG04rgxSPmfeTiZX5oEMtzOUiST0YLlXgFnsJHrSzZv9v6TjNx7CEUEd8c-j14OOuoRAX1tb6mUm5Q9wUtG73CBtbJE7ZNekyKJkaUWTGZxiqmj5fjUatvG82u_RAFE_E0w94zmAZ0DQ80yWuIt-UEDDdf_ASntHKCKxf58MhMzCzGZ7XxuuWMl0utot4x6rvT2V9TW9-cjKZ-0wpLW_n-v-mVG9l3CrHroY4eUgolOBYdW5-pJ0iibo6CEnwnXfixo6zRr9HcoIYt23ffWb0-_dn3xf17XbD7tSCGY0pVf9hoWRKt2cvqoTCkzWdl4JDpnDyb-sq0KVREXXBgZm7iGOtjdD-s0dBZMzGzCmAmMB_hvSJBfPXHelUEkz3pZ7dCqbgvQVRRup3KUrx7oGDNwu8gKL5wn_Ki8mjrYTryroW0VVXSLxPif6SymakuvRI86mU1jsZa8EmA0ScUMlV8OQYAbBjEAagYgpTxEum7moR_hau46brhXjJ60v3enf1POqfKRzbKG4IVDMv9kvPllFoo02NDNef6Ly4jgBLTiaB5gxbUzN2wDg9yk9qc1DPpnSuLGd6SJvK0RTL6CFB8ya84ugkdpRyetY6cGOrNzVuxHEYzhJrMzUYg_K-288PPdArxjV3y4MtKcjboWM_11MZc6Y0nnzYu2YovviY1dscaPTI_DCZdWbvrvil226B-U2FWLmS25Onuu5T6gkC2LtFciz_3blM5pg50y0JKudBh-VXE5Rgl0i2L3MO7eC1dO38FJiM0003G0FyY3XXIJFbzhhjj3QA1Bxkr816Pn75S10kZ-RuHYbYxqpIclcfWXXcNrPqRZ0rYwD2JjEQlz5OwY6gnMiPcnlNx7LTpSOWu9EdfUgLkooHb99hiOhr5LhttN3Uw_XT3o3AQdiGeH2MtyODhhihZpQGJ-heJcqm_ukISblFcUJfuG5jodcgyoeSfCIkJW7UKBSRA0OjuQvoAiR4lN0OSOPUp2Po5qjk891xU-rIH6ppkoOH5874iGqTxhkFLREVygDq6dIfxqNhf9FgNv4_dbMnOaYIMYGIAbKGOJFT0TDyUKHXZ1pTNCyVcEztrlaUU1bFHCiqTcTivay6TUWnCTq2qlK0N1pyRNGr8HyoLajLJve8GHceb4Z3u-Tv4LT7JFsmd6chbsubjAbUSpWn04S-M7nJilGfnWu8S-A-f86PG-6NxMS4LMjp5xkdlaTCH6RN6D2N-GBGEJIyqiIOVKd4DMOWVroQCVvErguv_5KowHNtEZcKZy0O4sjHmrTjDUofRqBqaVxCxJgEjiyUOCCylzF0TwVW4ZUKJfrb8wQHBWnn6dhw-HS_e-i1wiGcZSy_xVBzj1R6y7KlDRuvBjzlMEXMlmvFVvAKMs_ROXykUkeTqOGtQ0LH1WIFM6zgxKWxh4o3Uro_MfYNmdntP8XRNn14reF6M0lMaD6NZZHCjnDsTCtjQBd3U22SCRusPAjK_aeaAciF2-3C1haPR11rlY5z6aHbymZoFhHQODXAMjWt-FQEa"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
function buildDiscussRequest({ profile, settings = {}, digest = null, log = [], user, quote = "" }) {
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
function parseDiscussReply(raw) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    const got = readReply(source);
    if ("prose" in got) {
        if (!got.prose)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: got.prose.slice(0, 6000), revise: "", cut: false };
    }
    if (!got.data)
        throw new Error(CUT_REPLY);
    const say = clip(got.data.say, 6000);
    const revise = clip(got.data.revise, DISCUSS_LIMITS.revise);
    if (!say && !revise)
        throw new Error(got.cut ? CUT_REPLY : sxT("Fu0tlPIxDJCLNSBakO9_1pyuPQ4sPPlrwhquhgU3"));
    return { say: say || sxT("mGQlEaM2_EmITTpRVrVZO4"), revise, cut: got.cut };
}
export { DISCUSS_LIMITS, buildDiscussRequest, parseDiscussReply };
