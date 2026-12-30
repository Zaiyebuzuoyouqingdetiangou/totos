async function openSongSheet(persona, { api } = {}) {
    await api?.songFor?.(persona);
    api?.showStage?.();
}
export { openSongSheet };
