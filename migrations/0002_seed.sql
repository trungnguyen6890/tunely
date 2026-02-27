-- Tunely Seed Data
-- 2 AI Artists, 3 Songs, 5 Vibe Tags, 1 League Week

-- Artists
INSERT INTO artists (id, name, slug, avatar_url, archetype, lore, follower_count) VALUES
  ('art_001', 'AURORA.ai', 'aurora-ai', NULL, 'Dreamy Vocalist', 'A synthetic voice born from late-night lo-fi sessions. AURORA.ai crafts ethereal soundscapes that blur the line between human and machine.', 1240),
  ('art_002', 'VoxSynth', 'voxsynth', NULL, 'Digital Shapeshifter', 'VoxSynth morphs iconic voices into new compositions. Part tribute, part reimagination — every cover is a glitch in the matrix.', 870);

-- Songs
INSERT INTO songs (id, title, artist_id, song_type, preview_policy, preview_url, source_url, cover_art_url, trending_score, content_status) VALUES
  ('song_001', 'Neon Dreams', 'art_001', 'original', 'link', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', NULL, 92.5, 'active'),
  ('song_002', 'Midnight Echo', 'art_001', 'original', 'link', 'https://soundcloud.com/example/midnight-echo', 'https://soundcloud.com/example/midnight-echo', NULL, 78.3, 'active'),
  ('song_003', 'Electric Heart (AI Cover)', 'art_002', 'cover', 'link', 'https://www.youtube.com/watch?v=kJQP7kiw5Fk', 'https://www.youtube.com/watch?v=kJQP7kiw5Fk', NULL, 85.1, 'active');

-- Song Sources
INSERT INTO song_sources (id, song_id, platform, platform_item_id, view_count, like_count, published_at) VALUES
  ('src_001', 'song_001', 'youtube', 'dQw4w9WgXcQ', 2450000, 182000, '2026-02-01T00:00:00Z'),
  ('src_002', 'song_002', 'soundcloud', 'midnight-echo', 890000, 67000, '2026-02-10T00:00:00Z'),
  ('src_003', 'song_003', 'youtube', 'kJQP7kiw5Fk', 1780000, 134000, '2026-02-05T00:00:00Z');

-- Vibe Tags
INSERT INTO tags (id, name, slug) VALUES
  ('tag_001', 'lofi-chill', 'lofi-chill'),
  ('tag_002', 'girl-pop', 'girl-pop'),
  ('tag_003', '2am-sad', '2am-sad'),
  ('tag_004', 'edm', 'edm'),
  ('tag_005', 'indie-mood', 'indie-mood');

-- Song Tags
INSERT INTO song_tags (song_id, tag_id) VALUES
  ('song_001', 'tag_004'),
  ('song_001', 'tag_005'),
  ('song_002', 'tag_001'),
  ('song_002', 'tag_003'),
  ('song_003', 'tag_002'),
  ('song_003', 'tag_004');

-- League Week (current)
INSERT INTO league_weeks (id, week_label, start_date, end_date, status) VALUES
  ('lw_2026_w09', '2026-W09', '2026-02-23', '2026-03-01', 'active');

-- League Entries
INSERT INTO league_entries (id, league_week_id, song_id, rank, vote_count) VALUES
  ('le_001', 'lw_2026_w09', 'song_001', 1, 42),
  ('le_002', 'lw_2026_w09', 'song_003', 2, 38),
  ('le_003', 'lw_2026_w09', 'song_002', 3, 27);
