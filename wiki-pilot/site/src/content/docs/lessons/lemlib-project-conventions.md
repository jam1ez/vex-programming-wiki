---
title: LemLib Project Structure and Library Conventions
description: Organize a multi-file PROS 4 + LemLib v0.5.6 codebase with single-source robot.hpp/robot.cpp hardware definitions, autons.cpp, static/ paths, and calibration discipline.
lesson:
  stage: Elective · LemLib & PROS · Intermediate
  minutes: 30
  toolchain: PROS 4 · LemLib v0.5.6
  hardware: Robot-free · local build
---

**Hardware** — Computer with VS Code + PROS 4 CLI (`pros make`). **No physical robot is required to pass this lesson.**

## Goal

Lay out a clean, team-scalable PROS 4 + LemLib v0.5.6 repository where hardware (`Drivetrain`, `OdomSensors`, `ControllerSettings`, `Chassis`) is defined once in `src/robot.cpp`, shared safely via `include/robot.hpp`, and consumed cleanly by `main.cpp`, `autons.cpp`, and `subsystems/`.

## Prerequisites

Complete [LemLib PID Tuning](/lessons/lemlib-pid-tuning/), [Pointers, References, and Subsystem Classes for VEX](/lessons/cpp-classes-and-pointers-for-vex/), and [Clean Architecture & Multitasking](/lessons/clean-architecture-and-multitasking/).

## Safety and setup

Work in a new Git branch (`git switch -c refactor/lemlib-layout`) and run `pros conduct info-project` first to record the exact PROS kernel and LemLib version pinned in `project.pros`. Verify `pros make` succeeds with zero warnings before uploading to a practice slot.

## Worked example

### Transferable concept

Dumping all motor definitions, PID constants, 6 autonomous routines, and driver control into one 900-line `src/main.cpp` causes constant Git merge conflicts and accidental edits before matches. Split a LemLib project into four clean layers:

![PROS 4 and LemLib v0.5.6 project layout showing include/robot.hpp externs, src/robot.cpp definitions, src/main.cpp lifecycle, src/autons.cpp + static/ assets, and src/subsystems/.](/figures/lemlib-project-structure.svg)

| File / folder | Owns | Convention |
|---|---|---|
| `include/robot.hpp` | `extern` declarations only | Never instantiate motors or `chassis` here (prevents ODR linker errors) |
| `src/robot.cpp` | Single definition of motors, sensors, PID, curves, `chassis` | All physical constants (ports, track width, wheel `Omniwheel` enum, RPM) live in one place |
| `include/autons.hpp` & `src/autons.cpp` | Named autonomous routines + `ASSET(...)` macros | One function per route (`redLeftAuton`, `blueRightAuton`, `skills60s`) |
| `src/subsystems/*.cpp` | Intake, lift, clamp helpers/tasks | Each mechanism has one hardware owner shared by `autons.cpp` and `opcontrol()` |
| `src/main.cpp` | `initialize()`, `disabled()`, `competition_initialize()`, `autonomous()`, `opcontrol()` | Short orchestration only (~60–90 lines total) |
| `static/*.txt` | Path.Jerryio exported splines | Reference via `ASSET(name_txt);` (dots become underscores) |

### Toolchain-specific example

Keep `include/robot.hpp` limited to `extern` declarations and put all constructors and tuning structs in `src/robot.cpp`:

```cpp title="PROS 4 + LemLib v0.5.6 · include/robot.hpp (extern declarations only)"
#pragma once
#include "lemlib/api.hpp"
#include "pros/adi.hpp"
#include "pros/misc.hpp"
#include "pros/motors.hpp"

extern pros::Controller master;
extern pros::MotorGroup leftMotors;
extern pros::MotorGroup rightMotors;
extern pros::Imu imu;
extern pros::Motor intakeMotor;
extern pros::adi::DigitalOut clampPiston;
extern lemlib::Chassis chassis;
```

<details>
<summary>Show paste-ready <code>src/robot.cpp</code> and <code>src/main.cpp</code> starter scaffold</summary>

```cpp title="PROS 4 + LemLib v0.5.6 · src/robot.cpp (single source of hardware definitions, illustrative)"
#include "robot.hpp"

pros::Controller master(pros::E_CONTROLLER_MASTER);
pros::MotorGroup leftMotors({-1, 2, -3}, pros::v5::MotorGears::blue);
pros::MotorGroup rightMotors({11, -12, 13}, pros::v5::MotorGears::blue);
pros::Imu imu(20);
pros::Motor intakeMotor(5, pros::v5::MotorGears::blue);
pros::adi::DigitalOut clampPiston('A', false);

lemlib::Drivetrain drivetrain(
  &leftMotors, &rightMotors, 12.5, lemlib::Omniwheel::NEW_325, 450, 2
);
lemlib::OdomSensors sensors(nullptr, nullptr, nullptr, nullptr, &imu);

lemlib::ControllerSettings lateralController(10, 0, 3, 3, 1, 100, 3, 500, 20);
lemlib::ControllerSettings angularController(2, 0, 10, 3, 1, 100, 3, 500, 0);
lemlib::ExpoDriveCurve throttleCurve(3, 10, 1.019);
lemlib::ExpoDriveCurve steerCurve(3, 10, 1.019);

lemlib::Chassis chassis(drivetrain, lateralController, angularController,
                        sensors, &throttleCurve, &steerCurve);
```

