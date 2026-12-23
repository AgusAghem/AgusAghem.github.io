# Project State — `AgusAghem.github.io`

## Current Phase
**Phase 2 — App Environment & Deployment Pipeline** (scaffolded & verified locally; ready to publish and test GitHub Pages)

## Key Architectural Decisions
- **ADR-001 (Domain & Repo):** Named `AgusAghem.github.io` (public) for a clean root GitHub Pages domain (`https://agusaghem.github.io/`).
- **ADR-002 (Right-Sized Harness):** Kept intentionally minimal compared to multi-service repos—single `main` branch by default, one `STATE.md`, portable Markdown rules/skills, and tiered deterministic git guardrails (`deny` destructive ops, `ask` before pushing, `allow` local git workflow).
- **ADR-003 (Portability Pattern):** Canonical rules live in `AGENTS.md`, reusable workflows in `.agents/skills/`, and guardrail logic in `scripts/agent-guards/`. Tool-specific files (`CLAUDE.md`, `.agents/hooks.json`) act strictly as thin adapters.
- **ADR-004 (Frontend Stack & CI/CD):** React 19 + TypeScript (strict) + Vite 6 + Tailwind CSS v4 (`@tailwindcss/vite`), deployed via `.github/workflows/deploy.yml` (`npm ci`, `npm run typecheck`, `npm run build` -> GitHub Pages).

## Next Up
1. Publish `AgusAghem.github.io` as a public repo on GitHub and enable **Settings -> Pages -> Source: GitHub Actions**.
2. Confirm the live pipeline at `https://agusaghem.github.io/`.
3. Move to Phase 3: design the portfolio layout and author verified case studies (Nexo Kinetics / ErgoLab, Football Manager System, StockForecastingApp).
