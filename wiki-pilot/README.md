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

The site contains 49 lessons under `site/src/content/docs/lessons/`, with worked examples, safety guidance, and practice. Required paths and optional tracks use the sequence in `site/src/quiz/catalog.json`.

Quiz answers, placement, and lesson progress are saved in this browser. Only the current lesson can be marked complete. VEXWIKI1 progress codes can be exported or restored from the quiz page.

The homepage uses HTML and CSS. Technical diagrams under `site/public/figures/` include hand-authored SVG diagrams (`competition-mode-flow.svg`, `arcade-tank-mixing.svg`, `heading-wrap-model.svg`, `pid-control-loop.svg`), MIT-licensed upstream figures from LemLib v0.5.6 (`lemlib-v0.5.6-LICENSE.txt`), and CC BY-SA 2.0 diagrams from the Purdue SIGBots BLRS-Wiki (`blrs-wiki-CC-BY-SA-2.0.txt`).
