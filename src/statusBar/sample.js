import { sxT } from "../textTable.js?v=0.24.0";
const pieces = text => String(text || '').split(new RegExp(sxT("NtJyKHs_Fp6I36ZR8V4h2mfwW4c224"), "")).map(part => part.replace(new RegExp(sxT("YJJVBJB_Fn6R38UuJlqq_yV-V4c224"), ""), '').trim()).filter(Boolean);
function schedule(plan, night) {
    const first = String(plan.routine || '').split(new RegExp(sxT("NCXh2bVRHd2v345q"), ""))[0] || '';
    let items = first.replace(new RegExp(sxT("pYlIqet3PxZKGzP2ksBYdh1RVw-DxcFBLyrrqo4b"), ""), '').split(new RegExp(sxT("8jzmWn6SrWzfR-hzvPG"), "")).map(part => part.trim()).filter(part => /\d/.test(part)).slice(0, 6);
    if (items.length < 3)
        items = [sxT("X6PNdVkzHN1tR2w-9Hb1NI"), sxT("X6PYdVkzHN1tR2w-PD9Okw"), sxT("XzP4dVkzHN1tR2w-HLdaZw"), sxT("XzPNdVkzHN1tR2w-BDpAYy"), sxT("XEP4dVkzHN1tR2w-R752BI")];
    const now = night ? items.length - 1 : Math.min(items.length - 1, 2);
    return items.map((item, index) => (index < now ? `${item}✓` : index === now ? `▶${item}` : item)).join(sxT("l67"));
}
export function sampleBlock(plan, code, { night = false } = {}) {
    const wear = pieces(plan.wardrobe)[0] || sxT("onS5xBNlal1WD-3A");
    const route = String(plan.routes || '').split(new RegExp(sxT("NCXh2bVRHd2v345q"), ""))[0].replace(new RegExp(sxT("8jvIWfzSoRzBucXzolG"), ""), '').trim();
    const lines = [
        (sxT("RNlZJPyu0HIpygYq") + String(night ? sxT("T3vJ66rSQKzwu882Cov") : sxT("TbvC66rStKzbu882WqU"))),
        (sxT("OzWXymUH") + String(schedule(plan, night))),
        sxT("pdvoch3QXkNGI4HT3idFZqzk9FUpEdjOPu2HjI"),
        (sxT("Cs_9Hw") + String(wear) + sxT("l67") + String(night ? sxT("7NzsuzTSAgD6ZFiV") : sxT("jht2SVWvF9O59ceBCO_ckuln"))),
        ...plan.items.slice(0, 2).map(item => ("" + String(item.name) + sxT("sE7") + String(item.start) + sxT("l67") + String(item.kind === sxT("NYa8X4") ? sxT("UR3_MnyZD-CPuy") : sxT("rHdMdK3PRCa")))),
        (sxT("1P_9Hw") + String(night ? sxT("S4L93zYh-FbdGI") : sxT("gaVNuqi-6nnhptsu"))),
        ...(route ? [(sxT("lD_9Hw") + String(route) + sxT("FYOX8w5pD-6sJI"))] : []),
    ];
    return (sxT("N-ao0VELji4") + String(code) + ">\n" + String(lines.join('\n')) + sxT("uvXUz9gROtZMEBlq") + String(code) + ">");
}
