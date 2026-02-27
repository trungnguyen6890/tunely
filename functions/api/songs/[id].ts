// GET /api/songs/:id — Single song detail

import type { Env } from '../../types';

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const id = context.params.id as string;
    const db = context.env.DB;

    const song = await db.prepare(`
    SELECT
      s.*,
      a.name AS artist_name,
      a.slug AS artist_slug,
      a.avatar_url AS artist_avatar_url,
      ss.platform,
      ss.view_count,
      ss.like_count
    FROM songs s
    JOIN artists a ON s.artist_id = a.id
    LEFT JOIN song_sources ss ON ss.song_id = s.id
    WHERE s.id = ? AND s.content_status = 'active'
  `).bind(id).first();

    if (!song) {
        return new Response(
            JSON.stringify({ error: 'Song not found' }),
            { status: 404, headers: { 'Content-Type': 'application/json' } }
        );
    }

    // Fetch tags
    const tagsResult = await db.prepare(`
    SELECT t.id, t.name, t.slug
    FROM song_tags st
    JOIN tags t ON st.tag_id = t.id
    WHERE st.song_id = ?
  `).bind(id).all();

    return new Response(
        JSON.stringify({ data: { ...song, tags: tagsResult.results ?? [] } }),
        { headers: { 'Content-Type': 'application/json' } }
    );
};
