import { sxT } from "../textTable.js?v=0.67.2";
import { L as h, e as errorText } from "./idle.js?v=0.67.2";
import { t as tapTwice } from "./helper.js?v=0.67.2";
import { d as currentCharacter, i as characterByAvatar } from "./chat.js?v=0.67.2";
import { cardPartsOf } from "./gather.js?v=0.67.2";
import { openFindSheet } from "./readSheet.js?v=0.67.2";
import "./boot.js?v=0.67.2";
import "./panel.js?v=0.67.2";
import "./ball.js?v=0.67.2";
import "./find.js?v=0.67.2";
import "./apply3.js?v=0.67.2";
import "./replaceSheet.js?v=0.67.2";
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
            import("./chat.js?v=0.67.2").then(n => n.d3).then(({ hasBackup }) => hasBackup(avatar)).then(has => { back.hidden = !has; }).catch(() => { });
            back.addEventListener('click', async () => {
                if (!tapTwice(back, sxT("KUWro5Lc2v3eViwseOhfSL7pAK6Rvuj4iFUXoU53qAk")))
                    return;
                back.disabled = true;
                try {
                    const { useVersion } = await import("./chat.js?v=0.67.2").then(n => n.d5);
                    await useVersion(avatar, '');
                    await reload();
                    say(h('p', { class: 'sx-note', attrs: { role: 'status' }, text: sxT("O_FT2EThx5JIaMmdoIm97s9pPGzTBJKgTCSTXkKGF84z64S7FuYCob-uZYiYI3C9S68TKdd569OIBWe8fxCDo4-yCcECAocje_goa4r61GagTL52HgmtqVQN0HoLH0wWCFEX0qhonq9E4KssNJOrlBY2lWT8kYvF2pipSVm97U86pj8iZQ8ZYqZ89W8") }));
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
