import { sxT } from "../textTable.js?v=0.60.1";
import { N as h } from "./idle.js?v=0.60.1";
import { a as currentCharacter, g as errorText, q as characterByAvatar } from "./chat.js?v=0.60.1";
import { t as tapTwice } from "./helper.js?v=0.60.1";
import { cardPartsOf } from "./gather.js?v=0.60.1";
import { openFindSheet } from "./readSheet.js?v=0.60.1";
import "./boot.js?v=0.60.1";
import "./panel.js?v=0.60.1";
import "./ball.js?v=0.60.1";
import "./find.js?v=0.60.1";
import "./apply3.js?v=0.60.1";
import "./replaceSheet.js?v=0.60.1";
async function openCardRead({ query = '', onClose } = {}) {
    const character = await currentCharacter();
    if (!character?.avatar)
        return;
    const avatar = character.avatar;
    let back = null;
    openFindSheet({
        title: (sxT("KP1LiKE3hn4") + String(character.name || sxT("WEHjZbW4")) + sxT("Xqk")),
        query,
        onClose,
        onChanged() {
            if (back)
                back.hidden = false;
        },
        async load() { return cardPartsOf(await characterByAvatar(avatar) || character); },
        top(reload, say) {
            back = h('button', { type: 'button', class: 'sx-as-link sx-find-restore', text: sxT("it6S-_r345v"), hidden: true });
            import("./chat.js?v=0.60.1").then(n => n.bH).then(({ hasBackup }) => hasBackup(avatar)).then(has => { back.hidden = !has; }).catch(() => { });
            back.addEventListener('click', async () => {
                if (!tapTwice(back, sxT("KUWro5Lc2v3eViwseOhfSL7pAK6Rvuj4iFUXoU53qAk")))
                    return;
                back.disabled = true;
                try {
                    const { restoreBackup } = await import("./chat.js?v=0.60.1").then(n => n.bH);
                    await restoreBackup(avatar);
                    await reload();
                    say(h('p', { class: 'sx-note', attrs: { role: 'status' }, text: sxT("MamTopivtwe6Whl1Skw6q_NGAmHbomdH_DOnQIdWERW-eSVK9bH5s21jd82MmagiRzinGMPgG-e7XIA_cEIK0wANC5byvD4hWPOm8_LYZZ5LL3u_HMOV5KLfnOYxkI") }));
                }
                catch (error) {
                    say(h('p', { class: 'sx-note', dataset: { kind: 'error' }, attrs: { role: 'status' }, text: errorText(error) }));
                }
                back.disabled = false;
            });
            return [h('p', { class: 'sx-note sx-find-warn' }, sxT("ryvxzRJSwDjEr0YWsB9EQXAO5mD5ROkhxhrYwH6Un03QxXdoT6nhWeMtOxW87XFzhLWpk55wjCNcc82XHYVq8c6QQ_kKNqxXWzf"), back)];
        },
    });
}
export { openCardRead };
