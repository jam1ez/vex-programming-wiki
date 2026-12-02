---
name: vex-wiki-edit
description: >-
  Deterministic, low-token editing workflow for the VEX Programming Wiki site
  (wiki-pilot/site). Use whenever editing or adding lessons, troubleshooting
  guides, reference docs, navigation, CSS, or Astro components.
---

# VEX Programming Wiki Editing Workflow

Follow this exact procedure for every site change under `wiki-pilot/site/`. Work strictly from the task table below and verify before finishing.

## 0. Scope & Stop Conditions

- **Protected files** (do **not** edit unless the user explicitly asks for that specific change):
  - `VEX_Programming_Wiki_Prompt.md`
  - `wiki-pilot/site/src/content/docs/lessons/*.md` / `*.mdx`
  - `wiki-pilot/site/src/quiz/placement.mjs`, `questions.json`, `catalog.json`
- **Stop and ask / escalate** instead of guessing if any of these apply:
  - The task requires changing placement quiz scoring or protected prompt text.
  - A UI request would introduce a new visual primitive outside the 4 approved primitives in [design-tokens.md](./references/design-tokens.md).
  - A CSS or component change fails WCAG 2.2 AA contrast (`npm run verify:browser`) twice.

## 1. Task Router

Read **only** the reference file listed for your task, make the edits, then run the listed verify command.

| Task | Read first | Commands / Files to touch | Verify command |
|---|---|---|---|
| 1. Edit existing lesson/doc prose, drills, or FAQs | [edit-recipes.md#1-edit-an-existing-lesson-or-doc](./references/edit-recipes.md#1-edit-an-existing-lesson-or-doc) | Target `.md` / `.mdx` file | `npm run verify` |
| 2. Add a new lesson | [edit-recipes.md#2-add-a-new-lesson](./references/edit-recipes.md#2-add-a-new-lesson) | `npm run scaffold -- lesson ...` + coupled files printed by script | `npm run verify:browser` |
| 3. Add a troubleshooting guide | [edit-recipes.md#3-add-a-troubleshooting-guide](./references/edit-recipes.md#3-add-a-troubleshooting-guide) | `npm run scaffold -- troubleshooting ...` + `BenchLinks.astro` + `astro.config.mjs` | `npm run verify` |
| 4. Add a reference or team-workflow guide | [edit-recipes.md#4-add-a-reference-or-team-workflow-guide](./references/edit-recipes.md#4-add-a-reference-or-team-workflow-guide) | `npm run scaffold -- reference\|workflow ...` + `astro.config.mjs` | `npm run verify` |
| 5. Edit CSS, layout, or Astro components | [design-tokens.md](./references/design-tokens.md) + [file-map.md](./references/file-map.md) | `src/styles/wiki.css` or target `.astro` component | `npm run verify:browser` |

## 2. Hard Guardrails (Common Mistakes to Avoid)

- **No backticks inside `<summary>`:** Raw Markdown backticks do not render inside `<summary>...</summary>`; always write `<code>...</code>`.
- **Trailing slashes on internal links:** Site uses `trailingSlash: 'always'`. Always write `/lessons/pid-tuning-lab/` or `/lessons/pid-tuning-lab/#completion-check` (never omit `/` before `#` or at the end).
- **Heading order & required lesson anchors:** Never skip heading levels (`h2` -> `h4`), and keep `## Completion check` and `## Robot-free option` in every lesson.
- **Tokens only, zero new patterns:** Use `--sl-color-*` and `--wiki-*` tokens only. Never add raw `#hex` outside `:root`/`@media print`, `gradient(`, `outline: none`/`0`, drop shadows, card grids, or emojis inside `<main>`.
- **Local-only runtime:** Never add external fonts, analytics, or remote CDN URLs. Quiz answers and checkpoint marks may persist only under the `vexwiki.progress.v1` `localStorage` key in `src/quiz/browser.js`; never send them off the device.
- **Facts only:** Label untested robotics code as illustrative; never claim hardware compilation or V5 Brain tests you did not run.
- **No git assumptions:** This workspace may not be a `.git` repo; do not rely on git commands.

## 3. Verify Loop

Run inside `/Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site`:

```sh
cd /Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site && npm run verify
```

Use `npm run verify:browser` whenever changing UI, CSS, `.astro` components, quiz logic, or adding a new lesson. Fix all `[FAIL]` errors reported before re-running.
