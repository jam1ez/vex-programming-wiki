# VEX Programming Wiki — Accessibility & Visual Design Audit (Phase 1)

## 1. Audit Scope & Method

- **Build & Preview:** Built `wiki-pilot/site` with `npm run build` (`44` static HTML pages built in `792ms`; Pagefind indexed `44` HTML files) and served locally on `http://127.0.0.1:4321/`.
- **Page Types Audited:** Home (`/`), Lesson (`/lessons/pid-tuning-lab/` live + `/lessons/first-blocks-program/` source), Placement Quiz (`/start-here/placement-quiz/`), Lesson Library (`/lessons/`), Learning Roadmap (`/curriculum/shared-stages/`), Troubleshooting (`/troubleshooting/`), Sidebar navigation, and Pagefind search modal.
- **Checks Run:**
  - Static HTML structure pass across all `44` built files in `wiki-pilot/site/dist/` (`lang`, `<h1>` count, heading order, landmarks, `alt` attributes, link text, tables, emoji).
  - Headless local Google Chrome via Chrome DevTools Protocol (CDP) on loopback across dark (`data-theme="dark"`) and light (`data-theme="light"`) modes at desktop (`1440×900`), mobile reflow (`320×640`), 200% zoom equivalent (`640×450`), and 200% text resize (`font-size: 200%` at `1280×900`), plus Tab focus inspection, Pagefind search modal DOM/results check, and interactive quiz walkthrough (Route D).
- **Checks NOT Run (and Local Tool Availability):**
  - `axe` and `lighthouse` are **not installed locally** (`axe not found`, `lighthouse not found`), and `playwright` is not installed.
  - No manual VoiceOver/NVDA/JAWS screen reader walkthrough, no human visual review, and no physical VEX robot testing were performed.

---

## 2. Baseline Checks Passing Today

Preserve these passing behaviors in Phase 2:

- `lang="en"` present; exactly one `<h1>` and zero skipped heading levels across all `44` built HTML pages.
- Zero missing or empty `alt` attributes across all `44` pages; all four hand-authored SVG diagrams in `wiki-pilot/site/public/figures/` include `role="img"`, `aria-labelledby`, `<title>`, and `<desc>`.
- Zero empty links, zero generic link labels (`"here"`, `"click here"`, `"read more"`), and zero emoji bullets across all `44` pages.
- Computed body text, UI label text, and Expressive Code syntax token contrast cleared WCAG 2.2 AA (`>= 4.5:1` normal text / `>= 3:1` large text) on all six audited routes in both light and dark modes.
- Zero horizontal document overflow (`overflowX: 0`) at `320×640`, `640×450`, `1280×900` (`font-size: 200%`), and `1440×900`.
- Zero timing pressure or countdowns in the placement quiz.

---

## 3. Ranked Findings (High → Medium → Low)

### High Severity

1. **H1 — [A11y / Quiz] No restart/reset or escape option, and hard-disabled submit button hides why submission is blocked**
   - **Files:** [PlacementQuiz.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/PlacementQuiz.astro), [browser.js](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/quiz/browser.js)
   - **WCAG 2.2 AA:** 2.1.1 (Keyboard), 3.3.1 (Error Identification), 3.3.3 (Error Suggestion)
   - **Finding:** Only two `<button>` controls exist (`Show my starting lesson` and `Mark checkpoint passed`). There is no restart/reset button to clear quiz answers without reloading the page (which also wipes session checkpoint marks), and the `/curriculum/entry-paths/` escape link only renders inside `<noscript>`. Additionally, the submit button uses `disabled` (`opacity: 0.6`) until every practical question is answered, removing it from keyboard Tab order and giving screen-reader or keyboard users no count or feedback on which questions remain unanswered.

