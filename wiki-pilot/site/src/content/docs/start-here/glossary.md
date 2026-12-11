---
title: VEX Programming Glossary
description: Plain-language definitions for the hardware, control-loop, and C++ terms used across the wiki.
---

Use this quick reference whenever a lesson or troubleshooting page mentions a VEX or C++ term you have not seen before.

## Hardware & Brain

| Term | Plain-language meaning |
|---|---|
| **V5 Brain** | The main robot computer with 21 numbered Smart Ports, 8 three-wire ADI ports (`A–H`), a touchscreen, and `Slots 1–8` for stored programs. |
| **Brain slot (`1–8`)** | One of eight numbered places to store a program on the V5 Brain. Downloading replaces the program in that slot. |
| **Cartridge (`36:1 / 18:1 / 6:1`)** | The color-coded internal gearbox inside a V5 Smart Motor: **Red `36:1`** (`100 RPM`, high torque), **Green `18:1`** (`200 RPM`, standard), and **Blue `6:1`** (`600 RPM`, fast drive). |
| **Competition switch / Field control** | Hardware that signals `Disabled`, `Autonomous`, and `Driver Control`. A practice competition switch uses the Controller's RJ45 competition port. VEX Smart Field Control uses a Smart Cable and a Controller Smart Port. |
| **IMU (Inertial Sensor)** | V5 gyro + accelerometer sensor that measures robot turning angle. Must stay completely still during its ~2-second startup calibration. |
| **Smart Port (`1–21`)** | The numbered RJ11-style (4P4C) Smart Cable ports on the V5 Brain where Smart Motors and Smart Sensors plug in. |
| **Thermal throttling** | VEXos firmware protection that cuts motor current to `1/2` at `55 °C`, `1/4` at `60 °C`, `1/8` at `65 °C`, and `0 A` at `70 °C`. |

## Motion & Control

| Term | Plain-language meaning |
|---|---|
| **Anti-windup** | A cap or reset rule that stops the **Integral (`I`)** term from piling up huge error while motors are stalled or maxed out. |
| **Brake / Coast / Hold** | How a motor behaves when commanded `0`: **Coast** spins freely, **Brake** electrically shorts the motor windings to resist rolling, and **Hold** actively runs an internal PID loop to keep the shaft locked. |
| **Deadband** | Ignoring tiny joystick values near zero (for example `|stick| < 8`) so spring wear does not make the robot creep when untouched. |
| **Feedforward (`kS / kV / kG`)** | Open-loop power added *before* error happens—to overcome static friction (`kS`), cruise at speed (`kV`), or hold a lift against gravity (`kG`). |
| **Heading vs. Rotation** | `heading()` wraps from `359°` back to `0°`; `rotation()` counts continuously past `360°` and `-360°` without jumping. |
| **Lookahead** | How many inches ahead along a Pure Pursuit path the robot aims at each instant. Shorter tracks tighter; longer curves smoother. |
| **Odometry** | Estimating field position `(x, y, heading)` continuously by adding up tracking-wheel encoder deltas and IMU angle changes. |
| **PID** | Closed-loop controller combining **Proportional** (distance left), **Integral** (accumulated tiny offset), and **Derivative** (braking against fast approach). |
| **Slew rate** | A limit on how fast motor power is allowed to jump each loop tick, preventing wheel slip during sudden launches. |

## C++ & Competition Software

| Term | Plain-language meaning |
|---|---|
| **Autonomous vs. Driver Control** | The two active phases of a VEX match: **`15 s` Autonomous** (robot runs pre-written code only; joysticks ignored) followed by **`1:45` Driver Control** (drivers operate the robot via the V5 Controller). |
| **Blocking vs. non-blocking** | A **blocking** call (`pid_wait()`, `spinFor(..., true)`) pauses your code until the move ends; a **non-blocking** call (`async = true`) starts the move and lets code below run immediately. |
| **Callback** | A function you hand to the competition system (`Competition.autonomous(myAuton)`) so the field switch can run it at the right match phase. |
| **Finite State Machine (FSM)** | Organizing a mechanism into named modes (`IDLE`, `INTAKE`, `EJECT`, `UNJAM`) with explicit rules for switching between them. |

Next: browse [C++ Essentials for VEX](/toolchains/cpp-essentials-for-vex/) or take the [Placement Quiz](/start-here/placement-quiz/).
