---
title: Configure MotorGroups and Sensors in C++
description: Declare V5 Smart Motors, MotorGroups, Inertial, Optical, Distance, and 3-Wire devices explicitly in C++ and verify them against Brain Devices.
lesson:
  stage: Entry C · Blocks to C++
  minutes: 30
  toolchain: VEXcode V5 C++
  hardware: Robot check · offline practice
---

**Hardware** — V5 Brain, charged battery, practice drivetrain (2 or 4 motors), one Smart Sensor (Inertial, Rotation, Optical, or Distance), and optionally one 3-Wire digital output. Support the chassis with wheels clear.

## Goal

Move past hidden Blocks auto-configuration by declaring motors, `motor_group` objects, sensors, and 3-wire ports cleanly in `robot-config.cpp` / `robot-config.h`, and reading live sensor values with `installed()` checks.

## Prerequisites

Complete [C++ Types, Loops, Conditionals, and Units](/lessons/cpp-types-loops-and-units/) and verify your physical Smart Ports on the Brain's **Devices** screen.

## Safety and setup

- Power off the Brain before moving any Smart Cable or 3-Wire plug.
- Keep the chassis supported on blocks with wheels clear before running any solo motor verification.
- Confirm that you are not declaring the same Smart Port in **both** the VEXcode **Devices** GUI and manual C++ code—pick one source of truth.

## Worked example

### Transferable concept

In VEXcode Blocks, adding a motor in the **Devices** panel silently writes device setup behind the scenes. In C++ (especially multi-motor competition bots), declaring devices in `robot-config.cpp` and sharing them via `extern` in `robot-config.h` gives you exact control over port numbers, gear cartridges, reversal flags, and `motor_group` grouping:

![Manual VEXcode C++ device flow from physical V5 Brain ports to robot-config.cpp, robot-config.h extern declarations, and main.cpp.](/figures/cpp-devices-header-flow.svg)

| Device type | VEXcode V5 C++ declaration | Live check call |
|---|---|---|
| **Smart Motor** | `motor L1(PORT1, ratio6_1, true);` | `L1.installed()`, `L1.position(degrees)` |
| **Motor Group** | `motor_group LeftDrive(L1, L2);` | `LeftDrive.spin(forward, 20, percent)` |
| **Inertial (IMU)** | `inertial TurnSensor(PORT20);` | `TurnSensor.installed()`, `TurnSensor.rotation(degrees)` |
| **Optical / Distance** | `optical Opt(PORT8);` / `distance Dist(PORT9);` | `Opt.hue()`, `Dist.objectDistance(mm)` |
| **3-Wire Pneumatic** | `digital_out Clamp(Brain.ThreeWirePort.A);` | `Clamp.set(false);` (safe retracted default) |

### Toolchain-specific example

```cpp title="VEXcode V5 C++ 4.6 · robot-config.cpp & robot-config.h (illustrative)"
// --- include/robot-config.h ---
#pragma once
extern vex::brain Brain;
extern vex::motor_group LeftDrive;
extern vex::motor_group RightDrive;
extern vex::inertial TurnSensor;
extern vex::digital_out Clamp;

// --- src/robot-config.cpp ---
#include "vex.h"
using namespace vex;

brain Brain;
motor LeftFront(PORT1, ratio6_1, true);
motor LeftBack(PORT2, ratio6_1, true);
motor RightFront(PORT11, ratio6_1, false);
motor RightBack(PORT12, ratio6_1, false);

motor_group LeftDrive(LeftFront, LeftBack);
motor_group RightDrive(RightFront, RightBack);
inertial TurnSensor(PORT20);
digital_out Clamp(Brain.ThreeWirePort.A);
```

Always guard sensor initialization with `installed()` so a loose cable prints a clear warning on the Brain screen instead of silently returning `0`:

```cpp title="VEXcode V5 C++ 4.6 · sensor presence check in pre_auton()"
if (!TurnSensor.installed()) {
  Brain.Screen.printAt(10, 20, "WARN: IMU missing on Port 20");
} else {
  TurnSensor.calibrate();
  while (TurnSensor.isCalibrating()) wait(20, msec);
}
```

## Practice task

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Write down your robot's physical Smart Ports, cartridges (`ratio36_1` / `ratio18_1` / `ratio6_1`), and reversal flags before opening code. | Table matches the Brain **Devices** screen 100%. |
| Match | Declare `LeftDrive`, `RightDrive`, and one sensor in `robot-config.cpp` + `extern` in `robot-config.h`, then spin each side at `+15%` on blocks. | Both sides spin forward cleanly without motors fighting. |
| Challenge | Unplug your sensor while powered off, boot, and verify your `installed()` guard prints a warning on the Brain screen instead of stalling. | Clear missing-device message appears and program still starts safely. |

<details>
<summary>Check your work: why does <code>motor_group</code> need <code>extern</code> in <code>robot-config.h</code>?</summary>

Defining `motor_group LeftDrive(...)` directly inside a header included by two `.cpp` files creates duplicate hardware objects and triggers a linker `multiple definition` error. Put the definition in **one** `.cpp` file and `extern` declarations in the `.h` file.

</details>

<details>
<summary>Common mistake: mismatched cartridge ratio in <code>motor(...)</code></summary>

- **Symptom:** `spinFor(360, degrees)` or velocity RPM readings are off by `2×` or `3×`.
- **Fix:** Match the physical colored insert: Red = `ratio36_1`, Green = `ratio18_1`, Blue = `ratio6_1`.

</details>

## Completion check

1. Show every motor and sensor declared in `robot-config.cpp` matching the Brain **Devices** screen.
2. Demonstrate live sensor values updating on the Brain screen (and `installed()` catching a missing sensor).
3. Mark this lesson passed and continue to [Port Controller and Mechanism Mappings](/lessons/port-controller-and-mechanisms/).

## Robot-free option

Write a complete `robot-config.h` and `robot-config.cpp` pair for a 4-motor blue-cartridge drivetrain (left ports `1, 2` reversed; right ports `11, 12` normal), an Inertial sensor on `PORT20`, and a pneumatic clamp on 3-Wire Port `B`. Verify no duplicate definitions exist across the two files.

## Sources and version notes

Reference baseline: VEXcode V5 4.6 C++ API. See [VEXcode Reference](/toolchains/vexcode/) and [VEX V5 Hardware & Sensors](/toolchains/vex-hardware-and-sensors/).
