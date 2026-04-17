# AI-Enabled Private Equity Portfolio Operations Dashboard

This repository contains a working interview-demo prototype for a VP of Portfolio Operations at a private equity firm. The product is designed around a practical workflow:

`identify issues -> diagnose causes -> suggest actions -> draft investment committee narrative`

The prototype is intentionally opinionated and workflow-driven rather than chat-centric. It uses realistic fake portfolio data, local API routes, explainable analytics, precedent matching, memo generation, and a lightweight ingestion demo for inconsistent portfolio uploads.

## Stack

- `Next.js 16` with the App Router
- `TypeScript` for frontend and server logic
- Local structured files for seeded persistence
- `xlsx` for sample CSV/XLSX normalization

## What is implemented

- Portfolio overview with priority queue and risk-ranked company list
- Company detail pages with KPI scorecards, variance vs plan, trend interpretation, peer benchmarking, qualitative note synthesis, precedent intelligence, and recommended next actions
- Draft operating memo / IC memo generator
- Local API routes for analytics, precedent lookup, memo generation, and ingestion results
- Messy CSV/XLSX sample uploads normalized into a single internal schema
- Seeded realistic portfolio, notes, and historical precedent cases
- Basic analytics tests

## Architecture

- `app/`
  - Next.js pages and API routes
- `components/`
  - Executive dashboard UI modules
- `data/portfolio-data.ts`
  - Seeded portfolio companies and precedent cases
- `data/raw-upload-samples/`
  - Example inconsistent CSV/XLSX submissions used by the ingestion demo
- `lib/analytics.ts`
  - Risk scoring, explainability, benchmarking, recommendations, precedent matching, and memo drafting
- `lib/ingestion.ts`
  - Schema detection and normalization logic for CSV/XLSX inputs
- `scripts/generate-sample-uploads.mjs`
  - Generates the sample XLSX upload
- `tests/analytics.test.ts`
  - Sanity checks for prioritization, precedents, memo generation, and explainability

## How the analytics work

- `Variance vs plan`
  - Compares current company metrics against the seeded operating plan.
- `MoM / QoQ change detection`
  - Uses the company trend series to calculate deterioration or improvement since the start of the quarter.
- `Threshold-based flagging`
  - Adds weighted risk contributions for churn above plan, growth misses, EBITDA misses, sales efficiency deterioration, and negative qualitative signals.
- `Composite risk score`
  - Sums those weighted drivers into a 0-100 score and maps the company into `red`, `yellow`, or `green`.
- `Why flagged?`
  - Converts the top risk drivers into a plain-English explanation for operator trust.
- `Peer benchmarking`
  - Compares the company against the median of same-sector portfolio peers.

## How precedent matching works

- Each historical case stores issue type, sector, business model, stage, metric pattern, action taken, outcome, timeframe, and tags.
- Similarity is scored using:
  - same issue type
  - same sector
  - same business model
  - same ownership stage
  - overlapping metric-pattern tags such as churn, margin, pricing, or sales
- The app returns the top matches plus an explicit `why relevant` explanation.

## Where mock data lives

- Portfolio companies and notes: `data/portfolio-data.ts`
- Historical precedents: `data/portfolio-data.ts`
- Messy upload samples: `data/raw-upload-samples/`

## Local run steps

1. Open a terminal in the project root:

```bash
cd "/Users/devanshu/Desktop/Foster 2025/Resume/Codex/pe-ops-dashboard"
```

2. Install dependencies:

```bash
npm install
```

3. Generate the sample XLSX upload:

```bash
npm run generate:samples
```

4. Start the app:

```bash
npm run dev
```

5. Open:

```text
http://localhost:3000
```

## API routes

- `GET /api/portfolio`
- `GET /api/company/:id`
- `GET /api/precedents/:id`
- `GET /api/memo/:id`
- `GET /api/ingest`

## Suggested demo script

1. Open the overview page and say: “Here’s the portfolio. These are the three companies that need attention most.”
2. Click `Aurora Cloud` and say: “This company is flagged because churn is rising, growth is below plan, and margins are compressing.”
3. Scroll to `Qualitative Intelligence` and say: “The notes suggest onboarding friction and pricing confusion.”
4. Scroll to `Precedent Intelligence` and say: “Two similar cases in the portfolio used onboarding redesign and packaging changes.”
5. Scroll to `Suggested Next Actions` and walk through the 30-day and 90-day recommendations.
6. Click `Generate Memo` and say: “Here is a draft operating review memo that the team can refine for the IC packet.”

## Notes

- This is a local prototype with seeded data. It is designed to demonstrate product thinking, operating workflow fluency, and practical AI-assisted decision support rather than production infrastructure.
