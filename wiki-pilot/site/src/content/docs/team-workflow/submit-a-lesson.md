---
title: Submit a Lesson
description: Authoring checklist and review rules for adding or updating wiki lessons and starter examples.
---

Future student leads should update lessons through reviewed local diffs so safety notes, version pins, and hardware maps never drift behind the robot.

## Lesson authoring checklist

1. **Required template sections** include lesson metadata, hardware, goal, prerequisites, safety and setup, a worked example, practice with observable results, and source/version notes. Add the lesson to the appropriate track in the quiz catalog so the sidebar and lesson navigation agree.
2. **Version labels:** State the exact toolchain and library versions (`VEXcode V5 4.6`, `PROS 4`, `LemLib v0.5.6`, `EZ-Template v3.2.2`) and separate transferable ideas from library-specific calls.
3. **Robot configuration & safety:** Document Smart Ports, reversal, cartridges, gearing, wheel size, and how to stop/disable safely.
4. **Evidence & rollback:** Attach a test record (local build result, offline trace, or robot trial data) and keep the previous known-good revision ready to restore.
5. **Peer review:** Have another student lead or mentor review the diff and walk through the lesson before adopting it.

## Design & accessibility gate

1. Run `npm run check` from `wiki-pilot/site/` and confirm zero HTML, broken link, heading-skip, emoji, catalog, or CSS guardrail errors.
2. Run `node scripts/check-site.mjs --browser` against the local preview at `http://127.0.0.1:4321/` to verify Light/Dark contrast, `320px` reflow, `200%` text zoom, and quiz isolation.
3. Keep prose concise: prefer numbered steps, short bullets, and tables over long blocks of text.

See [Match-Day Handoff](/team-workflow/match-day-handoff/) when updating starter robot code.
