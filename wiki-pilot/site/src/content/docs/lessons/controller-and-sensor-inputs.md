---
title: Read Controller and Sensor Inputs
description: Print live controller axes, buttons, and sensor readings with units and deadbands before commanding motors.
lesson:
  stage: Entry B · VEX setup
  minutes: 30
  toolchain: VEXcode V5 C++
  hardware: Robot check · offline practice
---

**Hardware** — V5 Brain, charged battery, linked V5 Controller (`Controller1`), USB data cable, and at least one configured sensor such as an Inertial Sensor (`TurnSensor` on Smart Port 3) or Rotation Sensor (`ArmSensor` on Smart Port 4). Keep drive motors disconnected or stationary for this read-only check.

## Goal

Read one joystick axis, one controller button, and one sensor reading in C++, print their values with explicit units, and verify how a deadband filters stick noise.

## Prerequisites

Complete [Configure VEX Hardware](/lessons/configure-vex-hardware/) or be able to deploy and stop a VEXcode V5 C++ project on the Brain.

## Safety and setup

Start with no motor output commands in the loop so moving the joystick or turning the robot by hand cannot move the drivetrain. Connect the Brain via USB to view the **Terminal / Console** output, or print to `Brain.Screen`. Keep the robot completely still while the Inertial Sensor calibrates.

## Worked example

### Transferable concept

Before letting code drive motors, inspect raw inputs in three checks:
1. **Scale and units:** VEXcode joystick axes report integers in `[-100, +100]` percent (PROS uses `[-127, +127]`), buttons return boolean `true` / `false`, and inertial/rotation sensors report `degrees` (or `turns` / `dps`).
2. **Neutral deadband:** Physical joysticks rarely rest at exact `0`. Filtering `|raw| < deadband` to `0` keeps the robot from creeping at neutral.
3. **Sign check:** Pushing `Axis3` forward should produce a positive number; rotating the robot clockwise (right) should match your team's documented positive heading convention.

### Toolchain-specific example

Add `Controller1` and `TurnSensor` in VEXcode **Devices**, include `<cmath>` and `<cstdio>` beside `vex.h`, and run this read-only inspection loop inside `main()` after `vexcodeInit()`.

```cpp title="VEXcode V5 C++ 4.6 · stationary input & sensor monitor"
#include "vex.h"
#include <cmath>
#include <cstdio>

using namespace vex;

int applyDeadband(int rawValue, int threshold) {
  return std::abs(rawValue) < threshold ? 0 : rawValue;
}

int main() {
  vexcodeInit();
  if (TurnSensor.installed()) {
    TurnSensor.calibrate();
    while (TurnSensor.isCalibrating()) {
      wait(20, msec);
    }
  }

  while (true) {
    int rawAxis3 = Controller1.Axis3.position();
    int filteredAxis3 = applyDeadband(rawAxis3, 8);
    bool r1Held = Controller1.ButtonR1.pressing();
    double rotDeg = TurnSensor.installed() ? TurnSensor.rotation(degrees) : 0.0;

    std::printf("Axis3 raw=%d filtered=%d | R1=%s | rot=%.1f deg\n",
                rawAxis3, filteredAxis3, r1Held ? "PRESSED" : "released", rotDeg);
    wait(100, msec);
  }
}
```

Watch the console while leaving the stick untouched, pushing `Axis3` halfway and full forward/back, holding `ButtonR1`, and gently rotating the robot clockwise by 90°.

## Practice task

1. Record the neutral `rawAxis3` jitter when untouched, then test `applyDeadband(rawAxis3, 8)`.
2. Change the deadband threshold from `8` to `12` and verify what stick deflection is required before `filteredAxis3` becomes nonzero.
3. Rotate the robot roughly 90° clockwise and counterclockwise by hand and confirm whether `TurnSensor.rotation(degrees)` increases clockwise. Record the units and sign in your bench notes.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Record ten untouched `rawAxis3` readings. | You state the largest neutral jitter and pick a deadband above it. |
| Match | Apply `applyDeadband(rawAxis3, 8)` and print raw and filtered values side by side. | The filtered value is exactly `0` at rest and follows the stick outside the band. |
| Challenge | Rotate the robot by hand and log `TurnSensor.rotation(degrees)` in both directions. | Bench notes record the sign convention and units, confirmed by a teammate. |

## Completion check

- Demonstrate `filteredAxis3 == 0` at neutral, positive/negative values when pushed, `R1` toggling between `PRESSED` and `released`, and live sensor changes in `degrees`.
- State the units of every printed value and explain how an `if` condition would use `filteredAxis3` or `rotDeg` safely.
- Use [How to Use Checkpoints](/start-here/how-to-use-checkpoints/) to mark this lesson passed, then move to [CCC-to-VEX Competition Template](/lessons/ccc-to-vex-template/).

## Robot-free option

Apply `applyDeadband(raw, 8)` to the sample inputs `{ -100, -8, -5, 0, 7, 8, 45 }` and predict `filteredAxis3` for each. (Answers: `-100, -8, 0, 0, 0, 8, 45`, because `< 8` sets `7` and `-5` to `0` while `±8` passes through.)

## Sources and version notes

Reference baseline is VEXcode V5 4.6 C++ API. Exact installed app version pending school verification. [Controller Axis API](https://api.vex.com/v5/home/cpp/Controller/Axis.html) · [Controller Button API](https://api.vex.com/v5/home/cpp/Controller/Button.html) · [Inertial Sensor API](https://api.vex.com/v5/home/cpp/Smart_Port_Devices/Inertial_Sensor.html)
