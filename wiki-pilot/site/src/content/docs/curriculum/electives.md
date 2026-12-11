---
title: "Electives"
description: "Competition-level VEX electives organized into four focused tracks: LemLib & PROS, EZ-Template & PROS, Pathing & Localization, and Subsystems & Match Systems."
---

These tracks are optional. Before trying them on a robot, use the required core lessons to verify sensor signs, competition modes, and safe stops. Each track below is ordered top-to-bottom by prerequisite. **Recommended** electives build core regional competition skills; **Stretch** electives target high-scoring state and Worlds routines.

## 1. LemLib & PROS

Start from installing PROS and LemLib, tune the controllers, then learn project layout, driver curves, and everyday LemLib autonomous patterns. Rows run from beginner to advanced.

| Lesson | Priority | Prerequisites | Competition outcome |
|---|---|---|---|
| [LemLib Install and First Move](/lessons/lemlib-install-and-first-move/) | Recommended · Beginner | Configure Hardware or Diagnose Configuration | PROS + LemLib installed and pinned, minimal IMU chassis, first turn and drive with an on-screen pose. |
| [LemLib PID Tuning](/lessons/lemlib-pid-tuning/) | Recommended · Beginner | LemLib Install & PID Tuning Lab | Angular and lateral kP/kD tuned with a trial log, then exit conditions and slew. |
| [PROS Motion Workshop](/lessons/pros-motion-workshop/) | Recommended · Intermediate | Driver Control, Sensor Feedback, & PID Tuning | Versioned LemLib and EZ-Template turns, drives, swings, and exit checks. |
| [LemLib Project Structure and Library Conventions](/lessons/lemlib-project-conventions/) | Recommended · Intermediate | Entry D / Clean Architecture | Single-source `robot.hpp`/`robot.cpp`, `autons.cpp`, `static/` assets, and `project.pros` pinning. |
| [LemLib Drive Code and Driver Control Conventions](/lessons/lemlib-drivecode-conventions/) | Recommended · Intermediate | Driver Control & PROS Motion | Tuned `ExpoDriveCurve`, `arcade`/`curvature`, `COAST` brake policy, and clean subsystem loops. |
| [LemLib Autonomous Code Patterns and Library Usage](/lessons/lemlib-auton-patterns/) | Recommended · Intermediate | PROS Motion & Odometry | Field coordinates (`±72 in`), `async = true` rules, `waitUntil()` triggers, and safe aborts. |

## 2. EZ-Template & PROS

The same path for teams whose starter uses EZ-Template v3.2.2, from installing the example project and tuning with the controller PID tuner to project layout, driver control, autonomous waits and chaining, and odometry motions. Rows run from beginner to advanced.

| Lesson | Priority | Prerequisites | Competition outcome |
|---|---|---|---|
| [EZ-Template Install and First Move](/lessons/ez-template-install-and-first-move/) | Recommended · Beginner | Configure Hardware or Diagnose Configuration | PROS + EZ-Template example project, drive constructor, first drive and turn from the Brain selector. |
| [EZ-Template PID Tuning](/lessons/ez-template-pid-tuning/) | Recommended · Beginner | EZ Install & PID Tuning Lab | Turn, drive, and swing constants tuned with the controller PID tuner and saved in `default_constants()`. |
| [EZ-Template Project Structure and Library Conventions](/lessons/ez-template-project-conventions/) | Recommended · Intermediate | EZ PID Tuning & C++ pointers | One `ez::Drive` definition, `subsystems.hpp`, `default_constants()`, and registered autons. |
| [EZ-Template Driver Control Conventions](/lessons/ez-template-drivecode-conventions/) | Recommended · Intermediate | Stage 1 & EZ Project | One drive style, tuned joystick curves, active brake, and single-owner mechanisms. |
| [EZ-Template Autonomous Patterns](/lessons/ez-template-auton-patterns/) | Recommended · Intermediate | PROS Motion & EZ Project | Correct `pid_wait` choice, `pid_wait_until` triggers, chaining, slew, and mirrored sides. |
| [EZ-Template Odometry and Pure Pursuit](/lessons/ez-template-odometry-and-pure-pursuit/) | Recommended · Advanced | EZ Auton & tracking wheels | `pid_odom_set` points, boomerang poses, and multi-point paths verified against tape. |

## 3. Pathing & Localization

Move from calibrated tracking wheels and 2D odometry to smooth motion chaining, Pure Pursuit splines, and wall-sensor pose resets.

| Lesson | Priority | Prerequisites | Competition outcome |
|---|---|---|---|
| [Tracking-Wheel Calibration](/lessons/tracking-wheel-calibration/) | Recommended | Sensor Feedback & tracking wheels | Measure true effective wheel diameter and perpendicular offsets via push/spin tests. |
| [Odometry and Path Following](/lessons/odometry-and-path-following/) | Recommended | Tracking calibration & PROS Motion | Verify `(x, y, theta)` pose before `moveToPoint`, `moveToPose`, and path following. |
| [Motion Chaining & Boomerang Control](/lessons/motion-chaining-and-boomerang/) | Stretch | PROS Motion & Odometry | Save autonomous time with `minSpeed`, `earlyExitRange`, and `pid_wait_quick_chain()`. |
| [Pure Pursuit & Path.Jerryio Workflow](/lessons/pure-pursuit-and-path-generation/) | Stretch | Calibration & Odometry | Export splines from Path.Jerryio into `static/`, load via `ASSET(...)`, and tune lookahead. |
| [Distance-Sensor Wall Resets & MCL](/lessons/distance-wall-resets-and-mcl/) | Stretch | Odometry & Distance Sensor | Reset odometry against `±72 in` perimeter walls with cosine projection and 3-gate outlier rejection. |

## 4. Subsystems & Match Systems

Build reliable closed-loop mechanisms, non-blocking sensor state machines, pre-match Brain selectors, and coordinated 15s / 60s routines.

| Lesson | Priority | Prerequisites | Competition outcome |
|---|---|---|---|
| [Lift Position Control](/lessons/lift-position-control/) | Recommended | Sensor Feedback & PID Tuning | Closed-loop arm/lift control with software travel limits and gravity hold. |
| [Optical Color Sorting & Intake FSM](/lessons/optical-sorting-and-intake/) | Stretch | Driver Control & Optical Sensor | Non-blocking color sort with wrapped red hue check and motor-current jam recovery. |
| [Clean Architecture & Multitasking](/lessons/clean-architecture-and-multitasking/) | Recommended | Entry D / C++ headers | Multi-file `.hpp`/`.cpp` subsystems, `enum class` FSMs, and safe `pros::Task` loops. |
| [Brain Screen Auton Selector & Telemetry](/lessons/brain-screen-selector-and-telemetry/) | Recommended | Driver Control & Match-Ready Routine | Pre-match Brain touchscreen auton selector with battery, IMU, and thermal warnings. |
| [Full 15s Autonomous & Skills Architecture](/lessons/full-auton-and-skills-architecture/) | Stretch | Match-Ready, Chaining, FSM, Tasks | Coordinate drive paths, background lift/intake tasks, `waitUntil` triggers, and wall resets. |
