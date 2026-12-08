---
title: LemLib Autonomous Code Patterns and Library Usage
description: Master LemLib v0.5.6 field coordinates, motion API selection, async defaults, waitUntil triggers, reverse drives, and safe motion aborts.
lesson:
  stage: Elective · LemLib & PROS · Intermediate
  minutes: 40
  toolchain: PROS 4 · LemLib v0.5.6
  hardware: Robot check · offline practice
---

**Hardware** — Odometry-verified PROS 4 + LemLib v0.5.6 robot, competition switch, and marked field tiles.

## Goal

Write clear, bug-free LemLib v0.5.6 autonomous routines by following the field coordinate frame (`-72..+72 in`, `0°` = `+Y`, clockwise `+θ`), picking the right motion function for each segment, and coordinating `async = true` motions with `waitUntil()` and `waitUntilDone()`.

## Prerequisites

Complete [PROS Motion Workshop](/lessons/pros-motion-workshop/) and [Odometry and Path Following](/lessons/odometry-and-path-following/).

## Safety and setup

- Set `chassis.setBrakeMode(pros::E_MOTOR_BRAKE_BRAKE)` at the start of `autonomous()` so the chassis holds position between segments.
- Always call `chassis.setPose(startX, startY, startTheta)` matching your physical tape jig before issuing any motion.
- Keep initial `maxSpeed` capped (`50–70`) and test every motion segment individually before chaining.

## Worked example

### Transferable concept

Most LemLib autonomous bugs come from two misunderstandings: **coordinate frame signs** and **LemLib's `async = true` default**.

![LemLib v0.5.6 field coordinate system (-72 to +72 inches, 0 degrees north, clockwise positive) paired with motion selection and async waitUntil conventions.](/figures/lemlib-auton-coordinate-conventions.svg)

| LemLib v0.5.6 convention | Exact rule | Common mistake if ignored |
|---|---|---|
| **Coordinate origin `(0, 0)`** | Standard team convention: center of the 144″ × 144″ field (`±72 in` perimeter walls; LemLib itself accepts any origin set via `setPose`) | Passing centimeters or tile counts instead of inches |
| **Heading `theta`** | `0°` points along `+Y`, increases **clockwise** (`+90°` = `+X`) | Assuming math polar angles (counter-clockwise from `+X`) |
| **Default `async = true`** | Every motion call returns **immediately** and runs in a background task | Clamp fires at `t = 0` because `waitUntilDone()` was omitted |
| **Reverse motion** | Pass `{.forwards = false}` in `MoveToPointParams` / `MoveToPoseParams` | Passing negative distance (LemLib takes absolute coordinates `(x, y)`) |
| **Timeouts** | Every motion takes `timeout` in `ms` (`1000–3000`) | Setting `timeout = 10000` stalls the whole 15 s match if bumped |

### Toolchain-specific example

Use designated initializers (`.forwards = false`, `.maxSpeed = 80`) so every parameter is self-documenting during pit reviews:

```cpp title="PROS 4 + LemLib v0.5.6 · idiomatic autonomous routine with async triggers (illustrative)"
#include "main.h"
#include "robot.hpp"
#include "subsystems/intake.hpp"

void redLeftAuton() {
  chassis.setBrakeMode(pros::E_MOTOR_BRAKE_BRAKE);
  chassis.setPose(-48.0f, 24.0f, 270.0f); // Facing -X (270°) so backing up moves toward +X (-24, 24)

  // 1. Back into mobile goal (must waitUntilDone() before clamping!)
  chassis.moveToPoint(-24.0f, 24.0f, 1400, {.forwards = false, .maxSpeed = 70});
  chassis.waitUntilDone();
  clampPiston.set_value(true);
  pros::delay(120);

  // 2. Turn to face ring cluster and start intake mid-drive via waitUntil()
  chassis.turnToPoint(-24.0f, 48.0f, 900, {.maxSpeed = 75});
  chassis.waitUntilDone();

  chassis.moveToPoint(-24.0f, 48.0f, 1500, {.maxSpeed = 80});
  chassis.waitUntil(6.0f); // Start intake after traveling 6 inches
  setIntakeCmd(127);
  chassis.waitUntilDone();

  // 3. Swing around corner toward ladder touch
  chassis.swingToHeading(180.0f, lemlib::DriveSide::LEFT, 1000, {.maxSpeed = 75});
  chassis.waitUntilDone();
  setIntakeCmd(0);
}
```

