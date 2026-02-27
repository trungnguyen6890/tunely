--- FILE: docs/08_TESTING_OBSERVABILITY.md ---

# Testing & Observability

## Purpose
Help the CTO build stability and debug quickly.

## Testing Strategy
### Unit tests
- URL parsing + normalization
- vote limit rules
- tagging heuristics mapping
- trending score calculation (pure functions)

### Integration tests
- submission → approve → publish to feed
- league snapshot creation
- moderation hide removes from public feed

### Smoke tests
- home feed loads
- artist profile loads
- league loads
- vote endpoint enforces limit

## Observability
- structured logs: request_id, route, latency, user_id (if any)
- error logs include context (song_id, artist_id, league_week_id)
- admin actions stored in an audit table

## Core Metrics (MVP)
- Time-to-first-listen (TTFL)
- plays/session (v1.1 if tracking)
- follow conversion
- votes/day
- submission approval time
- report resolution time

## Runbooks (Basic)
- Feed empty: check curated seed + approved submissions + ingestion job
- Vote abuse: tighten rate limit + add cooldown
- Legal takedown: hide content + log admin action