import { sxT } from "../../../textTable.js?v=0.33.1";
export const STATUS_LIMITS = Object.freeze({ persona: 20000, name: 60, world: 4000, wish: 600, shapeName: 60, shapeHow: 2000 });
export const STATUS_LINES = Object.freeze([
    { key: "when", label: sxT("p8Nr44"), also: [sxT("p8tNKy"), sxT("GpoLqw")] },
    { key: "here", label: sxT("6k2r44"), also: [sxT("YpTjP4"), sxT("CQ2Lqw")] },
    { key: "plan", label: sxT("EGNjN4"), also: [sxT("lD_jN4"), sxT("0Hyfvw")] },
    { key: "promise", label: sxT("FJ99Tw"), also: [sxT("nj4")] },
    { key: "wear", label: sxT("8e8"), also: [sxT("Cs5_tw"), sxT("htV_tw"), sxT("apqZDI")] },
    { key: "body", label: sxT("dsgFPw"), also: [sxT("ds0mP4")] },
    { key: "hold", label: sxT("LQb2yy"), also: [sxT("gP7bV4")] },
    { key: "eat", label: sxT("VH8"), also: [sxT("4gG")] },
    { key: "stay", label: sxT("x07"), also: [sxT("lNWSTy")] },
    { key: "go", label: sxT("xi8"), also: [sxT("5semP4"), sxT("5sGqY4")] },
]);
const TAKEN = new Set(STATUS_LINES.flatMap(line => [line.label, ...line.also]));
export const STATUS_KEEP = Object.freeze([sxT("EGNjN4"), sxT("FJ99Tw"), sxT("8e8"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8")]);
const KEEP_NAMES = new Map(STATUS_LINES.filter(line => STATUS_KEEP.includes(line.label)).flatMap(line => [line.label, ...line.also].map(name => [name, line.label])));
export function statusKeep(plan) {
    return Array.isArray(plan?.keep) ? STATUS_KEEP.filter(name => plan.keep.includes(name)) : [...STATUS_KEEP];
}
export const STATUS_PAGE_MAX = 2;
export const STATUS_PART_MAX = 6;
export function statusPages(plan) {
    return Array.isArray(plan?.pages) ? plan.pages.slice(0, STATUS_PAGE_MAX) : [];
}
export const STATUS_PLAN_RULES = (sxT("IDKqpNmmqDqnrZ0JiVKBVT-bNxF56C1EAAYOWb5QQpwxd_lZ4IV4YoGzPX3crywCtIQaaJMJ17UdNybBC_qrgKMgs-C9GT6b1YEg1r1iD8Vd_SfZKoOZKjs1PhuIKYA-zBRyuL6qbaVNlH9YPEEFSvmZqQDLUxqPk4uG1t3S8ufMtVmHP3TTw79UiCdg7NzCORhMfR_9UacLE2I6bz1ZR9yD8k8ltclxwSdGtGuY6S_IuOSPTaBtRrftEVF76HmemQU_IZquM9--vM33jW_EfdZlRRHLodO84pEyB4DgK3f-obTZAVyhRK9R6r7YKicb0Aw7x-U3DZ6qm-by01sfYZCOC814YSWyxeJeyXrS7AkfRs6uwugbq_9hZooU92hIN0IiJoCks0qt7LV6yFXa-rxXrww9E64NaM2N-RF0VoxCgVMnDv8g0y8R24h-mREj5DfpSYpoX1s1s6nKwHYPs3FZDzwpYf3tgW5Pw3x5Lwm4TV8RfPGY1i6dMDJ2ssRL_wnP0o0qUVoves5kBqSmdS1yg6AYUKV8u4B6VrTDq5BHMvjE6wdYxnrUNkm172rJi1MW0o1Ovqz8zJeb6WnFdiOOK8WLDHYqUVKDDlKe23YGJWpx1P7tOoS6AV1_K8GV57BoqM2jAeFwk3-fIMNn01-tELfEimIYfgNaZioV_8NWYricO3-ek5sRIXiFx4ItTv0uqw_xmMhs5BxFGIUM6x7JBevSszHEkqfpO-BJgVR6djmJfRQmZVhrXWledvpLTDKO1CO--OBtfZU6rqICleFBACnbEdVRZ1tyVHhChjuYIw3qRoJc3Xt1K9hDPx6RXdcCIZ5sG3wizAx52PdFL93Y2VE-JUGuvP3zgMgavb8pKTPQpzZ9Myco1cuAbdLC7BMOOIsw-2XKmFjmncKtLmiCIrr3jBNt27hJcdyzAL3AHmrSnih2LY7-veEYVjfledpMhz41qGp8dBgXVyH-6b-eMlGgq1kHyO6PffFcjQy2Q3h0f0Q09vUEeFN1q1PmToQULWUzHSbjFy6AoM8-obop0ynDJLB2lP5MpG1OceOmB0GWvukTY9uABLn4ZZWjgJem_MX2G3IzP8wKedgzRIshYd2phxpaUi_jINTggWPpsEpMiP7_ms7Kg7x0z-qgTTzMViCYOasQl_ZXWgCgbQsFV4w83pbArN8OvO3qvzTz6l_GjeYr31f7FMjhI9jCeHtVyxM4y07v6fVfEMADJNnu70KgcoSIp_CAbZdJWWYVE74eHGD-2uOhf-h-mSaRSVkMVCfnj-5JGOsicetnAoxxL-tnpHYJkhP_fzGGrgVSmPPfsZT7V0OMhCN4HAsJCCCv5iyYVRlxo0GwcvhQ1ZFg7oBjpI_xAm3ugqEhT040Bkx4Gcks1kJj5YPEFgFAPeceHoK6adf6KIX8WWP_PeMkgCA4QLJe5Q5ZYH-aUdXH_2mr4TOPzXdEPT2sKhHoEkLZ6ql9wYTx7ItBvC6o0QEeYPOw7VOdzZdtVCnOt_9M5BxP4j7QZINr7x9I37Ck2tQYbVgq4g_gl00a-llroP_6yZSsh_BksXasqpwPuezQhdulMEjIi8LNU-BjWRJn6oIekkFtWxvfGPYJYWNPCiRGhY5uxaZKiI9hUIOl0KuLhZTi2gU8P_x-owVwf0XS0wmADGX7NLsdu2ajpqatRBUA-oJftbrEWUz5DUSbclGyhWLSO7FkfWWkUU6aFAjgztTSsOLv5uch9CB60tjJS0uuu3VAwEHgp0oXDvvyh1OaSuGO3R5kObkPPSEM4zZV4RjAZf6mJl6hfZgxWrP2r2zu1r8oyGM-LuKieXthAExytwO0VSPrB0LJw_rd8F-D3GhxGm4t5sq7-AtjR84UBJPqVstIDqfQ-PUH2hSYfgfEwMyBRc4dxrKuoTOcgZRSOwvYrfoPolX33NWJX0JOfGo7XjQcVC9Zx9vMY3w5F-udWaRGEXpx5VbJkZqBykfAIsweb5r2983mppgLtWzmEn6vC2Hjag6Jo2v9Q-TqhWMtR-ACAHoZSUUlZkzBh7xFNaiqjXqylzwVKHykwrOAMqpW0yhU0J1sMzrXNcrn7EDfZpbwXUF6SgVEmXYf64zJtP26ToGWTOD71-pShD1GaNcF-_A1L2wj_n43Iznxd7ECZttgLkHnwfCXq6VsMvDurL6YqWMlh8nc9zWzLbztT2PebNqmskye9pynPbx9-KmHFXpzuHp3ga1h7s7hEhfmoLm47YuTUtpVL-1YLqnw4B7iO9iHSLF8PugKXAi-TNTQg71QLfJTi6uzbU9gui6szctxIPerrpc0MvqjznzyOpvy5_l1G0wHWJf99bh--nWwaAMmhCGeGZsb8Fi6-mQRMhS45JqWxRnt3qCCG19BoWfoXY-PHQiZ7cqi_QI96bTsv7dKwLA8UNHj3Um2_pNWuCQgrkjsd9JWRG9U3wh0sgFU_S-iFA-rDcf0oK3ResZFvWPSvZZdzxgoH6SCgFsBBan83Xdes2OAgdaXSAXg6YxflWXUGbc7uhNFLp38zMiQb9qjhystAR3dzDcJ240wbFLOy34BQD9r-MoKeS3aZgtwfK7JSI6VmEtZe7xHnYCX3jFvpUEDkG7-Xa4GLH4fEYC3bIfg1Jsvzr8woEIoscIMyF93wRcshmZjPfjoygC1cAyXRo_VCEC4o0y1zh7p3oJ5UTMtJwu_B8KuN31SUDvYiDVIEc--5ARb21f4GEffuPr3DU9j8KV4Anm0TC7in0MLuixrzZwfHFHh_DD1hprrfVjd9k7BN_wZsOtyXqWvuQ6GpoIemsYbk-_hOnskMlv46ioADCCiFsXWf3ZGGv3Qns0oBixhJVkcF_5IRMKZ18ExzLSD3nIzXVVfOTA5TypSSqUfY9V6gLd3uEaa6XwccsjJDOHbtwmzLLuhZp1yoKnfvHL81SEuZqu_xlxWcIgleALPhhddymAFwCRPxr2BkTJCiVZYyAP8yDxMOigbgY2gIuBfZCpcxOeRgrCEVOAyAe52k1JcbwMUBzC4vc4lw-B2PKHBZRYrkZP5KE5SX2BFy-_tNb3t-Nj5m53czIc1JFz8JQlkUwM1LStH8JKmnfM7d6z2Sar2_e_OGYOrWNlCZMnW8JxVHccsbJzM8DZnVkfsca0s1cyio2K5TyMXmmKu5Jz1o4-rCuW1E97mKeR5k3vD0_wSyu6DsOr03WdmWp3s7CZUZdOpABizNRrXEl4ny8yQb897rTjDJMnV6RXSB_2yP_krKYTAf6fGAPpTUzOIR42mDGhOblTQbByeK5L8-TmZcxoRp50iEN4OWtfrCxe3JDaalabqzQWL_InRs7Ew4PqixG9RYcYn2_JwLG5kFxHPmOXV3hM6ZR9ClQbTnLmyZ4hkgEtoonCAoN3cqMhq-689FPZFq5GJt19-xqEww4aDrATAPOy6OGpWC4eior62EPBEqQTT4xomSYcLZZj9zdOZ8Oh0Iy6yae2d6IoqWWaBraFIs5UMjzsbtPM3Lo91J7yr2NO4hoiGe9sYyN329cY9BQLf6K9stOeJsFhlGRpCRmyYUAioHcG-vdJziU8sCvs5sLDwmzuze42yO3TZ-b6Ue4SBsVHj0gPuyeFuB4ZErPp6EMtXKPog08U2ihPIFzbAmo8fgIu10GySC22_fvDcujcr3pW39aI_kf9GZZV2VjJufi3u0OwIfwZBiNTdl3N4QtUVARP4Jkt523Xe5_jW4KoOCyYcwtHxBYqpJdJrXtSZFpBCegsnVXvYSOHPAWwC6Q84Uy1hD4_Zd64K7CrMXY87Ujtnl1-eOwv2Esh8KmJbF9YkpEJ3MuGe8AwpIf5On2VldeAojwHk7R6YtknYLs2fHGJ3_7Sq314Whv2zPzbQbnRAIF5nX5vsXACZQ5EPq_xh-9BJTBrv-WmMbq0lu4DS3oESuODbVq-FfkNx84BwfzbnRAeDjBGSw9pVQFoOapBeedGDHUmLOtB7wG9TcPVlyWhXHTWtNvusiMdGeLwm9UBPx4NaEenMgUF42VexH0sjKSTWfkCEQlEAtiW8XPeX_SJIX-Dq9301qLmxS8wiJk1YnizXeyAj3vBkNUGq06ojsezyArcRRxRp_QZEEPnsNVjORDvnk0drJWD7gO7hTg78cbyD-up_PM_nvaoWqQ6tQ5suyOoT8AQ6Lez77m6cSFkn4GhLuLMMqSPEvx5b05gX3qBVQfuvh4q-AWnyvshokoropvnW5YLE812-1zOO2SBwtJi8gGiPtBBhrnz2UG57sN-egcHm5FAryKzUDnpjGjL7qqkGkdTfDZRM3t8t0ngb3wSgA8cZ8kps-vIWhz0o7S0RkWzLb6PdqXVg1bDPJ7bEl6BpRTcYRjTobqm5Vtnluk5-1OLN4Fyz2wrhFfvK3LxCLQ0K8tQD1_eIDrDELSQQCa8KdWDB0g6KYfsy6ahtXx6Me6MhA-xmMDFcJyCIpGznQRRPptTtRvWvABrb403tbJ7VNqGS4k16U4A2o293-Yew2FlgIiE7iEywhBrhd3w4azQUir8b-WSekELngAiARwDd3XXverDB1Buju1ThhS8jwRUARdcsdJXZ7REU_xI26pyMO8-KHecoaqRRATq1l-85K9NNe8hqvOA0nuFf_EOUAq5Yjb60-hKsCJQaDe2RWQD3ebkcDslkm8P-uf3sg0lj2FXZqZkCkxJBDkWEcrOTHZTHGOeoMq4V3nijtDKzm7wT5z9y-J8zZjVkW-uqXpI_lny0axZwXU9fXxa9M9NmPbAg1urPe26IE24ELxy7vPlrMOQ9Nfvs4FZof0d09BebBmL7u2wu-xXnE8tPgdTyCz5pXNk57tJ9JA0_l6dDo5EYhb26kYQklUrlLDggOVH7GbD6m88hMpwpHz0rLRXr7IsFeDMHdgnPQIfgTKsYDNBwma_UFxo1URsdMy5aP0ztrdZQ6s4Z8xqQQO_V3RKuk20GG3lmTsrSzHyh1oBf5fCwN4d2bPIQR6NR6bhheLEsAQn5NFqvDsiqGgz3oc-egnE1zI7Ft-4xc803-Kb07XEY5XGciWhpTTIj37e_8-jHstEWEz76pnkAi5_GpLsFiSLIz3yNz011hqQHIk8-6F3qzyEuVTgdpzs2n8EuaSM1Zjmto8_SAmRsvDWK4DqHi6svWtb5z9oxuXwMFHp_PIpVmtIes6jjbF4jfpCrkfD9M7XJAsbl-slrGsy98xBtCRGAopWfeycr242nghtTxvYq9wjYjA9CkAUsEmepZLflAke6SxpOcgKzryiyUyVwTc1z4iXaTKz4NqgWYdSoPyitG9k6sgud9Rxh7X-uVDhcLRqlz-V-en2k0A_Agu9RPhjkxc3IO4PcBIirlZ6Z4JYW9fj-kvhpiaz66-QJ22qglaCIxcbKp8nxiJ4vOg8Ei9RiibV75qQDfP769GierIfGcU1Maj7dzJdNXYvAPT0DKjAX4TP-vI1yhnl3SLR4808gGdpZJDaPuZ7CPBEWBIlDApG1A0-q1yuVJeEtclo3yFpqm-k3qLXyXF6ardLUGfozIJIEJl0a5JCzRSWLoaSo39Fc-6lPCWQrw0sz_CMPfy5t8w4MjKNo1cE6zI1CSvRfKFxe4B-j-tbweN0ewCeYeD0_jZChjrYB37j9CBMAxa2V72gUupM97NTGUlzG9Ry9qWN8kXs9ciDuB9a4wljYhy2qOpfUtq5wwC7jtQQqrqWZsHUbziH4IsAzreyR5RSFUKRpK5n35qUTdP-UgE8xHBkrXS0gx3M4LK10fGTAsyE1cxebjggSFYCNoYO3_xYf2W9IoxAo3sGeND-3SbgYSHYOtHduyoB_TTgDUvCVTcfYVGjA8VhVcw9WOHqn0_a689LtdwqlWuGUK7qM4901_Yaa2FzrnWFdVd_WkSE-frHZezohStdjWyCJ8N1aTfsI0DrXi-hs-h10HzH_0FUPpKJeoN4crXsRQqjqeyzC2s-TQP1P-3huXf7R3KOVYobnuGGVLE5gX69Hp-bXioKCBPO-_fZN8O4RA4Tq83vK88JCGpY-xKNG4998omcqjNvxaAXVjKIWrXzJVMgOPrL9OECztduRl6u72pi-bNli_nF6adgrbDCyFdNN-8iFdbsx2DC-uOIEhD3JIjn9hS0yhJuRWHTcc6Y0hTsZvYpqHfoeCMyvgnmcQCm69nnppqisr0_ZAocqNvSOyXw0c7D2htVWUlI0Sw-a7zkB2LTtYECJ4BInrh_imfo5qpZ3ZkuBJFmIIEQ_ZEmvk5MsU2iGGPE7LxxelMv1h9kNriMA13MNfhD8Ns_DUO_a0YTf_46yxPMBXEUmpb4TwtxT7CbGsn_i_kP0ksaUU5YjOqUIORsOYPNIJ18LItmRya282udPpxiirznoLBkzYYWYw0wcyqKm7Jp1L2yKK1NNowZV-SPx1T5wrgXH_RnnClkCSqEMO3avud_Gn0Ruh_A4L2heu1VC9reBxe4"));
export const STATUS_PLAN_FORMAT = (sxT("sx1nrRyCfccK5u76fn7oBfc6oydeTsPNK_xg0I-8mv2sQfdqqYTdzxFFGykk2Db0GiAcXsZqel7hcSuZVYvRGZdazccpbSmr_A8e9zhWYXc7bJfmvwlfHK6Mtbp_Iu1-so8nyV1DcqqPJlVAonjZ3_hwanyW2bnjn6uCSJZWMCUAnk2CUBME7VeXAjxenjbZZOzAX-R8WAIGPhXBq4qKkegZwsp_6zFDRMdkbJxbEtelTmB1IZle5Gm58Sc9p9cpZAtwO6W47oT1fu0yQO7EqM6qegYh74_cy0IVIAZ7MKbe8RsZMRTAhNKCC5IuH4-ZWYnwNIT1n2vjXPCkiK04fiEWMmTePv2JgPYmeUK2QNy9k5HNMoPtsyZMcd0QOugWtmXlTdjms_QTTgi_qD6NMPLseNmHmUpLdpLUFg22mpBqaOEH-Iz8714xPqkFkJs0J3yoO0SEZTiIqiXDba9akpuClgFeym-39Tyj-0QNvy4PvH_gzdwDrY5nxA35mgHTNkApFoiWibtiL50T3_TsUTRWEgi3wa5yQ7uvJA7ymC9HdwRL8jI27ZUssWoTexTZCZP_UjONsHpqXGx1yo6MmtioreOF_YWFcbPyoaw4aIISSrLTY4VaRcsUx7c5KZlZkdDuHBs6abnSKxn-5plR2CLNLnU3Lbs-AKVrIVBpUiN5SwfBmDMhDWoZXtOwyEXgGXWYC9Y7Gjh5y2M-9ZQT1-mdwx0EWHxvTmCEFMpZ1-_XmJ1Pp184jWDDFcZraWU7_HGDqlhnND2fEevuWoheHmCJkAQT5PUUzRW-Aq8E3F0neqr71oEoYO4VK28KGL1Kuwg2wJ0Dn3zKf6YDVwRfV1BCFQasoYA9fRHWHmAH-HqsjU8leBQOfzuzwCo5mfV0FKzgFeagdx36SmWZM7WyKXSoysIbK5aLG7sb6gcV"));
const line = (value, max) => String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
const MOVES_MAX = 80;
function clip(value, max) {
    const text = line(value, 1000);
    if (text.length <= max)
        return text;
    const head = text.slice(0, max);
    const end = Math.max(...[sxT("4Kk"), sxT("sF7"), sxT("4z7"), sxT("PF7"), ";"].map(mark => head.lastIndexOf(mark)));
    return end >= max * 0.4 ? head.slice(0, end + 1) : head;
}
const label = (value, max) => String(value ?? "").replace(new RegExp(sxT("6LhYw7GCpdQqFGnHCtOIC2sDTvA_ue6bPdb1qV5XnX8BPE59ibnOmVnJ7r-E66XTpuP6FB8cTJEH4EVUw1tfrVciOlrPJHswj_f"), "g"), "").slice(0, max);
export function looseJson(raw) {
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "").trim();
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start < 0 || end <= start)
        return null;
    try {
        return JSON.parse(text.slice(start, end + 1));
    }
    catch {
        return null;
    }
}
function cleanItem(raw) {
    if (!raw || typeof raw !== "object")
        return null;
    const name = label(raw.name, 6);
    if (name.length < 1 || TAKEN.has(name))
        return null;
    const gauge = new RegExp(sxT("VVkClCKBf-oPyzKZizyoC9ob2kWljpEFnYylHPFhFZQ-kXE66DQJ5o1ap3Zpiw"), "i").test(String(raw.kind || "")) || (!Array.isArray(raw.states) && raw.low && raw.high);
    const item = { name, moves: clip(raw.moves, MOVES_MAX), note: clip(raw.note, 20) || sxT("05zQEKDi"), only: line(raw.only, 120) };
    if (gauge) {
        const start = Math.round(Number(raw.start));
        return { ...item, kind: sxT("NYa8X4"), low: label(raw.low, 8) || sxT("xD7"), high: label(raw.high, 8) || sxT("Dhw"), start: Number.isFinite(start) ? Math.min(100, Math.max(0, start)) : 50 };
    }
    const states = [...new Set((Array.isArray(raw.states) ? raw.states : []).map(value => label(value, 4)).filter(Boolean))].slice(0, 4);
    if (states.length < 2)
        return null;
    const start = label(raw.start, 4);
    return { ...item, kind: sxT("nJL5vI"), states, start: states.includes(start) ? start : states[0] };
}
function cleanLook(raw) {
    if (!raw || typeof raw !== "object")
        return null;
    const name = label(raw.name, 8);
    const shape = line(raw.shape, 500);
    if (!name || !shape)
        return null;
    const art = line(raw.art, 80);
    return { name, from: line(raw.from, 80), ...(art ? { art } : {}), shape, day: line(raw.day, 160), night: line(raw.night, 160), motion: line(raw.motion, 100) || sxT("kaf"), strip: line(raw.strip, 100) };
}
function cleanPages(raw, items) {
    const taken = new Set(items.map(item => item.name));
    const pages = [];
    for (const one of Array.isArray(raw) ? raw : []) {
        if (!one || typeof one !== "object" || pages.length >= STATUS_PAGE_MAX)
            continue;
        const name = label(one.name, 6);
        const parts = (Array.isArray(one.parts) ? one.parts : []).map(part => line(part, 16).replace(new RegExp(sxT("8jza6hurzOzCuuxzvPG"), "g"), "")).filter(Boolean).slice(0, STATUS_PART_MAX);
        if (!name || TAKEN.has(name) || taken.has(name) || !parts.length)
            continue;
        taken.add(name);
        const tap = line(one.tap, 100);
        const start = line(one.start, 200).replace(/["<>]/g, "").replace(new RegExp(sxT("gi2-fvDVVhNCcUtnjnVor39GYmf"), "g"), sxT("l67"));
        pages.push({ name, what: line(one.what, 100), parts, tap: new RegExp(sxT("OtFfA5-YoCAEAWxZr5_niuBWunzibZw03ev"), "").test(tap) ? "" : tap, start });
    }
    return pages;
}
function keepOf(raw, fallback) {
    const list = Array.isArray(raw) ? raw : Array.isArray(fallback) ? fallback : [];
    const names = new Set(list.map(name => KEEP_NAMES.get(label(name, 6))).filter(Boolean));
    return STATUS_KEEP.filter(name => names.has(name));
}
export function parseStatusPlan(raw, { pick, keep: fallback, pages: fallbackPages } = {}) {
    const data = looseJson(raw);
    if (!data || typeof data !== "object")
        throw new Error(sxT("qPB4maFdmt7FyLNvLMI9ym6KvvyfhYEbfikYpkIrzMbZjOrjdXhsNLY5"));
    const items = [];
    for (const item of (Array.isArray(data.items) ? data.items : []).map(cleanItem)) {
        if (item && items.length < 2 && !items.some(other => other.name === item.name))
            items.push(item);
    }
    if (!items.length)
        throw new Error(sxT("3p4R1pr76IFmRuh7IV2C_RQwGh0zfJy9CmaQT77BKF088d2c6gac2_Bic9el4bUi"));
    const listed = Array.isArray(data.looks) ? data.looks : [];
    const look = cleanLook(data.look) || cleanLook(listed[Math.round(Number(pick ?? data.pick)) - 1]) || listed.map(cleanLook).find(Boolean);
    if (!look)
        throw new Error(sxT("xUsSc4Yh58DkWX2hJWN87EZ1YkZCcCmco4GA04"));
    const ideas = (Array.isArray(data.ideas) ? data.ideas : []).map(idea => line(typeof idea === "string" ? idea : idea?.idea, 160)).filter(Boolean).slice(0, 3);
    const none = value => (new RegExp(sxT("OtFfA5-YoCAEAWxZr5_niuBWunzibZw03ev"), "").test(value) ? "" : value);
    return {
        routine: none(line(data.routine, 400)),
        wardrobe: none(line(data.wardrobe, 240)),
        home: none(line(data.home, 160)),
        routes: none(line(data.routes, 400)),
        items,
        keep: keepOf(data.keep, fallback),
        pages: cleanPages(Array.isArray(data.pages) ? data.pages : fallbackPages, items),
        ideas,
        looks: [look],
    };
}
const itemFormat = item => (item.kind === sxT("NYa8X4") ? ("" + String(item.name) + sxT("1fOqesd0uzjhbDbRMddpk_A_uHhu7oF6") + String(item.note)) : ("" + String(item.name) + sxT("sE7") + String(item.states.join(sxT("4qk"))) + sxT("z-l-nVpkA3U") + String(item.note)));
const itemNote = item => {
    const ends = item.kind === sxT("NYa8X4") ? (sxT("9hDGdle2") + String(item.low) + sxT("cM5Kz3hRyd1T3PDg") + String(item.high) + sxT("4Kk")) : "";
    const moves = clip(item.moves, MOVES_MAX);
    return ends || moves ? ("" + String(item.name) + sxT("sE7") + String(ends) + String(moves)) : "";
};
const pageNote = page => ("" + String(page.name) + sxT("sE7") + String(page.what ? ("" + String(page.what.replace(new RegExp(sxT("fmfKVqsHRZ9Gzw"), ""), "")) + sxT("4Kk")) : "") + sxT("7rK0pUWKd005F5Y5B6YKDG_yfm-uPPJQCXccG_1HvjxdpMAaZkLuG3JdOFi9J2Huw0E39gP9zLIKCI"));
const KEEP_FORMATS = Object.freeze({
    [sxT("EGNjN4")]: sxT("7gYQ8P-Pa6iTAklrCzE5BmAKuDBmDVw2RokvLgobp9_lIs7y6Y1BGKadZ54"), [sxT("FJ99Tw")]: sxT("gWD2Y-srkliaZAHzpMw"), [sxT("8e8")]: sxT("uOzuyPokLpOWQ62zS0KpIJ5f3gG_O7bjnA4"), [sxT("dsgFPw")]: sxT("9EjZB-srvj23XrzCwIC"),
    [sxT("LQb2yy")]: sxT("WfkwQcjQToOYUOHI3EAKg2f8FzU"), [sxT("VH8")]: sxT("k9gGO76Jsdt9mGtRtliKBI"), [sxT("x07")]: sxT("A85i2i2-eQeFDZWb"), [sxT("xi8")]: sxT("v9ANNC_hKXYWkB9PAQzvaANPnYOCn-Hg3LMErgv91QjSAHI-Acm"),
});
export function statusRuleText(plan, code) {
    const tag = (sxT("rU_tDuYa") + String(code));
    if (!Array.isArray(plan.keep)) {
        const notes = [
            sxT("sQCGtVN8ySWdsDtiVWoFl_MlYNqYBcYF5BbV68hfcAYt02UTLg32M5lX3w6tMWcIuSHodtsrxVWSN0mNTOlXjTYscAI3QnvnJGJ7bIOLqkHdPbo7Msl9Z55sU2YBaH3ZCeWgvfoKkMlmM2n_Eok"),
            (sxT("eWKWxF8uAe02KxXqh1O3o5SYtS29aVinbexOlzYq1eUZaL3ucmBS1YB1loYCBJ3w0YNVByGn3qDVeWueHU7E1Bus") + String(plan.routine ? (sxT("yhl4qG336vsdGAZ2p0APdhXR0rL172wkwhqLlsce") + String(plan.routine)) : "")),
            sxT("AHNt1FnZpMm99Xlv-ZDkkTyGrUDHMhyiCmap_pHAq5YeIB0cMwso5oKQL9n4trUi"),
            sxT("SV0X3nA49NZDcvzUxFUshNMHFftEOmPuzN0-9-z4a5zDkip9Da1e7H_A9ecypVm3Z1W7DJqyt_aNaG2PsateTMtO0uBuu3fSO5mMEgHoNHsjqw"),
            ...plan.items.map(itemNote).filter(Boolean),
        ];
        return [
            sxT("aNV1tFWV7FiDma5Tje-nZrOkte05RvyKJI9C04"),
            sxT("V6AsJaMd5cOw-UNCNNnT_g-qUeIFFDezgXudqvMZGajXeyZaIxEzRZfGlXtLxr1pb2TvH21ZW_puJpWlTp3inz3N24msarwKqIMdZiqh4yaYs9fOpG7fG4tg9ZJkEAhtV5ZQUxDGN-wRSnd5czlxrw"),
            `<${tag}>`,
            sxT("Q3pN_3rJHuGHXzIjoQpE6nUqsSLkr0-Z"),
            sxT("7gYQ8P-Pa6iTAklrCzE5BmAKuDBmDVw2RokvLgobp9_lIs7y6Y1BGKadZ54"),
            sxT("gWD2Y-srkliaZAHzpMw"),
            sxT("uOzuyPokLpOWQ62zS0KpIJ5f3gG_O7bjnA4"),
            ...plan.items.map(itemFormat),
            sxT("9EjZB-srvj23XrzCwIC"),
            sxT("WfkwQcjQToOYUOHI3EAKg2f8FzU"),
            sxT("k9gGO76Jsdt9mGtRtliKBI"),
            sxT("A85i2i2-eQeFDZWb"),
            sxT("v9ANNC_hKXYWkB9PAQzvaANPnYOCn-Hg3LMErgv91QjSAHI-Acm"),
            `</${tag}>`,
            ...notes.map(text => `- ${text}`),
        ].join("\n");
    }
    const keep = statusKeep(plan);
    const has = name => keep.includes(name);
    const maybe = [sxT("FJ99Tw"), sxT("dsgFPw"), sxT("LQb2yy"), sxT("VH8"), sxT("x07"), sxT("xi8")].filter(has);
    const pages = statusPages(plan);
    const notes = [
        sxT("sQCGtVN8ySWdsDtiVWoFl_MlYNqYBcYF5BbV68hfcAYt02UTLg32M5lX3w6tMWcIuSHodtsrxVWSN0mNTOlXjTYscAI3QnvnJGJ7bIOLqkHdPbo7Msl9Z55sU2YBaH3ZCeWgvfoKkMlmM2n_Eok"),
        has(sxT("EGNjN4")) ? (sxT("eWKWxF8uAe02KxXqh1O3o5SYtS29aVinbexOlzYq1eUZaL3ucmBS1YB1loYCBJ3w0YNVByGn3qDVeWueHU7E1Bus") + String(plan.routine ? (sxT("yhl4qG336vsdGAZ2p0APdhXR0rL172wkwhqLlsce") + String(plan.routine)) : "")) : "",
        has(sxT("FJ99Tw")) ? (sxT("JJL5Sizuebd8d5d49xR6zL-O") + String(has(sxT("EGNjN4")) ? sxT("2Kx-5sqaFP143I3L9Oz8s_J8") : "") + sxT("cM54al2kjeQaD3XK")) : "",
        [maybe.length ? ("" + String(maybe.join(sxT("4qk"))) + sxT("4sOzLQ0nSnQOnA0l-5oOad-PFPDVc4OVftv")) : "", has(sxT("8e8")) ? sxT("QKanog-9C8a1FTh2_roJVNafHQFH8C4cUX4A04") : ""].join(""),
        ...plan.items.map(itemNote),
        ...pages.map(pageNote),
    ].filter(Boolean);
    return [
        sxT("aNV1tFWV7FiDma5Tje-nZrOkte05RvyKJI9C04"),
        sxT("V6AsJaMd5cOw-UNCNNnT_g-qUeIFFDezgXudqvMZGajXeyZaIxEzRZfGlXtLxr1pb2TvH21ZW_puJpWlTp3inz3N24msarwKqIMdZiqh4yaYs9fOpG7fG4tg9ZJkEAhtV5ZQUxDGN-wRSnd5czlxrw"),
        `<${tag}>`,
        sxT("Q3pN_3rJHuGHXzIjoQpE6nUqsSLkr0-Z"),
        sxT("seXHRqfeqM7GFPGLzzxJc-bs1AHsuzenws9h-LSQDL6IQIaIf9y"),
        ...plan.items.map(itemFormat),
        ...keep.map(name => KEEP_FORMATS[name]),
        ...pages.map(page => ("" + String(page.name) + sxT("sE7") + String(page.parts.join(sxT("l67"))))),
        `</${tag}>`,
        ...notes.map(text => `- ${text}`),
    ].join("\n");
}
