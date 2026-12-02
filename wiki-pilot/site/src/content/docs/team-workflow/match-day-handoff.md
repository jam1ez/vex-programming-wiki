---
title: Match-Day Handoff
description: Prepare a reproducible build, port map, routine guide, and rollback plan any teammate can run on the robot.
---

A handoff succeeds when a teammate can flash the code, select the right autonomous, and recover from a fault **without** you standing next to them.

## Handoff checklist

| Area | What to record |
|---|---|
| **Build identity** | Git tag/commit (or dated archive), toolchain + library versions, Brain slot (`Slot 1`), and VEXos version |
| **Port & hardware map** | Every motor port, reversal, cartridge, external gear ratio, wheel size, and sensor port |
| **Routine selection** | How to pick Red / Blue / Skills on the Brain screen and exact starting pose/jig alignment |
| **Bench safety & stop** | Neutral brake modes (`coast`/`hold`), known fragile limits, and how to disable |
| **Rollback path** | Exact `git checkout <tag>` or `git revert <sha>` command and smoke test after restore |

## 3-minute handoff drill

1. Hand the laptop and competition switch to a teammate.
2. Have them build locally, flash **Slot 1**, cycle the Brain selector, and run one full Autonomous → Disabled → Driver cycle on a stand.
3. Have them look up one fault in [Bench Troubleshooting](/troubleshooting/) using your port map.

Next: [Team Code Handoff](/lessons/team-code-handoff/) and [Competition Day Checklist](/team-workflow/competition-day-checklist/).
