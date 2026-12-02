# VEX Programming Wiki pilot

Local planning for a student-facing VEX V5 programming wiki. [VEX Programming Wiki source brief](../VEX_Programming_Wiki_Prompt.md)

## Phase 1 · Curriculum and placement

- [Audit and assumptions](planning/audit-and-assumptions.md)
- [Curriculum map](planning/curriculum-map.md)
- [Placement quiz specification](planning/placement-quiz.md)

## Phase 2 · Navigation, lessons and pilot

- [Starlight site map](planning/site-map.md)
- [Reusable lesson template](planning/lesson-template.md)
- [Anonymous pilot and contribution plan](planning/pilot-and-contribution-plan.md)
- [First Blocks Program](lessons/first-blocks-program.md)
- [CCC-to-VEX Competition Template](lessons/ccc-to-vex-template.md)
- [PID Tuning Lab](lessons/pid-tuning-lab.md)

## Phase 3 · Local preview

From `wiki-pilot/site/`, use Node.js 22.23.4 or newer and run:

```sh
npm ci --no-audit --no-fund
npm run build
npm run preview -- --port 4321
```

Open [the local wiki](http://127.0.0.1:4321/). For live reload while editing, run `npm run dev` instead. Both servers bind to loopback. Search is indexed at build time.

All 32 curriculum lessons in `site/src/content/docs/lessons/` include full worked examples, safety steps, practice tasks, completion checks, and robot-free options, alongside expanded `Start Here` (including glossary and coding good practices), `Troubleshoot` (9 symptoms), `Reference` (8 guides), and `Team Workflow` (5 guides) sections. The three files under `wiki-pilot/lessons/` are the original Phase 2 sample drafts. See the [design and curriculum research](planning/documentation-and-curriculum-research.md) for the redesign rationale. When changing the placement questions or curriculum routes, check the [placement quiz specification](planning/placement-quiz.md) and the browser data and rules in `site/src/quiz/`.

Quiz answers and checkpoint marks are kept in page memory and clear on reload or close. The quiz sends no submissions. Starlight uses browser storage for its own theme and sidebar preferences.

The homepage uses HTML and CSS. Technical diagrams under `site/public/figures/` include hand-authored SVG diagrams (`competition-mode-flow.svg`, `arcade-tank-mixing.svg`, `heading-wrap-model.svg`, `pid-control-loop.svg`), MIT-licensed upstream figures from LemLib v0.5.6 (`lemlib-v0.5.6-LICENSE.txt`), and CC BY-SA 2.0 diagrams from the Purdue SIGBots BLRS-Wiki (`blrs-wiki-CC-BY-SA-2.0.txt`).
