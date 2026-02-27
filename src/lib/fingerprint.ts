// Anonymous user identity via browser fingerprint
// Uses canvas fingerprint + screen info + timezone as signals
// No PII is collected — only a hash is stored

const STORAGE_KEY = 'tunely_fp';

function generateFingerprint(): string {
    const signals: string[] = [];

    // Screen info
    signals.push(`${screen.width}x${screen.height}x${screen.colorDepth}`);

    // Timezone
    signals.push(Intl.DateTimeFormat().resolvedOptions().timeZone);

    // Language
    signals.push(navigator.language);

    // Platform
    signals.push(navigator.platform);

    // Canvas fingerprint
    try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (ctx) {
            ctx.textBaseline = 'top';
            ctx.font = '14px Arial';
            ctx.fillText('Tunely🎵', 2, 2);
            signals.push(canvas.toDataURL().slice(-50));
        }
    } catch {
        signals.push('no-canvas');
    }

    // Generate hash
    const raw = signals.join('|');
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
        const char = raw.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash |= 0;
    }

    return `fp_${Math.abs(hash).toString(36)}_${Date.now().toString(36)}`;
}

/**
 * Get or generate a persistent anonymous fingerprint.
 * Stored in localStorage for consistency across sessions.
 */
export function getFingerprint(): string {
    let fp = localStorage.getItem(STORAGE_KEY);
    if (!fp) {
        fp = generateFingerprint();
        localStorage.setItem(STORAGE_KEY, fp);
    }
    return fp;
}
