import { sxT } from "../../../textTable.js?v=0.30.0";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.30.0";
import { STATUS_LIMITS, STATUS_PLAN_FORMAT, statusKeep } from "./statusBar.js?v=0.30.0";
import { STATUS_DRAW_RULES, STATUS_CAPS } from "./statusBarDraw.js?v=0.30.0";
import { STATUS_ONCE_MAX_TOKENS, statusShape, parseStatusReply } from "./statusBarOnce.js?v=0.30.0";
const SYSTEM = (sxT("BXwNceXCvSOEJ1HXjEn_75S4nFLGtTzf_umfChFEu8bXwfQMhzRCm5Z4bb6tKzYxjFxGSVwq8yIfez0FcvQ4mIEKEFQeVow9JuEj8oL8zx-dQv2Hr7oZV4kSi29lb201sCnPqkgLltAA2UqY8_Nn0Uo9ZzZhLaRoDYcGXYHjdqj2frRDkz3OL_qyIFfjvG3yPFdFoGXeY4aQnuxFrfi4mZ_K02oXXUZg-YnuKiidP0dqv3kb5UvZyknmdJ94HCIU38Wmf7Xl8fTQ_sWtI3_DBfT9ntqyNgDggfexyRa9FMyb7aZk2XUfJI3NIiar_qp5c9bkNAYqwO7-kl2U6rCzhb-x3eLcNp7tnIheANgZy36PC3b3ZCRUeFlVIN6grKmAkqQ8PWimdTN2Po9AaY9kqorhDE9L_-rQmiHJYylwlyghMMr7CIPhAIF8qUOFBHnZR_shIYuNRTZxtl2SIamf_CTfCIqExa825RFckwgALe79ODbAgNjHwRuBHzWIcyRMeNDGScini8aD4WkzMS-0fWhrurkxiNR1NtMJiZ40rc1HcgJAVwa1LsUgju_upQYnzzGMZioGOvDNzl1473HCUks8YqbM3NgJIuvzoIN8xLk9cYCYSAylMhPhyPsOzTYYR-S-c-JXxFXsNGt8-8DxJ-5nJWxnsY6SHv5PYQabZDSuB5u5z47XJSbUtEAXOYiLV_2mGOJUPv0MSlhExoWDm_aOQgOJmrRSQPE3TM-GFz5oUtrhqBNNUCtJFCoevzTlSa_8xtkzxxJaK9vMZafG1lxQRLBaCMuo9wsixZZmdrCu8L8bR3WJSbSjEkVs3VeXPyO5FtXOxMpvzqjlR8tVd7h5OExR9qCh4V-3EKgWQsWlu99TTZVo3eHIcy7tDSy2BZi4AuSj09fIJeO9zrZpTaW8FILVVjnD6b-yOnwUUQZd1eM0IindzjoS0tA8yGgiYZUTU3NBYR0EfhNtZ75CmQkdn_5lJtGT8HOg4aHFLXua-FO0K6SUDxxd6tSlnhmbW82fa11-2kknd9akAVSK9yDpLpVs59GTu_KT8cZDQwSu2snABiSTM_1RukXBlKaUtfaJ5627UPrgYEvjcTId8E2G0BXkSyBhxEZYfGfwjCLrlkMH59g6vvuqbT_HeOoKdT4Cf6zmMU_Y2sHC4homweG2x6QbQk8GQh8t1-TChSRb194FATa1lWaFTQldRlk-_fvFB4wqlkmJ8PRm-8fPFwrXvnqwOpn92Hx4VsCRUXzUkkOj7mBIOtjc7VIJe1JuENaprjIqIFFV1eKgaHxO4jcQoWl5_5oX9u2P6MlwqrDUONBb-ohndR3093gqjpfo_tg16eo81L2Fd6KoRH0L-5eR22XR6Cgxc6DlfMLHigLqgMTUllKfO92wU6X3-2t0Eqz4Qy8LZFsYzyfwJj63i7HAy-PaxTQnaAac6x8-MiaYoV--aJVif_avEw1RuCw-jMMCz5vSM4SAbDEk99YSpL2ssY3_OXXP0JxrahANrkDI5D1aic_-BwM-Zj6KByYqbv1DWcxSUKDKH7DiKK3Yyq9heObQEygfbqQyP6dDlBoEaRrRQAOxWBODiMsOYlmgSfRs4vA2u1DbfX4ldKBTkq3mkgu8bWFZIFmumCIqWFLRZg22mlXNm4bN9fx_G4KaMjNMme5cgJU71LnzXXees72zfwEhTn43TPIHxMiVJRi5OErD-bRthUAgprONcA48ORldJtMUaxnwPoSjpR7hWXbr82-z2nbjcF_1dRunlZqoOp0zeQCCzJc1OMXY_KxHaPZiKeyQnlyJ7ERw64VWHnwscQS0t1OrXtqoYGbPUIawcfuWD5MgIkNBKpeqqjTd1ip4ibNgZ0HCrMFnlNOyesjoVW6sD0amwpJgZ62QYqK0ArR_lySO_Hsj_lzHVJ0oHsnOlUG0py7goPmXzwEsDXOaGr0uY8Rv3rVwV7rIqwj6a7HZNw1zjACpqDT9cV_3BqslqFMVZgDX74AmycHK3dCCzo0xEg_fyJF_ebpHsHBxYaz5HwvnFsLGTCJsXybRG_yhSbxSr8f8WdT-8tjM8xF0vP_xTi2V6214ghb6cr6RyQZfkgIu0eoFQ8KL2NlEJDmLT_2U0hw2vVmARLNqtGL33G1imQeiIAY02N_DoCuKHWcYsOIoKMGdXm9tgcUFskHn18si-lDAAtX0j3cX_3a63BXjRUYLCmbRKD_ETjvqe42jQZg0tGOFz4I9LjAd1aH81_yU-rM7DOP_0k3LuTMUScR_oE3bP2rUCv78VNEN2ilX4RaZ-zTwJVnpEeijYk41QEWi8u5oQj4beVOubxQ0mlkIwSpTRUshFp4dSqPCZAFe7nLjdqRjac0SAPfinWbBfq4tMOT98_9Xf_w--2me4e4hcEJbAIEy4ZkE_Ni3S3834tqZgHXmWhRwZ_6fIAs9-IS-vHn7tqZchQeFAwEsu3ZXpVGbCg8NB8l-EC0sSaLewuVt703zd-G") + String(STATUS_PLAN_FORMAT) + sxT("XGjoBjxdOWgk2C4c299cVN1jc7Bk2AaYoBHzcx3VJOQB3ag6jBMneYicZB_u-I0kx5Qgj4") + String(STATUS_DRAW_RULES) + sxT("o9kiH43JVFh1vWsSvVpqPrdCzFUTScpZXlQPfrzfFvOV0_KGnwMRCFuYiiw8BESfEn_OvIvz540w0as7xCO8rabNoODbI-ikUZPspfmB40Tccz9buVYfnf4CErooUrwA9BxIuDI-UI2YEo_R1E4mzsw_Y3xWNOAiBTIWmLFMcQnMkzBFWXZHwB0dU0C4g0TW873yC8uH-7AGOdaCXyOa6NTfOsveSNNsKcwjp12A5XF9-e9wqgympAlqI9ub7BwsfmlTKKPySlQcSGmXA0OAuGIXzwWwq5raVi90LH7rw4It2QPRdL0d10E56IW4cxVYIGP2Zj1UhezuUw"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function buildStatusReviseRequest({ plan, look = 0, draw, persona = {}, world = "", change = "" } = {}) {
    const chosen = plan?.looks?.[look];
    if (!chosen || !Array.isArray(plan?.items) || !plan.items.length)
        throw new Error(sxT("m9Iqq4qeuKiBQA2ab10moBbI1CCm0KVwWPRJJXilpmwTm4"));
    if (!draw?.full || !draw?.css)
        throw new Error(sxT("0ONQisZB-j39-OsVDcN87D7nhmk2Im44a4wA04"));
    const want = clip(change, STATUS_LIMITS.wish);
    if (!want)
        throw new Error(sxT("C4NKtqIiYgiNYOJChmG"));
    if (isPromptExtractionAttempt(want))
        throw new Error(sxT("yKoQHWS8SnYdB5ry4BsRhnXNEnl2cNOXftv"));
    const data = {
        plan: {
            routine: plan.routine || "", wardrobe: plan.wardrobe || "", home: plan.home || "", routes: plan.routes || "",
            items: plan.items, keep: statusKeep(plan), ideas: (plan.ideas || []).map(idea => ({ idea })), look: chosen,
        },
        draw: { css: clip(draw.css, STATUS_CAPS.css), full: clip(draw.full, STATUS_CAPS.full), strip: clip(draw.strip, STATUS_CAPS.strip), item: clip(draw.item, STATUS_CAPS.item) },
        persona: { name: clip(persona?.name, STATUS_LIMITS.name), text: clip(persona?.text, 8000) },
        change: want,
    };
    const shape = statusShape(persona?.shape);
    if (shape)
        data.persona.shape = shape;
    const place = clip(world, STATUS_LIMITS.world);
    if (place)
        data.world = place;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_ONCE_MAX_TOKENS };
}
export const parseStatusReviseReply = (raw, { keep } = {}) => parseStatusReply(raw, { pick: 1, keep });
