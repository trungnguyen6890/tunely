# Ingestion Engine Module

> **Status: INACTIVE — Phase 2+**

This module will handle automated content discovery when activated.

## Planned Architecture

Reference: [docs/05_INGESTION_PIPELINE.md](../../docs/05_INGESTION_PIPELINE.md)

### Pipeline Steps
1. **Intake** — Parse URL → platform + platform_item_id
2. **Validate & Normalize** — Clean URLs
3. **Dedupe** — unique(platform, platform_item_id) enforcement
4. **Enrich** — Metadata via public APIs / oEmbed
5. **Artist Resolution** — Create/attach Artist entity
6. **Song Creation** — With preview_policy defaults
7. **Tagging** — Heuristics v1 (AI signals + vibe mapping)
8. **Trending Score Update** — Weighted formula
9. **Publish** — After admin approval

### Implementation Plan
- Cloudflare Worker (scheduled cron)
- Source adapters: YouTube, TikTok, SoundCloud
- Admin queue for review before activation

### Not Yet Implemented
No executable code exists in this module. 
The folder structure is reserved for future development.
