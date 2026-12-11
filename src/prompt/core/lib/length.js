export const CUSTOM_LENGTH = Object.freeze({ min: 1000, max: 15000, fallback: 3000 });
export function cleanCustomLength(value) {
    const number = Math.round(Number(String(value ?? "").replace(/[^\d.]/g, "")));
    if (!Number.isFinite(number) || number <= 0)
        return CUSTOM_LENGTH.fallback;
    return Math.min(CUSTOM_LENGTH.max, Math.max(CUSTOM_LENGTH.min, number));
}
