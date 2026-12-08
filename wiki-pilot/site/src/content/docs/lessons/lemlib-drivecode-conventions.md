---
title: LemLib Drive Code and Driver Control Conventions
description: Build responsive, maintainable PROS 4 driver control using LemLib v0.5.6 ExpoDriveCurve, arcade/curvature mixing, brake policies, and clean subsystem helpers.
lesson:
  stage: Elective · LemLib & PROS · Intermediate
  minutes: 35
  toolchain: PROS 4 · LemLib v0.5.6
  hardware: Robot check · offline practice
---

**Hardware** — Configured PROS 4 + LemLib v0.5.6 drivetrain, V5 Controller (`master`), and at least one mechanism (intake, lift, or pneumatic clamp). Prop the chassis with wheels clear for the initial check.

## Goal

Structure a clean, competition-ready `opcontrol()` loop in LemLib v0.5.6 using tuned `ExpoDriveCurve` settings, `chassis.arcade()` or `chassis.curvature()`, `MOTOR_BRAKE_COAST`, and single-owner subsystem helpers.

## Prerequisites

Complete [Driver and Mechanism Control](/lessons/driver-and-mechanism-control/) and [PROS Motion Workshop](/lessons/pros-motion-workshop/). Keep the [LemLib Reference](/toolchains/lemlib/) open for constructor signatures.

## Safety and setup

- Start on blocks with wheels clear and confirm `chassis.setBrakeMode(pros::E_MOTOR_BRAKE_COAST)` is active in `opcontrol()`.
- Ensure any background autonomous motion is canceled (`chassis.cancelAllMotions()`) when entering driver control during practice tests.
- Keep `pros::delay(10)` (or `20`) at the bottom of `opcontrol()` so LemLib's background odometry task never starves.

## Worked example

### Transferable concept

Good driver code separates **drivetrain feel** (`ExpoDriveCurve` + `arcade`/`curvature`) from **mechanism dispatch** (held buttons vs. rising-edge toggles vs. preset macros):

![LemLib v0.5.6 opcontrol loop showing Controller inputs flowing through ExpoDriveCurve to chassis.arcade/curvature and single-owner subsystem helpers.](/figures/lemlib-drivecode-architecture.svg)

| LemLib driver option | Convention & starting values | Why teams use it |
|---|---|---|
| **`ExpoDriveCurve(deadband, minOutput, gain)`** | `(3, 10, 1.019)` | Filters stick jitter (`3`), jumps past static friction (`10`), softens slow alignment (`1.019`) |
| **`chassis.arcade(fwd, trn, false, desat)`** | `desat = 0.5f` (balanced) or `0.75f` (turn priority) | Keeps turning crisp even at full forward throttle |
| **`chassis.curvature(fwd, trn)`** | Best for fast open-field driving | Scales turn radius with throttle; spins in place when `fwd == 0` |
| **Drivetrain brake mode** | `pros::E_MOTOR_BRAKE_COAST` in `opcontrol()` | Cooler motors, less tipping on quick stops, easier to recover when bumped |
| **Precision / slow mode** | Scale sticks by `0.5` while holding `L2` | Lets drivers line up gently on stakes or walls without changing the curve |

### Toolchain-specific example

Keep `opcontrol()` short by delegating each mechanism to its own helper function or class:

```cpp title="PROS 4 + LemLib v0.5.6 · clean opcontrol() with drive curve, slow mode, and subsystems (illustrative)"
#include "main.h"
#include "robot.hpp"
#include "subsystems/intake.hpp"
#include "subsystems/lift.hpp"

void opcontrol() {
  chassis.cancelAllMotions();
  chassis.setBrakeMode(pros::E_MOTOR_BRAKE_COAST);
  bool clampOpen = false;

  while (true) {
    // 1. Drivetrain: split arcade (Left Y throttle, Right X turn)
    int fwd = master.get_analog(pros::E_CONTROLLER_ANALOG_LEFT_Y);
    int trn = master.get_analog(pros::E_CONTROLLER_ANALOG_RIGHT_X);

    // Optional precision mode while holding L2
    if (master.get_digital(pros::E_CONTROLLER_DIGITAL_L2)) {
      fwd = static_cast<int>(fwd * 0.5);
      trn = static_cast<int>(trn * 0.5);
    }
    chassis.arcade(fwd, trn, /*disableDriveCurves=*/false, /*desaturateBias=*/0.5f);

    // 2. Held mechanism (R1 intake, L1 outtake)
    updateIntakeDriver(master.get_digital(pros::E_CONTROLLER_DIGITAL_R1),
                       master.get_digital(pros::E_CONTROLLER_DIGITAL_L1));

    // 3. Rising-edge pneumatic latch (Button A)
    if (master.get_digital_new_press(pros::E_CONTROLLER_DIGITAL_A)) {
      clampOpen = !clampOpen;
      clampPiston.set_value(clampOpen);
    }

    // 4. Lift preset macro (Button Y updates atomic target for liftTask)
    if (master.get_digital_new_press(pros::E_CONTROLLER_DIGITAL_Y)) {
      cycleLiftPreset();
    }

    pros::delay(10); // Required yield for LemLib & subsystem tasks
  }
}
```

