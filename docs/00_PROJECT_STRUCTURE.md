--- FILE: docs/00_PROJECT_STRUCTURE.md ---

# AI Music Social Discovery Platform
System Architecture & Structural Overview

## Product Definition

An independent web platform that:
- Discovers AI-generated songs from major social platforms
- Aggregates viral AI content with engagement metrics
- Builds AI Artist identities
- Operates a weekly ranking league
- Converts eligible media into playable audio

This is a discovery and ranking layer for AI music.

---

## Core System Principles

1. Viral-first discovery
2. Metrics-driven ranking
3. AI Artist identity as engagement anchor
4. Structured ingestion pipeline
5. Scalable modular architecture
6. Admin-controlled platform configuration

---

## High-Level System Components

Frontend:
Cloudflare Pages

Backend:
Cloudflare Workers / Functions

Database:
Cloudflare D1

Storage:
Cloudflare R2 (audio previews)

Background Jobs:
- Crawling Worker
- Metrics Refresh Worker
- Weekly League Snapshot Job

---

## Module Separation

1. Discovery Engine
2. Artist Identity Module
3. League Engine
4. Social Platform Ingestion Engine
5. Audio Processing Engine
6. Moderation & Admin System
7. Creator Education Module (future)

Each module must remain independently scalable.