2. **H2 — [A11y / Quiz] Results live region is hidden until content is inserted, and appearing practical questions have no live announcement**
   - **Files:** [PlacementQuiz.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/PlacementQuiz.astro), [browser.js](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/quiz/browser.js)
   - **WCAG 2.2 AA:** 4.1.3 (Status Messages)
   - **Finding:** `<div data-recommendation aria-live="polite">` sits inside `<section data-results hidden>` and is populated before `results.hidden = false` (lines 155–171 of `browser.js`). Inserting text into a `hidden` container at the same moment it is unhidden frequently fails to announce in screen readers, and the live region lacks `aria-atomic="true"`. Furthermore, answering `Q1` and `Q2` unhides `<section data-practical>` with no live status announcement, leaves an empty `<h2 data-route-title></h2>` in the heading tree beforehand, and changing an opener silently hides previous results.

3. **H3 — [A11y] Non-text UI component borders fail 3:1 contrast in light and dark modes**
   - **Files:** [wiki.css](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/styles/wiki.css), [PlacementQuiz.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/PlacementQuiz.astro)
   - **WCAG 2.2 AA:** 1.4.11 (Non-text Contrast — requires >= 3:1)
   - **Measured Ratios (Headless Chrome):**
     - `.wiki-library-filters select`: `1.41:1` (light vs parent) / `1.48:1` (light vs self); `1.91:1` (dark vs parent) / `1.61:1` (dark vs self).
     - `.placement select` (`#checkpoint-lesson`): `2.48:1` (dark vs parent) / `2.30:1` (dark vs self); `2.97:1` (light vs self). Its inline SVG dropdown arrow uses hardcoded `#7e98ac` (~2.9:1 on light nav background).
     - `.placement fieldset`: `1.49:1` (dark), `1.66:1` (light).
     - `.wiki-entry-card`: `1.91:1` (dark), `1.41:1` (light).
     - `.quiz-button` border vs parent in dark mode: `2.48:1`, and `:disabled` applies `opacity: 0.6`.

