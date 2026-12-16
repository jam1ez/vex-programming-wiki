# VEX Programming Wiki — Project Rules

## Rules and what enforces them
Enforcers run from `wiki-pilot/site/`: `verify-edit.mjs` (`npm run lint:docs`, `npm run verify`) and `check-site.mjs` (`npm run check`; rows marked `--browser` need the preview server). "judgment" means nothing checks it, so review it yourself.

| Rule | Enforced by |
|---|---|
| Don't edit existing lesson `*.md`, `placement.mjs`, `questions.json`; don't remove catalog entries | `verify-edit.mjs` (fails on modified/deleted vs git HEAD; `--allow-content-edit` overrides) |
| Don't edit `VEX_Programming_Wiki_Prompt.md` | `verify-edit.mjs` (SHA-256; `--allow-prompt-edit` overrides) |
| Lessons/troubleshooting pages registered in catalog, sidebar, BenchLinks | `verify-edit.mjs` |
| Local-only runtime: no external requests | `check-site.mjs --browser` (network requests); fonts/analytics/telemetry code: judgment |
| No raw `#hex` outside `:root` / `@media print` | `check-site.mjs` |
| No gradients | `check-site.mjs` |
| No `outline: none` / `outline: 0` | `check-site.mjs` |
| No emoji in page content | `check-site.mjs` |
| IBM Plex Sans loaded | `check-site.mjs --browser` |
| Text contrast >= 4.5:1, control borders >= 3:1, both themes | `check-site.mjs --browser` |
| No overflow at 320px; `scroll-padding-top` clears header at 200% zoom | `check-site.mjs --browser` |
| Alt text, one `<h1>`, heading order, no generic link text | `check-site.mjs` |
| Drop shadows, display serifs, single radius, four layout primitives, no slogans | judgment |
| `:focus-visible` outline >= 2px / 2px offset, live regions, new-tab disclosure, `tabindex="0"` on scrollable tables/`<pre>`, reduced motion | judgment |
| Run `npm run check` after UI/CSS/component changes | judgment (`npm run verify` runs the same checks) |

## Protected Files
- Do NOT edit lesson markdown under `wiki-pilot/site/src/content/docs/lessons/*.md`, quiz logic/data (`wiki-pilot/site/src/quiz/placement.mjs`, `questions.json`, `catalog.json`), or `VEX_Programming_Wiki_Prompt.md` unless the user explicitly asks for content or quiz logic changes.
- Keep the site strictly local-only at runtime: zero external font requests, analytics, telemetry, or remote API calls.

## Visual & Anti-Clutter Contract
- **Tokens only:** Use Starlight `--sl-color-*` tokens and `--wiki-rust` defined in `wiki-pilot/site/src/styles/wiki.css`. Do not introduce raw `#hex` colors outside `:root` blocks or `@media print`.
- **Typography:** Self-hosted `IBM Plex Sans` (`--sl-font`) and `IBM Plex Mono` (`--sl-font-mono`). Do not add headline display serifs or italic-serif headline tricks.
- **Single radius:** Use `var(--wiki-radius)` (`0.25rem`) for controls/callouts and `0` for ruled rows.
- **Four approved layout primitives only:**
  1. Ruled index list (`wiki-path-list`, `wiki-library-list`, `wiki-bench-links`, `wiki-path-nav`)
  2. Specification box (`wiki-lesson-summary`, `[data-recommendation]`)
  3. Decision flow (`LessonFlow` step strip and branch list)
  4. Built-in Starlight primitives (Markdown tables, asides, Expressive Code)
- **Banned patterns:** Gradients (`gradient(`), drop shadows, symmetrical card grids, dark hero slabs, mono/dash-prefixed eyebrow labels above headings, emoji bullets, and marketing/startup slogans.

## Accessibility Contract (WCAG 2.2 AA)
- Keep body/UI text contrast `>= 4.5:1` (`>= 3:1` for large text) and non-text control borders `>= 3:1` in both Light and Dark themes.
- Never write `outline: none` or `outline: 0`; keep `:focus-visible` outlines (`>= 2px`, `2px` offset) and `scroll-padding-top` / `scroll-margin-top` scaled in `rem` for 200% text zoom.
- Keep live regions always mounted in the DOM with `aria-atomic="true"`, disclose new-tab links visibly, make scrollable tables and `<pre>` blocks keyboard-focusable (`tabindex="0"`), and respect `prefers-reduced-motion`.

## Mandatory Verification Gate
Before saying done on any change, run `./verify` from the repo root (docs lint, build and site checks; a Claude Code Stop hook also runs it). Use `./verify --browser` for UI changes while the preview server runs.

After any UI, layout, CSS, or component change in `wiki-pilot/site/`, run:
```sh
cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && npm run check
```
When the local preview server is running at `http://127.0.0.1:4321/`, also run `node scripts/check-site.mjs --browser`.

## Editing Workflow
When editing or adding pages, navigation, CSS, or Astro components in `wiki-pilot/site/`, follow `.agents/skills/vex-wiki-edit/SKILL.md`. Use `npm run scaffold` in `wiki-pilot/site/` to create new lesson, troubleshooting, reference, or workflow pages, and run `npm run verify` (or `npm run verify:browser` for UI/CSS or new lessons) after edits.
