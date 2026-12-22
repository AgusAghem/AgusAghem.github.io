---
name: case-study-authoring
description: >-
  Use this skill when creating or updating a portfolio project case study
  (e.g., Nexo Kinetics, Football Manager System, or StockForecastingApp) so
  every architectural claim is verified against real source code with zero fabrication.
---

# Project Case Study Authoring

Follow this runbook whenever writing or updating a project entry for the portfolio.

## 1. Inspect Real Sources First
Before drafting copy, inspect the actual project repository (README, architecture docs, schemas, or key source files) to confirm:
- Problem statement and domain context
- Real tech stack and architecture boundaries
- Concrete engineering highlights (database design, security/isolation, APIs, testing, UI architecture)
- Exact deployment status (never claim live production unless verified)

## 2. Apply Truth & Voice Constraints
- **Zero invention:** Do not fabricate metrics, user counts, dates, or production deployments.
- **Concrete engineering phrasing:** Prefer specific technical descriptions (e.g., *read-only Postgres views with tenant RLS*, *modular monolith in .NET*, *Polars LazyFrame pipeline*) over generic buzzwords.
- **Flag gaps openly:** If a detail (such as dates, role title, or whether a repo is public) is missing, ask the owner instead of guessing.

## 3. Structure Each Case Study
1. **One-line hook:** What the system does and who it is for.
2. **Role & Context:** Honest framing (e.g., internship/ongoing work, capstone/academic project, personal architecture project).
3. **Architecture & Key Engineering Decisions:** 3–4 concrete bullets covering *why* key choices were made.
4. **Tech Stack:** Grouped cleanly (Backend / Data / Frontend / AI or Tooling).
5. **Artifacts / Links:** Only include links that actually exist (GitHub repo, screenshots, diagrams, live demo).

## 4. Verification
- Re-read every sentence and confirm each claim maps to an inspected file or owner statement.
- Present the draft to the owner for review before integrating it into the site.
