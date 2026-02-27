--- FILE: docs/05_INGESTION_PIPELINE.md ---

# Ingestion Pipeline — Metadata-first, Manual-first, Legal-safe

## Purpose
Design ingestion to:
- bootstrap content fast (curation + submissions)
- normalize + dedupe
- update trending_score
- create weekly league snapshots
- avoid ToS violations by ripping/converting audio

## Sources (MVP)
1) Admin curated list
2) User submissions (pending review)
3) Metadata enrichment via allowed methods (official APIs / oEmbed / public metadata)

## Pipeline Steps (MVP)
1) Intake: parse URL → platform + platform_item_id
2) Validate & normalize URL
3) Dedupe: unique(platform, platform_item_id)
4) Enrich metadata: title_raw, author_raw, hashtags, thumbnail, stats (if available)
5) Create/attach Artist (unverified)
6) Create Song (preview_policy default none)
7) Tagging (heuristics v1)
8) Update trending_score
9) Publish (after approval)

## Heuristics v1
### AI signals
- hashtags: #ai #aisong #aicover #suno #udio #aimusic
- keywords: “AI”, “Suno”, “Udio”, “AI cover”, “AI song”, “AI voice”
Rule: if no AI signal, still allow if admin approves (manual override).

### Original vs Cover
Priority:
1) explicit song_type (user/admin)
2) keyword indicators (cover/original)
3) default to original + optional internal flag

### Vibe tagging
- Starter set: 2am-sad, lofi-chill, girl-pop, trap-energy, indie-mood, romance, dark, anime-idol, edm
- Priority: tag_hints > hashtag mapping > keyword mapping
- Max 3 vibe tags/song in MVP

## Trending Score v1 (conceptual)
- score = log(views+1)*w1 + log(likes+1)*w2 + freshness*w3 + internal_engagement*w4 (optional v1.1)
- If stats missing: use freshness + admin curation weight (optional)

## League Snapshot v1 (weekly)
- Select Top 10 songs where song_type=original AND content_status=active
- Snapshot is fixed for the week
- Votes determine spotlight/winner; snapshot does not reorder in MVP

## Audio Policy
- Default: embed/source-link
- Preview only if permitted (user-owned/licensed)
- Not allowed: auto download/convert full tracks from third-party sources

## Definition of Done
- Dedupe v1 works
- Heuristics v1 is implementable
- Weekly league snapshot job is defined
- Legal-safe defaults are explicit