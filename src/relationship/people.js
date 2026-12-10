import { sxT } from "../textTable.js?v=0.27.0";
const NOT_PERSON = new RegExp(sxT("V-PUhaF1zOh9mO6fwnSnLkoaGeA6_wUEVCVD5sSAofHmuYSHXbe1ThJHND2SX9w9Pp03WuZQmPB4Hpysr-fblfxM4FtIRF4Xcov0pF_ku5PUoVAzbVsl4kerued9mQlRHPLPiL0l2RIaWeyk88XwhNHawy0zNFQnpavm5X8oau6_80YYCOP5GjIfx4R3xt0yq6MlBsMTS7f2vUS_EChthc1JwdmQUAaD0a3wE63FNQOQ7SrZ8U50YJ-I-gUHJAHNUJmc5_PsvIkY1j22Ojy27lrm1jN5eyE1Kr4KjMnERtyDxm6-6SEzAg2VTjp09hW4ND3pmZ5g"), "");
const MARKERS = [new RegExp(sxT("zQub44"), ""), new RegExp(sxT("Fct8YpdVDHN7cZLLjpVErI4GRqC"), ""), new RegExp(sxT("ds3024"), ""), new RegExp(sxT("NkR_z1Izk19qUlI-lszj_4"), ""), new RegExp(sxT("zQuTBI"), ""), new RegExp(sxT("wUlBG9BH3M9Luy"), ""), new RegExp(sxT("G8xwmXIzzT6jjPI-j7e7Yw"), ""), new RegExp(sxT("9JAmh_B8MdyqKyoV"), ""), new RegExp(sxT("n6IXlZs_jxrmUSku0xSuMLfwgjkH-I"), ""), new RegExp(sxT("kpZTqI"), "")];
export function cleanName(title) {
    return String(title || '')
        .replace(new RegExp(sxT("L1LAvTAahvjkB8AyzMShsd2JOhCJsHX2-6cLjCghn8busV0sMnHDvyNrPLtc39MPWbk3y6f56CdUPhQVGWkwx4rHZt9"), ""), '')
        .replace(new RegExp(sxT("R_NZJgRibySAyNNWKx6ZsiF9psQc60S9UNeEV8CkQ18ev7-O_1Ts5leu95MJkt6okqvOFSCeHWQAEW2BQtKnccuT_nAQndSRSugAr5z2xoUBc0qVu-G8skqbD3Q"), ""), '')
        .replace(new RegExp(sxT("b25qWZUkZ-iRo7cTNrp5Muw5FLRKTL8MQff8MkmrSYSHRtM_2VMzw9xA"), ""), '')
        .trim()
        .slice(0, 40);
}
export function looksLikePerson(entry) {
    const name = cleanName(entry.title);
    if (!name || name.length > 12 || NOT_PERSON.test(entry.title))
        return false;
    const head = String(entry.content || '').slice(0, 600);
    const hits = MARKERS.filter(marker => marker.test(head)).length;
    return hits >= 2 || (hits >= 1 && name.length <= 5);
}
export function listCandidates(sources, skipNames = []) {
    const seen = new Set(skipNames);
    const out = [];
    for (const source of sources) {
        if (source.kind !== 'worldbook')
            continue;
        for (const entry of source.entries || []) {
            if (entry.enabled === false)
                continue;
            const name = cleanName(entry.title);
            if (!name || seen.has(name))
                continue;
            seen.add(name);
            out.push({ name, book: source.name, likely: looksLikePerson(entry) });
        }
    }
    return out;
}
