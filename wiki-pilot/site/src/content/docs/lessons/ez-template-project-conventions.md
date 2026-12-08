---
title: EZ-Template Project Structure and Library Conventions
description: Lay out a PROS 4 + EZ-Template v3.2.2 project the way the official example does, with one chassis definition, shared subsystems, named autons, and pinned versions.
lesson:
  stage: Elective · EZ-Template & PROS · Intermediate
  minutes: 35
  toolchain: PROS 4 · EZ-Template v3.2.2
  hardware: Offline practice
---

**Hardware** — Computer with VS Code + PROS 4 CLI (`pros make`). **No physical robot is required to pass this lesson.**

## Goal

Organize a PROS 4 + EZ-Template v3.2.2 project so the `ez::Drive chassis` is defined once, mechanisms are shared through `include/subsystems.hpp`, tuning lives in `default_constants()`, and every autonomous routine is a named function that the auton selector can run.

## Prerequisites

Complete [EZ-Template PID Tuning](/lessons/ez-template-pid-tuning/) and [Pointers, References, and Subsystem Classes for VEX](/lessons/cpp-classes-and-pointers-for-vex/). Keep the [EZ-Template reference](/toolchains/ez-template/) open.

## Safety and setup

Work in a new Git branch (`git switch -c refactor/ez-layout`) and run `pros conduct info-project` first to record the exact PROS kernel and EZ-Template version pinned in `project.pros`. Build with `pros make` before uploading to a practice slot.

## Worked example

### Transferable concept

EZ-Template ships an example project with a fixed layout. Keeping that layout means any teammate who has read the EZ-Template docs can find the chassis, the tuning constants, and the routines without asking you.

| File | Owns | Convention |
|---|---|---|
| `project.pros` | Pinned PROS kernel and the `EZ-Template` template version | Record it in every handoff note |
| `include/main.h` | Includes `api.h`, `EZ-Template/api.hpp`, `autons.hpp`, `subsystems.hpp` | Leave the template's `PROS_USE_SIMPLE_NAMES` and `PROS_USE_LITERALS` defines in place so `DIGITAL_A` and `24_in` work |
| `include/subsystems.hpp` | `extern Drive chassis;` plus shared mechanism objects | Declare mechanisms `inline` so one definition is shared by every `.cpp` |
| `src/main.cpp` | `ez::Drive chassis(...)`, `initialize()`, `autonomous()`, `opcontrol()` | The only place the chassis is constructed |
| `include/autons.hpp` / `src/autons.cpp` | `default_constants()` and one function per routine | Add every routine to `autons_add()` in `initialize()` |

### Toolchain-specific example

The chassis is defined in `src/main.cpp`, exactly as the v3.2.2 example does:

```cpp title="PROS 4 + EZ-Template v3.2.2 · src/main.cpp chassis definition (illustrative)"
#include "main.h"

ez::Drive chassis(
    // Drive motors; the first port listed on each side is used for sensing
    {1, 2, 3},     // Left chassis ports (negative port reverses)
    {-4, -5, -6},  // Right chassis ports (negative port reverses)

    7,      // IMU Smart Port
    4.125,  // Wheel diameter (4" wheels without screw holes measure 4.125")
    343);   // Wheel RPM = cartridge RPM * (motor gear / wheel gear)
```

Other files reach the chassis and mechanisms through `include/subsystems.hpp`:

```cpp title="PROS 4 + EZ-Template v3.2.2 · include/subsystems.hpp (illustrative)"
#pragma once

#include "EZ-Template/api.hpp"
#include "api.h"

extern Drive chassis;

// C++17 inline variables: one shared object even when included by many .cpp files
inline pros::Motor intake(8);
inline ez::Piston clamp('A', false);  // Starts retracted
```

<details>
<summary>Show paste-ready <code>include/autons.hpp</code> and <code>src/autons.cpp</code> skeleton</summary>

```cpp title="PROS 4 + EZ-Template v3.2.2 · include/autons.hpp (illustrative)"
#pragma once

void default_constants();

void drive_probe();
void turn_probe();
void red_left();
```

