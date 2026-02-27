// GET /api/artists/:id — Artist profile + songs (by slug)

import type { Env } from '../../types';

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const slug = context.params.id as string;
    const db = context.env.DB;

    // Fetch artist by slug
    const artist = await db.prepare(`
    SELECT * FROM artists WHERE slug = ?
  `).bind(slug).first();

    if (!artist) {
        return new Response(
            JSON.stringify({ error: 'Artist not found' }),
            { status: 404, headers: { 'Content-Type': 'application/json' } }
        );
    }

    // Fetch artist's active songs with source metrics
    const songsResult = await db.prepare(`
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
    WHERE s.artist_id = ? AND s.content_status = 'active'
    ORDER BY s.trending_score DESC
  `).bind(artist.id as string).all();

    // Fetch tags for each song
    const songs = songsResult.results ?? [];
    const songIds = songs.map(s => s.id as string);
    let tagsMap: Record<string, { id: string; name: string; slug: string }[]> = {};

    if (songIds.length > 0) {
        const placeholders = songIds.map(() => '?').join(',');
        const tagsResult = await db.prepare(`
      SELECT st.song_id, t.id, t.name, t.slug
      FROM song_tags st
      JOIN tags t ON st.tag_id = t.id
      WHERE st.song_id IN (${placeholders})
    `).bind(...songIds).all();

        for (const row of (tagsResult.results ?? [])) {
            const sid = row.song_id as string;
            if (!tagsMap[sid]) tagsMap[sid] = [];
            tagsMap[sid]!.push({ id: row.id as string, name: row.name as string, slug: row.slug as string });
        }
    }

    const songsWithTags = songs.map(song => ({
        ...song,
        tags: tagsMap[song.id as string] ?? [],
    }));

    return new Response(
        JSON.stringify({ data: { artist, songs: songsWithTags } }),
        { headers: { 'Content-Type': 'application/json' } }
    );
};
