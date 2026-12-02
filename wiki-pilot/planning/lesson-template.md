# Reusable lesson template

Write the source in `wiki-pilot/lessons/<lesson-id>.md` with the ID from the curriculum map. In the site collection it becomes `site/src/content/docs/lessons/<lesson-id>.md`.

```markdown
---
title: Lesson title
description: One sentence explaining the skill students will practice.
---

**Toolchain** — Product, platform, language, and exact tested version or version status. Name library versions when used.
**Hardware** — Brain, Controller, device names, ports, motor cartridges, gearing, and sensor units as applicable.
**Estimated time** — XX minutes, including practice and checkpoint.
**Robot-free** — Yes, partly, or no. State whether an offline activity qualifies for the lesson checkpoint.

## Goal

Describe one skill that the student will demonstrate.

## Prerequisites

Name required skills or lesson checkpoints.

## Safety and setup

Name the test area, how to disable, robot support and clearance, configuration, and preflight checks.

## Worked example

### Transferable concept

Explain the idea and give an expected result.

### Toolchain-specific example

Show the exact blocks or code and where it goes. Label pseudocode and untested snippets. Describe what to check if the result differs.

## Practice task

Specify a required change or investigation, a stretch task, and evidence to keep at the bench.

## Completion check

List observable criteria and a retry hint. State the next lesson or curriculum step. After meeting the criteria, a student can mark this lesson's checkpoint passed in the current quiz session.

## Robot-free option

Give a concrete offline task. Identify any remaining demonstration that requires a robot.

## Sources and version notes

Link primary references and record the hardware, toolchain, and version used for each test, or mark verification pending.
```

## Author review checklist

- Check that all required lesson fields and the robot-free statement are present.
- Match the example's ports, directions, cartridges, gear settings, and sensor units to the declared hardware.
- Check that the robot stop behavior and retry steps make sense.
- Confirm that the evidence supports the stated test status and toolchain version.
- Link the page from the lesson library and relevant path. Have another student lead or mentor review the change before use. [Pilot and contribution plan](pilot-and-contribution-plan.md)
