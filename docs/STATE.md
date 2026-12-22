# Project State — `AgusAghem.github.io`

## Current Phase
**Phase 1 — Repo & Lean Agent Harness Setup** (in progress)

## Key Architectural Decisions
- **ADR-001 (Domain & Repo):** Named `AgusAghem.github.io` (public) for a clean root GitHub Pages domain (`https://agusaghem.github.io/`).
- **ADR-002 (Right-Sized Harness):** Kept intentionally minimal compared to multi-service repos—single `main` branch by default, one `STATE.md`, portable Markdown rules/skills, and tiered deterministic git guardrails (`deny` destructive ops, `ask` before pushing, `allow` local git workflow).
- **ADR-003 (Portability Pattern):** Canonical rules live in `AGENTS.md`, reusable workflows in `.agents/skills/`, and guardrail logic in `scripts/agent-guards/`. Tool-specific files (`CLAUDE.md`, `.agents/hooks.json`) act strictly as thin adapters.

## Next Up
1. Review and commit the Phase 1 harness files locally.
2. Choose the portfolio stack (React + TypeScript + Vite + Tailwind vs. Astro + TypeScript + Tailwind) and scaffold Phase 2.
3. Add real `typecheck` / `build` commands to `AGENTS.md` and wire GitHub Pages deployment.
