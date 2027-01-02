import { sxT } from "../textTable.js?v=0.88.0";
const CHOICE = new RegExp(sxT("bEbzEQCY1BS2y3KoICqnNmt3D0QHej4Cq09EP6aZfXJbchGBa9qnpK7XSKs58aT_EbT7OhD2-r-FVEEPl-7fEIN4S-FCYDFV0RMjZ6dBjyIw-k9ZZ-To580Hs3Ky11uZdOMZapKj5laWOJ3gJo24AX3CM4kFdkWnLLB1ne0g9o9jzNZ-Ol7DeSXwkw80Kv630-nQkajfzX7WlYeeBmd9bBILHq7xIkKNP2pAyt5owL84_pOGF5Cskz_SPTUnueDbjoRpb61flxllAtdt3zTmUwS5K9BDAbDTGilK7RA0NYNTc354DbOgXMIS9ezr5WLc6eSsFiyDaPGQgXvoz7hHM8dFFVMqglrwPQXa9hxlvOFhWSqO6l9rr_KxDt6VlqI2hOavscsJnEh7at7ToRHmR6x04NzLzgvYWm_8YIFZPIDvsjOBTDKU00uWu7CC9tkeoyTBCQeYl4YhhtGFfXYJRPD2GhFcFo8-VYm4h4"), "i");
const THING = '(?:tools?|tool[_ -]?calls?|tool[_ -]?calling|tool[_ -]?use|functions?|function[_ -]?call(?:ing|s)?)';
const REFUSED = '(?:not (?:currently )?(?:supported|enabled|allowed|available|permitted|implemented|recognized)|only (?:supported|available|allowed)|unsupported|disabled|unknown|unrecognized|unexpected|incompatible|no support|requires?|(?:does|do|is|are)(?: not|n[\'’]t) (?:support|have)|can(?:not| not|[\'’]t) (?:be )?used?)';
const TOOLS = [
    new RegExp(`\\b${THING}\\b[^\\n]{0,80}${REFUSED}|${REFUSED}[^\\n]{0,80}\\b${THING}\\b`, 'i'),
    new RegExp(`\\bno\\b[^.\\n]{0,40}\\b(?:found|available)\\b[^.\\n]{0,30}\\bsupport(?:s|ing)?\\b[^.\\n]{0,30}\\b${THING}\\b`, 'i'),
    new RegExp(`\\bno ${THING} support`, 'i'),
    new RegExp(sxT("pc8PqGX8VuYAAUfJVDD1HmylLXd2QY7fw7GUJ-SPyA6NMwVjy72o5rDPmvuvgeZ-cz3o9XjAtaC1x3Y7eyu5sae_1i8z-lE4IQN79-V_et2E1iuuaZ2SAmG9R0au_ZYMyffnc8QVZuFQFMhANne5FlIJPzpoUoxxYbpLOZCPQOL2-rZieRbFn1-vox8IyP19KGrtI0xw44arEoi6VqWMXBFTmwG6DrDmWER3daQrWdXpRY6xX6sk2XaCGaJiljBWleYsHtTCcguYLvd4PX3caLrSwxtO396vflaHEWJyLQCRcrn_tWhpA5w8ofKG_ymlmxL5AMwqxzUfdBuhGrcVDhHEdHhH1FEqOlltobVWAfO_hZmpFBE3COtu744f1etTMj1bqf--jHEoPp0r3GTg9jnZPXevSfoBsaSp5b_tWebxeSuRTrTw_XuLFz3Ttcqz9avOx7upOP2B5CLVAXBA-Ydmixxv5KFjThxokzYU5Ci-tea6lkvmky"), "i"),
];
const SPOILED = /invalid tool call|malformed[_ ]?function[_ ]?call|tool_use_failed|failed to call a function|tool call validation failed/i;
const VAGUE = new RegExp(sxT("ujS8oTVWKZKC1eLpkwG4UC1Qv3iNTswrhDrMBLxWXtpB6GiEiiWeClG2zpPtKOvOljswa5xItp9eypbDDIZ6nEVkY-83pe5psVsBYE6EymQ6DNoMLJWxD80Kd8JnKWkPxdSMNSsVHbMOjYCxstuSwGfTCoWtfhqUBz30CAyVp5ZMfckZ8qVcq9z23BtEHaZOfdrDTqFbe2AMfMsLx8nWFN6gNiEcK0VpYxosIy3yTcDycLaP2-t7xewaerY0_xqMF71_9qhysuCtGb1TsMcSqlZjn_gIty2CmaELEVYf7JdtiRuzNQ_1N3Cdn0F5yFS5Kz2vMm6lmyxh5-yA_TKLtDHt8P73iz50c8rA2y38H65HyArOS6GTmA7rJop408Yp7Q3O7yLrGb5lQwunk4agC4mVElu86-VUmpz9PZsR9_nJpOyowjT8SRj2FeUD9Icv8bkq2umDs6sZqq2D4-Bck9W7h5_Rj433q8wY35rC9EAAwnhHZ6UywsQLtP3GpvqOYutH6P4C4UYknoxaLJt07bxWAxgff_lgpC7VRyVDGbukhZJ-msXpFjaPufe1U4j9LIEVp-GDGQAgeTPe0dBdyMMCJqx5U1IWjBr3BRSymocx_MwyeltepX0C_BslT7CWC3iggwmYAHIhiwaPD2nfPr1jp53SFCjm7d62ZGjXEuG4veLX7E8ef8oEnpRBFcPLXlRFc_Gr8FkJGDr-93MA7Hdf6y-32QLv8Z0ULlztJQtVBeb3XPgvPeSKBiYw7ay0DwmKqUQKLSEULRsPl7kSWXByU0W1OXa8H6G9XOoXWKKzEKolWatMywf9pugZTKPZcR9oOIkoSUqpH8REl--rlvmfkPlJ48LFTvinws321iTRrNzfTGe5GsRRv9ajQJw8wbNFaf3SewSnTwZ8knp2HyR0Wp4Ua02hGin6tYoaV4sf_B6-g9f1TWfMc9A0xRQ3ZnPR7APR4UHyNPYfXUSxp2HsdW3srClYykceUa2hudyqXo4B9qiZTi5WO7snRtCsORpn-a6mnOYSCJIGgkXhUVOpJm6kySRgcUJ0CXL7O-sbBy"), "i");
const OTHER = new RegExp(sxT("T0rdPvTQHsL6OSKGfno288JEFUU17eUWKAeu23gkWExUo9Op14tiMAc07EUlPXeBmUl8hh6d4-z3bAV2geuYH6_JZaH_K247WidA7N6pdCdr8GuAhrRI49-w4czqMyCd-UwLcmY9E3QrHPD42fbM1_qxmLWNooH0CrSuN3jO9FOQYmhu8edUfhbW9OpcEzSeOsbpb1ZQiYBKw8pT2Z66T_9bKGXjz5vl0HuFOvDO1XR5eLnLf-g5i5uSmnvaQACJiPAbpNM9XcA_VeRatwRe_VOlQP7yo0Nc8uqsL53OSsLS3ec5e-RimhUNVSVFQHfFFsGDlDaxWuRFHcYdL68LFBxGxxU4BHDYL0PN89Wh1UeKMuNmGEVqwJFur8szKfkMUu61b0qdF2JzVrhXpxl-YaJKZBbtzM98fMMiV1EVfjdqt_iaZuNnNSEZShaqiGdJ1xgnP57iauxA0isBeusEAzgtmaKFnHMQ5QKGzkB8tjf69_NjA2Y-EJmsU4mOaJduR482eErYcZy7bD62SfS_Igj5E6qiTN7yeeqQ4YekQFgLbf1y7NIWWbD7a8v7zsLipgDIduTPSb80KzcqYLGRYtiVJX3FRR9qN8ufP3r_4StLUQNpmRJDm5VuohV-x-sAW1EwoKx7qVfQ2G-Z9gfBIVypaZ3Gbz7B5GPwKFGnU2XFN8UC0PvWP6JOEykIwZsSnh32uQ5xUUIxOayUITFMHr089c6NucK2dRTBc_D9BNZpSExRLku2WGK2Ctx86SujTOiqROaZMMTk1Mrt-g2AFtm98Dw90JmSItdLcTkcLpDk7nZvSuw7vQLQTPVoFmaIYuPbGz15abd0RZN47LVAAb4IPNrLHly3GmoV_C9YKDNfJVRxpuJua-WDQaf1IPAIT67kzYb-KHMlV_5wi7tyw7ychB1xquyspZ3xnNI3qJLRU71AwzR1MhpuxSI_pHzWhXAq-zNL9KD-tiv8y_j9g3PWe7Psf0cSuJWFdOi52DdwcyZepYxurLAY1QL-bw5tOBr73aGha2hKXvsBX3JZqTIAje79a8-G_cN_6sgNzdkezIOQrVmTkgqV8jEqtVGwOs71NfkTDn8gO7dVtUjkJrn0WPTnuyBHRsx3wZWte6wQU19gTtf8KjUzCHCl_BqtqwLUQgavAqZhV4W8Z0yfWGIqbRycmmnKNqseyaZSU0QKTJUQwfwsTtbkYQJLdNFEWHsIJhh3seu0JZ2pLCP4LI2LW8nkogQaeklx9kFY0nDx2yneGcofbgbdLLKBAc_H2nVqL1KhNFs50MMLd9SX33YtzMkc4z3_21qfm6nEwJlcVCCeGIC0JTdohrO4zUA7mVYIBY0Pi-DAvWuVaE9TxI"), "i");
const BARE = /^(?:HTTP \d{3}|bad request|unprocessable(?: entity| content)?|not found|method not allowed|unsupported media type|not implemented)?$/i;
const BARE_STATUS = [400, 405, 415, 422, 501];
const UNREACHED = /\b52[0-3]\b|connect(?:ion|ing)?[^.\n]{0,20} timed? ?out/i;
const TIMEOUT = new RegExp(sxT("vPuEKzlbApWdkFxLohwP2zGxy-6f4YuzyWJfqVar3ed4jbHM91Z-P8E7DnH6mFMh_69pihiMwZtW2NOPKHDyT4Prr7DzfKYh_5bfs8ZC0T-HX1kTP_qlspBG5o2n_Cqsc4tiTf6Cv9hxYKxInXA2K3hWmL4c3vLwLRQ6PBZ2w_hNckR3yUAu_mxjzdK7VQ8XN_A3nI"), "i");
function refusalOf({ said = '', status = 0 } = {}) {
    const text = String(said || '').slice(0, 4000).trim();
    if (SPOILED.test(text))
        return 'empty';
    if (CHOICE.test(text))
        return 'choice';
    if (TOOLS.some(pattern => pattern.test(text)))
        return 'tools';
    if (!UNREACHED.test(text) && ([408, 504, 524].includes(status) || TIMEOUT.test(text)))
        return 'timeout';
    if (OTHER.test(text) || [401, 402, 403, 429].includes(status))
        return '';
    if (BARE.test(text))
        return BARE_STATUS.includes(status) || (!status && text) ? 'bare' : '';
    return VAGUE.test(text) ? 'maybe' : '';
}
const NOTICE_MAX = 300;
const ABOUT_TOOLS = new RegExp(sxT("rCDOllpwBgYd4Ly4fZAAFg54XC_QtOhUvUat0SiuKfA8J4b_CDwKxb5ld6N_2c2x2ZVoziVJdvxJfZgje_D5L0V52nyU8qxqe8JlE1MVeswv7reKCAKekGyBMpj74BHamOJFZ6vCe6lG0DFd7J8NQPl1AXPPId5SrJHWwnJ0g5tEIIKykkx3SQK5JLiEDeIKvadpUEko6T3-bgjem9-OJe9vV8W_qWXijxbu2X0Aqd8-HA5Q"), "i");
function noticeOf(text) {
    const said = String(text || '').trim();
    if (said.length > NOTICE_MAX || said.includes(sxT("2uyAVz0A")) || !ABOUT_TOOLS.test(said))
        return '';
    const kind = refusalOf({ said });
    return kind === 'choice' || kind === 'tools' ? kind : '';
}
export { noticeOf, refusalOf };
