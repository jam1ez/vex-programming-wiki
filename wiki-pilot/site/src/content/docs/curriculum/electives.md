---
title: "Electives"
description: "Competition-level VEX electives organized into three focused tracks: LemLib & PROS, Pathing & Localization, and Subsystems & Match Systems."
---

Complete the core stages before tackling electives so sensor signs, competition modes, and safe stops are already verified. Each track below is ordered top-to-bottom by prerequisite. **Recommended** electives build core regional competition skills; **Stretch** electives target high-scoring state and Worlds routines.

## 1. LemLib & PROS

Master PROS 4 motion libraries, clean multi-file project layout, driver curves, and everyday LemLib autonomous patterns.

| Lesson | Priority | Prerequisites | Competition outcome |
|---|---|---|---|
| [PROS Motion Workshop](/lessons/pros-motion-workshop/) | Recommended | Driver Control, Sensor Feedback, & PID Tuning | Versioned LemLib and EZ-Template turns, drives, swings, and exit checks. |
| [LemLib Project Structure and Library Conventions](/lessons/lemlib-project-conventions/) | Recommended | Entry D / Clean Architecture | Single-source `robot.hpp`/`robot.cpp`, `autons.cpp`, `static/` assets, and `project.pros` pinning. |
| [LemLib Drive Code and Driver Control Conventions](/lessons/lemlib-drivecode-conventions/) | Recommended | Driver Control & PROS Motion | Tuned `ExpoDriveCurve`, `arcade`/`curvature`, `COAST` brake policy, and clean subsystem loops. |
| [LemLib Autonomous Code Patterns and Library Usage](/lessons/lemlib-auton-patterns/) | Recommended | PROS Motion & Odometry | Field coordinates (`±72 in`), `async = true` rules, `waitUntil()` triggers, and safe aborts. |

## 2. Pathing & Localization

Move from calibrated tracking wheels and 2D odometry to smooth motion chaining, Pure Pursuit splines, and wall-sensor pose resets.

| Lesson | Priority | Prerequisites | Competition outcome |
|---|---|---|---|
| [Tracking-Wheel Calibration](/lessons/tracking-wheel-calibration/) | Recommended | Sensor Feedback & tracking wheels | Measure true effective wheel diameter and perpendicular offsets via push/spin tests. |
| [Odometry and Path Following](/lessons/odometry-and-path-following/) | Recommended | Tracking calibration & PROS Motion | Verify `(x, y, theta)` pose before `moveToPoint`, `moveToPose`, and path following. |
| [Motion Chaining & Boomerang Control](/lessons/motion-chaining-and-boomerang/) | Stretch | PROS Motion & Odometry | Save autonomous time with `minSpeed`, `earlyExitRange`, and `pid_wait_quick_chain()`. |
| [Pure Pursuit & Path.Jerryio Workflow](/lessons/pure-pursuit-and-path-generation/) | Stretch | Calibration & Odometry | Export splines from Path.Jerryio into `static/`, load via `ASSET(...)`, and tune lookahead. |
| [Distance-Sensor Wall Resets & MCL](/lessons/distance-wall-resets-and-mcl/) | Stretch | Odometry & Distance Sensor | Reset odometry against `±72 in` perimeter walls with cosine projection and 3-gate outlier rejection. |

## 3. Subsystems & Match Systems

Build reliable closed-loop mechanisms, non-blocking sensor state machines, pre-match Brain selectors, and coordinated 15s / 60s routines.

| Lesson | Priority | Prerequisites | Competition outcome |
|---|---|---|---|
| [Lift Position Control](/lessons/lift-position-control/) | Recommended | Sensor Feedback & PID Tuning | Closed-loop arm/lift control with software travel limits and gravity hold. |
| [Optical Color Sorting & Intake FSM](/lessons/optical-sorting-and-intake/) | Stretch | Driver Control & Optical Sensor | Non-blocking color sort with wrapped red hue check and motor-current jam recovery. |
| [Clean Architecture & Multitasking](/lessons/clean-architecture-and-multitasking/) | Recommended | Entry D / C++ headers | Multi-file `.hpp`/`.cpp` subsystems, `enum class` FSMs, and safe `pros::Task` loops. |
| [Brain Screen Auton Selector & Telemetry](/lessons/brain-screen-selector-and-telemetry/) | Recommended | Driver Control & Match-Ready Routine | Pre-match Brain touchscreen auton selector with battery, IMU, and thermal warnings. |
| [Full 15s Autonomous & Skills Architecture](/lessons/full-auton-and-skills-architecture/) | Stretch | Match-Ready, Chaining, FSM, Tasks | Coordinate drive paths, background lift/intake tasks, `waitUntil` triggers, and wall resets. |
