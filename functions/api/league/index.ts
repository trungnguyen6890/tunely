// GET /api/league — Current week's Top 10

import type { Env } from '../../types';

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const db = context.env.DB;

    // Find current active league week
    const week = await db.prepare(`
    SELECT * FROM league_weeks WHERE status = 'active' ORDER BY start_date DESC LIMIT 1
  `).first();

    if (!week) {
        return new Response(
            JSON.stringify({ error: 'No active league week' }),
            { status: 404, headers: { 'Content-Type': 'application/json' } }
        );
    }

    // Fetch league entries with song + artist info
    const entries = await db.prepare(`
    SELECT
      le.id,
      le.league_week_id,
      le.song_id,
      le.rank,
      le.vote_count,
      s.title AS song_title,
      s.cover_art_url,
      s.source_url,
      s.preview_url,
      a.name AS artist_name,
      a.slug AS artist_slug,
      ss.platform
    FROM league_entries le
    JOIN songs s ON le.song_id = s.id
    JOIN artists a ON s.artist_id = a.id
    LEFT JOIN song_sources ss ON ss.song_id = s.id
    WHERE le.league_week_id = ?
    ORDER BY le.rank ASC
  `).bind(week.id as string).all();

    return new Response(
        JSON.stringify({ data: { week, entries: entries.results ?? [] } }),
        { headers: { 'Content-Type': 'application/json' } }
    );
};
