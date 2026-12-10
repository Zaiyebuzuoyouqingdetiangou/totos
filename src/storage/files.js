import { sxT } from "../textTable.js?v=0.25.1";
import { requestHeaders, toast } from "../host/context.js?v=0.25.1";
const PREFIX = 'totos-';
const TIMEOUT = 20000;
const lanes = new Map();
const known = new Map();
let warned = false;
export function fileOf(name) {
    if (!/^[A-Za-z0-9_-]{1,120}$/.test(String(name)))
        throw new Error((sxT("9HA6KvjZFD_9dE_zuxWeB-b8") + String(name)));
    return `${PREFIX}${name}.json`;
}
export const urlOf = name => `/user/files/${fileOf(name)}`;
function base64(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000)
        binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(binary);
}
async function call(url, init) {
    const own = new AbortController();
    const timer = setTimeout(() => own.abort(), TIMEOUT);
    try {
        return await fetch(url, { ...init, signal: own.signal });
    }
    finally {
        clearTimeout(timer);
    }
}
const post = (url, body) => call(url, { method: 'POST', headers: { ...requestHeaders(), 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
export function report(error) {
    console.warn(sxT("spVJc3-qBFh3mlRxQMQxW6UD0kh2cbw424m62I"), error);
    if (warned)
        return;
    warned = true;
    toast('warning', (sxT("7Cbya4Yh038_LHBxEMGo6uln_GozIPViAXkrby") + String(String(error?.message || error || sxT("WiJ7-Vzkhv8"))) + sxT("IAYgMzDN2tKHbp12-tonVh7bSYqgvvWGYFmm8qRP4h5SkL-qSn6VXHlTj5Vc-cPe6eOwlRgZJhQKCI")));
}
async function exists(name) {
    if (known.has(name))
        return known.get(name);
    let found = true;
    try {
        const response = await post('/api/files/verify', { urls: [urlOf(name)] });
        const value = response.ok ? (await response.json())?.[urlOf(name)] : undefined;
        if (typeof value === 'boolean')
            found = value;
    }
    catch { }
    known.set(name, found);
    return found;
}
async function fetchValue(name) {
    if (!await exists(name))
        return null;
    const response = await call(`${urlOf(name)}?t=${Date.now()}`, { cache: 'no-store', credentials: 'same-origin' });
    if (response.status === 404) {
        known.set(name, false);
        return null;
    }
    if (!response.ok)
        throw new Error((sxT("WaFPapT-akX2E9I_") + String(response.status)));
    const text = (await response.text()).replace(/^﻿/, '').trim();
    if (!/^[[{"]/.test(text))
        return null;
    try {
        return JSON.parse(text);
    }
    catch {
        return null;
    }
}
async function upload(name, value) {
    const response = await post('/api/files/upload', { name: fileOf(name), data: base64(JSON.stringify(value)) });
    if (!response.ok)
        throw new Error((sxT("NnFPapT-akX2E9I_") + String(response.status)));
    known.set(name, true);
}
async function erase(name) {
    if (!await exists(name))
        return;
    const response = await post('/api/files/delete', { path: urlOf(name) });
    if (!response.ok && response.status !== 404)
        throw new Error((sxT("antPapT-akX2E9I_") + String(response.status)));
    known.set(name, false);
}
function lane(name) {
    let entry = lanes.get(name);
    if (!entry) {
        entry = { tail: Promise.resolve(), waiting: null };
        lanes.set(name, entry);
    }
    return entry;
}
function enqueue(name, task) {
    const entry = lane(name);
    const run = entry.tail.then(() => task());
    const tail = run.then(() => { }, () => { });
    entry.tail = tail;
    tail.then(() => { if (entry.tail === tail && !entry.waiting && lanes.get(name) === entry)
        lanes.delete(name); });
    return run;
}
export function readJson(name) {
    fileOf(name);
    return enqueue(name, () => fetchValue(name));
}
export async function readJsonOr(name, fallback = null) {
    try {
        const value = await readJson(name);
        return value ?? fallback;
    }
    catch (error) {
        report(error);
        return fallback;
    }
}
export function writeJson(name, value) {
    fileOf(name);
    const entry = lane(name);
    if (entry.waiting) {
        entry.waiting.value = value;
        return entry.waiting.done;
    }
    const waiting = { value, done: null };
    entry.waiting = waiting;
    waiting.done = enqueue(name, async () => {
        if (entry.waiting === waiting)
            entry.waiting = null;
        try {
            if (waiting.value === null)
                await erase(name);
            else
                await upload(name, waiting.value);
            return true;
        }
        catch (error) {
            report(error);
            return false;
        }
    });
    return waiting.done;
}
export const removeJson = name => writeJson(name, null);
export function updateJson(name, fn) {
    fileOf(name);
    return enqueue(name, async () => {
        const current = await fetchValue(name);
        const next = await fn(current);
        if (next === undefined)
            return current;
        if (next === null)
            await erase(name);
        else
            await upload(name, next);
        return next;
    });
}
