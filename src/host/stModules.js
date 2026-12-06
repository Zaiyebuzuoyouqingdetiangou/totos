let personasModule;
let worldInfoModule;
let scriptModule;
export function loadPersonasModule() {
    personasModule ??= import("../../../../../personas.js").catch(() => null);
    return personasModule;
}
export function loadWorldInfoModule() {
    worldInfoModule ??= import("../../../../../world-info.js").catch(() => null);
    return worldInfoModule;
}
export function loadScriptModule() {
    scriptModule ??= import("../../../../../../script.js").catch(() => null);
    return scriptModule;
}
