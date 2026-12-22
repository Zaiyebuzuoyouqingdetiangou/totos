import { sxT } from "../textTable.js?v=0.58.0";
import { h } from "../shared/dom.js?v=0.58.0";
import { flushSettings } from "../settings.js?v=0.58.0";
import { renderMainPage } from "./mainPage.js?v=0.58.0";
import { renderResultPage } from "../result/resultPage.js?v=0.58.0";
import { createDock } from "../assistant/dock.js?v=0.58.0";
import { checkRabbit } from "../chatBall/start.js?v=0.58.0";
import { applyTheme } from "../appearance/theme.js?v=0.58.0";
import { resetHomeMode } from "../guided/home.js?v=0.58.0";
const SIDE_PAGES = {
    main: async () => renderMainPage,
    connection: async () => (await import("../connection/page.js?v=0.58.0")).renderConnectionPage,
    history: async () => (await import("../history/page.js?v=0.58.0")).renderHistoryPage,
    library: async () => (await import("../personaLibrary/page.js?v=0.58.0")).renderLibraryPage,
    relationship: async () => (await import("../relationship/page.js?v=0.58.0")).renderRelationshipPage,
    settings: async () => (await import("./settingsPage.js?v=0.58.0")).renderSettingsPage,
};
const TAB_PAGES = new Set(['main', 'library', 'history']);
let open = null;
const openListeners = new Set();
export function isPanelOpen() {
    return !!open;
}
export function watchPanel(fn) {
    openListeners.add(fn);
    return () => openListeners.delete(fn);
}
function announce() {
    for (const fn of openListeners) {
        try {
            fn(!!open);
        }
        catch { }
    }
}
export async function openPanel(view = 'side', page = 'main', focus = '') {
    if (open) {
        if (page !== 'main')
            await open.go(page);
        else
            open.setView(view);
        await open.focus(focus);
        return;
    }
    resetHomeMode();
    const side = h('section', { class: 'sx-pane sx-side', attrs: { 'aria-label': sxT("HLy9Tw") } });
    const stage = h('section', { class: 'sx-pane sx-stage', attrs: { 'aria-label': sxT("T8TmWSjQ5fC") } });
    const shell = h('div', { class: 'sx-shell', dataset: { view } }, side, stage);
    const dialog = h('dialog', { class: 'sx-root sx-panel', attrs: { 'aria-label': sxT("wHEst4") } }, shell);
    applyTheme(dialog);
    let sidePage = null;
    let stagePage = null;
    let token = 0;
    let lastTab = 'main';
    let current = 'main';
    let previous = 'main';
    const api = {
        async go(name) {
            if (name === 'assistant') {
                await dock.open();
                return;
            }
            const mine = ++token;
            const render = await (SIDE_PAGES[name] || SIDE_PAGES.main)();
            if (mine !== token || !open)
                return;
            sidePage?.dispose?.();
            sidePage = render(api);
            side.replaceChildren(sidePage.node);
            shell.dataset.view = 'side';
            const known = SIDE_PAGES[name] ? name : 'main';
            if (known !== current) {
                previous = current;
                current = known;
            }
            if (TAB_PAGES.has(known))
                lastTab = known;
        },
        back() { return api.go(current === 'connection' && previous === 'settings' ? 'settings' : lastTab); },
        page: () => current,
        showStage() { shell.dataset.view = 'stage'; },
        showSide() { shell.dataset.view = 'side'; },
        close() { closePanel(); },
        openHelper: options => dock.open(options),
        closeHelper: () => dock.close(),
        host: dialog,
    };
    const viewport = window.visualViewport;
    const fit = () => {
        if (!viewport || window.innerWidth >= 900) {
            dialog.style.height = '';
            dialog.style.top = '';
            return;
        }
        dialog.style.height = `${Math.round(viewport.height)}px`;
        dialog.style.top = `${Math.round(viewport.offsetTop)}px`;
    };
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    dialog.addEventListener('scroll', () => { if (dialog.scrollTop || dialog.scrollLeft)
        dialog.scrollTo(0, 0); });
    const refit = () => setTimeout(fit, 350);
    dialog.addEventListener('focusout', refit);
    dialog.addEventListener('cancel', event => { event.preventDefault(); if (dock.isOpen())
        dock.close();
    else
        closePanel(); });
    const dock = createDock({ dialog, shell, panelApi: api });
    open = {
        api,
        setView(next) { shell.dataset.view = next; },
        go: name => api.go(name),
        async focus(key) {
            if (key === 'status' || key === 'cardbar' || key === 'behavior' || key === 'avatar') {
                api.showStage();
                await api.showResultTab?.(key);
            }
            else if (key === 'tidy')
                await api.openTidy?.();
            else if (key === 'looks') {
                const [{ openLooksSheet }, { getLooks }] = await Promise.all([import("../personaLooks/sheet.js?v=0.58.0"), import("../personaLooks/job.js?v=0.58.0")]);
                const { personaId, name } = getLooks();
                if (personaId)
                    openLooksSheet({ id: personaId, name });
            }
        },
        destroy() {
            viewport?.removeEventListener('resize', fit);
            viewport?.removeEventListener('scroll', fit);
            dialog.removeEventListener('focusout', refit);
            sidePage?.dispose?.();
            stagePage?.dispose?.();
            dock.dispose();
            if (dialog.open)
                dialog.close();
            dialog.remove();
        },
    };
    document.body.append(dialog);
    try {
        dialog.showModal();
    }
    catch {
        dialog.setAttribute('open', '');
    }
    fit();
    stagePage = renderResultPage(api);
    stage.replaceChildren(stagePage.node);
    await api.go(page === 'assistant' ? 'main' : page);
    if (open)
        shell.dataset.view = view;
    if (open && page === 'assistant')
        await dock.open();
    if (open && focus)
        await open.focus(focus);
    announce();
    import("../personaWrite/upgrade.js?v=0.58.0").then(module => module.upgradeBooksOnce()).catch(() => { });
}
export function panelApi() {
    return open?.api || null;
}
export function closePanel() {
    if (!open)
        return;
    flushSettings();
    const current = open;
    open = null;
    current.destroy();
    announce();
    try {
        checkRabbit();
    }
    catch { }
}
