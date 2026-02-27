-- Tunely D1 Schema Migration
-- Version: 0001
-- Creates all core tables for Phase 1

-- Users (anonymous fingerprint-based)
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  fingerprint_hash TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Artists
CREATE TABLE IF NOT EXISTS artists (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  avatar_url TEXT,
  archetype TEXT,
  lore TEXT,
  follower_count INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Songs
CREATE TABLE IF NOT EXISTS songs (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  artist_id TEXT NOT NULL REFERENCES artists(id),
  song_type TEXT NOT NULL DEFAULT 'original',
  preview_policy TEXT NOT NULL DEFAULT 'embed',
  preview_url TEXT,
  source_url TEXT NOT NULL,
  cover_art_url TEXT,
  trending_score REAL NOT NULL DEFAULT 0,
  content_status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Song Sources (platform metrics)
CREATE TABLE IF NOT EXISTS song_sources (
  id TEXT PRIMARY KEY,
  song_id TEXT NOT NULL REFERENCES songs(id),
  platform TEXT NOT NULL,
  platform_item_id TEXT NOT NULL,
  view_count INTEGER NOT NULL DEFAULT 0,
  like_count INTEGER NOT NULL DEFAULT 0,
  published_at TEXT,
  fetched_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(platform, platform_item_id)
);

-- Tags (vibe tags)
CREATE TABLE IF NOT EXISTS tags (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE
);

-- Song-Tag junction
CREATE TABLE IF NOT EXISTS song_tags (
  song_id TEXT NOT NULL REFERENCES songs(id),
  tag_id TEXT NOT NULL REFERENCES tags(id),
  PRIMARY KEY (song_id, tag_id)
);

-- Follows
CREATE TABLE IF NOT EXISTS follows (
  user_id TEXT NOT NULL REFERENCES users(id),
  artist_id TEXT NOT NULL REFERENCES artists(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, artist_id)
);

-- League Weeks
CREATE TABLE IF NOT EXISTS league_weeks (
  id TEXT PRIMARY KEY,
  week_label TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- League Entries (songs in a week's Top 10)
CREATE TABLE IF NOT EXISTS league_entries (
  id TEXT PRIMARY KEY,
  league_week_id TEXT NOT NULL REFERENCES league_weeks(id),
  song_id TEXT NOT NULL REFERENCES songs(id),
  rank INTEGER NOT NULL,
  vote_count INTEGER NOT NULL DEFAULT 0,
  UNIQUE(league_week_id, song_id)
);

-- Votes
CREATE TABLE IF NOT EXISTS votes (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  league_entry_id TEXT NOT NULL REFERENCES league_entries(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_songs_status ON songs(content_status);
CREATE INDEX IF NOT EXISTS idx_songs_trending ON songs(trending_score DESC);
CREATE INDEX IF NOT EXISTS idx_songs_artist ON songs(artist_id);
CREATE INDEX IF NOT EXISTS idx_votes_user_date ON votes(user_id, created_at);
CREATE INDEX IF NOT EXISTS idx_league_entries_week ON league_entries(league_week_id);
CREATE INDEX IF NOT EXISTS idx_song_sources_song ON song_sources(song_id);
