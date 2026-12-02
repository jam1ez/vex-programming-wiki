---
title: Team Code Handoff
description: Deliver a reproducible robot build and rehearse restoring the known-good copy.
lesson:
  stage: Shared stage 6
  minutes: 35
  toolchain: Git and the team’s pinned toolchain
  hardware: Robot check · offline practice
---

**Hardware** — Team practice robot, the configured building computer, practice field control, and a known-good project copy.

## Goal

Give a teammate enough information to build, deploy, and diagnose the project. Demonstrate a safe rollback.

## Prerequisites

A [Match-Ready Routine](/lessons/match-ready-routine/), a recorded robot configuration, and a known-good revision or dated archive.

## Safety and setup

Leave the competition build and slot available until the new practice copy is verified. Run on a practice copy, keep the drive disabled before deployment, and agree how to restore the known-good version.

## Worked example

Build a handoff with the following fields. Use actual project values rather than example pins.

| Field | Record |
|---|---|
| Build identity | Revision or dated archive, toolchain, library and firmware versions |
| Hardware | Ports, cartridges, reversal, gearing, units and sensor orientation |
| Validation | Build result, robot, trial conditions, results and known failure |
| Match setup | Mode and routine selection, matching side, expected start pose |
| Rollback | The known-good revision or archive and post-restore smoke test |

### Rehearsed Git inspection and rollback

Before testing a change on the robot, verify the working tree and tag the last verified baseline. If a practice edit causes regressions, revert cleanly instead of editing blind at the field:

```sh title="Git verification and safe rollback workflow"
# 1. Confirm you are starting from a clean, tagged baseline
git status --short
git log -1 --oneline
git tag known-good-practice

# 2. After testing a change on a practice branch, inspect exact line diffs
git diff

# 3. If an uncommitted local edit fails verification, discard uncommitted edits (data loss — double-check git diff first):
git restore .
# Or inspect/rebuild the exact tagged baseline:
git switch --detach known-good-practice
# Or revert a committed change without rewriting shared history:
git revert HEAD --no-edit
```

For a non-Git starter (such as VEXcode Blocks), keep the reviewed copy beside a dated baseline archive (`bot-2026-11-26-baseline.v5blocks`) and never overwrite the match slot until the practice slot passes smoke checks.

<details>
<summary>Check your prediction: why prefer git revert HEAD over manually deleting lines during a tournament?</summary>

Manual edits during pit pressure often leave mismatched signs or missing braces, whereas `git revert` (or reloading the dated baseline file) returns every constant and port mapping to the exact verified state in one step.

</details>

## Practice task

Write a change note for one real fix. Have a teammate build the project, identify the correct program slot and mode, and diagnose a common issue from the instructions. Rehearse restoring the known-good project and repeat the minimal robot check.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Write a change note for one real fix: what changed, why, how it was tested, and how to roll back. | A teammate can explain the change from the note alone. |
| Match | Have a teammate build, deploy, and pick the right slot and mode using only your instructions. | They succeed without asking you any questions. |
| Challenge | Rehearse restoring the known-good project, then repeat the minimal robot check. | Rollback and the check finish within your agreed pit time. |

## Completion check

A teammate independently deploys the intended build and selects the correct routine. Show the restored baseline and its verified behavior. Record which SDK and robot checks were actually performed.

## Robot-free option

Review the diff, reproduce the build locally, and role-play the rollback. The final deployment demonstration uses the team robot.

## Sources and version notes

Adapt the [Match-Day Handoff](/team-workflow/match-day-handoff/) checklist to the actual project. Record the team's toolchain version and all test evidence in the handoff itself.
