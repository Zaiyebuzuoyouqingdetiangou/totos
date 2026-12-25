import { sxT } from "../textTable.js?v=0.65.1";
import { d as readReply, C as CUT_REPLY } from "./ball.js?v=0.65.1";
import { P as PERSONA_WRITE_RULE } from "./helper.js?v=0.65.1";
import "./idle.js?v=0.65.1";
import "./boot.js?v=0.65.1";
import "./chat.js?v=0.65.1";
import "./panel.js?v=0.65.1";
const DISCUSS_LIMITS = Object.freeze({ profile: 60000, message: 2000, quote: 1200, log: 16, logItem: 2400, revise: 2000 });
const SYSTEM = (sxT("sYsxkarfA-hDfSPTD4N19JdpAOQpdEHiiUlgC_FLBidtPt-Fic7FcBPbDql38auPk8tKWSX6LS4h90yqwycEvEJM_XoyfCv8gNThR6L38nQKWNdFTYuzKw3l_FNQO-sQC7ct0_LMi86cCAk-6p3-rPQyZbld7KBn86VQAOFv7FYMaRJTAT8ByVjcsaAYJvRi6W2EltdjwdHOkDBqPaHVTVKeFMjQeQolh6IUmaFUjMow4TYXgi5ejsgn8iw6MhjaGGHk_pC2hOwjI3J-jT4hKjqJTLw8Ulwebiydj5_69uU2h-xx8Mjlmb4SxQeFEe4tepUFIX9_MM2MJnzQcNlZ7XRsBAr0UI9nqmb1LVxCGa_XqLVxoPLeHIVH2LBhPhO6iBV5aStCXDWQpIZDYOuTEl-hVB0xIH_QZPnQNqjdr7_5_UFrQhA1vws44ZwSZeixT4yMIs1fE-akWRwnkcJVnuBzF7BH6KLFJFpO4r8GpgLHWhb7Y5hpK0C9sijqeqbxvvPIZgp-VvUl9qJegx_BWvGLRgbMHtW2A_wg3aYgNKyExRi3YWnDJhBz81t37LA05D-chyOfI7dGWpB2vtWYf1rC2wUyVeugq5kspvr2p3b0-zqc7rViqcKf-AlseoZOGn7hKG1X3BIdhZXhYVJg9IpNZGXUd_c7TwrzlrRZ7vzS9x5rkTrnfEgb0nDYlvPCRjHlUsiin71qSavSVDDhfIlX4Ymb4IZPBip8YDi0m2FmP_0b-klpLvZTwTIa1i2IFbTFVTQ-WK4xL75SjiTHw_VuCkWWWWbQZJsWK21sDwBc_bMrQsDJ2-KHRbYPM0fq20yQZ5nVY9Ywll3mggj7kfvsgd2F-fs8UKrkQekm") + String(PERSONA_WRITE_RULE) + sxT("X5UbdBtzJU3k2QLMUtOFqxzT383Kb3_8M0Fk47kKnHDvr6PwkH6fHEo6Qh9SneR2U0ishMVIISjaXbtDzT0dZq-gPZwF96eb8ih9U16gpduvKKhj_5oaiccRoxyV9H7ly4xuEaB86KvUmX_MqIOxT4YjYzyaMsOiHAtygxFVuJhQLe0wSuVEGIBhAlOflCdx5OJI9Dt1ssu4GHrkUTXdDgjoTES5VrMLeDmepuCNiex99HV1UDliScLQD0Fj9isMxvbFQQiYxF-F8Alf-DtlopsHsE6xqt90Udrjkj4grspskA0inB0E9TJoUwdIpmd-AN3Izj_TfOPvuqLruDvaeFP5kmVUhQC28uuYVX8MimbS8SNxgUXB_ws3FnHg4L6ZWJIj5T9_XJjvZIPVTSOiZ23FkB1al83hvjqIFYRUo8S8SdD1KucAhmmerd_PaB4RN34w2FZK616NIHgMHygDcTTtnu1usvefmSYrYmZ83UO9h9-S61K2UVDD0hFrP4ipbzxoqwCZvIWaKG8sY7pJ_TQ9CYZ_I07uYh2i2msHu15xShQwQkLM2b_lW20A3QYi9_5WH7i04lQynenwPu-tsASWwiwI3-96Y2V_KjeRMKFLlSBjUKzt9-jJGddhnfeBlr_aFydp108Mjj1aHjJCJcUg9-Bf4_AYROaxMWLw_MzFr3R99H62AN6qQLPiC4Ppe_P0Od5dMGnWoLx8VBe9BWQKs8chrNS0snJulATdY8z_9rafTJMwHNoBEC-rPPTIUAJVxvdpvGerxPpqNt4eB6zmNGUARiP4rzFkCdWL9t92PaEQN0Vzbb9Ipp7bUgBccZImWmyUYEaQLwZorZbsHBbTpKnpI-y1-qZLcmMsminr_5qEnFK5IFqcKcbQybCSZ0GaLIxJ0VzvrdjWoFRAzIo7jvVIVScR7FGfc7MvjDW3UGTQZkBCId0N-I7dHbEq59tUV-86USOGHz6BKVPrKaGgg3M1kNRk9YbkRR8vcePX7BQ-SemqS5DqxPLXZrjLlGIh-SqMkjQdOkCFDykwxnLDBt2ndfk1plqDKB34ycLs8PMaET1zP8SlhpGbk-3-zit_2mbDFdl3BaSG5g8r8Xx_wyRNluA8i1QakXUY61of8ExfZFdpms7LXgKgWmQ5vJMMIopgbwPCJmwr56FZdH40EOqpCHWLB1IupML_Zv90o_krwP-GfIu0GwASKVTGGceZEQL3H3jLhxCm-QyX_CXqRUPYarkVOpUKuy"));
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