4. **H4 — [A11y] Weak/inconsistent focus indicators and 200% text-zoom sticky-header overlap risk**
   - **Files:** [wiki.css](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/styles/wiki.css), [PlacementQuiz.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/PlacementQuiz.astro)
   - **WCAG 2.2 AA:** 2.4.7 (Focus Visible), 2.4.11 (Focus Not Obscured — Minimum), 2.4.13 (Focus Appearance baseline)
   - **Finding:** Custom components (`.wiki-button`, `.wiki-entry-card`, `.hero-sequence a`, `.quiz-choice`, `.quiz-button`, `<select>`) define no `:focus-visible` rule. Tab walkthrough in Chrome showed only the browser default `1px` `outline-style: auto` (`rgb(153, 200, 255)` in dark mode), which has ~1.4:1 contrast against the `#ccf4e6` `.wiki-button.primary` background. Additionally, at `font-size: 200%` (`1280×900`), the sticky `<header>` grows to `128px` while `html` `scroll-padding-top` remains `88px` and `.sl-markdown-content h2` `scroll-margin-top` is `0px`, risking focused anchors/elements scrolling behind the sticky header. (Note: Starlight's `.sl-skip-link` sits at top-left over the header when focused, which is expected for a skip link.)

5. **H5 — [Design / AI Look] Dark radial-gradient marketing hero slab persists in Light Mode with oversized display type**
   - **Files:** [wiki.css](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/styles/wiki.css), [WikiHero.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/WikiHero.astro), [index.mdx](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/content/docs/index.mdx)
   - **Finding:** The homepage hero uses a hardcoded dark teal radial gradient (`radial-gradient(ellipse at 95% 5%, #2e4c44, transparent 60%), #182a29`), `border-radius: 1.1rem`, a nested dark rounded card (`.hero-sequence`), a bright mint primary CTA (`#ccf4e6`), and an `86.4px` (`clamp(2.65rem, 6.3vw, 5.4rem)`) display serif `<h1>` (`-0.047em` tracking, `0.99` line-height). It ignores `:root[data-theme='light']` (leaving a dark hero block on a light cream page) and expands to `953px` tall at 200% text resize.

---

### Medium Severity

6. **M1 — [A11y / Quiz] Step guidance after openers and missing focus ring on results heading**
   - **Files:** [browser.js](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/quiz/browser.js), [PlacementQuiz.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/PlacementQuiz.astro)
   - **WCAG 2.2 AA:** 2.4.3 (Focus Order), 2.4.7 (Focus Visible)
   - **Finding:** After completing `Q1` and `Q2`, practical questions appear below with no status message or clear step cue (note: moving focus automatically on radio `change` would disrupt arrow-key selection inside the radio group, so announcing the revealed section via an always-mounted live status region and providing an explicit jump/action cue is safer). When submitting the quiz, focus moves to `<h2 id="placement-results" tabindex="-1">`, which has no custom `:focus` / `:focus-visible` indicator.

7. **M2 — [A11y / Quiz] Question hints and code/context not linked with `aria-describedby`; exclusive checkbox behavior unexplained**
   - **Files:** [PlacementQuiz.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/PlacementQuiz.astro), [browser.js](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/quiz/browser.js)
   - **WCAG 2.2 AA:** 1.3.1 (Info and Relationships), 3.3.2 (Labels or Instructions)
   - **Finding:** `.quiz-hint` and `context` paragraphs inside `<fieldset>` are not tied to the `<fieldset>` via `aria-describedby`, so screen-reader forms mode can skip them. In multi-select questions (`A3`, `B3`, `C3`), selecting `"Not sure yet."` silently clears other checked boxes (and vice versa) without any instruction or live feedback.

8. **M3 — [A11y / Quiz] New-tab links lack visible disclosure, and checkpoint link lacks any warning**
   - **Files:** [PlacementQuiz.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/PlacementQuiz.astro), [browser.js](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/quiz/browser.js)
   - **WCAG 2.2 AA:** 3.2.2 / 3.2.5 (Change of Context)
   - **Finding:** `data-checkpoint-link` (`Open completion check`) uses `target="_blank"` with neither visible text nor an `aria-label` warning. `lessonLink()` puts `(opens in a new tab)` only inside `aria-label`, hiding the new-tab behavior from sighted users (or better, keep internal wiki links in the same tab or disclose visibly).

9. **M4 — [A11y / Quiz] Small `13×13px` native radio/checkbox visuals and unstyled skill results list**
   - **Files:** [PlacementQuiz.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/PlacementQuiz.astro), [browser.js](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/quiz/browser.js)
   - **WCAG 2.2 AA:** 2.5.8 (Target Size), 1.4.1 (Use of Color)
   - **Finding:** Wrapping `<label class="quiz-choice">` elements are large enough (`686×68.8px`), so pointer targets pass via the label, but the native `13×13px` controls with `align-items: baseline` sit awkwardly on multi-line choices. In `.skills` (`[data-skill-results]`), results render as plain unstyled `<li>` strings (`"Skill — Demonstrated in quiz"` / `"Revisit"`) with no clear visual/text badge hierarchy.

10. **M5 — [A11y] Scrollable tables and `<pre>` blocks lack `tabindex="0"`, and lesson summary links lack underlines**
    - **Files:** [wiki.css](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/styles/wiki.css), [PlacementQuiz.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/PlacementQuiz.astro), [WikiPageTitle.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/WikiPageTitle.astro)
    - **WCAG 2.2 AA:** 2.1.1 (Keyboard), 1.4.1 (Use of Color), 1.4.10 (Reflow)
    - **Finding:** On `/lessons/pid-tuning-lab/` at `320px`, the markdown table overflows its container (`430px` wide) without a keyboard-focusable scroll wrapper (`tabindex="0"` + `role="region"`), and `<pre>` elements on both lesson pages and quiz code blocks have `tabindex: null`. In `.wiki-lesson-summary`, `Completion check` and `Offline practice` links have no underline and only `1.43:1`–`1.48:1` contrast against adjacent body/soft text.

11. **M6 — [A11y] No `prefers-reduced-motion` safeguards in custom CSS or JS**
    - **Files:** [wiki.css](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/styles/wiki.css), [browser.js](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/quiz/browser.js)
    - **WCAG 2.2 AA:** 2.3.3 (Animation from Interactions)
    - **Finding:** Loaded stylesheets reported `reducedMotionMediaRules: 0`, and `browser.js` calls `results.scrollIntoView({ block: 'start' })` without checking `prefers-reduced-motion` (if smooth scrolling is enabled anywhere). Explicit `@media (prefers-reduced-motion: reduce)` handling should guard transitions and scroll behavior.

12. **M7 — [Design / AI Look] System-only body/UI typography with a disconnected hero-only serif**
    - **File:** [wiki.css](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/styles/wiki.css)
    - **Finding:** Neither `--sl-font` nor `--sl-font-mono` is defined, leaving all body copy, navigation, headings, and code blocks on Starlight's default system stack (`-apple-system, BlinkMacSystemFont, ...`), while only `.wiki-hero h1` uses `'Iowan Old Style', 'Palatino Linotype', Georgia, serif`.

13. **M8 — [Design / AI Look] Symmetrical rounded card grids on Home and Lesson Library**
    - **Files:** [EntryCards.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/EntryCards.astro), [LessonLibrary.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/LessonLibrary.astro), [wiki.css](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/styles/wiki.css)
    - **Finding:** `EntryCards` renders a symmetrical 2×2 grid of uniform rounded cards (`0.65rem`), and `LessonLibrary` renders all `24` lessons + checkpoint guides in an identical 2-column card wall (`0.55rem`) instead of a structured, scannable workshop manual index.

14. **M9 — [Design / AI Look] Generic startup hero copy, filler heading, raw hex colors, and 9 inconsistent border radii**
    - **Files:** [index.mdx](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/content/docs/index.mdx), [WikiHero.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/WikiHero.astro), [wiki.css](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/styles/wiki.css)
    - **Finding:** Hero copy (`"From first run to match-ready."`) and `"Start where you are"` read like a generic landing page rather than a student workshop manual. `wiki.css` mixes `17+` hardcoded hex values in hero/buttons with Starlight's default cool `hsl(224, ...)` grays (`--sl-color-gray-1..7`) and nine arbitrary border-radius values (`0.3rem`, `0.35rem`, `0.4rem`, `0.45rem`, `0.55rem`, `0.6rem`, `0.65rem`, `0.7rem`, `1.1rem`).

---

### Low Severity

15. **L1 — [A11y] Landmark, form label, and list-semantics polish**
    - **Files:** [WikiPageTitle.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/WikiPageTitle.astro), [LessonLibrary.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/LessonLibrary.astro), [LearningRoadmap.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/LearningRoadmap.astro), [LessonFlow.astro](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/src/components/LessonFlow.astro)
    - **Finding:**
      - Lesson pages render `<aside class="wiki-lesson-summary">` inside `<main>` alongside Starlight's TOC `<aside>`; changing it to `<section aria-label="Lesson summary">` with a semantic `<dl>` for metadata avoids nested/duplicate `<aside>` clutter.
      - `LessonLibrary.astro` filter `<form>` lacks `aria-label="Filter lessons"`, and `[data-library-count]` is blank on initial load until a filter changes.
      - `.wiki-roadmap` and `.wiki-flow-steps` use `list-style: none`, which strips list semantics in VoiceOver/Safari unless `role="list"` is added.
      - In Starlight's Search modal at desktop widths (`>= 50rem`), the `"Cancel"` button (`button[data-close-modal]`) has `0×0` dimensions (`display: none` in Starlight's default search UI; `Escape` and backdrop click remain available).

