import { sxT } from "../../../textTable.js?v=0.11.0";
import { extractJson } from "./assistantParse.js?v=0.11.0";
export const SUPPLEMENT_LIMITS = Object.freeze({ parts: 24, partText: 30000, total: 80000, message: 1000, log: 10, logItem: 1200, snippet: 2000 });
const SYSTEM = (sxT("TkJqmpDKfqnDDmTKFGMxT0xaNQl61rqqeyEGuq_N_cjsAjGyPXDvoSUN4QZPw-INgotMNJSsV2WvkfhyUDUpCsboEEb7Dyo0Ljw3MZR2vWTKmg-qUlhhP5tD6Ed8hvv403NvKV8oAhEMrxcqG1SNduCgqIolxMrXW8PLWhJ-yFiWttDN5qapN9Qv4SsaH9yQrqe-N1PqQMBlz913_l8-eiwX9S28Hxy2SwE6Q7vCz-p2oBlr4Llca51spkyTPOxcFeRADriaBH0LBinmdO-anLvmjhtqI7tncaKyPp6ceAuScGnxB-r197qduo0gR9zvGbNZgePB_JXXbe_E7KrhXyFIrfya7TPtvm_LjpjfVNqSEQ8sI_RKycX8UI4xufyutspX8XFihsvLmjDecWV98AzWbPWmtOuhxVFeqQbfo75DieM2icggm0WMF2AdxWoGCH169zKqNdIL2vXo46LK7DGm_l7c_XMMIf9MsLe-sLEqccgsGAQSu-X-5RD7TOvan-bKep-PYv134_xf-xYwczuSZ8Y_45FcLeIbhJmoQ0GweBOTnqfm61KfDoCUnbuTY6Mtx6cEBiCKel1_Rt7vaqWY7R97wgHz9wpYvwJEkaS4Ge29wsjvzkUxlHCqKXAv_XDvze91fTYc7Ia2_FIkAzzqWEvmA7Z_qjmWmlxG73uAEpeMM1_gE8O3iQDmYqarfP4o2wyL4wlk1SXyCzPRkslTapvgbDUhlDA_pWJ3075kPtk7b5s2Byf5iQborM5sYwey4jHuRxcn6U8E7Xe7lirx6yNwimRBBki01w1ypaTgwIWUpv3GkSa1-TCiN3uwODZ0zhBbn0MvQvuVCeaZ1lSOeJZjSW5y-cCheuWAfNze8dKoRK7UZ3SNOHqCOasmycgNHcNVUoy0bEZWV6GQP4vv7dzFSIvinD-356HCmv_cvGKop0K2ozyIqC5NZfjFdSLKXGIZ1c-IgQfixo4efpJvqPSZqkHFpoIoRFvUp-0bHKv2apJ-FTRWXViHEOUTtfnxdfeFkvuLa1BGr6NXBlby2AC-4t-ES5uQXDIpJSj4RW9IXlgsPzIYSWAjUGiIKnWosknO-PBiocMHlGE6KiZfeL5TZtdSSpjWDxxFtYyP58o5BK7X-3twY5NEWj-oQ4UCcwi5VJYgK4l87ihKKYM3uwXKC-tAncNq-QHR5Qw2cie56MxcpyfF_AYgoAzjA9YiLUDY5F4T72zpkLejirLufin0o4ggZ5mvNLJZyhNSvBpSJuRr873UzY30PAGWhBSWivSPvXwx8MEs7TS0OoBlvjIXOb54ErLUlwBTkKwsxX-pwqzh-npO4LCSt1AMenaJzey_kkEDmE7Ah1WFST4jI5js60SK6xvePpueK-xgBdau4whH42-oFur0OFWhbADcIdz4zhtYU2EDr8gzXOiU7blgMczITtz9RysR5UY4V59finTp9-lVyhc4O8wh3zjGGpUqg10e5zEhE1xJxdY2jKzwnzsvmMvQRyKvbiSMcaViaA13ncYwxDeTum0Y2DdovE7DSyiwqcUO0LNWApochbmpK9gHxHPQHNcSSA1H8bn9N4Aon67Bp_1PNKPDFX5DsZlRXLS4Ndv26GBakPCajmuk_VbfOMILp8PGLJ3Dj07CnLf6DOf-g12dNoSjz85mrZhSiq93hGaAEEHR9nn7fVbOCr36xEl7kcYyDUA-ZJoLFmKo_EA79_AWEUCfiZt0rw_4FTpRNCr3LaZTUdexSwLgowcyl3gSiDtyIonA8t7dlZc0aH1zpHnfPvcXSlrWpD7tLiRQgL247iU0MCcyHLNU2biq4NGhnL18u_W2wjKNXkwWuQDYQ-ieQB8pen34ga7Xv3ayUE2lWeZtQF4YLQ77O5RmwBvzlsL_GKOEfThMH1ok7lLgo88AhKhngZPp7NZ_WRdUuWQS5Sl1sOgEgkOBTwH5ScULLHTlfew-Ah_SuCE6pKOKWTHDj0BUaAAb3FINoXRo6-i8HxMjtLIai_fKntwSuBUb5e2YGY_nKuuZqPVV361neuvpJsFcuFrGtfgdAK_h_3iIf4zeWiYJAn22QiZjB8egVzQJOHekOpcotYXUxBfhCP257a0V85l9c5qb8b2QCoWo-KjSfvHnVtPZ24Ko0PfgHNQ_cc-_JsUu52nakhR9-w7CAngngPnKKuYqo1zfPy"));
const clip = (value, max) => String(value ?? "").slice(0, max);
export function buildSupplementRequest({ parts, user, log = [] }) {
    const list = (Array.isArray(parts) ? parts : [])
        .filter(part => part && typeof part.id === "string" && typeof part.text === "string" && part.text.trim())
        .slice(0, SUPPLEMENT_LIMITS.parts)
        .map(part => ({ id: part.id, title: clip(part.title, 80), text: part.text }));
    if (!list.length)
        throw new Error(sxT("hDBkJgwcO7g_KsHZ4DD5eGBAcHViZf1OWxQ7v9cICAHdJTkG"));
    if (list.some(part => part.text.length > SUPPLEMENT_LIMITS.partText) || list.reduce((sum, part) => sum + part.text.length, 0) > SUPPLEMENT_LIMITS.total) {
        throw new Error(sxT("yKOdClSr1aIV4W6dvzDfUcGe-ioVcqFGftv"));
    }
    const said = clip(String(user ?? "").trim(), SUPPLEMENT_LIMITS.message);
    if (!said)
        throw new Error(sxT("684svY6F_ooUjfORHlhZO4"));
    const recent = (Array.isArray(log) ? log : []).slice(-SUPPLEMENT_LIMITS.log)
        .map(item => ({ who: item?.who === "user" ? "user" : "xiaowa", text: clip(String(item?.text ?? "").trim(), SUPPLEMENT_LIMITS.logItem) }))
        .filter(item => item.text);
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify({ parts: list, log: recent, user: said }) };
}
export function parseSupplementReply(raw, partIds = []) {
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
        return { say: plain.slice(0, 4000), edit: null, conflict: "" };
    }
    const say = clip(String(data.say ?? "").trim(), 4000);
    const conflict = clip(String(data.conflict ?? "").trim(), 1000);
    let edit = null;
    const proposed = data.edit;
    if (proposed && typeof proposed === "object" && !conflict) {
        const part = String(proposed.part ?? "");
        const before = clip(String(proposed.before ?? ""), SUPPLEMENT_LIMITS.snippet);
        const after = clip(String(proposed.after ?? ""), SUPPLEMENT_LIMITS.snippet + 1000);
        if (partIds.includes(part) && before.trim() && after.trim() && after !== before) {
            edit = { part, section: clip(String(proposed.section ?? "").trim(), 40), before, after };
        }
    }
    if (!say && !edit && !conflict)
        throw new Error(sxT("Fu0tlPIxDJCLNSBakO9_1pyuPQ4sPPlrwhquhgU3"));
    return { say: say || (conflict ? "" : sxT("oq9hd_89rWIBqw")), edit, conflict };
}
export function applySupplement(text, edit) {
    const source = String(text ?? "");
    const at = source.indexOf(edit.before);
    if (at < 0)
        return null;
    return source.slice(0, at) + edit.after + source.slice(at + edit.before.length);
}
export function addedText(edit) {
    return edit.after.startsWith(edit.before) ? edit.after.slice(edit.before.length).trim() : "";
}
