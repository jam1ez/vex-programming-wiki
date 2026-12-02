# VEX Programming Wiki — Step-by-Step Edit Recipes

All `npm run ...` commands below run inside `/Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site`.

---

## 1. Edit an Existing Lesson or Doc

1. Confirm permission if the target is a protected file under `src/content/docs/lessons/`.
2. Open the target `.md` / `.mdx` file and keep existing headings intact (`## Completion check` and `## Robot-free option` must stay in lessons).
3. If adding collapsible checks or FAQs, use `<details><summary>...</summary>...</details>` with `<code>...</code>` (not backticks) inside `<summary>`.
4. Ensure any internal links end with `/` (for example `/lessons/pid-tuning-lab/` or `/lessons/pid-tuning-lab/#completion-check`).
5. Run:
   ```sh
   cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && npm run verify
   ```

---

## 2. Add a New Lesson

1. Confirm the user requested adding lesson content, then scaffold the starter file:
   ```sh
   cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && \
   npm run scaffold -- lesson <slug> --title "<Title>" --description "<One sentence>" --stage "Elective" --minutes 35 --toolchain "PROS 4 / LemLib v0.5.6"
   ```
   (Pass `--mdx` if you need `<Tabs>` / `<TabItem>`.)
2. Fill in `src/content/docs/lessons/<slug>.md` (keep `## Completion check` and `## Robot-free option`, safety steps, graded drills, and honest version/verification notes).
3. Update `src/quiz/catalog.json` under `"lessons"` (add `"<slug>": { "title": "...", "prerequisites": "..." }`). Add to `"paths"` only if joining A/B/C/D/shared.
4. Add `'lessons/<slug>'` to the appropriate sidebar group in `astro.config.mjs`.
5. If it is an **Elective**:
   - Add `'<slug>'` to `recommendedSlugs` or `stretchSlugs` in `src/components/LessonLibrary.astro`.
   - Add a table row in `src/content/docs/curriculum/electives.md` matching the Priority level.
6. Run the full browser verification gate:
   ```sh
   cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && npm run verify:browser
   ```

---

## 3. Add a Troubleshooting Guide

1. Scaffold the starter file:
   ```sh
   cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && \
   npm run scaffold -- troubleshooting <slug> --title "<Symptom Title>" --description "<One sentence>"
   ```
2. Complete `## 30-second check`, `## Likely root causes`, and `## Step-by-step fix` in `src/content/docs/troubleshooting/<slug>.md`.
3. Add `['<Symptom Title>', '<slug>']` to `symptoms` in `src/components/BenchLinks.astro`.
4. Add `'troubleshooting/<slug>'` under `Troubleshoot` in `astro.config.mjs`.
5. Run:
   ```sh
   cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && npm run verify
   ```

---

## 4. Add a Reference or Team-Workflow Guide

1. Scaffold the file:
   ```sh
   cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && \
   npm run scaffold -- reference <slug> --title "<Title>" --description "<One sentence>"
   ```
   (Or replace `reference` with `workflow`; pass `--mdx` for `reference` if using `<Tabs>`.)
2. Fill in the generated file under `src/content/docs/toolchains/` or `src/content/docs/team-workflow/`.
3. Add `'toolchains/<slug>'` (under `Reference`) or `'team-workflow/<slug>'` (under `Team Workflow`) in `astro.config.mjs`.
4. Run:
   ```sh
   cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && npm run verify
   ```

---

## 5. Edit CSS, Layout, or Astro Components

1. Read [design-tokens.md](./design-tokens.md) and [file-map.md](./file-map.md) before editing.
2. Edit only the target `.astro` component or `src/styles/wiki.css`:
   - Use `--sl-color-*` and `--wiki-*` tokens only (no raw `#hex` outside `:root`/`@media print`).
   - Keep `outline` / `:focus-visible` intact (`>= 2px`, `2px` offset) and never write `gradient(`.
   - Keep live regions (`role="status"`, `aria-live="polite"`, `aria-atomic="true"`) mounted in the DOM.
   - Keep zero `localStorage` usage for quiz/checkpoints and zero external network requests.
3. Run the full browser verification gate (checks Light/Dark contrast >= 4.5:1, border contrast >= 3:1, `320px` + `200%` zoom reflow, quiz routes, and zero external requests):
   ```sh
   cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && npm run verify:browser
   ```

---

## Prompt Template for Cheaper Models

Copy and fill in this short brief when delegating an edit to a fast/cheap model:

```text
Task type: <1: Edit doc | 2: New lesson | 3: New troubleshooting | 4: New reference/workflow | 5: CSS/UI>
Target file(s): <exact path(s) under wiki-pilot/site/>
Exact change: <1-4 bullet points describing content or UI behavior>
Constraints: Follow .agents/skills/vex-wiki-edit/SKILL.md. Do not modify VEX_Programming_Wiki_Prompt.md or quiz logic unless specified. Use <code> inside <summary> and trailing "/" on internal links.
Verification: Run `cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && npm run verify` (or `npm run verify:browser` for UI/CSS/new lesson) and report exact command output.
```
