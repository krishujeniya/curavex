# Curavex Documentation

## Architecture Overview

The repository is organized into four top-level workspaces:

- **`backend/`**: FastAPI application and Cookiecutter Data Science MLOps pipeline:
  - `src/data/`: Validation, hygiene, and ETL (`make_dataset.py`, `validator.py`).
  - `src/features/`: Column transformations and encoders (`build_features.py`).
  - `src/models/`: Training pipelines, inference runners, and registry governance (`train_model.py`, `predict_model.py`, `registry.py`).
  - `src/monitoring/`: Telemetry, KS-test/PSI drift detection, and latency percentiles (`drift_detector.py`, `tracker.py`).
  - `src/explainability/`: Local and global feature attribution (`attributions.py`).
  - `src/api/`: FastAPI REST serving (`src/api/main.py`), versioned `/api/v1` routers, API key auth, tiered rate limiting, and static frontend hosting.
  - `mlops/`: Parallel Cookiecutter-style modules (`pipeline.py`, `trainer.py`, `registry.py`, `drift_detector.py`, `explainability.py`, `data_validator.py`) exercised by the pytest suite.
  - `main.py`: Compatibility entrypoint re-exporting `src.api.main:app`.
  - `data/`, `models/registry/`, `logs/`, `tests/`: Datasets, serialized `.joblib` models, `logs/inference_audit.jsonl`, and the pytest suite.
- **`frontend/`**: Next.js 16 App Router static SPA (`output: "export"`) using Tailwind CSS v4, Chart.js, Clerk auth, and Wensity UI components. Pages: `/` (landing), `/scoring`, `/monitoring` (API keys), `/api-keys`, `/pricing`.
- **`deploy/`**: `docker/Dockerfile`, `docker/docker-compose.yml`, and the Cloudflare Worker edge gateway (`deploy/edge/worker.ts`, configured by root `wrangler.jsonc`, D1 schema in `deploy/edge/schema.sql`).
- **`docs/`**: This overview, the deployment runbook (`deployment.md`), the free-tier scaling plan (`scaling-plan.md`), the data dictionary (`references/`), and brand assets (`reports/brand/`).

## Runtime Topology

- **Production**: Cloudflare Pages serves `frontend/out/`; the `deploy/edge/worker.ts` Worker terminates auth (HMAC edge session tokens, Clerk JWT via JWKS, or SHA-256-hashed D1 API keys), enforces per-tier rate limits, meters quota in D1, and serves bundled static JSON metadata.
- **Self-hosted / parity**: `make run` starts FastAPI (`backend/src/api/main.py`) on port 8000, which serves the same `/api/v1` surface plus the built frontend.