```cpp title="PROS 4 + EZ-Template v3.2.2 · src/autons.cpp (illustrative)"
#include "main.h"

// Speeds are out of 127
const int DRIVE_SPEED = 110;
const int TURN_SPEED = 90;

void default_constants() {
  // P, I, D, and Start I
  chassis.pid_drive_constants_set(20.0, 0.0, 100.0);
  chassis.pid_heading_constants_set(11.0, 0.0, 20.0);
  chassis.pid_turn_constants_set(3.0, 0.05, 20.0, 15.0);
  chassis.pid_swing_constants_set(6.0, 0.0, 65.0);

  chassis.pid_turn_exit_condition_set(90_ms, 3_deg, 250_ms, 7_deg, 500_ms, 500_ms);
  chassis.pid_swing_exit_condition_set(90_ms, 3_deg, 250_ms, 7_deg, 500_ms, 500_ms);
  chassis.pid_drive_exit_condition_set(90_ms, 1_in, 250_ms, 3_in, 500_ms, 500_ms);
}

void drive_probe() {
  chassis.pid_drive_set(24_in, DRIVE_SPEED);
  chassis.pid_wait();
}

void turn_probe() {
  chassis.pid_turn_set(90_deg, TURN_SPEED);
  chassis.pid_wait();
}

void red_left() {
  // Match routine goes here
}
```

</details>

`initialize()` ties the pieces together. Every routine must be registered, or the Brain-screen selector cannot run it:

```cpp title="PROS 4 + EZ-Template v3.2.2 · initialize() and autonomous() (illustrative)"
void initialize() {
  ez::ez_template_print();
  pros::delay(500);  // Let legacy 3-wire ports configure

  default_constants();

  ez::as::auton_selector.autons_add({
      {"Drive probe\n\nDrive 24 in forward", drive_probe},
      {"Turn probe\n\nTurn to 90 deg", turn_probe},
      {"Red left\n\nMatch routine", red_left},
  });

  chassis.initialize();
  ez::as::initialize();
  master.rumble(chassis.drive_imu_calibrated() ? "." : "---");
}

void autonomous() {
  chassis.pid_targets_reset();
  chassis.drive_imu_reset();
  chassis.drive_sensor_reset();
  chassis.drive_brake_set(MOTOR_BRAKE_HOLD);
  ez::as::auton_selector.selected_auton_call();
}
```

`master` is the `pros::Controller` provided by the EZ-Template example project. If your project removed it, declare `pros::Controller master(pros::E_CONTROLLER_MASTER);` once.

## Practice task

1. Run `pros conduct info-project` and write the PROS kernel and EZ-Template versions in your notes.
2. Find the one place `ez::Drive chassis(...)` is constructed and the one place `default_constants()` is defined.
3. Move one mechanism from `src/main.cpp` into `include/subsystems.hpp` and add one new routine to `autons.hpp`, `autons.cpp`, and `autons_add()`. Build with `pros make`.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | List which file owns (1) drive ports, (2) PID constants, (3) the auton list, and (4) mechanism objects. | Maps to `main.cpp`, `autons.cpp`, `initialize()` in `main.cpp`, and `subsystems.hpp`. |
| Match | Add a new routine `skills_probe()` to all three places and build. | `pros make` finishes with 0 errors and the routine appears in the selector list. |
| Challenge | Move a mechanism into `subsystems.hpp` and use it from both `autons.cpp` and `opcontrol()`. | Builds with no `multiple definition` linker errors. |

<details>
<summary>Check your work: why does <code>inline pros::Motor intake(8);</code> not cause a multiple-definition error?</summary>

A C++17 `inline` variable may appear in many `.cpp` files that include the header. The linker merges them into one object. Without `inline`, each `.cpp` that includes the header defines its own `intake`, and the linker reports `multiple definition of 'intake'`. The other safe pattern is `extern` in the header and one definition in a `.cpp` file.

</details>

<details>
<summary>Common mistake: a new routine builds but never appears on the Brain screen</summary>

- **Symptom:** The function compiles, but the selector never shows it.
- **Fix:** Add it to `ez::as::auton_selector.autons_add({...})` in `initialize()`. Declaring it in `autons.hpp` is not enough.

</details>

## Completion check

1. Show a clean `pros make` build where the chassis is constructed once, in `src/main.cpp`.
2. Show the recorded `project.pros` versions and a routine you added in all three places.
3. Mark this lesson passed and continue to [EZ-Template Driver Control Conventions](/lessons/ez-template-drivecode-conventions/).

## Robot-free option

This lesson runs fully on a computer with `pros make`. Draw the file map from memory, then check it against your project.

## Sources and version notes

Reference baseline: PROS 4 + EZ-Template v3.2.2, following the v3.2.2 example project layout. Robot behavior not bench-verified for this page. See [EZ-Template reference](/toolchains/ez-template/) and [EZ-Template documentation](https://ez-robotics.github.io/EZ-Template/).
