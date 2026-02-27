// POST /api/vote — Cast vote (rate-limited)
// GET  /api/vote/remaining — Check remaining votes today

import type { Env } from '../../types';

const VOTE_LIMIT = 3;

// Helper: resolve or create user from fingerprint
async function resolveUser(db: D1Database, fingerprint: string): Promise<string> {
    // Try to find existing user
    const existing = await db.prepare(
        'SELECT id FROM users WHERE fingerprint_hash = ?'
    ).bind(fingerprint).first<{ id: string }>();

    if (existing) return existing.id;

    // Create new user
    const id = `usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    await db.prepare(
        'INSERT INTO users (id, fingerprint_hash) VALUES (?, ?)'
    ).bind(id, fingerprint).run();

    return id;
}

// GET /api/vote/remaining
async function handleGetRemaining(db: D1Database, fingerprint: string): Promise<Response> {
    const userId = await resolveUser(db, fingerprint);

    // Count today's votes
    const result = await db.prepare(`
    SELECT COUNT(*) as count FROM votes
    WHERE user_id = ? AND created_at >= date('now')
  `).bind(userId).first<{ count: number }>();

    const todayCount = result?.count ?? 0;

    // Get voted entry IDs for today
    const votedResult = await db.prepare(`
    SELECT league_entry_id FROM votes
    WHERE user_id = ? AND created_at >= date('now')
  `).bind(userId).all<{ league_entry_id: string }>();

    const votedEntryIds = (votedResult.results ?? []).map(r => r.league_entry_id);

    return new Response(
        JSON.stringify({
            data: {
                remaining: Math.max(0, VOTE_LIMIT - todayCount),
                voted_entry_ids: votedEntryIds,
            }
        }),
        { headers: { 'Content-Type': 'application/json' } }
    );
}

// POST /api/vote
async function handleCastVote(db: D1Database, fingerprint: string, body: { league_entry_id?: string }): Promise<Response> {
    const { league_entry_id } = body;

    if (!league_entry_id) {
        return new Response(
            JSON.stringify({ error: 'league_entry_id is required' }),
            { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
    }

    const userId = await resolveUser(db, fingerprint);

    // Check today's vote count
    const countResult = await db.prepare(`
    SELECT COUNT(*) as count FROM votes
    WHERE user_id = ? AND created_at >= date('now')
  `).bind(userId).first<{ count: number }>();

    const todayCount = countResult?.count ?? 0;

    if (todayCount >= VOTE_LIMIT) {
        return new Response(
            JSON.stringify({ error: 'Vote limit reached', remaining: 0 }),
            { status: 429, headers: { 'Content-Type': 'application/json' } }
        );
    }

    // Check if already voted on this entry today
    const alreadyVoted = await db.prepare(`
    SELECT id FROM votes
    WHERE user_id = ? AND league_entry_id = ? AND created_at >= date('now')
  `).bind(userId, league_entry_id).first();

    if (alreadyVoted) {
        return new Response(
            JSON.stringify({ error: 'Already voted for this entry today', remaining: VOTE_LIMIT - todayCount }),
            { status: 409, headers: { 'Content-Type': 'application/json' } }
        );
    }

    // Verify league entry exists
    const entry = await db.prepare(
        'SELECT id FROM league_entries WHERE id = ?'
    ).bind(league_entry_id).first();

    if (!entry) {
        return new Response(
            JSON.stringify({ error: 'League entry not found' }),
            { status: 404, headers: { 'Content-Type': 'application/json' } }
        );
    }

    // Insert vote
    const voteId = `vote_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
    await db.prepare(
        'INSERT INTO votes (id, user_id, league_entry_id) VALUES (?, ?, ?)'
    ).bind(voteId, userId, league_entry_id).run();

    // Increment vote count on league entry
    await db.prepare(
        'UPDATE league_entries SET vote_count = vote_count + 1 WHERE id = ?'
    ).bind(league_entry_id).run();

    const remaining = VOTE_LIMIT - (todayCount + 1);

    return new Response(
        JSON.stringify({ data: { remaining } }),
        { headers: { 'Content-Type': 'application/json' } }
    );
}

export const onRequest: PagesFunction<Env> = async (context) => {
    const db = context.env.DB;
    const fingerprint = context.request.headers.get('X-Fingerprint') ?? 'anonymous';
    const url = new URL(context.request.url);

    // Route: GET /api/vote/remaining
    if (context.request.method === 'GET' && url.pathname.endsWith('/remaining')) {
        return handleGetRemaining(db, fingerprint);
    }

    // Route: POST /api/vote
    if (context.request.method === 'POST') {
        const body = await context.request.json() as { league_entry_id?: string };
        return handleCastVote(db, fingerprint, body);
    }

    return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        { status: 405, headers: { 'Content-Type': 'application/json' } }
    );
};
