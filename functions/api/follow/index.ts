// POST /api/follow — Toggle follow/unfollow
// GET  /api/follow/status — Check follow status

import type { Env } from '../../types';

// Helper: resolve or create user from fingerprint
async function resolveUser(db: D1Database, fingerprint: string): Promise<string> {
    const existing = await db.prepare(
        'SELECT id FROM users WHERE fingerprint_hash = ?'
    ).bind(fingerprint).first<{ id: string }>();

    if (existing) return existing.id;

    const id = `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    await db.prepare(
        'INSERT INTO users (id, fingerprint_hash) VALUES (?, ?)'
    ).bind(id, fingerprint).run();

    return id;
}

export const onRequest: PagesFunction<Env> = async (context) => {
    const db = context.env.DB;
    const fingerprint = context.request.headers.get('X-Fingerprint') ?? 'anonymous';
    const url = new URL(context.request.url);

    // GET /api/follow/status?artist_id=...
    if (context.request.method === 'GET' && url.pathname.endsWith('/status')) {
        const artistId = url.searchParams.get('artist_id');
        if (!artistId) {
            return new Response(
                JSON.stringify({ error: 'artist_id is required' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const userId = await resolveUser(db, fingerprint);

        const follow = await db.prepare(
            'SELECT 1 FROM follows WHERE user_id = ? AND artist_id = ?'
        ).bind(userId, artistId).first();

        return new Response(
            JSON.stringify({ data: { following: !!follow } }),
            { headers: { 'Content-Type': 'application/json' } }
        );
    }

    // POST /api/follow
    if (context.request.method === 'POST') {
        const body = await context.request.json() as { artist_id?: string };

        if (!body.artist_id) {
            return new Response(
                JSON.stringify({ error: 'artist_id is required' }),
                { status: 400, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const userId = await resolveUser(db, fingerprint);

        // Check if already following
        const existing = await db.prepare(
            'SELECT 1 FROM follows WHERE user_id = ? AND artist_id = ?'
        ).bind(userId, body.artist_id).first();

        if (existing) {
            // Unfollow
            await db.prepare(
                'DELETE FROM follows WHERE user_id = ? AND artist_id = ?'
            ).bind(userId, body.artist_id).run();

            // Decrement follower count
            await db.prepare(
                'UPDATE artists SET follower_count = MAX(0, follower_count - 1) WHERE id = ?'
            ).bind(body.artist_id).run();

            return new Response(
                JSON.stringify({ data: { following: false } }),
                { headers: { 'Content-Type': 'application/json' } }
            );
        } else {
            // Follow
            await db.prepare(
                'INSERT INTO follows (user_id, artist_id) VALUES (?, ?)'
            ).bind(userId, body.artist_id).run();

            // Increment follower count
            await db.prepare(
                'UPDATE artists SET follower_count = follower_count + 1 WHERE id = ?'
            ).bind(body.artist_id).run();

            return new Response(
                JSON.stringify({ data: { following: true } }),
                { headers: { 'Content-Type': 'application/json' } }
            );
        }
    }

    return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        { status: 405, headers: { 'Content-Type': 'application/json' } }
    );
};
