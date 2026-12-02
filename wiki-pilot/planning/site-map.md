# GitBook-style navigation for Astro Starlight

Use a task-oriented sidebar, short pages with headings, and clear prerequisite and next-lesson links. The home page sends students to placement, the curriculum, the lesson library, and symptom guides. The lesson library lists all lesson IDs by their entry path or shared stage. Built-in search indexes the static wiki content for the local preview. [Starlight sidebar navigation](https://starlight.astro.build/guides/sidebar/) · [Starlight Pagefind configuration](https://starlight.astro.build/reference/configuration/#pagefind)

## Sidebar in display order

| Group | Link or subgroup | Local route and content |
|---|---|---|
| Start Here | Home | `/` · What students can learn and where to start. |
| Start Here | Placement Quiz | `/start-here/placement-quiz/` · MDX page mounting the browser-only quiz from the [Phase 1 spec](placement-quiz.md). |
| Start Here | How to Use Checkpoints | `/start-here/how-to-use-checkpoints/` · How to demonstrate a lesson and mark it passed for the current session. |
| Curriculum | Entry Paths | `/curriculum/entry-paths/` · Four entry routes in A–D order, with links to lessons and entry evidence. |
| Curriculum | Shared Stages | `/curriculum/shared-stages/` · Six stages in order, culminating in competition readiness. |
| Curriculum | Electives | `/curriculum/electives/` · Electives and their prerequisites. |
| Lessons | Lesson Library | `/lessons/` · Grouped lesson titles and checkpoint links, including the three complete samples. |
| Lessons | Pilot Samples | `/lessons/first-blocks-program/`, `/lessons/ccc-to-vex-template/`, `/lessons/pid-tuning-lab/` in that order. |
| Toolchains | VEXcode, PROS, LemLib, EZ-Template | `/toolchains/vexcode/`, `/toolchains/pros/`, `/toolchains/lemlib/`, `/toolchains/ez-template/` · Versioned setup notes and API boundaries, grouped by toolchain. |
| Troubleshooting | One Side Drives Backward | `/troubleshooting/one-side-backwards/` · Safe checks for ports, drivetrain sides, and reversal. |
| Troubleshooting | Turns Overshoot | `/troubleshooting/turn-overshoots/` · Check sensor sign, repeatability, and the turn log before adjusting gains. |
| Team Workflow | Submit a Lesson | `/team-workflow/submit-a-lesson/` · Template, review criteria, and change record. |
| Team Workflow | Match-Day Handoff | `/team-workflow/match-day-handoff/` · Configuration, local build and testing evidence, and rollback. |

## Lesson destinations

The destination for every lesson ID in the [curriculum map](curriculum-map.md) and [placement spec](placement-quiz.md) is `/lessons/<lesson-id>/`. A lesson shared across paths uses one destination. In the initial site, include each of the three complete samples; for any remaining recommendation, provide a clearly labeled checkpoint page with its goal, prerequisites, and observable checkpoint or practice summary from the curriculum. A checkpoint page identifies which full lesson is still planned. This gives a student a destination for every possible recommendation.

| Shelf | Lesson IDs in curriculum order |
|---|---|
| A · New to programming and VEX | `first-blocks-program`, `sequence-blocks-actions`, `blocks-loops-and-sensors`, `blocks-to-cpp-translation` |
| B · Coding or CCC, new to VEX | `vex-toolchain-and-deploy`, `configure-vex-hardware`, `controller-and-sensor-inputs`, `ccc-to-vex-template` |
| C · VEX Blocks, new to C++ | `blocks-to-cpp-translation`, `port-controller-and-mechanisms`, `cpp-functions-and-build-errors`, `port-blocks-autonomous` |
| D · VEX C++ or PROS | `diagnose-robot-configuration`, `read-and-modify-team-project`, `verify-competition-modes`, `diagnose-motion-from-logs` |
| Shared stages | `driver-and-mechanism-control`, `first-match-autonomous`, `sensor-feedback`, `pid-tuning-lab`, `match-ready-routine`, `team-code-handoff` |

The [First Blocks Program](../lessons/first-blocks-program.md), [CCC-to-VEX Competition Template](../lessons/ccc-to-vex-template.md), and [PID Tuning Lab](../lessons/pid-tuning-lab.md) are the sample Markdown sources. Copy them into the Starlight lesson collection during Phase 3.

## Starlight implementation notes

- Put Markdown and MDX in `site/src/content/docs/`. Use `index.md` for `/` and `lessons/index.md` for `/lessons/`. Use the stable lesson filename as the slug. Set the page `title` and `description` in frontmatter. [Starlight authoring guide](https://starlight.astro.build/guides/authoring-content/)
- Configure the sidebar explicitly in `astro.config.mjs` with internal slugs. Keep the complete lesson list on the library and curriculum pages. [Starlight sidebar navigation](https://starlight.astro.build/guides/sidebar/)
- Keep lessons as Markdown. Use a small client-side component on the MDX quiz page. Search can fetch local index files. Quiz answers, results, and checkpoint marks stay in page memory.
