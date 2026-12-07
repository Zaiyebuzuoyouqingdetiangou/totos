export function makeRoom(win) {
    const chat = document.getElementById('chat');
    if (!chat)
        return { fit() { }, undo() { } };
    const atBottom = chat.scrollHeight - chat.scrollTop - chat.clientHeight < 40;
    const fit = () => {
        const a = chat.getBoundingClientRect();
        const b = win.getBoundingClientRect();
        const across = Math.min(a.right, b.right) - Math.max(a.left, b.left) > 40;
        const cover = across ? Math.max(0, Math.round(a.bottom - b.top + 8)) : 0;
        chat.style.setProperty('--sx-chat-cover', `${cover}px`);
        chat.classList.toggle('sx-chat-covered', cover > 0);
    };
    fit();
    if (atBottom)
        chat.scrollTop = chat.scrollHeight;
    window.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('resize', fit);
    return {
        fit,
        undo() {
            window.removeEventListener('resize', fit);
            window.visualViewport?.removeEventListener('resize', fit);
            chat.classList.remove('sx-chat-covered');
            chat.style.removeProperty('--sx-chat-cover');
        },
    };
}
