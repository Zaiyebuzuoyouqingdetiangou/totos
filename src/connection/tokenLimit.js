const PATTERNS = [
    /max_(?:completion_)?tokens?[^\n]{0,50}>\s*(\d{3,7})/i,
    /max(?:imum)?(?:\s+allowed)?(?:\s+number\s+of)?\s+(?:output\s+)?tokens?[^0-9]{0,40}(\d{3,7})/i,
    /max_tokens[^0-9]{0,30}\d+[^0-9]{0,50}(?:maximum|max|limit)[^0-9]{0,20}(\d{3,7})/i,
    /(?:must be|less than or equal to|at most|<=)[^0-9]{0,20}(\d{3,7})[^\n]{0,40}(?:tokens?|max_tokens)/i,
];
export function outputLimitFromError(message, requested) {
    for (const pattern of PATTERNS) {
        const value = Number(String(message || '').match(pattern)?.[1]);
        if (Number.isFinite(value) && value >= 256 && value < requested)
            return value;
    }
    return null;
}
