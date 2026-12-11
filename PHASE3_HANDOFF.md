# VEX Programming Wiki Phase 3 handoff

Continue on `codex/beginner-progression` in `/Users/jamie/Projects/VEX-Programming-Wiki`. Read `AGENTS.md` and the wiki editing skill first. Check the branch and working tree before changing anything. The site source and lesson figures are under `wiki-pilot/site/`. Keep the site Markdown-first and local-only at runtime. Adjust a lesson estimate only when it is unrealistic. Leave the root source brief intact.

The placement quiz assigns an entry route and starting lesson. Later lessons remain readable as previews. The current lesson can be marked complete from its own page, which advances the route in local browser storage. Completion records learner progress. The browser can import existing `VEXWIKI1-` codes. `src/quiz/catalog.json` supplies the route and elective sequences for the sidebar and lesson links. Preserve the required-to-core transitions and optional reading links.

## Captures inspected

All nine originals are on the Desktop from December 10, 2026. The time below identifies each file.

| Capture time (PM) | What it shows | Use |
|---|---|---|
| 7:49:22 | Finished motor stack with 20% velocity, brake, forward spin, a one-second wait, and stop | First Blocks Program |
| 7:49:28 | Distance-sensor example with a three-pass loop, the 150 mm condition, screen messages, and final output | Loops, Conditions, and Sensors |
| 7:49:31 | Screen practice with clear screen, row 1 and column 1, and a print block | Loops, Conditions, and Sensors |
| 7:49:34 | Isolated `pulse` definition with duration input and explicit motor stop | Optional reading in Sequence |
| 7:49:38 | Connected drive, turn, and mechanism sequence with explicit stops | Sequence |
| 7:50:42 | Editor view with the Logic toolbox, several example stacks, and detached pulse calls | Inspection only |
| 7:51:23 | Full-screen desktop capture with the editor, Drivetrain toolbox, and toolbar | First Blocks Program. Crop to the editor and render the added pointer and numbers in a separate layer. |
| 7:51:43 | Close-up of clear screen snapped under when started | First Blocks Program |
| 7:51:56 | Drivetrain settings drawer with wheel dimensions, ratio, and cartridge choices | Sequence. Values are specific to the example. |

Both sample project files report VEXcode V5 4.68.0. `wiki-pilot/wiki-sequence.v5blocks` contains several start stacks and is for screenshots only. The pulse definition crowds another stack in the workspace and the pulse calls are detached. The isolated definition is readable. **Do not download or run the combined project on a robot.** Rebuild isolated examples in separate practice projects for any later hardware tests.

## Capture checklist for the next pass

Jamie confirmed these nine are the captures available for this pass. Ask for the remaining captures when Jamie is ready. Request tightly framed editor captures from a fresh project, with the exact device names and values readable.

- [x] Real editor with toolbox, workspace, toolbar, and start block. Article discloses the added pointer and numbered annotations.
- [x] Two blocks visibly snapped together.
- [x] Finished first-motor stack, drivetrain settings, drive-turn-mechanism stack, screen basics, sensor loop, and isolated pulse definition.
- [ ] First-motor build stages after adding each block. Capture the connected stack after setting 20% velocity, selecting brake, adding forward spin, and adding the one-second wait. The finished capture already shows the final stop block.
- [ ] Pulse calls under a single start block in a separate project. Keep the definition clear of the call stack and show both durations and the intervening wait. Use this before removing the lesson's “Coming soon” note.
- [ ] If illustrating the motor setup panel directly, capture **Devices** showing Motor1, Port 1, and the matching cartridge. The available settings capture shows the drivetrain instead.
- [ ] If illustrating an end-to-end deployment, capture the practice slot and connected Brain separately from the reference workspace. A separate supervised hardware test is required for a deployment claim.

## Verification to carry forward

The official Marketplace identifier is `VEXRobotics.vexcode`. The installed V5 Empty Template compiled and linked locally into an ARM ELF and a binary using the installed VEX compiler, V5 SDK, and VEXcode linker tools. **TODO: verify** first-install prompts and the Build button on a fresh school computer. No robot was connected, downloaded to, or run for this work.

For subsequent changes, run `npm run check` and `npm run verify:browser` from `wiki-pilot/site/`. Test the four placements, direct previews, sequential unlocks, restored legacy codes, retakes, missing storage, and no JavaScript. Build and test locally with `SITE_BASE=/vex-programming-wiki` to match the Pages workflow. Verify screenshot loading and track links in that build. Keep test claims tied to the exact code and environment checked.

This pass passed `npm run check`, `npm run verify:browser`, and the static plus Chrome checks against the local production preview under `/vex-programming-wiki/`. The checks covered 83 HTML pages, 49 lesson slugs, all four quiz routes, four first unlocks, all nine Next-link sequences, legacy import, restart, reload, blocked storage, no JavaScript, and image loading below the deployment base. Chrome also rendered the annotated editor for visual inspection. The checks used a local build and preview.
