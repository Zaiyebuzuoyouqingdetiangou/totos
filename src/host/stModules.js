let personasModule;
let worldInfoModule;
let scriptModule;
let regexModule;
export function loadPersonasModule() {
    personasModule ??= import("../../../../../personas.js").catch(() => null);
    return personasModule;
}
export function loadWorldInfoModule() {
    worldInfoModule ??= import("../../../../../world-info.js").catch(() => null);
    return worldInfoModule;
}
export function loadRegexModule() {
    regexModule ??= import("../../../../../extensions/regex/engine.js").catch(() => null);
    return regexModule;
}
export function loadScriptModule() {
    scriptModule ??= import("../../../../../../script.js").catch(() => null);
    return scriptModule;
}