```cpp title="PROS 4 + LemLib v0.5.6 · minimal src/main.cpp (illustrative)"
#include "main.h"
#include "robot.hpp"
#include "autons.hpp"

void initialize() {
  pros::lcd::initialize();
  chassis.calibrate(); // Keep robot stationary until calibration completes
}

void disabled() {}
void competition_initialize() {}

void autonomous() {
  redLeftAuton(); // Or dispatch from Brain screen auton selector
}
```

</details>

## Practice task

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Inspect a LemLib project and list which file owns (1) motor ports, (2) PID constants, (3) `chassis.calibrate()`, and (4) `ASSET(...)` paths. | Maps cleanly to `robot.cpp`, `main.cpp`, `autons.cpp`, and `static/`. |
| Match | Split a single-file LemLib `main.cpp` into `include/robot.hpp`, `src/robot.cpp`, `include/autons.hpp`, and `src/autons.cpp`, then build with `pros make`. | Builds with `0` linker errors (`multiple definition` or `undefined reference`). |
| Challenge | Add a `static/test_path.txt` placeholder and declare `ASSET(test_path_txt);` inside `src/autons.cpp` (never in a header). | Compiles cleanly and links the binary asset symbol without duplicating it. |

<details>
<summary>Check your work: why must <code>ASSET(my_path_txt);</code> go in a <code>.cpp</code> file instead of a header?</summary>

`ASSET(...)` expands to a global `asset` object definition (`asset my_path_txt = ...;`) backed by the binary symbols from `static/my_path.txt`. Putting it inside a `.hpp` header included by two `.cpp` files causes a **multiple definition** linker error. Keep `ASSET(...)` at the top of `src/autons.cpp` where `chassis.follow(my_path_txt, ...)` is called.

</details>

<details>
<summary>Common mistake: calling <code>chassis.calibrate()</code> inside <code>autonomous()</code> instead of <code>initialize()</code></summary>

- **Symptom:** The robot sits motionless for the first ~2 seconds of the 15-second autonomous period (or calibrates while bumped).
- **Fix:** Always call `chassis.calibrate()` once in `initialize()` right after turning on the Brain at the field perimeter, while the robot is completely still.

</details>

<details>
<summary>File naming &amp; <code>Makefile</code> note: <code>robot-config.cpp</code> vs. split <code>opcontrol.cpp</code> / <code>autonomous.cpp</code></summary>

- Many teams name the hardware file `src/robot-config.cpp` + `include/robot-config.hpp` (mirroring VEXcode) instead of `robot.cpp`/`robot.hpp`—either name works as long as definitions live in one `.cpp` file and `extern` declarations live in the matching header.
- Keep `initialize()` and `opcontrol()` together in a concise `src/main.cpp`, with hardware in `robot-config.cpp` and routes in `autons.cpp`. Older PROS repos sometimes split `main.cpp` into separate `initialize.cpp`, `autonomous.cpp`, and `opcontrol.cpp` files, which works with the PROS `Makefile` (it auto-compiles all `src/**/*.cpp` files) but adds unnecessary file hopping for most teams.

</details>

## Completion check

1. Show a clean `pros make` build with `robot.hpp` / `robot.cpp`, `autons.hpp` / `autons.cpp`, and a short `main.cpp`.
2. Confirm `project.pros` versions are documented and `chassis.calibrate()` runs only in `initialize()`.
3. Mark this lesson passed and continue to [Pure Pursuit & Path.Jerryio Workflow](/lessons/pure-pursuit-and-path-generation/) or [Full 15s Autonomous & Skills Architecture](/lessons/full-auton-and-skills-architecture/).

## Robot-free option

This entire lesson runs locally on your computer with `pros make` (or `c++ -std=c++17 -fsyntax-only` against your header/source split) without hardware.

## Sources and version notes

Reference baseline: PROS 4 + LemLib v0.5.6. See [LemLib Reference](/toolchains/lemlib/), [Coding Standards & Review Guide](/toolchains/coding-standards-and-style/), and [LemLib Getting Started](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/1_getting_started.html).
