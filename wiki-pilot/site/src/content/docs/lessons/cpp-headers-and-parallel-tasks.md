---
title: Parallel Actions and Multi-File C++
description: Split VEX C++ code across headers and source files, and translate Blocks parallel hat stacks into non-blocking calls and vex::task loops.
lesson:
  stage: Entry C · Blocks to C++
  minutes: 35
  toolchain: VEXcode V5 C++
  hardware: Robot check · offline practice
---

**Hardware** — V5 Brain, supported practice drivetrain, and one unloaded mechanism motor (such as `IntakeMotor` on port 5).

## Goal

Organize helper functions across `.h` / `.cpp` files and run a mechanism concurrently with driving—matching Blocks' `and don't wait` option and multiple `when started` hat stacks—without two loops fighting over the same motor.

## Prerequisites

Complete [Extract C++ Functions and Fix Build Errors](/lessons/cpp-functions-and-build-errors/).

## Safety and setup

- Support the chassis with wheels clear on the stand and keep outputs capped (`20%–30%`).
- Assign **one owner** per motor: if a background `vex::task` owns `LiftMotor`, neither `autonomous()` nor `usercontrol()` should call `LiftMotor.spin()` directly—they only update a shared target variable.
- Always call `vex::task::sleep(20)` (or `vex::wait(20, vex::msec)`) inside every background task loop.

## Worked example

### Transferable concept

In VEXcode Blocks, running an intake while driving takes either expanding a block to **`and don't wait`** or placing a second **`when started`** hat stack. In VEXcode C++, those map directly to two clean tools:

![Timeline comparing non-blocking spinFor flags against a background vex::task loop with 20 ms sleep.](/figures/cpp-parallel-tasks-timeline.svg)

1. **Non-blocking call (`waitForCompletion = false`):** Starts a drive move and immediately runs the next line (for example spinning an intake) before waiting for the move or timeout to finish.
2. **Background task (`vex::task`):** Runs a separate loop every `20 ms` (for example holding a lift at a target angle or watching motor temperatures) while `autonomous()` executes the drive path.

### Toolchain-specific example

Split subsystem helpers into a header (`include/intake.h`) and implementation (`src/intake.cpp`) so `main.cpp` stays short and readable:

```cpp title="VEXcode V5 C++ 4.6 · multi-file header + non-blocking move + vex::task (illustrative)"
// --- include/intake.h ---
#pragma once
void setIntakeState(int speedPct);
int intakeMonitorTask();

// --- src/intake.cpp ---
#include "vex.h"
#include "intake.h"
using namespace vex;

static volatile int gIntakeCmdPct = 0;

void setIntakeState(int speedPct) {
  gIntakeCmdPct = speedPct;
}

int intakeMonitorTask() {
  while (true) {
    if (gIntakeCmdPct == 0) {
      IntakeMotor.stop(coast);
    } else {
      IntakeMotor.spin(forward, gIntakeCmdPct, percent);
    }
    task::sleep(20); // Required yield so main thread & Brain stay responsive
  }
  return 0;
}
```

In `src/main.cpp`, start `vex::task monitor(intakeMonitorTask);` once in `pre_auton()` (or `main()`), then overlap driving and intake in `autonomous()` (and have `usercontrol()` call `setIntakeState(...)` as well rather than `IntakeMotor.spin()`, so `intakeMonitorTask` stays the single owner of `IntakeMotor` in every mode):

```cpp title="VEXcode V5 C++ 4.6 · overlapping drive and intake in autonomous()"
void autonomous() {
  LeftDrive.setTimeout(2000, msec);
  RightDrive.setTimeout(2000, msec);

  setIntakeState(60); // Background task owns IntakeMotor
  LeftDrive.spinFor(forward, 360, degrees, 25, velocityUnits::pct, false);
  RightDrive.spinFor(forward, 360, degrees, 25, velocityUnits::pct, true);
  setIntakeState(0);  // Stop intake cleanly when drive finishes
}
```

## Practice task

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Move one helper function out of `main.cpp` into `include/helpers.h` and `src/helpers.cpp` with `#pragma once`. | Project builds with `0` errors and `0` multiple-definition warnings. |
| Match | Overlap a `360°` capped drive (`waitForCompletion = false` on left, `true` on right) with `IntakeMotor` spinning only while driving. | Both wheels and intake run together and stop cleanly at the end. |
| Challenge | Start a background `vex::task` that monitors `IntakeMotor.temperature(celsius)` every `100 ms` and prints a warning if `>= 55`. | Main autonomous sequence completes with zero lag while telemetry updates. |

<details>
<summary>Check your work: why did <code>LeftDrive.spinFor(..., false)</code> come before <code>RightDrive.spinFor(..., true)</code>?</summary>

If `LeftDrive` used `true`, the program would block until the left side finished spinning **before** starting the right side—making the robot spin in a circle instead of driving straight! Passing `false` on the first side and `true` on the second starts both together and waits for completion.

</details>

<details>
<summary>Common mistake: two tasks calling <code>IntakeMotor.spin()</code> simultaneously</summary>

- **Symptom:** The intake stutters, jerks, or ignores `stop()` commands.
- **Fix:** Only the background task should call `IntakeMotor.spin()` / `stop()`. Other functions only write the requested target (`setIntakeState(...)`).

</details>

## Completion check

1. Show a clean multi-file build (`.h` + `.cpp`) with `#pragma once`.
2. Demonstrate one concurrent drive + mechanism action on the stand with clean neutral stop on completion or disable.
3. Mark this lesson passed and continue to [Port Blocks Autonomous](/lessons/port-blocks-autonomous/).

## Robot-free option

Draw a `0 ms → 2000 ms` timeline showing when `LeftDrive`, `RightDrive`, and `IntakeMotor` start and stop if `LeftDrive` accidentally passes `true` vs `false` to `spinFor`, and write the header/source split for `setIntakeState(int)` locally.

## Sources and version notes

Reference baseline: VEXcode V5 4.6 C++ (`vex::task` and `motor::spinFor`). See [VEXcode Reference](/toolchains/vexcode/) and [Clean Architecture & Multitasking](/lessons/clean-architecture-and-multitasking/).
