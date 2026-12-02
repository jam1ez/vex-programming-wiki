---
title: Port Blocks Autonomous
description: Move a working Blocks autonomous routine into the C++ Competition Template while preserving units, blocking, and mode safety.
lesson:
  stage: Entry C · Blocks to C++
  minutes: 35
  toolchain: VEXcode V5 C++
  hardware: Robot check · offline practice
---

**Hardware** — V5 Brain, charged battery, linked V5 Controller (`Controller1`), practice field control or competition switch, and a two-motor drivetrain (`LeftDrive` on port 1, `RightDrive` on port 2) with tape marking the starting pose.

## Goal

Port a tested Blocks autonomous sequence into the `autonomous()` callback of a C++ Competition Template project and confirm that both Autonomous and Driver Control match the original behavior.

## Prerequisites

Complete [Extract C++ Functions and Fix Build Errors](/lessons/cpp-functions-and-build-errors/) and bring a working Blocks autonomous routine whose starting pose and scoring steps are recorded.

## Safety and setup

Start in a fresh VEXcode V5 C++ **Competition Template** copy on a mentor-approved Brain slot. Re-verify motor ports, cartridges, wheel diameter, and motor reversal in **Devices** before running anything on the floor. Test the first autonomous step on a support stand with wheels clear and a partner holding the competition switch ready to disable.

## Worked example

### Transferable concept

A straight port fails most often for three invisible reasons:
1. **Unit mismatch:** VEXcode Blocks often defaults to `inches` or `mm` and `seconds`, whereas C++ calls may take `degrees`, `turns`, `msec`, or `percent`.
2. **Blocking vs non-blocking (`waitForCompletion`):** In Blocks, `drive forward for 24 inches` waits until done by default unless the arrow is expanded to `and don't wait`. In C++, `spinFor(..., true)` blocks; passing `false` returns immediately and lets the next command overwrite it.
3. **Timeout guard:** Always set a motor timeout (`setTimeout`) or loop deadline so a stalled robot cannot hang `autonomous()` forever.

| Blocks instruction | C++ equivalent | Key parameter to check |
|---|---|---|
| `set drive velocity to 30 %` | `Drivetrain.setDriveVelocity(30, percent);` | Velocity unit (`percent` vs `rpm`) |
| `drive forward for 12 inches` | `Drivetrain.driveFor(forward, 12, inches);` | Blocking (`waitForCompletion = true` default) |
| `turn right for 90 degrees` | `Drivetrain.turnFor(right, 90, degrees);` | Track width / wheel size match physical build |
| `wait 0.25 seconds` | `wait(250, msec);` | Seconds vs milliseconds (`0.25 s == 250 ms`) |

### Toolchain-specific example

Place the ported routine inside `autonomous()` and keep `usercontrol()` in the same Competition Template project. If you configured individual `LeftDrive` / `RightDrive` motors rather than a VEXcode `Drivetrain` object, use `spinFor` with `waitForCompletion = false` on the first side and `true` on the second so both sides move together:

```cpp title="VEXcode V5 C++ 4.6 · ported autonomous with timeout guard"
#include "vex.h"

using namespace vex;

// Keep the single `competition Competition;` already in your template—do not declare a second one
competition Competition;

void driveDegrees(double motorDeg, double speedPct, int timeoutMs) {
  LeftDrive.setTimeout(timeoutMs, msec);
  RightDrive.setTimeout(timeoutMs, msec);
  LeftDrive.spinFor(forward, motorDeg, degrees, speedPct, velocityUnits::pct, false);
  RightDrive.spinFor(forward, motorDeg, degrees, speedPct, velocityUnits::pct, true);
  LeftDrive.stop(brake);
  RightDrive.stop(brake);
}

void autonomous() {
  if (!Competition.isEnabled() || !Competition.isAutonomous()) return;

  // Step 1: equivalent to Blocks "drive forward 1 rotation at 25%"
  driveDegrees(360.0, 25.0, 2000);
  wait(200, msec);

  // Step 2: equivalent to Blocks "turn right" (left +, right -)
  LeftDrive.setTimeout(1500, msec);
  RightDrive.setTimeout(1500, msec);
  LeftDrive.spinFor(forward, 180.0, degrees, 20.0, velocityUnits::pct, false);
  RightDrive.spinFor(reverse, 180.0, degrees, 20.0, velocityUnits::pct, true);
}
```

Notice how setting `waitForCompletion = false` on `LeftDrive` and `true` on `RightDrive` lets both sides turn simultaneously, then blocks until the right side finishes or hits its `1500 msec` timeout.

## Practice task

1. Write down every step of your Blocks autonomous in a table with **Action**, **Units**, and **Wait/Timeout**.
2. Port one move at a time into `autonomous()` and test each step from the exact same tape mark as the Blocks version.
3. Combine all steps, verify with the competition switch that `autonomous()` runs only in Autonomous and `usercontrol()` works cleanly right after, and compare the final resting position to the original Blocks run.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | List every Blocks autonomous step in a table with action, units, and wait or timeout. | Every step has units and a bounded wait. |
| Match | Port one move at a time into `autonomous()` and test each from the same tape mark. | Each ported move ends within tolerance of the Blocks version. |
| Challenge | Run the combined routine on the competition switch, then switch to Driver Control. | `autonomous()` runs only in Autonomous, and the end pose matches the Blocks run. |

## Completion check

- Demonstrate both Autonomous and Driver Control from the same C++ project, plus immediate stop on Disable.
- Show the ported routine finishing from the marked start pose with equivalent behavior to the Blocks original.
- Mark this lesson passed in [How to Use Checkpoints](/start-here/how-to-use-checkpoints/). You are ready to enter the shared curriculum at [Driver and Mechanism Control](/lessons/driver-and-mechanism-control/).

## Robot-free option

Convert this 3-step Blocks stack into C++ calls with explicit units and timeouts: `set drive velocity 20%` → `drive forward 18 inches` → `wait 0.4 seconds` → `spin Intake reverse at 50% for 0.5 seconds`. Check every unit (`0.4 s -> 400 msec`) before touching the robot.

## Sources and version notes

Reference baseline is VEXcode V5 4.6 C++ Competition Template. [VEXcode Competition API](https://api.vex.com/v5/home/cpp/Competition.html) · [VEX Motor spinFor API](https://api.vex.com/v5/home/cpp/Motors_and_MotorControllers/motor_and_motor_group.html)
