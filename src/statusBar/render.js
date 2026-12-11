import { findSource } from "./regex.js?v=0.33.0";
function fill(replaceString, args) {
    const groups = args[args.length - 1];
    return replaceString.replace(/{{match}}/gi, '$0').replace(/\$(\d+)|\$<([^>]+)>/g, (_, num, name) => {
        const value = num ? args[Number(num)] : groups && typeof groups === 'object' ? groups[name] : '';
        return value || '';
    });
}
export function applyStatus(text, { code, plan, replace }) {
    return String(text || '').replace(new RegExp(findSource(code, plan), 'gi'), (...args) => fill(replace, args));
}
