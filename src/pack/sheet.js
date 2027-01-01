async function openAvatarSheet(persona, { api } = {}) {
    await api?.avatarFor?.(persona);
    api?.showStage?.();
}
export { openAvatarSheet };
