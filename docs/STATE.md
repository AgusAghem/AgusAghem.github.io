# Project State — `AgusAghem.github.io`

## Current Phase
**Phase 3 — Core Sections & Case Studies** (Iteration 1 built: bilingual EN/ES, light/dark mode, expandable case studies)

## Key Architectural Decisions
- **ADR-001 (Domain & Repo):** Named `AgusAghem.github.io` (public) for a clean root GitHub Pages domain (`https://agusaghem.github.io/`).
- **ADR-002 (Right-Sized Harness):** Kept intentionally minimal compared to multi-service repos—single `main` branch by default, one `STATE.md`, portable Markdown rules/skills, and tiered deterministic git guardrails (`deny` destructive ops, `ask` before pushing, `allow` local git workflow).
- **ADR-003 (Portability Pattern):** Canonical rules live in `AGENTS.md`, reusable workflows in `.agents/skills/`, and guardrail logic in `scripts/agent-guards/`. Tool-specific files (`CLAUDE.md`, `.agents/hooks.json`) act strictly as thin adapters.
- **ADR-004 (Frontend Stack & CI/CD):** React 19 + TypeScript (strict) + Vite 6 + Tailwind CSS v4 (`@tailwindcss/vite`), deployed via `.github/workflows/deploy.yml` (`npm ci`, `npm run typecheck`, `npm run build` -> GitHub Pages).
- **ADR-005 (i18n & Theme Architecture):** Lightweight typed `LocaleContext` (`en`/`es` dictionary in `src/data/portfolio.ts`) and `ThemeContext` (`dark` class via `@custom-variant dark` + flash-prevention script in `index.html`), avoiding heavy external i18n dependencies.
- **ADR-006 (Motion & Loading Strategy):** Pure CSS staggered `fade-up` entrance animations (all sections animated in sequence on load, respecting `prefers-reduced-motion`) instead of artificial full-page skeletons for synchronously bundled data; real shimmer `<Skeleton />` loaders are reserved for genuinely async case-study images and videos in `ProjectOverlay`.

## Next Up
1. Preview locally (`npm run dev`), switch GitHub Pages **Source** to **GitHub Actions**, and push to verify live deploy.
2. Iterate on visual design, case study UX (e.g., screenshots/diagrams or detail modal), and downloadable EN/ES CV PDFs.
