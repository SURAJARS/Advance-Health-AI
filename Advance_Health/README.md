# Advance Health System

This repository contains a complete AI-powered health prediction system. It offers two implementations:

- React + FastAPI (production-ready full-stack)
- Streamlit (lightweight prototype)

Note: This copy includes only the React + FastAPI implementation under `react_fastapi/`. The Streamlit implementation mentioned in `SETUP.md` (`streamlit_app/`) is not present in this project snapshot.

## Structure

```
Advance_health/
├── README.md                 # You are here
├── SETUP.md                  # Setup guide with step-by-step instructions
└── react_fastapi/            # React + FastAPI app
    ├── backend/              # FastAPI API server + ML
    └── frontend/             # React app (TailwindCSS, Charts)
```

## Quick Start

- Backend: `cd react_fastapi/backend && pip install -r requirements.txt && uvicorn main:app --reload --port 8000`
- Frontend: `cd react_fastapi/frontend && npm install && npm start`

API docs: http://localhost:8000/docs
Frontend: http://localhost:3000

## Notes

- TailwindCSS is configured for CRA via `postcss.config.js` and `tailwind.config.js`.
- Frontend manifests and icons: `public/manifest.json` exists; optional icons (favicon/logo) can be added to `public/` to avoid 404s.
- Environment variables are optional in development; see `react_fastapi/README.md` for `.env` suggestions.
