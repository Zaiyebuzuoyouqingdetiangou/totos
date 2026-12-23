import { linkOf } from "./link.js?v=0.58.3";
import { isAbout } from "./person.js?v=0.58.3";
export function hideOwn(lore, personaId) {
    const link = linkOf(personaId);
    if (!link?.hide)
        return 0;
    let gone = 0;
    for (const list of [lore?.globalLore, lore?.characterLore, lore?.chatLore]) {
        if (!Array.isArray(list))
            continue;
        for (let i = list.length - 1; i >= 0; i -= 1) {
            if (list[i]?.world !== link.book || !isAbout(list[i].comment, link.title))
                continue;
            list.splice(i, 1);
            gone += 1;
        }
    }
    return gone;
}
