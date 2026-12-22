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
let reasoningModule;
export function loadReasoningModule() {
    reasoningModule ??= import("../../../../../reasoning.js").catch(() => null);
    return reasoningModule;
}
let utilsModule;
export function loadUtilsModule() {
    utilsModule ??= import("../../../../../utils.js").catch(() => null);
    return utilsModule;
}
export function loadScriptModule() {
    scriptModule ??= import("../../../../../../script.js").catch(() => null);
    return scriptModule;
}
