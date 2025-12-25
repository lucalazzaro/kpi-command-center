# KPI Command Center

A cross-channel dashboard that shows whether a business is healthy — and what may happen over the next 7 days.

This demo is designed to be **readable by non-technical stakeholders**, while still reflecting **sound product + data thinking**:
- a clear overall status
- a “main signal” that highlights the biggest cross-channel issue
- simple but explainable forecasting (baseline vs model)
- human-readable drivers and recommended actions

## What it demonstrates

### Product thinking
Teams often track dozens of KPIs but still struggle to understand:
- what matters **today**
- what is likely to break **next**
- what to do **now**

This dashboard turns raw operational metrics into:
- an overall score (0–100)
- a short, plain-English “main signal”
- area views (Customer / Sales / Marketing)
- actionable recommendations

### ML (pragmatic and explainable)
The demo includes a **baseline vs model** forecast:
- **Baseline**: a simple estimate (moving average-style)
- **Model**: a more sensitive estimate (simulated gradient boosting behavior)

The goal is not “AI magic” — it’s showing how a lightweight model layer can surface early signals.

## Features

- Guided navigation (Overview → Customer → Sales → Marketing → Actions)
- Filters:
  - Time window (7 / 30 / 90 days)
  - Region (EU / NA / APAC)
  - Channel (Email / Chat / Phone)
- Scenario sliders:
  - Ticket volume change
  - Marketing push change
- Forecast chart (baseline vs model)
- Driver explanations in plain English
- Action suggestions with impact level

## Tech stack

- Next.js (App Router) + TypeScript
- Recharts (visualizations)
- Synthetic data generation (no real data)
- Explainable scoring + forecasting logic

## Data & privacy

This demo uses **synthetic data only**.
No real, proprietary, or customer data is included.

## Local run

```bash
npm install
npm run dev

