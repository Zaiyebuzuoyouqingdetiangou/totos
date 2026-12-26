import { sxT } from "../textTable.js?v=0.66.0";
import { ar as readJson, u as updateJson, aK as freeName } from "./chat.js?v=0.66.0";
import { n as normalizeTemplate } from "./template2.js?v=0.66.0";
export { T as TEMPLATE_MAX, t as templateTrouble } from "./template2.js?v=0.66.0";
import { I as templatePicked, J as pickTemplate } from "./panel.js?v=0.66.0";
import "./idle.js?v=0.66.0";
import "./boot.js?v=0.66.0";
import "./helper.js?v=0.66.0";
import "./ball.js?v=0.66.0";
const FILE = 'templates';
const KEEP = 60;
const NAME_MAX = 30;
const text = value => (typeof value === 'string' ? value : '');
const clean = value => (Array.isArray(value?.list) ? value.list : []).filter(item => item && text(item.id) && text(item.text).trim())
    .map(item => ({ id: item.id, name: text(item.name) || sxT("mS2VdDdj6nHX5WD0"), text: item.text, from: text(item.from), at: Number(item.at) || 0 }));
const newId = () => `t${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
function nameFrom(value) {
    for (const line of normalizeTemplate(value).split('\n')) {
        if (/^\s*`{3}/.test(line))
            continue;
        const inside = new RegExp(sxT("AZUdSHA7XUmT3dcdN0we-3Pa_dBgjEx71wCYaklk_NiEmvXG7FU_1XqCkpg5XOVzeG6bljQ9gURXx6IcEk7IVzInS4k87bxFqnXgonNk"), "").exec(line)?.[1];
        const name = (inside || line.replace(new RegExp(sxT("bo5nWU9kK-iNFmlTojktMuC53pC9TL4MbvfyMScSSZZfu5Z_plMvw9xA"), "g"), '')).trim();
        if (/[\p{L}\p{N}]/u.test(name))
            return name.slice(0, 16);
    }
    return sxT("qpCIgjECPCC");
}
async function listTemplates() {
    return clean(await readJson(FILE));
}
const save = change => updateJson(FILE, current => { const list = change(clean(current)); return list.length ? { list } : null; });
async function addTemplates(items) {
    const fresh = [];
    await save(list => {
        const names = list.map(item => item.name);
        for (const item of items) {
            const body = normalizeTemplate(item.text);
            if (!body)
                continue;
            const name = freeName(names, (String(item.name || '').trim() || nameFrom(body)).slice(0, NAME_MAX));
            names.push(name);
            fresh.push({ id: newId(), name, text: body, from: text(item.from), at: Date.now() });
        }
        if (list.length + fresh.length > KEEP)
            throw new Error((sxT("rnN_fTJFwe4") + String(KEEP) + sxT("8tjjiQY6sYPtY0NxRA96MU9nlp77dBa9ZOCA04")));
        return [...fresh, ...list];
    });
    return fresh;
}
async function editTemplate(id, { name, text: body }) {
    let done = null;
    await save(list => list.map(item => {
        if (item.id !== id)
            return item;
        const want = String(name ?? item.name).trim().slice(0, NAME_MAX) || item.name;
        done = { ...item, name: want === item.name ? want : freeName(list.filter(other => other !== item).map(other => other.name), want), ...(body === undefined ? {} : { text: normalizeTemplate(body) || item.text }) };
        return done;
    }));
    if (done && templatePicked()?.id === id)
        pickTemplate(done);
    return done;
}
async function dropTemplate(id) {
    await save(list => list.filter(item => item.id !== id));
    if (templatePicked()?.id === id)
        pickTemplate(null);
}
async function templateNow() {
    const picked = templatePicked();
    if (!picked)
        return null;
    let list;
    try {
        list = await listTemplates();
    }
    catch {
        throw new Error((sxT("NRIyhqZqn6k4qw") + String(picked.name) + sxT("a6tUCb3PaoIY1eOajOvLsG9LXm6kny3X4UQMPhQEY_UNn0WZPBZv0BBrjsl6eGZg4OCGdLl3RMQ_Ljw0CXuqBQTh4Lnc3XZc")));
    }
    const item = list.find(one => one.id === picked.id);
    if (!item)
        throw new Error((sxT("NRIyhqZqn6k4qw") + String(picked.name) + sxT("HKxjgRMfEZ3_8CLnE5OLK-wGYf8vTZH2CpltdVzQdEGzV3NBDtOgt8YnXyXmG70QPBztxzt0Y0VwjeOmxHf")));
    return item;
}
export { KEEP, NAME_MAX, addTemplates, dropTemplate, editTemplate, listTemplates, nameFrom, templateNow };
