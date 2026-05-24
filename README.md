# TrustLens AI

Hackathon prototype for **real-time on-device deepfake detection and authenticity verification** — demonstrating workflow, architecture, UI/UX, provenance, and **simulated** AI processing.

> **Not production-ready.** All analysis, signatures, and scores are simulated for demo purposes.

## Tech Stack

| Layer    | Stack                          |
|----------|--------------------------------|
| Frontend | React, Vite, Tailwind CSS    |
| Backend  | Python, FastAPI                |

### Frontend structure

```
frontend/src/
├── animations/   # Framer Motion variants & wrappers
├── components/   # UI, layout, scan, results, manifest, verify, landing
├── pages/        # Route-level composition (thin)
├── services/     # HTTP client & TrustLens API
├── state/        # Demo session context + hooks
└── utils/        # Constants, formatters, content data
```

## Pages

1. **Landing** — product overview & workflow
2. **Live Scan** — frame-by-frame scan simulation
3. **Results** — detection verdict & signal breakdown
4. **Manifest** — SHA-256 provenance JSON
5. **Verify** — integrity check workflow
6. **Architecture** — system diagram for judges

## Quick Start

### Backend

```bash
cd backend
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
# source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

API docs: http://127.0.0.1:8000/docs

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Demo Flow (for judges)

1. **Home** → Start Live Scan
2. **Live Scan** → Start Scan → wait for 100% → Run Full Analysis
3. **Results** → review verdict & signals → Generate Provenance Manifest
4. **Manifest** → copy JSON hash chain
5. **Verify** → Verify Loaded Manifest
6. **Architecture** → explain on-device + API design

### Backend structure

```
backend/app/
├── routes/       # HTTP handlers (thin)
├── services/     # Simulated analysis, scan, manifest, verification
├── models/       # Pydantic request/response schemas
├── utils/        # Hashing, latency simulation, time helpers
├── config.py
├── dependencies.py
└── main.py
```

## API Endpoints

| Method | Path                    | Description              |
|--------|-------------------------|--------------------------|
| GET    | `/api/health`           | Service status           |
| POST   | `/api/analyze`          | Simulated deepfake analysis |
| POST   | `/api/scan/live`        | Live frame metrics       |
| POST   | `/api/manifest/generate`| Create provenance manifest |
| GET    | `/api/manifest/{id}`    | Retrieve manifest        |
| POST   | `/api/verify`           | Validate manifest hashes |

## Disclaimer

TrustLens AI is a **proof-of-concept** for hackathon presentation. It does not perform real deepfake detection, use Qualcomm SDKs, blockchain, or enterprise security APIs.
