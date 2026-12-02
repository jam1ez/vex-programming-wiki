# VEX Programming Wiki — File Map & Coupled Sync Matrix

Base site directory: `/Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/`

## Directory Layout

| Path | Purpose |
|---|---|
| `astro.config.mjs` | Starlight config, `trailingSlash: 'always'`, component overrides, sidebar navigation |
| `src/content.config.ts` | Zod schema (`lesson: { stage, minutes, toolchain, hardware }`) |
| `src/styles/wiki.css` | All design tokens (`:root`, `:root[data-theme='light']`) and shared UI styles |
| `src/quiz/catalog.json` | Canonical list of path routes (`A`, `B`, `C`, `D`, `shared`) and lesson `title` + `prerequisites` |
| `src/quiz/questions.json` | Placement quiz questions and practice slugs |
| `src/quiz/placement.mjs` | Placement routing logic |
| `src/quiz/browser.js` | Browser-side placement quiz state & live-region updates |
| `scripts/scaffold-page.mjs` | CLI (`npm run scaffold`) to generate compliant page starters |
| `scripts/verify-edit.mjs` | CLI (`npm run verify` / `npm run verify:browser` / `npm run lint:docs`) |
| `scripts/check-site.mjs` | Build HTML/catalog/CSS static check + headless Chrome WCAG/zoom audit |

## Custom Starlight & Content Components (`src/components/`)

| Component | Role |
|---|---|
| `WikiHeader.astro` | Starlight `Header` override (top bar navigation + theme/search slot) |
| `WikiSearch.astro` | Starlight `Search` override (empty-query recommended quick links + Pagefind) |
| `WikiSidebar.astro` | Starlight `Sidebar` override |
| `WikiHero.astro` | Starlight `Hero` override (landing page framing) |
| `WikiPageTitle.astro` | Starlight `PageTitle` override (lesson specification summary + `#completion-check` & `#robot-free-option` jumps + `<LessonFlow />` + table/pre `tabindex="0"`) |
| `WikiFooter.astro` | Starlight `Footer` override |
| `BenchLinks.astro` | Ruled list of troubleshooting symptoms rendered on `/troubleshooting/` |
| `EntryCards.astro` | Ruled entry-path index rendered on curriculum / start pages |
| `LearningRoadmap.astro` | Curriculum roadmap band |
| `LessonFlow.astro` | Optional inline step-strip + branch flow diagram keyed by `'lessons/<slug>'` |
| `LessonLibrary.astro` | Filterable 32-lesson catalog (`path`, `toolchain`, `priority`, `robotFree`) + `.wiki-tag` badges |
| `PlacementQuiz.astro` | Accessible interactive placement quiz form & results region |

## Content Directories (`src/content/docs/`)

- `lessons/` — 32 lessons + `index.mdx` (rendered at `/lessons/<slug>/`)
- `troubleshooting/` — 9 symptom pages + `index.mdx` (rendered at `/troubleshooting/<slug>/`)
- `toolchains/` — 8 Reference guides (rendered at `/toolchains/<slug>/`)
- `team-workflow/` — 5 Team Workflow guides (rendered at `/team-workflow/<slug>/`)
- `curriculum/` — `entry-paths.md`, `shared-stages.mdx`, `electives.md`
- `start-here/` — `placement-quiz.mdx`, `how-to-use-checkpoints.md`, `setup-and-toolchains.mdx`, `coding-good-practices.mdx`, `glossary.md`

## Coupled-File Sync Matrix

When adding or renaming pages, update **every** coupled file listed in that row so `npm run verify` passes:

| Change | Coupled files that MUST be updated together |
|---|---|
| New **lesson** (`lessons/<slug>.md\|mdx`) | 1. `src/quiz/catalog.json` (`lessons.<slug>` + `paths` if A/B/C/D/shared)<br>2. `astro.config.mjs` (sidebar `'lessons/<slug>'`) |
| New **elective lesson** (in addition to above) | 3. `src/components/LessonLibrary.astro` (`recommendedSlugs` or `stretchSlugs`)<br>4. `src/content/docs/curriculum/electives.md` (table row with Priority) |
| New **troubleshooting page** (`troubleshooting/<slug>.md`) | 1. `src/components/BenchLinks.astro` (`symptoms` entry `['Title', '<slug>']`)<br>2. `astro.config.mjs` (sidebar `'troubleshooting/<slug>'`) |
| New **reference page** (`toolchains/<slug>.md\|mdx`) | 1. `astro.config.mjs` (sidebar `'toolchains/<slug>'`) |
| New **team-workflow page** (`team-workflow/<slug>.md`) | 1. `astro.config.mjs` (sidebar `'team-workflow/<slug>'`) |
| Featured **quick search link** | `src/components/WikiSearch.astro` (`groups` array, verify `href` has trailing `/`) |
