import { sxT } from "../../../textTable.js?v=0.29.1";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.29.1";
import { STATUS_LIMITS, STATUS_PLAN_FORMAT } from "./statusBar.js?v=0.29.1";
import { STATUS_DRAW_RULES, STATUS_CAPS } from "./statusBarDraw.js?v=0.29.1";
import { STATUS_ONCE_MAX_TOKENS, statusShape, parseStatusReply } from "./statusBarOnce.js?v=0.29.1";
const SYSTEM = (sxT("9JvsF2OWQv9QroRO0-tqdH_V2rVCZa9ycNf_Pgz9JyYZxLh1B1-Q_UJUV554CqIy0PSH1ZyJhFT2hK34TKe5I8hgZpMU-tq6C8P-kmAQEL68OkvUD3VJpyFzucv_HNNnb0q6xJ7TOAO8p47OmNTs6YiQQGC4NxAswDn2a6XZm-8UMspzJhfbevgftV0kqB7QitVgdF_S0odLqmXhbwX8p-JK9h5Pp2EHjVz3yFJaRO-wc5YlRGvWE2utVCD-DOfj_Y4RqREBbR-oJzZXgZFQxK7eAWgLLioj5jxtQoUVRMAdFGQoqZ18vyGphP4F4VQrNAktMg708wz1PPdtuTA7dzYAhXiD7h44knLgxvXfHZuL4Zdi_sHmDrINcp41c_rJ-RpD1yzc3Yh5zuSeEQvCIb3eu4U8z8IYUsr5jLWbZZWbPmfnfJRFFrw0_hnriTEWXvbUUr-7Gzw8CDmA0NAcEXieDDn0H9C5aBJkJCbHkprKdSA7wc4D8zUgOnteMTX-1rS1EdXAMdxCdUedGlRZ53f1cQ1yBsBKo0bYX_m3xutwFqtPiPfJQntWq2Ltgus5O78TzDL1ezAfeG_QlZqfbES7bXQmeuq1bIZ9d6MnUSQWCuxC-jmqivCX8Yk1uhEqWJgN7duCV4lcwWAdEeJQ-wgu_CADJ8oOq7EcAi6IzeVSiwa3bmRsn_AGbkB-bvyqf0v-vP6GyqWZANdLshf2OFluken1UANGnSUuOcVaMUMTEecwBVw_n5Eje7fQCW8OXQmO-xe_55p5OjzXPureyVpQzFmr-csBV6NZfdQuwm4hQRMzXjowdsVrxXgJT0oW4s6LAb_eaHFKFtQYQJlQBiwpYC0lIIWiFT1UcbjYZ8kGhCngGRqgb6K16YSmk-P7J_x4HAKbah7AV2dHZ4COk5OuqGzhq4A9RELJyiOuFH3LdxBT3wN40ABZ1X9NzswP41X9m-5WgDdHZcKxqRyYqQPUlX9f9BoHb5fBh3w45_ZajqRAOGiku1AWE10jaHsulr7Mr0nURShGgKi-_v7dMi_BPfGBBPWb9GohEzfsKndju4XGqRsIkNWA-X8CN5sF4d7TWLxLfNKm_N9VQP_umULWFXwQAEJJmiBYa2ScZ-tKkoY8hKGR0zSCBAqoHBe7CkvUybPC8f2zcL6_mMDzi1DQK13sEf9cAEJgJtKJPdxl0Yj6-M_JpksFZvPbrpYaj8tEL9BHruqkcx4QHdg9L9iWMFKsXThRiue18qx70otywScmLPiegLHBRJrmE-ieGH3yDOZ49RfJ_1RZ_QGu021c6kd-8FSaBl-brQuxPoUh0gGm6MU4aS9GDH0jr6wfvj34lnVR2kAdE8Cgyz2ux7xWhtttHi2zSqGYUMeLlCkxT3CI7rvvJ_Fax_-scSZMkbCp8mmJlbFgF2RGR2j8UKsRbmO4Y4uf1kgTDt_AmyygKg8zjJw3DqzerECGapkSo0zug_YVMu7Nsxaps5x3Mi6ATFYvQN6t_MUfR39Jta4wR8mhtMxLTblF0KmifnYA7jPY1UUKA630dPpasYmLe8WZltRExD0zMIDonz3vXp8q-LugsalCaaLr3FnqyHHGD0TrOAzp9ijInyAkD7sAN0P7vYZnGLWBllgS8-3aImd3soXbaZ-SazHhTeDKbEztgesRJGglo5sC5yWXXb_tO42iYxIaQnX5f9NI_aHDsEVrdvxmHrfWS-c0yACnCNC9Wixzh84wRUwpNBjuGZSAzCrnS8dGPtIa3LBvsUQqp1gyiG6lz8-vVve6TWZNp55dg1GE20u98RSjW_pw5XxMgjaAFmtyPr6ihkUE8k95dt83qI8mUQ1NWfbs1BRnljLekB56LrIG8H6SjplU4CrYAakC-LlnNaOzVMsM3En1iRtWUwj6jSdyyHwoaZ6PCB7fls1c4_nPqdj0VRqjgaDAGaTkuF_cefijg9ckcq0Nnzi3QEd3riLDkJ385c0NtWXn6Pio-ShIGBdVwCCKN1bussLC_yETO8AJGcg8_5_nYUqgDCl6wd7mjlWK3ZqiFmnMBYELU65YPXXdjYuOIvykaAJeeIQfpsHPGG1ACtZvqSmg1dIFwpl2D4trqOkJqBQHdX3_Lwp-dXoasM70HzqOC5yw1XPG2BUhFgRzMs-d4wuQXA0ETqlfBD-LWIF9l6OWppZB0ju1EDlyhNuVWK1OQ5f5CCVhj5HMwxr3fT-6QJvGoBDX0uEu2PaT3i6CYI") + String(STATUS_PLAN_FORMAT) + sxT("XGjoBjxdOWgk2C4c299cVN1jc7Bk2AaYoBHzcx3VJOQB3ag6jBMneYicZB_u-I0kx5Qgj4") + String(STATUS_DRAW_RULES) + sxT("o9kiH43JVFh1vWsSvVpqPrdCzFUTScpZXlQPfrzfFvOV0_KGnwMRCFuYiiw8BESfEn_OvIvz540w0as7xCO8rabNoODbI-ikUZPspfmB40Tccz9buVYfnf4CErooUrwA9BxIuDI-UI2YEo_R1E4mzsw_Y3xWNOAiBTIWmLFMcQnMkzBFWXZHwB0dU0C4g0TW873yC8uH-7AGOdaCXyOa6NTfOsveSNNsKcwjp12A5XF9-e9wqgympAlqI9ub7BwsfmlTKKPySlQcSGmXA0OAuGIXzwWwq5raVi90LH7rw4It2QPRdL0d10E56IW4cxVYIGP2Zj1UhezuUw"));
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
            items: plan.items, ideas: (plan.ideas || []).map(idea => ({ idea })), look: chosen,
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
export const parseStatusReviseReply = raw => parseStatusReply(raw, { pick: 1 });
