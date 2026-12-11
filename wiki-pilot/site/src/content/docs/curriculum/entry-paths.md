---
title: "Entry Paths"
description: "Choose from four entry paths based on your programming and VEX experience."
---

Use the [placement quiz](/start-here/placement-quiz/) to choose a starting lesson, or follow one of the four entry paths below in order. All four entry paths lead into the required [shared stages](/curriculum/shared-stages/).

## A · New to programming and VEX (~135 min)

Best for students starting from scratch with zero coding or robotics experience. Review [VEX V5 in 2 minutes](/start-here/setup-and-toolchains/) first if you have never touched a V5 Brain.

| # | Lesson | Time | Skill built | Robot needed? |
|---:|---|---:|---|---|
| 1 | [First Blocks Program](/lessons/first-blocks-program/) | `45 min` | Configure Port 1, spin at `20%`, wait, and stop explicitly | Yes |
| 2 | [Sequence Drive, Turn, and Mechanism Actions](/lessons/sequence-blocks-actions/) | `25 min` | Order blocking (`and wait`) vs. non-blocking Blocks moves cleanly | Yes |
| 3 | [Use Loops, Conditions, and Sensors](/lessons/blocks-loops-and-sensors/) | `30 min` | Bounded `repeat` loops, `if / else` sensor branches, and threshold boundaries | Yes |
| 4 | [Translate a Routine to C++ and Extract Functions](/lessons/blocks-to-cpp-translation/) | `35 min` | Match a Blocks stack to C++ statements and extract a helper function | Yes |

## B · Coding or Canadian Computing Competition (CCC), new to VEX (~115 min)

Best for students who already write text code (`Python`, `Java`, `C++`, or CCC) and need V5 hardware setup, sensors, and competition callbacks.

| # | Lesson | Time | Skill built | Robot needed? |
|---:|---|---:|---|---|
| 1 | [Set Up VEXcode and Deploy to the Brain](/lessons/vex-toolchain-and-deploy/) | `20 min` | Build, pick a practice slot (`Slots 2–8`), upload, and stop safely | Yes |
| 2 | [Configure VEX Hardware](/lessons/configure-vex-hardware/) | `25 min` | Audit Brain **Devices**, cartridges, and motor reversal signs | Yes |
| 3 | [Read Controller and Sensor Inputs](/lessons/controller-and-sensor-inputs/) | `30 min` | Read axes/buttons/IMU in `degrees`, filter deadbands, and verify signs | Yes |
| 4 | [CCC-to-VEX Competition Template](/lessons/ccc-to-vex-template/) | `40 min` | Separate `main()`, `autonomous()`, and `usercontrol()` under switch control | Yes |

## C · VEX Blocks, new to C++ (~250 min)

Best for students comfortable with VEXcode V5 Blocks who are transitioning their robot code into C++. If placement flags a setup gap, begin with [Configure VEX Hardware](/lessons/configure-vex-hardware/) (25 min) before the C++ sequence below.

| # | Lesson | Time | Skill built | Robot needed? |
|---:|---|---:|---|---|
| 1 | [Configure VEX Hardware](/lessons/configure-vex-hardware/) | `25 min` | Match project configuration to connected V5 devices | Yes |
| 2 | [Translate a Routine to C++ and Extract Functions](/lessons/blocks-to-cpp-translation/) | `35 min` | Port a sequential Blocks stack to C++ and extract a parameterized helper | Yes |
| 3 | [C++ Types, Loops, Conditionals, and Units](/lessons/cpp-types-loops-and-units/) | `25 min` | Avoid integer-division bugs (`36.0 / 48.0`), explicit unit enums, and timeouts | No |
| 4 | [Configure MotorGroups and Sensors in C++](/lessons/cpp-devices-and-sensors/) | `30 min` | Instantiate multi-motor `motor_group`, `inertial`, and sensors in code | Yes |
| 5 | [Port Controller and Mechanism Mappings](/lessons/port-controller-and-mechanisms/) | `35 min` | Single-owner driver loop, deadbands, and rising-edge pneumatic toggles | Yes |
| 6 | [Extract C++ Functions and Fix Build Errors](/lessons/cpp-functions-and-build-errors/) | `30 min` | Refactor repeated steps and diagnose Clang / GCC build errors | No |
| 7 | [Parallel Actions and Multi-File C++](/lessons/cpp-headers-and-parallel-tasks/) | `35 min` | Split `.h` / `.cpp` files and run non-blocking moves with `vex::task` | Yes |
| 8 | [Port Blocks Autonomous](/lessons/port-blocks-autonomous/) | `35 min` | Move a tested Blocks routine into `autonomous()` with timeout guards | Yes |

## D · VEX C++ or PROS (~220 min)

Best for students joining an existing C++ / PROS team codebase or upgrading from VEXcode C++ to PROS 4.

| # | Lesson | Time | Skill built | Robot needed? |
|---:|---|---:|---|---|
| 1 | [Diagnose Robot Configuration](/lessons/diagnose-robot-configuration/) | `30 min` | Verify Smart Ports, cartridges, reversal, and IMU axes against physical build | Yes |
| 2 | [Hardware Health and Telemetry Diagnostics](/lessons/hardware-telemetry-diagnostics/) | `30 min` | Check battery, `55 °C` thermal throttling, current draw, and port faults | Yes |
| 3 | [Migrate from VEXcode C++ to PROS 4](/lessons/vexcode-to-pros-migration/) | `30 min` | Map lifecycle hooks, `-port` reversal, `±127` voltage vs. velocity, and `pros make` | No |
| 4 | [Read and Modify a Team Project](/lessons/read-and-modify-team-project/) | `35 min` | Trace call chains across `.hpp` / `.cpp`, check single ownership, and inspect `git diff` | Yes |
| 5 | [Pointers, References, and Subsystem Classes for VEX](/lessons/cpp-classes-and-pointers-for-vex/) | `35 min` | Read `&leftMotors`, `nullptr` optional sensors, and safe class encapsulation | No |
| 6 | [Verify Competition Modes](/lessons/verify-competition-modes/) | `25 min` | Prove initialization, Autonomous, Disabled interrupt, and Driver transitions | Yes |
| 7 | [Diagnose Motion from Logs](/lessons/diagnose-motion-from-logs/) | `35 min` | Read `time_ms` CSV traces to spot wrong signs, caps, friction, and overshoot | Yes |

## What to work toward first

A good first milestone is a program you can deploy and debug, with simple driver control and autonomous working on the same bot. Use Blocks if code is new to you. Move into VEXcode C++ when you can trace a short program and want to work with callbacks. For the advanced path, use the team’s verified PROS starter and choose LemLib or EZ-Template for motion. Continue to the [PROS Motion Workshop](/lessons/pros-motion-workshop/) after the core feedback and tuning checks.
