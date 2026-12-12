import { sxT } from "../textTable.js?v=0.38.0";
import { getSettings } from "../settings.js?v=0.38.0";
import { readCurrentReferences } from "../reference/currentCard.js?v=0.38.0";
import { getRelations } from "../relationship/store.js?v=0.38.0";
import { RELATIONS } from "../relationship/options.js?v=0.38.0";
import { specialLabel } from "../panel/specialWorld.js?v=0.38.0";
import { getJob } from "../generate/job.js?v=0.38.0";
import { ASSISTANT_SETTINGS, settingOptionLabel } from "../prompt/assistantRequest.js?v=0.38.0";
function markOf(sources) {
    let hash = 5381;
    const feed = value => {
        const text = String(value ?? '');
        for (let i = 0; i < text.length; i += Math.max(1, Math.floor(text.length / 64)))
            hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
        hash = ((hash << 5) + hash + text.length) | 0;
    };
    for (const source of sources) {
        feed(source.kind);
        feed(source.name);
        for (const value of Object.values(source.character || {}))
            feed(Array.isArray(value) ? value.join('|') : value);
        for (const entry of source.entries || []) {
            feed(entry.title);
            feed(entry.content);
        }
    }
    return `${sources.length}:${hash}`;
}
export async function readCard() {
    const off = reason => ({ available: false, reason, cardKey: '', charName: '', sources: [], bookCount: 0, mark: '' });
    if (!getSettings().reference.enabled)
        return off(sxT("6b6k1KM7ozqVJp82-L-i-QSfY7gCEgeo"));
    const info = await readCurrentReferences();
    if (!info.available)
        return off(info.reason);
    return {
        available: true, reason: '', cardKey: info.cardKey, charName: info.charName, sources: info.sources,
        bookCount: info.sources.filter(source => source.kind === 'worldbook').length, mark: markOf(info.sources),
    };
}
export function settingsForModel() {
    const { modes } = getSettings();
    const out = {};
    for (const item of ASSISTANT_SETTINGS) {
        if (item.key === 'traumaMode' && modes.healthMode !== 'tragic')
            continue;
        out[item.key] = settingOptionLabel(item.key, modes[item.key]) || String(modes[item.key] ?? '');
    }
    if (modes.worldMode === 'custom')
        out.customWorld = String(modes.customWorld || '').slice(0, 600);
    if (modes.genderMode === 'custom')
        out.customGender = String(modes.customGender || '').slice(0, 200);
    if (modes.outputLengthMode === 'custom')
        out.customLength = String(modes.customLength || '');
    out[sxT("9x0pR2g33f1B-4")] = specialLabel() || sxT("CgU");
    return out;
}
export function relationsForModel(cardKey) {
    if (!cardKey)
        return [];
    const labels = new Map(RELATIONS);
    return getRelations(cardKey).rows.filter(row => row.relation !== 'stranger' && row.relation !== 'unset' && row.name).map(row => ({
        name: row.name,
        relation: row.relation === 'custom' ? String(row.custom || '') : labels.get(row.relation) || row.relation,
        ...(row.notes ? { notes: String(row.notes).slice(0, 300) } : {}),
    }));
}
export function resultForModel() {
    const job = getJob();
    return job.status === 'running' ? '' : String(job.output || '');
}
export function knownPeople(card, digest) {
    const names = new Set();
    if (card?.charName)
        names.add(card.charName);
    for (const person of digest?.people || [])
        if (person?.name)
            names.add(person.name);
    return [...names];
}
