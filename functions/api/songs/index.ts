// GET /api/songs — Feed of active songs sorted by trending_score

import type { Env } from '../../types';

interface SongRow {
    id: string;
    title: string;
    artist_id: string;
    song_type: string;
    preview_policy: string;
    preview_url: string | null;
    source_url: string;
    cover_art_url: string | null;
    trending_score: number;
    content_status: string;
    created_at: string;
    artist_name: string;
    artist_slug: string;
    artist_avatar_url: string | null;
    platform: string | null;
    view_count: number | null;
    like_count: number | null;
}

interface TagRow {
    song_id: string;
    tag_id: string;
    tag_name: string;
    tag_slug: string;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
    const db = context.env.DB;

    // Fetch active songs with artist info and top source metrics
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
    WHERE s.content_status = 'active'
    ORDER BY s.trending_score DESC
    LIMIT 50
  `).all<SongRow>();

    const songs = songsResult.results ?? [];

    // Fetch tags for all songs
    const songIds = songs.map(s => s.id);
    let tagsMap: Record<string, { id: string; name: string; slug: string }[]> = {};

    if (songIds.length > 0) {
        const placeholders = songIds.map(() => '?').join(',');
        const tagsResult = await db.prepare(`
      SELECT st.song_id, t.id AS tag_id, t.name AS tag_name, t.slug AS tag_slug
      FROM song_tags st
      JOIN tags t ON st.tag_id = t.id
      WHERE st.song_id IN (${placeholders})
    `).bind(...songIds).all<TagRow>();

        for (const row of (tagsResult.results ?? [])) {
            if (!tagsMap[row.song_id]) tagsMap[row.song_id] = [];
            tagsMap[row.song_id]!.push({ id: row.tag_id, name: row.tag_name, slug: row.tag_slug });
        }
    }

    // Combine songs with their tags
    const result = songs.map(song => ({
        ...song,
        tags: tagsMap[song.id] ?? [],
    }));

    return new Response(JSON.stringify({ data: result }), {
        headers: { 'Content-Type': 'application/json' },
    });
};
