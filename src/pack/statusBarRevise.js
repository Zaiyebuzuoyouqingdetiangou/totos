import { sxT } from "../textTable.js?v=0.61.0";
import { i as isPromptExtractionAttempt } from "./helper.js?v=0.61.0";
import { bm as STATUS_PLAN_FORMAT, bk as STATUS_LIMITS, aQ as statusPages, aP as statusKeep } from "./chat.js?v=0.61.0";
import { STATUS_DRAW_RULES, statusCaps } from "./statusBarDraw.js?v=0.61.0";
import { statusShape, STATUS_ONCE_MAX_TOKENS, parseStatusReply } from "./statusBarOnce.js?v=0.61.0";
import "./idle.js?v=0.61.0";
import "./boot.js?v=0.61.0";
import "./panel.js?v=0.61.0";
import "./ball.js?v=0.61.0";
import "./statusBarClean.js?v=0.61.0";
const SYSTEM = (sxT("8xo9CQbVy-5OB7q7ETTzJ0ehH2eVc8BxbN38a71UYTymEO4ntkwFlBX0xBBhDXGksx0TFRRz_qAOkkghe_Cp-17luhAoKOGiPdM7B9vOG6KbCPPGCAdfXwgkcJ1jiW7DdDEUaWrVxRrdjm4SlRSNXlkpSsb6wNupuWyHzZIO5x16-2-64XlXWgzMaSutmDrrh04M9TAie3aLP_-h5s3BZ2q-8Dv0rGUTal4Z54D1_u_94H0dToe1dV4MN0f3decfdsCiZHxsVPLkBIPuAbbsMRZRfcR9fAs3J7apOXe361fKyagLSmPWxWhZbkVqEMWqwg-zfDZo1rWV3gJS1nTKfo7pSCAAyfzCuAvDzDHRHRF3sQs8I_yc5UQ3J96GRr5i1sWIfmZv_SdvXVAftaW6U3UfAksYkA6rE1_T2sewCAvJiqyaqPpw7LJoSraZsogksZa2WRpFh7q08arONeGoU_zbRaXJ3OrZFZ7b3WHpBf-79qu7tqqruO6Ndfk3rgiKd7HR1H7qBWJ_aavc7mLgmspJdW4ykHDKr7k8C72Se5YLPoojPrtDmYJen4hXdDPOVO2FVRXJv2cL9wVAxgxtFr9Xz6JFj2t_4CAsCNtVlaQwRrqfots6lORe3A_GkbtYhMZgkFl4NSE3U3ocleX2zuFNPlC9A3dY9gTONFagEOrDHBjocAhMEmbLZAXdnPnZSaijxK-8r8Z8BR85a97I1ESfJOAebJ1Ax-J5tFhD0dsNu13ST9OV_Zly22lKBgq9iQGWQXpm2cY8vrpBxw_RzdOe0LH9hNcQCjIPL995b9NGwrI5LXY-XJ9kkLAuGlor4Mw_CBLNMCzVZyJG_I3nbgXfd3UrMkkQMrLA_WE_jCHLw4P_lmTrDdzzyJhSmqCRQiQVAffZdVd0yn5V_FiFfRHT863NIGG_MkMiqmpi1vQvCJWppsErWOf42l-rXlRx6Y4tvqnIeyB12uiMCpZENif21f4MtDFZYnFB1rvlp7PLa_oaXjSsEjIgHCGLQOBzS7EuSVGV2vqFafoQSARjLdsjTdx3VDYsEjfleoTJ05S-5rFQUSn-mVr2ozNtn_qDXKBJ0E9T5JaZTfotymKB0mDe4sdMLRyE6eDSZx4Z2-dYrsRwy0PPjbx3VdZx40URysMhJsysYmhyUqadziJ51Z2QiMYlICShECXDakROQYZahztocpOm3susEfJ18D1RXby8YUmVN91343orISm-e44zhLYoL1_suuBH989EunPeq2AwQpLxURdERV57X0XcvlLIjJzb1KJIT046BQvRwgtHZsBX2xSqaWteiUkLtzISQTh0su8f12H3AyPUqzfrsuzfRHmSDFg2iAx8aIoQ1QLbPN86cof-7uGj63AFlMwTwKQvnUYw0v_N07dS_PSNMYzoB3WGd1HrG7ztJCndtyhUOp0DfQKZ3la4RIs1mbn81bBuMtr4nTSzzvRoQ-lCTp3IPa-4bJdK2krY8h2uC2-btWcAjTyWiPvodsrH20s2eXHG_1v2y8oUHpmWQqcYqSahH-O1fIB8qWWhJKhuGMp3wD7Uzj5YlS6uCX0fExDaSBq16lMH5oWSmkkRVPRYDjqyc-7X_60TMhsyK_KJALR9WafkzUkolRK8CHThU0Dpg-W936kAa0KgI5NZnKd3rK9u34xthMIn_TIL3A5glFo7vQTh-Rm5G-NyRFpKo3wUFXatSB10FjjmvLiX3K5q5H5cHJEmx6d6h-D5RBgAcFquirEAQl6iIZUMLvlsZxy9Js8zmBWupuoWRuh6HiZ23SMMURN5trvnTU-JGTIkxqi9tLSRmk9Cq_02uGm8nvb25lztKsi1ZtmvRDzVlFKVftAjflner0VBMNq5paIObFfhExjo_VhS5umQBEHb1e3KAJMYGlIXQEBUEL2C8DXTK48-5b2Rxknn_8gGNzkaRXa-vuvloaSQHqRWtUZqAH9OL6x_ex7AKbMV-JyVdraG0gax7ZQuw5zghUgqgMh36-zANK6J7tnUXKDypmpbLGg748OWwIVydR34Ect3eqortpMi0Tuq7EfidOt6_HUzpBF7qkEhRHa3ubJMJZHabaIiMskcB2EUjQIMptsFh_QciIJMRTgrSJsIbgoxr4Vb2qRN6m8u2woVrgyZBVWDmAz8ho0ggE_61F5G3PPAAmpNhgvnRzZWs-Db70hxzRkLkmXeJn133J8rxtzq-lUSWc_8GPw5GDMeG7pG7rlaITc8CcGKQhQAh9vZaDWfY-jZQwn393tFej0olNoKm6OGohoMR0_1_uiM7u0n0FTNewqG-7xfDydfTvMJc5MhNaTYf8ZUFnq5HjO63OCUy8erLbIdG2dsizDMLUqzFz7JFECBkL3xV-6D30NG8XxWMdwo4bR1-52vw6lR2DjoDOAgruIvmJYVCrMqS9J3Kir4Bm2jMizoom7dWEnXilXPN_Tjq_Gubk77ZAueDQSTLAWfdQa7abZZPIfqAbprsWgefalpEnAXLRJcNERi1A7iUcmzidPHgKQEEYBLTUQhcx7kItxLIHLCkDRxQx61R7pZsACCzoB1_lUXtkxdbIcwR2v-1rfAWJpc7XUecCf_iI2TJZDEk5cmTWMMd9r1CkFrLP2zRDsY9v9Xx2yT7wY_uRdoc0x3JOWUXginxDRHFL8NVT-dpp4zzjSAP4Pnt3T-AH364IJ6Nya41rMbgtY2WU6zOLaZSPWrB3OU3WChfy7Hrm9pZUoi08VZSE_OcOoku6azUB-eUMUNvnhYxO5Lf_b92Nm5jxWfLPd8lIw5DaD9ZBcBB5NxCmF28ebquQbywwHmpmJqShp3Cjjiah9ceviM8gbHywq7pEpuiG4KXPoowg3OKZIKM4kZYsCnQosG8GrPK-MuBy27Szpa1XPXdG4j4aniHvfnh97Yb7Uwpf6t4KimipIPdIHGCkamZPStiiS8IAjqOjE8Zf9j8Nd2u-J0QjZ9N8Gao2s2cqO-b2OYPUOh5WBvtnct-a16jmGdm7vhgGaiHsCJMdVU-grze61wHtG8NNnDyruWUghGNV5q4DvFO5EUY0UJ_8AX51V1bmuRZKzZyQpOosjzl6mGIm731GZxwJcIhT7kuZBb67yQhQokGL9s1d5EOODnEpoyPGyMQcN2oxvnQeMCocqqiBEUryaVZSoaUAtTrcbJAJ6Nb7Mndbxt9xSwhDvTXHJuitTsSCKnL0s8eUI9RUkfIz1BgHAKd02NBHgsu3g9Aw3uIlOCIGNpQTzWtxcyE0_qnYcK2VsR4OC09lIGJP-uyu3gLTDkKAUcNW1K_ah3knwGKU-AqFK_x0hCBNkf2mO_aKeF1Tm_CSBoGFgektYGwum0PlADpCuzSkPD6Spmuo0kvmMiOjUcuVitLiFsYOXdokr-RidAVStfILSVBrDZvEQDTvEJdd8Oey") + String(STATUS_PLAN_FORMAT) + sxT("XGjoBjxdOWgk2C4c299cVN1jc7Bk2AaYoBHzcx3VJOQB3ag6jBMneYicZB_u-I0kx5Qgj4") + String(STATUS_DRAW_RULES) + sxT("o9kiH43JVFh1vWsSvVpqPrdCzFUTScpZXlQPfrzfFvOV0_KGnwMRCFuYiiw8BESfEn_OvIvz540w0as7xCO8rabNoODbI-ikUZPspfmB40Tccz9buVYfnf4CErooUrwA9BxIuDI-UI2YEo_R1E4mzsw_Y3xWNOAiBTIWmLFMcQnMkzBFWXZHwB0dU0C4g0TW873yC8uH-7AGOdaCXyOa6NTfOsveSNNsKcwjp12A5XF9-e9wqgympAlqI9ub7BwsfmlTKKPySlQcSGmXA0OAuGIXzwWwq5raVi90LH7rw4It2QPRdL0d10E56IW4cxVYIGP2Zj1UhezuUw"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
function buildStatusReviseRequest({ plan, look = 0, draw, persona = {}, world = "", change = "" } = {}) {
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
    const caps = statusCaps(plan);
    const data = {
        plan: {
            routine: plan.routine || "", wardrobe: plan.wardrobe || "", home: plan.home || "", routes: plan.routes || "",
            items: plan.items, keep: statusKeep(plan), pages: statusPages(plan), ideas: (plan.ideas || []).map(idea => ({ idea })), look: chosen,
        },
        draw: { css: clip(draw.css, caps.css), full: clip(draw.full, caps.full), strip: clip(draw.strip, caps.strip), item: clip(draw.item, caps.item) },
        persona: { name: clip(persona?.name, STATUS_LIMITS.name), text: clip(persona?.text, 8000) },
        change: want,
    };
    const shape = statusShape(persona?.shape);
    if (shape)
        data.persona.shape = shape;
    const place = clip(world, STATUS_LIMITS.world);
    if (place)
        data.world = place;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_ONCE_MAX_TOKENS + statusPages(plan).length * 5000 };
}
const parseStatusReviseReply = (raw, { keep, pages } = {}) => parseStatusReply(raw, { pick: 1, keep, pages });
export { buildStatusReviseRequest, parseStatusReviseReply };
