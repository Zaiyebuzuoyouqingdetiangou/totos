import { sxT } from "../textTable.js?v=0.55.0";
import { h, icon } from "../shared/dom.js?v=0.55.0";
import { errorText } from "../shared/text.js?v=0.55.0";
import { personaAvatarUrl } from "../host/personas.js?v=0.55.0";
import { personaAvatarUrl as thumbnailUrl, refreshPersonaList } from "../host/personaAdmin.js?v=0.55.0";
const withStamp = (url, stamp) => (stamp ? `${url}${url.includes('?') ? '&' : '?'}t=${stamp}` : url);
export function renderHero(persona, { onRead } = {}) {
    const name = persona.name || sxT("WEHjZbW4");
    const back = h('div', { class: 'sx-hero-bg', attrs: { 'aria-hidden': 'true' } });
    const pic = h('img', { class: 'sx-hero-pic', alt: ("" + String(name) + sxT("tCdUkte7")), decoding: 'async' });
    const input = h('input', { type: 'file', hidden: true, attrs: { accept: 'image/*', 'aria-label': sxT("vCvGBUf3Saa1tdSaGWG") } });
    const face = h('button', { type: 'button', class: 'sx-hero-face', attrs: { 'aria-label': (sxT("C8o28I") + String(name) + sxT("sUaIgmn-Hc4")) } }, pic, h('span', { class: 'sx-hero-cam', attrs: { 'aria-hidden': 'true' } }, icon('camera', 18)));
    const restore = h('button', { type: 'button', class: 'sx-hero-link', text: sxT("WWMFdeXk-ESQwy") });
    const read = onRead ? h('button', { type: 'button', class: 'sx-hero-link', text: sxT("efHISzNK"), on: { click: onRead } }) : null;
    const hint = h('p', { class: 'sx-hero-hint' });
    const status = h('p', { class: 'sx-note sx-hero-status', attrs: { role: 'status' } });
    let old = false;
    let busy = false;
    function show(stamp = 0) {
        pic.src = withStamp(personaAvatarUrl(persona.id), stamp);
        back.style.setProperty('--sx-hero-img', `url("${withStamp(thumbnailUrl(persona.id), stamp)}")`);
    }
    function paintHint() {
        const dot = () => document.createTextNode(' · ');
        hint.replaceChildren(...(read ? [read, dot()] : []), document.createTextNode(sxT("2ZXmhS0K9Q5WDgNu")), ...(old ? [dot(), restore] : []));
        face.disabled = busy;
        restore.disabled = busy;
    }
    const say = (text, kind = '') => { status.textContent = text; status.dataset.kind = kind; };
    async function run(task, doing, done) {
        if (busy)
            return;
        busy = true;
        paintHint();
        say(doing);
        try {
            await task();
            show(Date.now());
            try {
                await refreshPersonaList();
            }
            catch { }
            say(done, 'ok');
        }
        catch (error) {
            say(errorText(error, sxT("8vT_m_VpW9mlEqAPlRiBL4FXqVf")), 'error');
        }
        busy = false;
        paintHint();
    }
    face.addEventListener('click', () => input.click());
    input.addEventListener('change', () => {
        const file = input.files?.[0];
        input.value = '';
        if (!file)
            return;
        run(async () => {
            const { setPersonaAvatarFile } = await import("../avatar/persona.js?v=0.55.0");
            await setPersonaAvatarFile(persona.id, file);
            old = true;
        }, sxT("7i-G8woTKHaFKPxR"), sxT("SDS8paoKDfpR9gC0Cxa5m4Cp7jz0PJoeNz5-LCpKu70sqME3Li3y-1IsAGBAgH5JB3999qI0-w9KCI"));
    });
    restore.addEventListener('click', () => run(async () => {
        const { restorePersonaAvatar } = await import("../avatar/persona.js?v=0.55.0");
        await restorePersonaAvatar(persona.id);
        old = false;
    }, sxT("7i-G8woTYYnJKVxR"), sxT("G8MZpzJubLVLI_i4d2hbY_Dl")));
    show();
    paintHint();
    import("../avatar/persona.js?v=0.55.0").then(({ hasOldAvatar }) => hasOldAvatar(persona.id)).then(has => { old = has; paintHint(); }).catch(() => { });
    return [
        back,
        h('div', { class: 'sx-hero' }, face, input, h('div', { class: 'sx-hero-text' }, h('b', { class: 'sx-hero-name', text: name }), persona.title ? h('span', { class: 'sx-hero-sub', text: persona.title }) : null, hint)),
        status,
    ];
}
