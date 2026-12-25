import { sxT } from "../textTable.js?v=0.64.0";
import { i as isPromptExtractionAttempt } from "./helper.js?v=0.64.0";
import { STATUS_ONCE_MAX_TOKENS } from "./statusBarOnce.js?v=0.64.0";
import { bK as CARD_PLAN_FORMAT, bL as CARD_BAR_LIMITS } from "./chat.js?v=0.64.0";
import { CARD_DRAW_RULES, cardCaps } from "./cardBarDraw.js?v=0.64.0";
import { cardMaterial, parseCardBarReply } from "./cardBarOnce.js?v=0.64.0";
import "./idle.js?v=0.64.0";
import "./boot.js?v=0.64.0";
import "./panel.js?v=0.64.0";
import "./ball.js?v=0.64.0";
import "./statusBarDraw.js?v=0.64.0";
import "./statusBarClean.js?v=0.64.0";
const SYSTEM = (sxT("d2eTke0dfFHBW6CNF0h0hDprzX2k1ZyLKkxOlR0u53w9uICA-ApCVSZDuG8QIC3QM7kWMhXEXdxS3JRgzvfyewybFHxx72MtwI9uQlg38d-smGR8te-NmiL4qzg8NFyqocK4Y43NUtuNt_AFJ6ZWNB1GUZZs_NzB___WtJiuAkG43EZBEOmosL3QWg4eVPwgg_3qyqykDwVJTp-CKe2Yv0OgvCOltY5Mij4H6xrtojSypgEZZTb9N0p3mDlW7jx9L3kdkvrDShS06Wnga_XKcb38PXVEcOu7CuLTSuknpg_v2ucqXE-deriIUShRpY5QwG0Txo_KQ9yK6gzeMStrVOOdYBDA5S1UOh9D-H2xV4S8ast2CnXD91bGWygbXEQf6LhqSp4MX-kOR_WHKyzVFMH8VnlIq5Q6V-9N4fVhboYRBM3WYPnSHbjjUa-ECDQRUrohJ8Wo9maKszvok_O0G8t3huhoI9BRIaM__rVMYvUANvjE-kJfkga2BJY8HN12OtHAiN3jAQ2MkV-gFdKPosAfKfyVjGtYMiWVjMXK3kdLgE1J-l9pP24yGZ-FFOsw3j5LIZX5bxJsHh1wP2SSdIy7T-Xyq_vA0_DJemaHaYfOTqY1GpD8_67UOD9ReDJ1hIs5z6nqZveb53aV4KeAYFSpeOevte-NRDe9rEEcmkLDL-QR7TyzoPOe_5D1Q2qCAfu6KNfZiQ1oupbFKKWylCmaZKbx6fj2IcxLIrV6AXkPsKSKLJRtTy34PqyTUZjP22Taa6sqIHO1tZQ0mBUNFiL25bkKMf83JQwofsXotBgP3AwILIfUwCvWafL_cGAtk9oGGyAczPU1klXoBppbPQbiO9bslU4YvmX4fvz1e5bq1VA_LygDCr9Nvm6tCjx2C-YWSo2CEmTzlJUqg-jNFa0rQ1KjqPKGJ46rrUZy4CuhsxUYi5hhRnG5LQACsa6KqjtaBv7KwhUcTgtMT5I3Jj-E4gH9xCpJBwXRHT2ogcWK2zioVIaeveBkUxCb1f5sRuSU3jqKvg7CCqO_eksEagPdBqF1CK_NHQA1e4wOnVs_YUzAndsu07q6uPG8YAWfUNAqwk5bSS0eetjzZMAUoLxPcLv_5ByUZ5xoRZ0qfVk7KvtwQd1cV977Xu9Bt4OLnfGwyOOygkIS_HekLXdoZPE2UaRbfXV7WiiZKF1-rBq3Of7Sx2YkNeaqnN8P65q83sfK22a4gKzhQfDVrOAah1J4AgBPKxZfGA330k_3MXExR7TWtg7ODjlZAN-6ffx0EJQPICU88eO0tjWjCs2d8BCUjfO4Ite4beTIl1gzwyn0-fNewfqexdYxx8iPnSBCBsvi-2uWQ7RYwRH6nXO5NA0FB_zJXNrv6pjsfgau_rNZ05og451lJQisnVgwRAFEc3YGWdAYo-nQHQ3gSaHHZuc2tN7CG-nQzp6TKU_c_un1PmNaAKP8g0UHUhX8kLW6twg7O2eiTAVYP6QIYFake5V2ZQNsE_mwbT-l4X3Fwv-6bVVxvCPVzdK9UJlTIL-6u50eFoyn4RJNxgXhsBQ3YonY85B28QNXLgcrfxBOw3C9sGySH9GLViZ8KflSfw0x3JCPvwFhqq6Gx6_uVF3RMNVElMnT6Qt85vWv_z0g1FAGIz5ynuAuPQTDwjB1qlATpOxGYE5O37zh4mhaCuIKra74j-Asbsvb2DN45ar-f1BDs3DHape-koBQoejqCh0aBhn1is6vCLpSjFIg_bdVrr3VFhnv65L94Uraa6gKATJ84pJo1mYDr0OS6EF2aKNPs5ZKBR5jpszgZvLuplooGVLDyseyHUfN463iRXpLeFtwljZSrmiUk_JWKdcpqWtRLQSktUpizLktHMtPnDL3DeswOuUidWk-PZa_vLTdNrHRirzLIzBom-47UZG2sa6I3njJjCc2NkCqMb2IOC3Tj3hjNy6giCQcVdeER_3CPYTFEN_1ww39FJ3Y2Mc67h64W1jv_IgVgcSgSwoOrFjR4sil6pc9sYTlpp2eLe1mnezIvCgFQVVFfrugwUp7OQIpf6a8h5wC28cHAnvkfR4Wx9S47KSFpFVOpLwVpeIXuWn0o2mOfqzK8J6bF8TX_umfPU5FFveS9E3x8mZzTq0_LMrIEknRr5U3CMOr3gWbDcr_TecC_39FMlRUEvtE7UlO5AWVDIKHWyyk6s6-NihG5simVwuMuRmXCjU1AAF9Na5UohiMtb5-YlbZ1wUEOqWQmm3q_zMpLsg6DLcNjYjsy1v0-tsYuE3im-kggfrun53zVMPv8ceXVIXnAoVFWJyV6plSvbp2wK18cXjALXo-GZtr1R-YnWNRNRpD3kaVqFFWWvD0O4bP0TtRP1q0oRzxB1pbAi7RegegiB2-3s4xs7Q0ySqcHkzH18r4ldUg7tfXi7zXMG7xlGivygVMcT2e1aU5EmWKfWkJp5x3U5fo__kJqXcAIIhNDj4NX1jLaf-7b8zKNFEzhV8YTXaRf2L-Rw4gd6roZFwRcIJ80lhYE1BT6XXDPGSroUTtvCB71Rh2Azr7lcdvVYQiMvXKwiYK4Fnxlw") + String(CARD_PLAN_FORMAT) + sxT("XGjoBjxdOWgk2C4c299cVN1jc7Bk2AaYoBHzcx3VJOQB3ag6jBMneYicZB_u-I0kx5Qgj4") + String(CARD_DRAW_RULES) + sxT("APFyZFAjhvDG95X1Afl0Ark4obrMqa7cxmo1nMFuoEwl2OkutbX6e-8_JfjsAUfT49wf4Qjo9zoaDgSYU2MaG0OiFGgfO7W417qOWBDNMmPES3_7iM6tC1Kt1q39LAcrnWZl3RMVgjFW7MYlJ491HcwOsQqPKGmsuD-AxET7jK0i7bAqM8ebQi2GgUbAW315Ac4kKKQ_Sef5tL0gYAXxed_wPqmqiBgGUimwaqB9fK_mdtYOHWaS-3xD-4Al4bbv64MO-EcYkBv9AcOWRkViul_w5RsNCZtZiuSRh4v4Kh28FwiAJfYohI"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
function buildCardReviseRequest({ plan, draw, card = {}, change = "" } = {}) {
    if (!plan?.vars?.length || !plan?.looks?.[0])
        throw new Error(sxT("m9Iqq4qeuKiBQA2ab10moBbI1CCm0KVwWPRJJXilpmwTm4"));
    if (!draw?.full || !draw?.css)
        throw new Error(sxT("0ONQisZB-j39-OsVDcN87D7nhmk2Im44a4wA04"));
    const want = clip(change, CARD_BAR_LIMITS.wish);
    if (!want)
        throw new Error(sxT("C4NKtqIiYgiNYOJChmG"));
    if (isPromptExtractionAttempt(want))
        throw new Error(sxT("yKoQHWS8SnYdB5ry4BsRhnXNEnl2cNOXftv"));
    const caps = cardCaps(plan);
    const rows = list => Object.entries(list.start || {}).map(([name, row]) => ({ [sxT("XPG")]: name, ...row }));
    const data = {
        plan: { root: plan.root, time: plan.time, vars: plan.vars, lists: plan.lists.map(list => ({ ...list, start: rows(list) })), pages: plan.pages, ideas: (plan.ideas || []).map(idea => ({ idea })), look: plan.looks[0] },
        draw: { css: clip(draw.css, caps.css), full: clip(draw.full, caps.full), strip: clip(draw.strip, caps.strip) },
        card: { ...cardMaterial(card), text: clip(card?.text, 8000) },
        change: want,
    };
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_ONCE_MAX_TOKENS + plan.pages.length * 5000 };
}
const parseCardReviseReply = (raw, before) => parseCardBarReply(raw, { pick: 1, before });
export { buildCardReviseRequest, parseCardReviseReply };
