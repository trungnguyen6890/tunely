--- FILE: docs/04_DATA_MODEL.md ---

# Data Model Overview

## Entities

User
Artist
Song
SongSource
Tag
Follow
Favorite
LeagueWeek
LeagueEntry
Vote
Submission
Report
AdminAction

---

## Core Fields

Song:
- title
- artist_id
- song_type
- preview_policy
- preview_url
- source_url
- trending_score
- content_status

SongSource:
- platform
- platform_item_id
- view_count
- like_count
- published_at
- fetched_at

Vote:
- user_id
- league_week_id
- created_at

---

## Core Rules

- unique(platform, platform_item_id)
- Vote limit: 3 per day per user
- Only content_status = active visible publicly
