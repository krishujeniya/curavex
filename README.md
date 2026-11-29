<p align="center">
  <img src="frontend/public/assets/curavex-mark.svg" alt="Curavex" width="180" />
</p>

<h1 align="center">Curavex</h1>

<p align="center">
  <strong>Clinical Treatment Response Regression and MLOps Platform</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT license" /></a>
  <a href="https://curavex.pages.dev"><img src="https://img.shields.io/badge/Cloudflare_Pages-Active-F38020?style=flat-square&logo=cloudflare" alt="Cloudflare Pages" /></a>
  <a href="https://github.com/krishujeniya/curavex/actions/workflows/ci.yml"><img src="https://github.com/krishujeniya/curavex/actions/workflows/ci.yml/badge.svg" alt="Curavex CI" /></a>
  <a href="https://github.com/krishujeniya"><img src="https://img.shields.io/badge/author-krishujeniya-black.svg" alt="Author Krish Ujeniya" /></a>
</p>

**Live Dashboard:** [curavex.pages.dev](https://curavex.pages.dev/) · **User Guide:** [curavex.pages.dev/docs](https://curavex.pages.dev/docs)

Curavex is a clinical treatment-response regression and MLOps governance platform created and maintained by [Krish Ujeniya (`@krishujeniya`)](https://github.com/krishujeniya). It predicts patient improvement scores from pharmacology parameters, scores multi-subject cohorts via CSV, and tracks model drift and inference latency.

The system combines a Next.js 16 App Router static frontend (`frontend/`) built with Tailwind CSS v4 and Wensity UI components, a FastAPI and scikit-learn backend (`backend/`), and Cloudflare edge deployment (`deploy/`, `wrangler.jsonc`).

---

## Architecture

```mermaid
flowchart TD
    User(["Clinical / API Client"]):::client

    subgraph Frontend["Next.js 16 Static Frontend (frontend/)"]
        UI["Static Pages<br/>/ • /scoring • /monitoring • /api-keys • /pricing"]
        Charts["Chart.js Telemetry & Attributions"]
    end

    subgraph Backend["FastAPI & ML Pipeline (backend/)"]
        API["FastAPI Gateway & Auth<br/>src/api/main.py • v1/"]
        ETL["ETL & Feature Pipeline<br/>make_dataset.py • build_features.py"]
        Reg["Model Registry & Training<br/>train_model.py • registry.py"]
        Mon["Drift & Attribution Engine<br/>drift_detector.py • tracker.py • attributions.py"]
    end

    subgraph Storage["Artifacts & Edge"]
        Data[("data/ & models/registry/")]
        Logs[("logs/inference_audit.jsonl")]
        Edge["Cloudflare Pages & Worker<br/>curavex.pages.dev"]
    end

    User --> UI
    User --> API
    UI --> Edge --> API
    API --> Reg
    API --> Mon
    ETL --> Data --> Reg
    Mon --> Logs

    classDef client fill:#111113,stroke:#52525b,color:#ffffff,stroke-width:2px;
```

---

## Core Components

| Component | Path | Responsibility |
|:---|:---|:---|
| **Next.js Frontend** | `frontend/src/` | Static App Router SPA (Next.js 16, `output: "export"`) with Wensity UI components, Tailwind CSS v4, and Chart.js visualizations |
| **FastAPI Gateway** | `backend/src/api/` | Versioned `/api/v1` REST endpoints, API key authentication, tiered rate limiting, and OpenAPI docs |
| **ML & ETL Pipeline** | `backend/src/data/`, `features/`, `models/` | Clinical bounds validation, `ColumnTransformer` preprocessing, training, and `.joblib` registry |
| **Observability** | `backend/src/monitoring/`, `explainability/` | Kolmogorov-Smirnov and PSI drift detection, latency percentiles, and feature impact attribution |
| **Deployment** | `deploy/`, `wrangler.jsonc` | Multi-stage Docker parity (`deploy/docker/Dockerfile`) and Cloudflare Worker edge proxy (`deploy/edge/`) |
| **Tests & CI** | `backend/tests/`, `.github/workflows/ci.yml` | Automated pytest suite with an enforced >= 80% coverage ratchet |

---

## API Reference

All protected routes accept `X-API-Key` or `Authorization: Bearer <key>`. Requests without credentials fall back to the public `demo_key_public_guest` sandbox key (free tier). Interactive OpenAPI documentation is served at `/docs` (ReDoc at `/redoc`).

**Free-plan quotas:** 5 web scoring requests per user per calendar month, plus 10 API calls per month per generated key (up to 3 keys per user). Quotas reset monthly; Enterprise plans get custom volume.

| Method | Endpoint | Description |
|:---|:---|:---|
| `POST` | `/api/v1/predict` | Single patient clinical response prognosis and feature attributions |
| `POST` | `/api/v1/predict/batch` | Batch JSON inference across multiple patient records |
| `POST` | `/api/v1/predict/upload-csv` | CSV file upload batch cohort scoring |
| `GET` | `/api/v1/models` | List registered model candidates and validation metrics |
| `GET` | `/api/v1/models/{model_id}` | Model detail: metrics, hyperparameters, and status |
| `POST` | `/api/v1/models/train` | Train and register a candidate regression model |
| `POST` | `/api/v1/models/{model_id}/promote` | Promote a candidate model to `PRODUCTION` |
| `POST` | `/api/v1/models/benchmark` | Benchmark candidate algorithms against the active model |
| `GET` | `/api/v1/monitoring/drift` | Kolmogorov-Smirnov and PSI drift metrics |
| `GET` | `/api/v1/monitoring/metrics` | Latency percentiles (`avg`, `p50`, `p95`, `p99`), throughput, and error rate |
| `GET` | `/api/v1/monitoring/logs` | Recent inference audit trail |
| `GET` | `/api/v1/metadata/clinical` | Supported conditions, approved compounds, and dosing bounds |
| `GET` | `/api/v1/metadata/dataset-stats` | Dataset record counts, numeric stats, and condition distribution |
| `GET` | `/api/v1/api-keys` | List registered API keys (masked) |
| `POST` | `/api/v1/api-keys/generate` | Generate a new tiered API key |
| `POST` | `/api/v1/auth/signup` | Create a user account and receive a session token |
| `POST` | `/api/v1/auth/signin` | Authenticate and receive a session token (24h TTL) |
| `GET` | `/api/v1/auth/me` | Current user profile (requires `Authorization: Bearer <token>`) |
| `POST` | `/api/v1/auth/signout` | Revoke the current session token |
| `GET` | `/metrics` | System telemetry snapshot (API-key auth) |
| `GET` | `/healthz`, `/api/v1/health` | System health and version probe |
| `GET` | `/`, `/dashboard` | Serves the built frontend or API index |

---

## Local Quickstart

```bash
git clone https://github.com/krishujeniya/curavex.git && cd curavex

# Backend setup with uv
cd backend && uv sync && cd ..

# Frontend build (static export -> frontend/out/)
cd frontend && npm install && npm run build && cd ..

# Run ETL, train model, run tests, and start FastAPI on :8000
# (serves the API and the built frontend/out/ static bundle)
make data
make train
make test
make run
```

For frontend development with hot reload, run `cd frontend && npm run dev` instead of `make run`.

---

## Documentation

- [Architecture Overview](docs/index.md): Workspace structure and module responsibilities
- [Deployment Guide](docs/deployment.md): Cloudflare Pages, Cloudflare Workers, Docker parity, and rollback procedures
- [Data Dictionary](docs/references/data_dictionary.md): Clinical features, bounds, and target definitions
- [Scaling Plan](docs/scaling-plan.md): Free-tier limits, hot-path optimizations, and paid upgrade path

---

## License

This project is licensed under the MIT License. See [`LICENSE`](LICENSE) for details.
