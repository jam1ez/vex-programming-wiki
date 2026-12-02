---
title: Read and Modify a Team Project
description: Navigate a multi-file C++ or PROS codebase, trace one behavior end-to-end, and inspect your diff before testing.
lesson:
  stage: Entry D · Team code
  minutes: 35
  toolchain: PROS 4 or VEXcode V5 C++
  hardware: Robot check · offline practice
---

**Hardware** — Computer with the team's project repository and toolchain, plus a practice robot on an approved test slot for the final supervised run.

## Goal

Trace a controller input or autonomous step from the match entry point down to the motor command, make one small bounded edit in a practice copy, and verify the diff before running.

## Prerequisites

Complete [Diagnose Robot Configuration](/lessons/diagnose-robot-configuration/) or know how to identify the active framework and build a local copy of the team project.

## Safety and setup

Never edit `main` directly before practice. Create a short-lived local branch (for example `git switch -c practice/intake-speed-check`) or duplicate the project folder, and deploy to a mentor-approved test slot on the Brain. Keep wheels clear on the stand when testing any driver-control edit.

## Worked example

### Transferable concept

Competition projects split responsibilities across files so multiple programmers do not collide on one giant `main.cpp`. Before changing anything, trace the **call graph** for the subsystem you want to touch:

```text title="Typical multi-file call chain"
src/main.cpp (opcontrol / autonomous)
  → calls updateIntake() in src/subsystems/intake.cpp
    → checks shared globals declared in include/robot.hpp
      → commands intakeMotor.move(...)
```

Rule of **single ownership**: verify with search (`rg` or IDE Find in Files) that no other function or background `pros::Task` commands the same motor during that mode.

### Toolchain-specific example

In a standard **PROS 4** project layout:
- `project.pros` — pins the PROS kernel and installed templates (such as `LemLib` or `EZ-Template`).
- `include/main.h` and `include/subsystems/*.hpp` — function prototypes and `extern` device declarations.
- `src/main.cpp` — `initialize()`, `disabled()`, `competition_initialize()`, `autonomous()`, `opcontrol()`.
- `src/subsystems/*.cpp` — device definitions and subsystem helpers (`drive`, `intake`, `lift`).

Suppose `src/subsystems/intake.cpp` runs the intake at full `127` command scale (`12,000 mV`) when `R1` is held, and you want to add a slower `-80` outtake option on `L1`:

```cpp title="PROS 4 · traced subsystem helper before vs after"
// include/subsystems/intake.hpp
#pragma once
void updateIntake(bool inPressed, bool outPressed);

// src/subsystems/intake.cpp
#include "main.h"
#include "subsystems/intake.hpp"

void updateIntake(bool inPressed, bool outPressed) {
  if (inPressed && !outPressed) {
    intakeMotor.move(127);
  } else if (outPressed && !inPressed) {
    intakeMotor.move(-80);   // Bounded reverse speed to clear jams cleanly
  } else {
    intakeMotor.brake();
  }
}
```

After compiling (`pros make` or VEXcode Build), run `git status --short` and `git diff` to confirm only the intended lines changed before uploading to the robot.

## Practice task

1. Open the team project and inspect `project.pros` (or VEXcode project settings) to record the exact toolchain and library versions.
2. Pick one button mapping or autonomous move and list every file it passes through from entry point to motor command. Search the codebase to confirm no second task commands that motor.
3. Make one small, reversible behavior change on a practice branch/copy (such as adjusting a deadband or mechanism speed), compile cleanly, and review `git diff`.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Record the toolchain and library versions from `project.pros` or the project settings. | Versions are written in your bench notes and match the installed tools. |
| Match | Trace one button or autonomous move from entry point to motor command. | You list every file it passes through and confirm no second task commands that motor. |
| Challenge | Make one small, reversible change on a practice copy and review the diff. | The project builds cleanly and the diff contains only your intended change. |

## Completion check

- Show the clean build, the `git diff` of your single scoped edit, and confirm no unrelated files were touched.
- Demonstrate the intended behavior change on the practice robot while showing all other modes and buttons remain unchanged.
- Mark this lesson passed in [How to Use Checkpoints](/start-here/how-to-use-checkpoints/) and continue to [Pointers, References, and Subsystem Classes for VEX](/lessons/cpp-classes-and-pointers-for-vex/).

## Robot-free option

Inspect `git diff` on a sample two-line change in `src/subsystems/intake.cpp` and write a 3-sentence review note stating: (1) what input triggers the change, (2) which single motor it owns, and (3) what happens when both `R1` and `L1` are released.

## Sources and version notes

Reference baseline: PROS 4 CLI and project structure. [PROS 4 Project Structure](https://pros.cs.purdue.edu/v5/pros-4/getting-started/new-project.html) · [PROS 4 CLI](https://pros.cs.purdue.edu/v5/pros-4/cli.html)
