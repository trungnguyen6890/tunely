// Cloudflare Pages Functions Type Definitions

interface Env {
    DB: D1Database;
    MEDIA: R2Bucket;
}

export type { Env };

// Re-export for functions
export interface PagesFunction {
    (context: EventContext<Env, string, unknown>): Promise<Response>;
}