<details>
<summary>Show paste-ready <code>ExpoDriveCurve</code> setup for <code>src/robot.cpp</code></summary>

```cpp title="PROS 4 + LemLib v0.5.6 · ExpoDriveCurve and Chassis binding in src/robot.cpp (illustrative)"
lemlib::ExpoDriveCurve throttleCurve(
  3,      // joystick deadband out of 127
  10,     // minimum output where drivetrain starts moving
  1.019   // exponential curve gain (1.0 = linear)
);

lemlib::ExpoDriveCurve steerCurve(
  3,      // joystick deadband out of 127
  10,     // minimum output where drivetrain starts turning
  1.019   // slightly higher (e.g. 1.025) if driver wants finer micro-turns
);

lemlib::Chassis chassis(drivetrain, lateralController, angularController,
                        sensors, &throttleCurve, &steerCurve);
```

</details>

## Practice task

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Wire `throttleCurve(3, 10, 1.019)` and `steerCurve(3, 10, 1.019)` into `lemlib::Chassis` and test neutral stick stop on blocks. | Zero wheel creep at neutral; smooth start at low deflection. |
| Match | Add a `50%` slow-mode button (`L2`) and compare `chassis.arcade` vs `chassis.curvature` with your driver for 2 minutes each. | Driver picks one mode and records exact `ExpoDriveCurve` parameters. |
| Challenge | Add a rising-edge button (`B`) that toggles drivetrain brake mode between `COAST` and `HOLD` for endgame defense and prints the mode on the Controller screen. | Toggles cleanly once per press without affecting mechanisms. |

<details>
<summary>Check your work: why pass <code>chassis.cancelAllMotions()</code> at the top of <code>opcontrol()</code>?</summary>

When testing without a full field power cycle (for example triggering `autonomous()` from a controller button during practice), an unfinished LemLib motion task can stay active and fight your joystick in `opcontrol()`. Calling `chassis.cancelAllMotions()` guarantees clean handoff to the driver.

</details>

<details>
<summary>Common mistake: putting <code>pros::delay(200)</code> inside <code>opcontrol()</code> for Controller screen printing</summary>

- **Symptom:** Driving feels laggy and button taps drop frequently.
- **Fix:** Keep the `opcontrol()` loop at `10–20 ms` and update the Controller screen only every `10th` tick (or inside a separate low-rate telemetry task) because the V5 Controller radio rate-limits screen writes to ~50 ms.

</details>

## Completion check

1. Demonstrate clean `opcontrol()` driving with `ExpoDriveCurve`, `MOTOR_BRAKE_COAST`, zero neutral drift, and responsive subsystem controls.
2. Confirm `pros::delay(10–20)` is present and no two loops command the same motor.
3. Mark this lesson passed and continue to [LemLib Autonomous Code Patterns and Library Usage](/lessons/lemlib-auton-patterns/).

## Robot-free option

Compare `desaturateBias = 0.25f`, `0.5f`, and `0.75f` when `fwd = 127` and `trn = 127`, and write a complete `opcontrol()` function mapping `LEFT_Y`/`RIGHT_X` to `chassis.arcade`, `R1`/`L1` to an intake helper, and `DIGITAL_A` to a rising-edge pneumatic clamp.

## Sources and version notes

Reference baseline: PROS 4 + LemLib v0.5.6. See [LemLib Reference](/toolchains/lemlib/) and [LemLib Driver Control Tutorial](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/3_driver_control.html).
