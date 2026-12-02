---
title: Diagnose Robot Configuration
description: Audit physical wiring, gear cartridges, motor reversal, and sensor ports against an unfamiliar C++ or PROS project.
lesson:
  stage: Entry D · Team code
  minutes: 30
  toolchain: PROS 4 or VEXcode V5 C++
  hardware: Robot check · offline practice
---

**Hardware** — An unfamiliar V5 competition or practice robot, Brain, charged battery, and its existing codebase on a computer.

## Goal

Build a ground-truth hardware map from the physical robot and Brain **Devices** screen, compare it line-by-line against the project's motor and sensor declarations, and fix one mismatch safely.

## Prerequisites

Familiarity with C++ or PROS syntax and access to an existing team robot project.

## Safety and setup

Always begin with the robot **disabled** and resting on a stand with wheels clear of the table. Power off the Brain before unplugging or swapping any Smart Cable. Never assume a team notebook port table matches today's wiring—check the physical cables and the Brain's **Devices** menu directly.

## Worked example

### Transferable concept

When an unfamiliar robot drives diagonally, spins in circles, or reports missing motors, the bug is usually a mismatch between **physical build** and **software declaration** in one of four places:

| Check item | Physical inspection | Software declaration |
|---|---|---|
| **Smart Port** | Trace cable from motor/sensor to Brain port `1..21` | Constructor port number (`PORT1` vs `1`) |
| **Motor reversal** | Observe which way shaft turns when wheel moves robot forward | Negative port in PROS (`{-1, 2}`) or `reverse` flag in VEXcode |
| **Cartridge & gearing** | Color insert (`Red 36:1` 100 rpm, `Green 18:1` 200 rpm, `Blue 6:1` 600 rpm) + external gears | `v5::MotorGears::blue` / `gearset` + `wheelRPM` in drivetrain config |
| **IMU orientation** | Check mounted arrow / flat face on chassis | Verify `heading()` / `rotation()` increases in the library's expected direction |

### Toolchain-specific example

Compare how the same 6-motor blue-cartridge drivetrain (left ports `1, 2, 3` reversed on ports `1` and `3`, right ports `11, 12, 13` reversed on port `12`) looks in **PROS 4** vs **VEXcode V5 C++**:

```cpp title="PROS 4 · negative port numbers encode reversal"
#include "pros/motor_group.hpp"
#include "pros/imu.hpp"

// Negative port number = reversed motor direction in PROS 4
pros::MotorGroup leftMotors({-1, 2, -3}, pros::v5::MotorGears::blue);
pros::MotorGroup rightMotors({11, -12, 13}, pros::v5::MotorGears::blue);
pros::Imu imu(20);
```

```cpp title="VEXcode V5 C++ 4.6 · boolean true encodes reversal"
motor LeftFront  = motor(PORT1,  ratio6_1, true);
motor LeftMid    = motor(PORT2,  ratio6_1, false);
motor LeftBack   = motor(PORT3,  ratio6_1, true);
motor_group LeftDrive(LeftFront, LeftMid, LeftBack);
inertial TurnSensor = inertial(PORT20);
```

Warning: if one motor in a geared `MotorGroup` is reversed incorrectly relative to its geared partners, motors on the same shaft fight each other, drawing high current and stalling the drive. Always test each motor individually at low output (`10–15%`) if a side sounds strained.

## Practice task

1. Fill out a complete hardware table for the target robot: Subsystem, Smart Port(s), Cartridge color, External gear ratio (driven/driving), Wheel diameter, and Expected forward spin.
2. Open the Brain's **Devices** screen and confirm every port appears active (no red fault icon) and responds when spun gently by hand.
3. Compare your table against the project's motor/sensor declarations, identify any discrepancy (or verify zero mismatches), and test each drive side at `15%` speed on the stand.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Build the hardware table from the physical robot before opening the project. | Every subsystem has port, cartridge, ratio, wheel size, and forward spin recorded. |
| Match | Compare the table line by line with the declarations, then spin each drive side at `15%` on the stand. | You report zero mismatches or one corrected mismatch, retested at low output. |
| Challenge | Diagnose a configuration fault planted by a teammate, such as a swapped port or reversed flag. | You find and fix it with the robot disabled, changing one thing at a time. |

## Completion check

- Produce a verified port-and-direction table matching the physical robot and Brain **Devices** screen.
- Demonstrate both drive sides spinning the wheels in the logical forward direction on the stand without motors fighting.
- Mark this lesson passed in [How to Use Checkpoints](/start-here/how-to-use-checkpoints/), then continue to [Hardware Health and Telemetry Diagnostics](/lessons/hardware-telemetry-diagnostics/).

## Robot-free option

Audit this hypothetical setup and find **two** bugs: physical robot has a `6:1` blue motor on Port 4 (needs reversal) and an IMU on Port 9, while the PROS code declares `pros::MotorGroup left({-1, 4}, pros::v5::MotorGears::green);` and `pros::Imu imu(10);`. (Bug 1: Port 4 is positive instead of `-4` and uses `green` instead of `blue`; Bug 2: IMU is declared on port `10` instead of `9`.)

## Sources and version notes

Reference baselines: PROS 4 `MotorGroup` API and VEXcode V5 4.6 `motor` API. [PROS 4 Motors API](https://pros.cs.purdue.edu/v5/pros-4/api/cpp/motors.html) · [VEX Smart Motor overview](https://kb.vex.com/hc/en-us/articles/360035591332-V5-Motor-Overview)
