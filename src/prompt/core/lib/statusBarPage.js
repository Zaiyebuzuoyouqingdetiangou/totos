import { sxT } from "../../../textTable.js?v=0.33.1";
import { isPromptExtractionAttempt } from "./sanitize.js?v=0.33.1";
import { cleanStatusCss, cleanStatusHtml, parseCss, stringifyCss, splitTop } from "./statusBarClean.js?v=0.33.1";
import { STATUS_LIMITS, statusPages } from "./statusBar.js?v=0.33.1";
import { PAGE_CAP, PAGE_CSS_CAP, STATUS_TEX_WORDS, STATUS_TAP_RULE, STATUS_HTML_RULES, pageSlot, withPages, pick, rejected } from "./statusBarDraw.js?v=0.33.1";
export const STATUS_PAGE_MAX_TOKENS = 12000;
export const STATUS_PAGE_SIZES = Object.freeze({ css: 4500, page: 2500 });
const SYSTEM = (sxT("ZC_SVrjCGRpYAcocaIulQd6pgaDEkOtFooyb2ba9Gm2ngpGVgBCYoOd4No7RQvLMDOc4xRSUOCvlV23_4mUGTYcWITWvy4vt1d3_jEYuuHc9NibVrM_ifyd5BzhAhEBm8TSkVvUeoablMrd-CR3CBuAuDRgUdJdvhR7ya8mgANB-MEmqi3cWuzcweoja-U_SiZisxWCMFjgSOmxps0RrOfSyJ_-SEcbUvp0Hh0sYh-9DEvH22p926CY1dA_RliITOL-PAV6Bonv7DWKO5e1BR8ODD-FRiK8qkCJ9fgqdJPORzzX5SoPgHcgeOvotGuGAUZ4htMSaLvMCMEYmygru_ESBYx_mJjsdoV4TC6I_v4DxfULiDLP3Ms-61O0rMnZiwtzurafbAFQtpLFTO3DkDUV2cCfF1M66IVSJQrEOAHER9A7WiQLQ_6bFyVbaSx08w910hTVNPmBpxCgV1KHEvovI3-xUjWtzfdKDmQtgb77LXf6gVaR-y3HqWUFHhp5dLwBD2GQas1xs36vW4L9TtX-GutkKo5eDYXqdYfi0RFmh-szsISn7DUsuarXfaXnGpWtH3UHosSnXm_ogMfxVYQ-u7nZSEusl4JbMPEEqIwWnKvmYSJHTTc7DlObYgPxsMPVeQ9Ui4y57pVqzG0Srs8ogxa_qy_EpsyTkSYBEmg9OxTRkqU9pcK5qajbbIWoXZ4gC9TTiuwi3tqFAkZZupKHNqCX4iaIDTGeC7CstvJuXa1UyOhNE4mJUQmniimGc9F0ZEX0vJrMQEKP2BvVDnpvqxYzIHmAEQvgie0c9FIBJqaKj_WWZ8Iy43O5Dp0XltsUaXFfvlkDRYrCwKA93bts0vD26npfjzZLX85uxL_LY5qCuBaIBKXsArQsVOO-yAbg8T8vJ4XIwI178mhOVdxCl5ap-RWKljUIKRQSYxUIETeFyhozW1PYzrXMPp1Nnt6h46mIbxTtah__d8CJNOXydWmIHBXpv4bJ-kndO0KHwc7hardFXhgPK1EOhCpPmhW1xPke9aYUnJcsjv2G7zRuj34IfSqK4L8ZiyxGT0qwjaSt4TGWB5h_JxWfnPgLKV6DS0VoZlJN6flJH2klitPeeJBp5v9TvdFiCrfI1HI-JxgzuxX6vRAnMm8liwPSlFuzKkMiM-I_mM25MEoDsqTGvBEfgOGVmFWxOxWFAqMYnbiEjAbboNKITOGO0rF6IuxcgOcfE1fs98se6pxuUzWHlEf5lGB7W8E9C1v6pbs33PYi-cdneaqD--YAvNZysYtAQKhN3287e_aBumLEr5Iq4epBM5j0J_A4rK4D-FbyDzC32E6FGrgs2B1QCHpxgqcsE4jmY7oJEPFO98QLcKU0n_JXYY9J0gA3WjkAjIDvZR6sOBO4kuD6iL58Yl5Y2OW8XVJpdpqgbvNfnNcFkL8dEGQdCh2RdNSB3HyKe7S3YthM5TjTQxSIJmdQgveaM1wF1MVYn3HntsgnrZ591OILle0y34XRVeUIfZeIosiF806fPfs7-7rnf7gY1jEE1MXWFLgFUmTWX9-xzawspp30-AtuLFY2vQrRb8kictOzdqbJeddOXiOjCfnxZRe1OGKYFDPVfT0D6TF9LgLk5CicWvHwuaxlEHKpf-bkK3SIzyfP6qu-W8at0GMIUb8sn24SVIY5CAAEAXqDGmmqL5C2Tp5w1iE_ynasAJqFr6E9ENVUZdlmYdr1UpsK-kbiK6rDDVYiQVZ65Ex5kctIRWu_8qkZaJ1TCk4BCe32gZMnUjR_9I8zuAvXfbpmopYDJ2wp3hReeDhNxTt8sIcJZqFvKUereb3TDXt_dMWyRNeGGA2XBJsjElm0NVQbQBxrZJlJAuo3VtgnbyjLxYw9Myhhuug0rVY4yxY9PuNItohBuVtPKJzgtbaeYXZiTra4BcHCHnVqLX9PqTmKxCMVMspkjaGd_SRZMmXL2ZCLf-4etfrEydi-h-nZjO1aHY-i3iF3WXeBSCZAs6NtNilhXSNJn1oSJUDR7C_0JvS7j1J6gBjfiN2UmTFVc9yffH2Eom4L6HwebGmt02Hah7gXyd1kKCGzcKF_0Yu4s3t0SwFv7sqcChP6ZbnzsTNlpIBPnoL3nr_ikxNGMvXmYxCiy_5Y8cmigTh6PE0DT6V0yz_KZwe5sSXkVYXoMncJ0j7r05OEeMmZwqCipgY078tTXpiQQ04xLCQ1HColyNSa-146SpTPBC1vS6j9XU-b-a3YOmxNP-E-WVZ8ixrBfp_ROUMgxT50MCMDolox-P6ZLjiALBODjqBB3CW4PhG8tr0No6bPwe4uz5YSBLcFrsCTRVxN9nUYC2Cjj3TMbi6PjwXSzN8jhxqPJpZvMi18ivUHOoD0Oq_VTBzfRKmflQPbYgAyfJmUZLSR7GkWX9nKvVBgpTa-o1HD-PSCjpX3pmsy89kqDK_yHIBts2aKyr5NIKHfUImdRH0EUGP5oKIq_hS3q5fgkHjbqe5c35ZuF7afJ94H2VW7IUQ8JDIWzsh7PSC9unCd1Vgams_w8wVZFmNIpYLfRDn3DKiPy1R5dCNZ98mPPCVFWui0GN4lv8FtTzQwxtSstHcm9onDYMZlMuk3IFcrFOMAzGVYjQR8Y7rTYw6kaWvp7pVppFGF6j2WQKweCrg9uUAfx-YjYuxqJYDQwJ_q2fXsRg3hx6jgTS3hhls4rBttiZlUzPbTjdmSlBtLgrCSU8Xh9Op5pIKKkq8m5yx2HlsrQyKSvv7-Kyn4zkBq4FEfP37DNOmwOL2LLIgFBzKiKc9xPgqn2I4wI--eLmKJtqUZ90l7httnZARyCpoNuBM5Ng_VfmNLY_sqSH-Mcu_WRh6lks0X55I") + String(STATUS_TEX_WORDS) + sxT("RkSQPrvrCDKKgrhL_AnJIzb4-Uvnnho_qgtRm7h0VpoLkkCayzXqYu_gECZC383takuntzXkzLC_3NoAlMkbuboY-PPdg3JKxqYdSmHCrvFTPSQymCRCLJlDgj2VUmmk78fMxQEDBWMNzAszoWkM2C-JJCZhqtlRQjEWddCrOcOdSTKF_mvfw7zyFZmOJm4Ocpky9PsC4UrPqzWlacESAsxRjijuDAf6zFrNkctjnS8xqtjBW2QcoKsvhFx9W43t3YB_83qZsO1SmTAlgWlR4majcGrrTliSOqcS7CCnGeWSVM3tCt7GENWg6-KLPMoRs7tHn3yCQimxG8osoZWtS48tgtAMMYbZ20UBnighbp0jpXFD-BY-ewflpn8E4I8UaXZNtvi_ko7p4UqNfN56CUIUY7ngCrva07PwFoaP2UIGUrPBrfVJaERN6bspJMwdtjTKQO_VtYGl89vC47YNDz17nwo-n4aQko0lZZyZQ0BinsqeaY6n7fy7OyTypftvm4PTDX0gwExT1OprJXMbZOP4aRlNIMZK4S0w0bvpxVHeSjOlmneKHJ7sVc7nQQIx7KVj6_FAtU0KqODuuU6vQdhILoFDai0jmhRruAsNkinLzt1XzunthBw7YcYwhjfEa4BFHBA1z7hWLdLtlX6n-AFKTEqfVRYhG-qoyUwfxjm45Bc2i3HlnrT1kOwYqlfJdAoqIdq416A8KsSu2hGdM9l6DhJl_fcdwmWx_WPyD-SS4UpOltEjlrb76COSwIcQJBlg9TcFsAPEUIpHvdy6Mz-XRmr1XXJjzxTPqUAGJgFNg22htXVjuXsJvLM3pmSpkbE04Yg2MJIwvgFWt0gf27FZOJw6nqIpePMaagge-1SP5hm-JNEqmUDw_x-e_uxyk1hURL5jvZwcGjmJyZy3n-JolNQrcdpJZaSi2nsKJNcAXLcPreGViMsxOahjja6FrLXWC-ZE71uasg7emAUtsINeFcCsrLBrgpgTQdgC7rj5M0OCcxFo3I7WtqMHaY1ITVUnosvP_TebMb94pZpDEkxysP6wUs8z6Vfep-7yZhuRsxN1-1H6LzI2AVl7bpDhFo8Vka2oJluhPBezUB7dBIqZEWmUdILiF8nkDiYoJzd_GJXEJocorq9u_gbrBDs27cfs44VPgtNDLl8VTh3VrIuP9DuqIkDdzBZBy66ekJdUPjTtxWF1-xEG06QoP-4CTahjyODEI4_V3nCrTF9UBe7E-OkaReML8dUiUGqp46WUJotXUH0F2xARge_-HjT_DoYMAOoq24wT1gHvuLApEC_c80RtdBs7yLMBa1NsRGhAyq9RV_c2Syi5qiTcwxlZPc_L-ptg-7c5dE0U") + String(STATUS_TAP_RULE) + sxT("Yaj49NjFWD_E9HSDupSo5qeuEaLQts0PSyTd-G31lZdNAuoPdi8XilTxerg7bbe6VcrTKM06XoTPcJumkSDv5pi4zMam0cAWUwNFuh191FR0IkiWTaxOpP34oraITShiRY4yweN4M0bd7vRnPXUqCTmXAarQKXh-hfJHG1fOtDxXgxQRl9EwUys67kbBusWzcAJEPsT3m_nGdl4WKqLHnEh6") + String(STATUS_HTML_RULES) + sxT("kIeNojiE8wP6MpfgKupX1AosTEnpABjCRrVPrK0Aix0fqbcXTHnucYJ8SUJSi7PzPmDQ2yzcPzHPjcMwCJDVdkhxiBvUTdyM41z6FMY3URGSd6ox_Fiiteglc8l5lAleZyISaSVyQSm05UkOK0T8bswRp5dlsYg_e7mkQTJcnS4S3AmBs8xoM81bV_qkwSpvTXYIfAQol8MYHeUEMFFVQ83YWoLFvYDyP4SAb6qZ") + String(STATUS_PAGE_SIZES.css) + sxT("8tVcciEQLEijma-TyS-KZq6kIFU7d7MCHdkFe4") + String(STATUS_PAGE_SIZES.page) + sxT("UUadhH5V-lix8kD6lQKF1GNM7VPpYr_bBxjO4hayfkOI1IMDV2doKImJW3RIF0o_e24vmyvIFGRLGYGXufU7mjfCdlw4u7dCjkolcOzsIKPMr3Mnvk79JI1_0FrCfhEEc5Wq_ZzgarEpiJ2yNGV5-AQLLq7XgVsdzzkdPjJXy0p52WTYKzYGP3SofLugGkx-zDMnUlmfi7gcwxWM"));
const clip = (value, max) => String(value ?? "").trim().slice(0, max);
const isSx = part => /^\.sx(?:\[data-tod[^\]]*\])?$/.test(part.trim());
export function statusVars(css) {
    const rules = parseCss(String(css ?? ""))
        .filter(node => !node.at && splitTop(node.selector).every(isSx))
        .map(node => ({ selector: node.selector, decls: node.decls.filter(([prop]) => prop.startsWith("--") && !/^--tex\d$/.test(prop)) }))
        .filter(node => node.decls.length);
    return stringifyCss(rules).slice(0, 3000);
}
export function buildStatusPageRequest({ plan, look = 0, page: n, css = "", persona = {}, wish = "", last = "" } = {}) {
    const page = statusPages(plan)[n - 2];
    const chosen = plan?.looks?.[look];
    if (!page || !chosen)
        throw new Error(sxT("eRgO6V-vHwRa5lz2ORcX6q6u9p_F_4"));
    const want = clip(wish, STATUS_LIMITS.wish);
    if (want && isPromptExtractionAttempt(want))
        throw new Error(sxT("3Hu9mRoKEpn3tGLOZ45lZOBmTdbJixOYd7TXyC2myQSt7woyUXhwN0Y5"));
    const data = {
        page: { name: page.name, what: page.what, parts: page.parts, tap: page.tap },
        look: chosen,
        vars: statusVars(css),
        persona: { name: clip(persona?.name, STATUS_LIMITS.name), text: clip(persona?.text, 8000) },
    };
    if (want)
        data.wish = want;
    const again = clip(last, 300);
    if (again)
        data.last = again;
    return { systemPrompt: SYSTEM, userPrompt: JSON.stringify(data), maxOutputTokens: STATUS_PAGE_MAX_TOKENS };
}
function renameClasses(selector, prefix) {
    let out = "";
    let quote = "";
    let bracket = 0;
    for (let i = 0; i < selector.length; i++) {
        const c = selector[i];
        if (quote) {
            out += c;
            if (c === quote)
                quote = "";
            continue;
        }
        if (c === '"' || c === "'") {
            quote = c;
            out += c;
            continue;
        }
        if (c === "[")
            bracket++;
        else if (c === "]")
            bracket = Math.max(0, bracket - 1);
        if (c === "." && !bracket) {
            const name = selector.slice(i + 1).match(/^-?[_a-zA-Z -￿][\w -￿-]*/)?.[0];
            if (name) {
                out += name === "sx" ? ".sx" : `.${prefix}${name}`;
                i += name.length;
                continue;
            }
        }
        out += c;
    }
    return out;
}
function insidePage(part) {
    let bare = part.replace(/^\s*(?::root|html|body)\b\s*/i, "");
    if (/^\[data-tod/.test(bare))
        bare = `.sx${bare}`;
    const head = bare.match(/^[^\s>+~]+/)?.[0] || "";
    const isPg = text => /^\.pg(?![\w-])/.test(text);
    if (/^\.sx(?![\w-])/.test(head)) {
        const rest = bare.slice(head.length).trim().replace(/^[>+~]\s*/, "");
        return !rest ? `${head} .pg` : isPg(rest) ? `${head} ${rest}` : `${head} .pg ${rest}`;
    }
    return isPg(head) ? bare : `.pg ${bare}`.trim();
}
function pageCss(text, n) {
    const walk = nodes => nodes.flatMap(node => {
        if (node.at) {
            if (node.at === "keyframes")
                return [];
            const children = walk(node.children);
            return children.length ? [{ ...node, children }] : [];
        }
        const decls = node.decls.filter(([prop]) => !/^(?:-webkit-)?animation(?:-|$)/.test(prop));
        const selector = splitTop(node.selector).map(part => renameClasses(insidePage(part), `p${n}-`)).join(",");
        return decls.length && selector ? [{ selector, decls }] : [];
    });
    return stringifyCss(walk(parseCss(cleanStatusCss(text))));
}
export function parseStatusPage(raw, plan, n) {
    const page = statusPages(plan)[n - 2];
    if (!page)
        throw new Error(sxT("eRgO6V-vHwRa5lz2ORcX6q6u9p_F_4"));
    const text = String(raw ?? "").replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, "");
    const parts = { css: pick(text, "css"), page: pick(text, "page") };
    const missing = Object.entries(parts).filter(([, value]) => !value).map(([key]) => key);
    if (missing.length)
        throw rejected((sxT("XOk") + String(page.name) + sxT("xijOeiAp79Z_nAoayCyw0WwD2GkqT6yzZ2UFe4") + String(missing.join(sxT("4qk"))) + sxT("sRWU8I")), (sxT("2ia7DuRRebfSnzk0JoHbYU_g") + String(missing.map(key => `<${key}>`).join(sxT("4qk"))) + sxT("96QA1nHt3pqIrWjYxFuZyNMiPR41_gcR-XBc-8UY8pFPMSNmfi5fUy")));
    const body = cleanStatusHtml(parts.page);
    const prefix = `p${n}-`;
    let html = body.html
        .replace(/\s+data-sx(?:on|off|pg)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?/gi, "")
        .replace(/\sclass="([^"]*)"/g, (_, names) => ` class="${names.split(/\s+/).filter(Boolean).map(name => prefix + name).join(" ")}"`)
        .replace(/\s(data-sx(?:in|open))="([^"]*)"/g, (_, attr, name) => ` ${attr}="${prefix}${name}"`)
        .replace(/\[\[([^\]]{1,8})\]\]/g, (_, slot) => {
        const m = Number(slot.match(new RegExp((sxT("F9fhZ4THkY3pHw") + String(n) + sxT("rzPzd5r0FN23RD4-1XM664"))))?.[1]);
        return m >= 1 && m <= page.parts.length ? `[[${pageSlot(n, m)}]]` : "";
    });
    page.parts.forEach((part, index) => {
        const slot = `[[${pageSlot(n, index + 1)}]]`;
        if (!html.includes(slot))
            html += ("<div class=\"sx-row\" data-v=\"" + String(slot) + "\">" + String(part) + sxT("sE7") + String(slot) + "</div>");
    });
    const css = pageCss([parts.css, body.css].join("\n"), n);
    const over = [["css", css, PAGE_CSS_CAP, STATUS_PAGE_SIZES.css, sxT("tQ_KXw")], ["page", html, PAGE_CAP, STATUS_PAGE_SIZES.page, sxT("uXNQE2qv")]].filter(([, value, cap]) => value.length > cap);
    if (over.length) {
        throw rejected((sxT("XOk") + String(page.name) + sxT("1tyrA_cpU2HhTIgtGCxKISK0Xhw") + String(over.map(([, value, cap, , name]) => ("" + String(name) + sxT("BByBEVla") + String(value.length) + sxT("afTlhLGuUG-k1lYq") + String(cap) + sxT("v_cnTw"))).join(sxT("sF7"))) + sxT("sRWU8I")), (sxT("vRmtPF4AI7KNQNb86ka") + String(over.map(([key, value, , size]) => ("<" + String(key) + "> " + String(value.length) + sxT("afTlhLkuCDlNyVYq") + String(size) + sxT("27F9FEH3l_Ir2I"))).join(sxT("4qk"))) + sxT("4Kk")));
    }
    if (!css)
        throw rejected((sxT("XOk") + String(page.name) + sxT("xijOeiAp79Z_nAoayCyw0RkwH8409YCHZOCA04")), sxT("oFBnxocqOEhpmagTjS-gZq6kIFU09YCHZOCA04"));
    return { css, html };
}
const VOID = new Set(["br", "hr", "wbr", "col", "area"]);
function pageRange(html, n) {
    const open = new RegExp(`<([a-zA-Z][\\w:-]*)(?:\\s[^<>]*?)?\\sdata-sxpg="${n}"[^<>]*?>`).exec(html);
    if (!open)
        return null;
    if (open[0].endsWith("/>") || VOID.has(open[1].toLowerCase()))
        return [open.index, open.index + open[0].length];
    const tags = /<(\/?)([a-zA-Z][\w:-]*)[^<>]*?(\/?)>/g;
    tags.lastIndex = open.index;
    let depth = 0;
    for (let found; (found = tags.exec(html));) {
        const [whole, closing, tag, self] = found;
        if (self || VOID.has(tag.toLowerCase()))
            continue;
        depth += closing ? -1 : 1;
        if (!depth)
            return [open.index, found.index + whole.length];
    }
    return [open.index, html.length];
}
const classesOf = html => new Set([...String(html).matchAll(/\sclass="([^"]*)"/g)].flatMap(found => found[1].split(/\s+/).filter(Boolean)));
function classesIn(selector) {
    const names = [];
    let quote = "";
    let bracket = 0;
    for (let i = 0; i < selector.length; i++) {
        const c = selector[i];
        if (quote) {
            if (c === quote)
                quote = "";
            continue;
        }
        if (c === '"' || c === "'")
            quote = c;
        else if (c === "[")
            bracket++;
        else if (c === "]")
            bracket = Math.max(0, bracket - 1);
        else if (c === "." && !bracket) {
            const name = selector.slice(i + 1).match(/^-?[_a-zA-Z\u00a0-\uffff][\w\u00a0-\uffff-]*/)?.[0];
            if (name) {
                names.push(name);
                i += name.length;
            }
        }
    }
    return names;
}
const KEEP_CLASSES = new Set(["sx", "sx-full", "sxbox", "it", "rule"]);
function dropOldPage(css, dead, n) {
    const ownPage = new RegExp(`\\[\\s*data-sxpg\\s*=\\s*["']?${n}["']?\\s*\\]`);
    const prefix = `p${n}-`;
    const gone = part => ownPage.test(part) || classesIn(part).some(name => dead.has(name) || name.startsWith(prefix));
    const walk = nodes => nodes.flatMap(node => {
        if (node.at) {
            if (node.at === "keyframes")
                return [node];
            const children = walk(node.children);
            return children.length ? [{ ...node, children }] : [];
        }
        const selector = splitTop(node.selector).filter(part => !gone(part)).join(",");
        return selector ? [{ ...node, selector }] : [];
    });
    return stringifyCss(walk(parseCss(css)));
}
export function replaceStatusPage(draw, plan, n, part) {
    const full = String(draw?.full ?? "");
    const block = `<div class="p${n}-pg" data-sxpg="${n}">${part.html}</div>`;
    const range = pageRange(full, n);
    const old = range ? full.slice(range[0], range[1]) : "";
    const next = range ? full.slice(0, range[0]) + block + full.slice(range[1]) : full + block;
    const rest = new Set([...classesOf(range ? full.slice(0, range[0]) + full.slice(range[1]) : full), ...classesOf(draw?.strip), ...classesOf(draw?.item), ...KEEP_CLASSES]);
    const dead = new Set([...classesOf(old)].filter(name => !rest.has(name)));
    return { ...draw, css: dropOldPage(String(draw?.css ?? ""), dead, n) + (part.css || ""), full: withPages(next, statusPages(plan)) };
}
