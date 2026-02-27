# Tunely — AI Music Social Discovery Platform

Discover viral AI-generated music, follow AI artists, and vote in the weekly Top 10 league.

## Quick Start

```bash
# Install dependencies
npm install

# Set up local database
npm run db:migrate
npm run db:seed

# Start development (frontend only)
npm run dev

# Start with API (Cloudflare Pages + D1)
npm run build && npm run pages:dev
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + TypeScript + Vite |
| Styling | Vanilla CSS (dark-first design system) |
| Backend | Cloudflare Pages Functions |
| Database | Cloudflare D1 (SQLite) |
| Deployment | Cloudflare Pages |

## Project Structure

```
src/             → React frontend
functions/api/   → Cloudflare Pages Functions (API)
migrations/      → D1 SQL migrations
modules/         → Future module stubs (ingestion, audio, moderation)
docs/            → Project documentation
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/songs | Feed of active songs |
| GET | /api/songs/:id | Song detail |
| GET | /api/artists/:slug | Artist profile + songs |
| GET | /api/league | Current week Top 10 |
| POST | /api/vote | Cast vote (3/day limit) |
| GET | /api/vote/remaining | Check remaining votes |
| POST | /api/follow | Toggle follow |
| GET | /api/follow/status | Check follow status |

## Deployment

```bash
# Build for production
npm run build

# Deploy to Cloudflare Pages
npm run deploy
```

## Phase 1 Scope

- ✅ Viral discovery homepage
- ✅ AI artist profile pages
- ✅ Weekly Top 10 league
- ✅ Vote system with 3/day rate limit
- ✅ Mini-player with source links
- ✅ Dark-first, Gen Z design
- 🔜 Ingestion pipeline (Phase 2)
- 🔜 Audio processing (Phase 2)
- 🔜 Moderation system (Phase 2)
