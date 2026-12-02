# VEX Programming Wiki — Project Rules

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
After any UI, layout, CSS, or component change in `wiki-pilot/site/`, run:
```sh
cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && npm run check
```
When the local preview server is running at `http://127.0.0.1:4321/`, also run `node scripts/check-site.mjs --browser`.

## Editing Workflow
When editing or adding pages, navigation, CSS, or Astro components in `wiki-pilot/site/`, follow `.agents/skills/vex-wiki-edit/SKILL.md`. Use `npm run scaffold` in `wiki-pilot/site/` to create new lesson, troubleshooting, reference, or workflow pages, and run `npm run verify` (or `npm run verify:browser` for UI/CSS or new lessons) after edits.
