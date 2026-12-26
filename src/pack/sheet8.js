async function openStatusSheet(persona, { api } = {}) {
    await api?.statusFor?.(persona);
    api?.showStage?.();
}
export { openStatusSheet };