---

## 4. Placement Quiz Specific Checklist

| Requirement | Status | Observed Details |
|---|---|---|
| Labels on every input | **Pass** | All radios/checkboxes sit inside `<label class="quiz-choice">`; `#checkpoint-lesson` has `<label for="checkpoint-lesson">`. |
| Fieldset and legend for each question | **Pass (Partial on hints)** | All 7 rendered questions (2 openers + 5 Route D) use `<fieldset>` + `<legend>`, but `.quiz-hint` and `context` lack `aria-describedby` links. |
| Results announced via live region | **Fail** | `[data-recommendation]` (`aria-live="polite"`) lives inside `<section data-results hidden>` and updates before `hidden = false`; lacks `aria-atomic="true"`; practical section reveal has no live announcement. |
| Focus moved sensibly after each step | **Partial** | Submit focuses `<h2 id="placement-results" tabindex="-1">` (lacks visible focus ring). Opener completion leaves focus on the radio with no live status or jump cue to the revealed section. |
| No color-only meaning | **Pass (Needs clearer visual distinction)** | Text labels `"Demonstrated in quiz"` and `"Revisit"` are present, though `.skills` lacks clear non-color badges/icons and `:checked` choice styling relies mainly on subtle background tint. |
| No timing pressure | **Pass** | No timers, countdowns, or time limits exist in the quiz. |
| Escape or restart option | **Fail** | No restart/reset button exists in the quiz UI; `/curriculum/entry-paths/` escape link is hidden inside `<noscript>`. |