<details>
<summary>Show paste-ready safe abort &amp; Red/Blue mirroring helper for <code>src/autons.cpp</code></summary>

```cpp title="PROS 4 + LemLib v0.5.6 · mirrored pose helper and safe abort guard (illustrative)"
// Mirror across the X = 0 centerline when switching Red <-> Blue
// Check this season's field symmetry first: some games are 180° rotationally symmetric instead of mirrored across X = 0.
void setMirroredPose(float x, float y, float theta, bool mirrorX) {
  chassis.setPose(mirrorX ? -x : x, y, mirrorX ? -theta : theta);
}

void moveMirroredPoint(float x, float y, int timeoutMs,
                       lemlib::MoveToPointParams params, bool mirrorX) {
  chassis.moveToPoint(mirrorX ? -x : x, y, timeoutMs, params);
}

// Abort remaining autonomous steps if a critical drive timed out far from target
bool arrivedWithin(float targetX, float targetY, float tolIn) {
  const auto p = chassis.getPose();
  const float dx = targetX - p.x;
  const float dy = targetY - p.y;
  return (dx * dx + dy * dy) <= (tolIn * tolIn);
}
```

</details>

## Practice task

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Write the exact `setPose(x, y, theta)` for a robot placed 24″ left of center, 48″ below center, facing `+X` (`right`). | `chassis.setPose(-24.0f, -48.0f, 90.0f);` |
| Match | Add a `waitUntil(12.0f)` mid-drive intake trigger followed by `waitUntilDone()` before firing a pneumatic clamp, and test on marked tiles. | Intake starts mid-drive; clamp fires only after the chassis stops. |
| Challenge | Add an `arrivedWithin(x, y, 4.0f)` check after a critical move so if the robot is blocked and hits timeout, it skips clamping and calls `chassis.cancelAllMotions()`. | Blocking the robot safely aborts the follow-up mechanism step. |

<details>
<summary>Check your work: what happens if you forget <code>chassis.waitUntilDone()</code> between <code>moveToPoint()</code> and <code>clampPiston.set_value(true)</code>?</summary>

Because `moveToPoint()` defaults to `async = true`, it starts the background motion and returns in microseconds—causing `clampPiston.set_value(true)` to fire immediately at the starting tile instead of at the goal.

</details>

<details>
<summary>Common mistake: using <code>moveToPose()</code> everywhere instead of <code>moveToPoint()</code></summary>

- **Symptom:** The robot makes awkward wide S-curves on simple straight pickups.
- **Fix:** Use `moveToPoint()` whenever final arrival angle does not matter (fast and direct), and reserve `moveToPose()` (Boomerang) for goals/stakes where exact approach angle is required.

</details>

## Completion check

1. Explain LemLib's `(x, y, theta)` sign conventions and when to choose `moveToPoint`, `moveToPose`, `turnToHeading`, and `swingToHeading`.
2. Demonstrate an autonomous sequence using at least one `waitUntil()` mid-move trigger and one `waitUntilDone()` synchronized mechanism action.
3. Mark this lesson passed and continue to [LemLib Project Structure and Library Conventions](/lessons/lemlib-project-conventions/).

## Robot-free option

Trace a 4-line LemLib routine starting at `(-48, -24, 0)` -> `moveToPoint(-48, 0, 1400)` -> `turnToHeading(90, 900)` -> `moveToPose(-24, 0, 90, 1500, {.forwards = false})`. Sketch the field path, mark where `waitUntilDone()` is required, and compute the mirrored Blue coordinates across `X = 0`.

## Sources and version notes

Reference baseline: PROS 4 + LemLib v0.5.6. See [LemLib Reference](/toolchains/lemlib/), [Motion Chaining & Boomerang Control](/lessons/motion-chaining-and-boomerang/), and [LemLib Chassis API](https://lemlib.readthedocs.io/en/v0.5.6/api/chassis.html).
