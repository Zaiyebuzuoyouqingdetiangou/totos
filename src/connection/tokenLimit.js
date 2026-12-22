import { sxT } from "../textTable.js?v=0.56.0";
export const ROOM = Object.freeze({ think: 24000, floor: 64000, ceil: 64000, most: 131072, fallback: 30000 });
export function outputRoom(need, host = 0, own = 0) {
    if (Number(own) > 0)
        return Math.max(need, Math.floor(Number(own)));
    const wanted = Math.min(Math.max(need + ROOM.think, ROOM.floor), Math.max(ROOM.ceil, need));
    const fromHost = Number(host) > wanted ? Math.min(Math.floor(Number(host)), ROOM.most) : 0;
    return Math.max(need, fromHost || wanted);
}
const PATTERNS = [
    /max_(?:completion_)?tokens?[^\n]{0,50}>\s*(\d{3,7})/i,
    /max(?:imum)?(?:\s+allowed)?(?:\s+number\s+of)?\s+(?:output\s+)?tokens?[^0-9]{0,40}(\d{3,7})/i,
    /max_tokens[^0-9]{0,30}\d+[^0-9]{0,50}(?:maximum|max|limit)[^0-9]{0,20}(\d{3,7})/i,
    /(?:must be|less than or equal to|at most|<=)[^0-9]{0,20}(\d{3,7})[^\n]{0,40}(?:tokens?|max_tokens)/i,
    /range[^[\]\n]{0,60}\[\s*\d+\s*,\s*(\d{3,7})\s*\]/i,
    /can only afford\s+(\d{3,7})/i,
];
const EXCLUSIVE = /\bto\s+(\d{3,7})\s*\(exclusive\)/i;
const CONTEXT = /maximum context length is\s*(\d{4,7})\s*tokens[\s\S]{0,240}?\(\s*(?:about\s+)?(\d{2,7})\s*(?:in the messages|of text input)/i;
export function outputLimitFromError(message, requested) {
    const text = String(message || '');
    const fits = value => Number.isFinite(value) && value >= 256 && value < requested;
    const context = text.match(CONTEXT);
    if (context) {
        const value = Number(context[1]) - Number(context[2]) - 512;
        if (fits(value))
            return value;
    }
    for (const pattern of PATTERNS) {
        const value = Number(text.match(pattern)?.[1]);
        if (fits(value))
            return value;
    }
    const exclusive = Number(text.match(EXCLUSIVE)?.[1]) - 1;
    return fits(exclusive) ? exclusive : null;
}
export function wantsMoreRoom(message) {
    return /(?:greater|larger|more) than[^\n]{0,40}budget|budget_tokens?[^\n]{0,60}(?:less|smaller|exceed|greater)/i.test(String(message || ''));
}
const VAGUE = new RegExp(sxT("Wqlw622fYh6uC1NpkmhZZGjKpFiHtiCAt0rYWOAyqJE2gy8rOV58c-8_R6sxyvPMpuPzPenKGEyrXPNqVc8Op2r4jkNi5ICL3Cz2HKogHN60gb0Ma0drIEnKa6GwibRytm8Gr5uZTcrGf5mSwTh3Wwfm0IcOYPXIxMuqziGxezpGMo-CAlJIcdYcXNcSlL_dcnLhXq2qajSL9ojKGCJ6DMbPSz1y1kamQP_URZmukIy7A2CfP-O9mlWBc8rQANIry4Ew65_p0xbbb3h4Yfwe-wHiWTyp4H361T2H_rQNXLj4tbWKnnz4i8oQRnOS7UzTXHHqC0WlMjMan27IVq4bXSNLdDlBWeuRG7fscPo6FjCtXI91hbJEWErn5w-Z3vDRQ1NzuQecAHqA0KALI2-80YlQOJayOcvV7BIds023rteg7Vt229H1Y-5zFP2Uem0ztwe9vgs3pMixOkGugeT1mk3xRGCpe2vKmUG0a0kNXh1WoCa5JkGoYCoUW0Gfc0ZwMs19MsEHi4TBdXfzxEn4iwPNFiX2HyQXYojf3L9ixAUBgnnQq192g6Pa"), "i");
const NOT_LIMIT = new RegExp(sxT("vJ9nr0AI-oAEqNmdPJFxYBLBvFfLl_cd0FW2SycLTL_lPQmDpGGXGVFX3S9m_rLPqZBaIH2bEuXAvku0HdVI2B5ad1V30vMZgskiNcp75dDZ6KjsDJPUZrS3bWunyLNhaaGdlPn98MZ3nfpp--bC6lU2lsJydUdVFkxocvnSL8eiaa_R8DOOob3druz3MvLOYdRi6raeidCldWTmD6Uz8i4gVwCzex6rIMpl4npMLYeXcEH0Xrcdjzd3j5fft-jJrGdeXUrJvwmi-WCwO5h9rjfPF-cshWBx-UnH_n05fuOQEdyP2hsSuies_VuudmTeJtVWI708nV7yOO7XoPQBfqDd9A8uGCSSwQ02a1ID2P8"), "i");
export function limitTrouble(message) {
    const text = String(message || '');
    return VAGUE.test(text) && !NOT_LIMIT.test(text);
}
