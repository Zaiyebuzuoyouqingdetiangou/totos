import { sxT } from "../../../textTable.js?v=0.50.1";
import { extractJson } from "./assistantParse.js?v=0.50.1";
export const DISCUSS_LIMITS = Object.freeze({ profile: 60000, message: 2000, quote: 1200, log: 16, logItem: 2400, revise: 2000 });
const SYSTEM = (sxT("LAjSze_4ObP6CcYwl_INb4hGRT8XExJ4DYULuohPJLjDDU1N8W8M3JLxpsSvbVqo_L633TBD1GVjYFSZtYVgZ2BTrb2cwu4SrVnTw6Wg6zCDmm6TuD4q2m2ol83aKCzOAsdLUOrB7bC54Rfcd-0iE4HGPY1wKx50Vvdagipba9qA7oOoxFceb-ejqUEiCXds2zRCWLV6RHDIs-9i5aI_lfOLaNJndHaXDFVGolyUw7Ij9Ja_fdyujLcLeU0yFzkXyF5ShxY2dOonjl8mybcd6uP3IxNY8qvmhrjq2kHIyhvYDVXB_YLbnQe3yUz1qbVjijXA_kUwFaQHDvoULpmfTD93pgaC3vwzfJXdP45Q6YOwFD64rGuph8oZXt-pEjaZVS6OQ4xhbcldivUmKMWTMu6zEFLUYCTG9J9AxOsbeOZnFgW63qF3HmKSGJFGVhXK-7LaZnj-Ex0boGvVntkYarFrwTfD2wroH-LBWPbeLps19HRxy2NrGRmfVBeb4LP8mvhzoem8eXcR373YvCNmwgvOM-3QPh0aSsw5HzBGPhyG5ka0aitFwkmg0GJIQDwTOuWWNQoUubbFnW8XvVnvldYDC7vMbtUx0getk-tcbHiHFT8f-1YvnvEsBkW84xrtWSGOnVAQyo8pNwrpTr4YDlJXilnA2YEoXP3Yg3odmWyHr8oRfK5mFvBSsA6Nu3WxB3vKDz53qm6j3p23PmOpQNEsmJbEPa2mj7N49C8Ql9rmCDn7CwLUx88xAY6XW-NVYVcqXmphp8y1csPaUgn55j48uHCQFbX-ku4q9OQfPNz58IQA-QxFC4t68FXabtFhD0Ipr2d4FIbhWPZEdqBmvc3yNG3nVuXjkV-8MWSUFVhKBmRsOON_Ta12AFLU6piYQLzhMuaXWS7S87Rc0LEhKvV-9F7n-iIjGV_KDqvVr8TyWE7kNJtqoNmAiivLyMJzXAZzjQBxLAnUn955i0BPZtVs2CYWL-xpEgq0YGa5BNwTw4LUCaoCZHCBqHzXJu_UW2z6RXptiECBwo_5gcNGLBQprJnOPJT8aKjIgBTWlt9002vSiueJ4aySHZIqg2F5uZau77xuZeyitJbChaxqMzhMvxg0SSBNyrUWx6Rs19UYs9IWYQ81mYpx-D0-T1cDlh-l-3rfVNQc6iAw5D7b6fWdiE1KI1k_uzpgkjjDX4K-Un2e2zcscX4Rr5de16lOGeKX-FBAhCpwG-_0VelPUgjZf6S-fAt9GRBPc2z2GRzCTg5caoFTNhRbeWG5nSgOxhwguqDdXLbYNeN6WlpXIjiqpUZ-Yzu8uPl_w8HdWDutFq2D5ftQyjRuZq1GV1QvfGNy-trv9Kyjq6TsEnV4eWmfDOjolXNpB9V3onrmIyKrTdW09hVfuY9nJiWf8wY5-Zp_0cep3kYBvLX7K6yNIoY6nVLZImwbPSS8KrZ8WXzE0S8hQtRFZm_EjEqps3xBvvK3MTC4EMZ0voyHpLWLdMKhJAPEkaw_KL2wPAD37EusoR_wZAzrPR79pmmUKbHOYP6EIf8cruiBkuu9ktxVpuIAaIJOr64bv9FADBipHD-YeLXU8rPXJlYDVQlp-KQPj1qd7S3-BMumE_1zjyyCpJSnR1LrBZYvinQKryms9d8UtO2n3InXKhRky5N2iaQ17JU0HOFjKxNGgGLUuXyVwcDbxkbzknOmUFjJVBAloBKYlLGIXLe1IuqrUa7rCQ4okN0a8mqZUwm3FKiGarfCYFxMAvz8dUe9R2PGAr5JGfMFRmKneYX4Pz1fUrSI-KAmw3l8Pxh4xUlZYHQmBeJWBnTH-L9ixpq3WgLnEVXlIrJcwTxQs_ajah1VmxE6As_6YUwOYDWMjWLAVQh_UJvCSRxwzLOMm3TlF8nF41zspijUWGW3GGAe_qV37vQVKDArzLH6L9BoUR74uzCyB1AVzfzRQdeArJ_XlE26G7kOdpsVYzcLs3tl7f3QyOYD7mpkQIfr7OVeiJ1SuanXmDFQqfhJbyJhvj2AJhIPMqeiihzklYqI77bA3VtUeuGVQteWBOqGAXjUAyUrrZnq"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
export function buildDiscussRequest({ profile, settings = {}, digest = null, log = [], user, quote = "" }) {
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
export function parseDiscussReply(raw) {
    const source = String(raw ?? "").trim();
    if (!source)
        throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
    let data = null;
    try {
        data = extractJson(source);
    }
    catch {
        data = null;
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        const plain = source.replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").trim();
        if (!plain)
            throw new Error(sxT("rC6DJLLguexXX8byd0KlROY1YlSScYKzftv"));
        return { say: plain.slice(0, 6000), revise: "" };
    }
    const say = clip(data.say, 6000);
    const revise = clip(data.revise, DISCUSS_LIMITS.revise);
    if (!say && !revise)
        throw new Error(sxT("Fu0tlPIxDJCLNSBakO9_1pyuPQ4sPPlrwhquhgU3"));
    return { say: say || sxT("mGQlEaM2_EmITTpRVrVZO4"), revise };
}
