import { sxT } from "../textTable.js?v=0.80.0";
import { l as listSongs, r as readSong } from "./store3.js?v=0.80.0";
const counted = new Map();
const NUMBERS = sxT("yutw5dZpluOmvcAPWzA3OV60OqI");
const versionName = at => (sxT("Yba") + String(NUMBERS[at] || at + 1) + sxT("oby"));
async function tracks() {
    const out = [];
    for (const item of await listSongs()) {
        let of = item.tracks;
        if (typeof of !== 'number') {
            if (!counted.has(item.key)) {
                const song = await readSong(item.key).catch(() => null);
                counted.set(item.key, song?.versions?.length || (song?.audio ? 1 : 0));
            }
            of = counted.get(item.key);
        }
        for (let at = 0; at < of; at += 1)
            out.push({ id: item.key, title: item.title, at, of, item });
    }
    return out;
}
async function whereNow(list, { id, url }) {
    const song = await readSong(id).catch(() => null);
    const at = Math.max(0, (song?.versions || []).findIndex(audio => audio.url === url));
    return list.findIndex(item => item.id === id && item.at === at);
}
export { tracks as t, versionName as v, whereNow as w };
