# Changelog

## Unreleased

### Added
- In-app user guide at `/docs`: what Curavex does, scoring walkthrough, API key management, and plans.
- Documented free-tier quotas consistently: 5 web scoring requests per user per month and 10 API calls per month per key.
- API key management: D1-persisted keys with SHA-256 hashed storage, one-time reveal, 3-key limit, and per-key monthly usage dashboard (`/monitoring`).
- User accounts and session auth: HMAC edge tokens (24h TTL) issued by the Worker, Clerk JWT verification via JWKS cache, signup/signin/me/signout endpoints.
- Tiered rate limiting on the edge via Workers Rate Limiting bindings (`RL_FREE` 60, `RL_STANDARD` 300, `RL_ENTERPRISE` 1200 req/60s).
- Static-assets serving for clinical metadata, model registry, feature importances, and drift JSON — public GETs absorbed at the edge without Worker invocations.
- `POST /api/v1/models/benchmark`, `GET /api/v1/models/{model_id}`, and `GET /api/v1/metadata/dataset-stats` endpoints.
- `/api/v1/health` alias and `/metrics` telemetry endpoint; security headers middleware (`nosniff`, `DENY`, referrer policy, `no-store` on sensitive routes).

### Changed
- Migrated `frontend/` to Next.js 16 App Router static export (`output: "export"`) with Wensity UI components, Clerk auth, and Tailwind CSS v4.
- Reorganized repository root into `backend/`, `frontend/`, `deploy/`, and `docs/`.
- API-key quota changed from 10/day to 10/month per user; monitoring endpoints gated behind auth.
- API hot path hardened: per-key in-memory cache, request body size guard, `X-Request-Id` tracing, fail-open quota / fail-closed auth.

### Security
- D1 schema for subscriptions, monthly usage, and enterprise inquiries in `deploy/edge/schema.sql`; API-key tables provisioned lazily by the Worker (`curavex_api_keys`, `curavex_api_key_usage`).
- Tightened CSP `connect-src` to production hosts only.