---

## 5. "AI Look" Design Tells Checklist

| Tell | Status | Where Observed |
|---|---|---|
| Purple or blue gradients | **Present (Dark teal gradient)** | `.wiki-hero` uses `radial-gradient(ellipse at 95% 5%, #2e4c44, transparent 60%), #182a29` in both light and dark modes. |
| Default Inter or system-only type | **Present** | Body, headings, UI controls, and code use unconfigured Starlight system fonts; only `.wiki-hero h1` sets a serif stack. |
| Uniform rounded cards with shadows | **Partial (Rounded cards, no shadows)** | `EntryCards` (`0.65rem`), `LessonLibrary` (`0.55rem`), `.hero-sequence` (`0.7rem`), `.wiki-hero` (`1.1rem`); 9 mismatched radii overall. |
| Emoji bullets | **Absent** | Zero emoji characters found in `<main>` across all 44 pages. |
| Generic hero copy | **Present** | `"From first run to match-ready."` + dark SaaS-style hero slab on `/` that stays dark in light mode. |
| Filler headings | **Present** | `"Start where you are"` on `/` above `EntryCards`. |
| Symmetrical card grids | **Present** | `EntryCards` 2×2 grid on `/` and `LessonLibrary` 2-column grid of 24 cards on `/lessons/`. |

---

## 6. Proposed Phase 2 Direction (For Approval)

1. **Fix accessibility issues first (H1–H4, M1–M6, L1):**
   - Add an always-mounted `aria-live="polite"` quiz status region, move results announcements into an always-mounted/properly timed live region with `aria-atomic="true"`, add a **Restart quiz** button and visible **Browse entry paths instead** link, show remaining-question feedback instead of silently disabling submit without context, wire `aria-describedby` for question hints/context, clarify exclusive `"Not sure yet."` behavior, disclose new-tab links visibly (or open internal links in the same tab), style `.skills` with icon + text badges, and add explicit `:focus-visible` / `:focus` rings.
   - Fix all `1.4.11` border contrast failures (`>= 3:1`) across selects, fieldsets, buttons, and panels in both light and dark modes, style the select chevron via `currentColor` or high-contrast asset, add `scroll-padding-top` / `scroll-margin-top` safety for 200% zoom, add keyboard-scrollable wrappers (`tabindex="0"`) for overflowing code/table regions, underline summary/prose links clearly, and add `@media (prefers-reduced-motion: reduce)` rules.
2. **Apply calm workshop-manual design (H5, M7–M9):**
   - **Palette:** Warm workshop paper & ink neutrals in light mode, calm charcoal-slate neutrals in dark mode, deep workshop teal/cyan accent + muted amber/rust for safety/revisit states — zero gradients, all derived from Starlight `--sl-color-*` tokens and uniform border-radius tokens.
   - **Font Pairing Proposal:** **IBM Plex Sans** (body & headings — crisp technical legibility, distinct from Inter/system-UI) + **IBM Plex Mono** (code, Smart Ports, telemetry tables). *Note on the local-only / no-network-calls rule:* loading Google Fonts over CDN would violate no-network-calls, so please confirm whether you approve installing local `@fontsource/ibm-plex-sans` + `@fontsource/ibm-plex-mono` (fully offline at runtime, zero network requests) or prefer a zero-install local font stack (`'Avenir Next', 'Segoe UI', ...` + `'SF Mono', 'Consolas', ...`).
   - **Home Page & Library:** Replace the dark gradient hero with a clean, theme-aware manual header featuring a plain title, direct `"Take the placement quiz"` primary action, the 4 entry paths presented as a clear structured path list/index rather than a generic SaaS card grid, and concrete UI headings/copy.
