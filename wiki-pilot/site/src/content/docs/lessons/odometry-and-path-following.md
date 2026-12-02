---
title: Odometry and Path Following
description: Verify an estimated pose before asking a robot to drive to a point or follow a path.
lesson:
  stage: Elective · Pathing & Localization
  minutes: 45
  toolchain: Transferable model · LemLib v0.5.6 example
  hardware: Robot check · offline practice
---

**Hardware** — Documented odometry chassis with Inertial Sensor, calibrated tracking sources, and marked field tiles.

## Goal

Verify that your `(x, y, theta)` pose estimate matches physical floor tape measurements before running `moveToPoint`, `moveToPose`, or Pure Pursuit.

## Prerequisites

Finish [Sensor Feedback](/lessons/sensor-feedback/), [PROS Motion Workshop](/lessons/pros-motion-workshop/), and [Tracking-Wheel Calibration](/lessons/tracking-wheel-calibration/) (if fitted).

## Safety and setup

- Start with a **disabled manual push test** on marked floor tiles before enabling motors.
- Confirm wheel diameter, tracking offsets, and sensor port signs match the robot's physical layout.
- Cap autonomous test speed (`maxSpeed <= 60`) until pose estimates agree with floor marks.

## Worked example

### Transferable concept

Teaching frame: `+x` right, `+y` forward, `+theta` clockwise from `+y`. Pushing `10 in` straight at `heading = 30°` changes `x` by `10 * sin(30°) = +5.0 in` and `y` by `10 * cos(30°) = +8.66 in`. During curves, odometry uses arc-chord projection (see [Control Theory & Robot Math](/toolchains/control-theory-and-math/)) rather than straight-line math.

```text title="Pose verification pipeline"
read wheel deltas + IMU delta
  → apply tracking-wheel offsets & arc projection
  → rotate into global field (x, y, theta)
  → compare Brain screen pose vs. physical tape mark
```

![LemLib v0.5.6 tracking wheel offset diagram measuring signed perpendicular distance from tracking center.](/figures/lemlib-v0.5.6-tracking-wheel-distance.png)

![LemLib v0.5.6 moveToPoint targeting an (x, y) coordinate without enforcing final heading.](/figures/lemlib-v0.5.6-move-to-point.svg)

![LemLib v0.5.6 moveToPose boomerang trajectory reaching both target (x, y) and target heading theta.](/figures/lemlib-v0.5.6-move-to-pose.svg)

Diagrams from LemLib v0.5.6 documentation. Copyright © 2024 Liam Teale and LemLib contributors. [MIT license notice](/figures/lemlib-v0.5.6-LICENSE.txt)

### LemLib v0.5.6 · tracking, pose, and Pure Pursuit

```cpp title="PROS 4 + LemLib v0.5.6 · OdomSensors, moveToPose, and Pure Pursuit"
#include "lemlib/api.hpp"

pros::Rotation verticalEnc(15);
pros::Rotation horizontalEnc(-16); // Negative port reverses encoder sign
pros::Imu imu(20);

lemlib::TrackingWheel verticalWheel(&verticalEnc, lemlib::Omniwheel::NEW_275, -0.5);
lemlib::TrackingWheel horizontalWheel(&horizontalEnc, lemlib::Omniwheel::NEW_275, -2.5);
lemlib::OdomSensors sensors(&verticalWheel, nullptr, &horizontalWheel, nullptr, &imu);

ASSET(example_txt); // Stored in static/example.txt

void autonomous() {
  chassis.setPose(0, 0, 0);

  // 1. Point move (no arrival heading constraint)
  chassis.moveToPoint(0, 24, 1800, {.maxSpeed = 75});

  // 2. Boomerang pose move (x, y, thetaDeg, timeoutMs)
  chassis.moveToPose(24, 36, 90, 2200, {.lead = 0.45, .maxSpeed = 75});

  // 3. Pure pursuit path follow (asset, lookaheadInches, timeoutMs)
  chassis.follow(example_txt, 15, 3500);
  chassis.waitUntilDone();
}
```

Smaller lookahead tracks tighter (can oscillate); larger lookahead cuts corners smoothly.

## Practice task

1. **Warmup:** Push the disabled robot `24 in` straight and rotate `360°` in place; compare `(x, y, theta)` against tape marks.
2. **Match:** Run `moveToPoint(0, 24, 1800)` from `(0, 0, 0)` and measure final floor error.
3. **Challenge:** Run `follow(example_txt, ...)` at `lookahead = 10 in` vs `18 in` around a corner and compare tracking error.

### Graded check-your-work drills

<details>
<summary>Warmup drill: robot pushes <code>20 in</code> straight while facing <code>theta = 60°</code> (<code>+y</code> forward, <code>+x</code> right). Find <code>(dx, dy)</code></summary>

`dx = 20 * sin(60°) = +17.32 in`, `dy = 20 * cos(60°) = +10.00 in`.

</details>

<details>
<summary>Common mistake: robot drives away from <code>(0, 24)</code> or loops in circles during <code>moveToPoint</code></summary>

Usually the vertical tracking wheel sign or IMU heading sign doesn't match LemLib's convention (positive `y` forward, positive `theta` clockwise). Verify signs with a disabled hand push before running motors.

</details>

## Completion check

- Show measured vs. estimated pose with explicit units and frame conventions.
- Explain one physical source of drift (wheel slip, wrong offset, uncalibrated diameter).
- Show repeatable `moveToPoint` / path trials from a marked start, then mark **Odometry and Path Following** passed. Next: [Motion Chaining & Boomerang Control](/lessons/motion-chaining-and-boomerang/).

## Robot-free option

Compute `(dx, dy)` for a `10 in` move at `0°`, `30°`, and `90°` (**`(0, 10)`, `(5.0, 8.66)`, `(10, 0)`**) and sketch how increasing Pure Pursuit lookahead changes a `90°` corner path.

## Sources and version notes

| Resource | Best for |
|---|---|
| [LemLib v0.5.6 Configuration](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/2_configuration.html) | `TrackingWheel`, `OdomSensors`, and coordinate conventions |
| [LemLib v0.5.6 Lateral Motions](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/6_lateral_motion.html) | `moveToPoint` vs. `moveToPose` (`lead`, `horizontalDrift`) |
| [Purdue SIGBots Odometry](https://wiki.purduesigbots.com/software/odometry) | Arc chord derivation and tracking-center math |
| [Purdue SIGBots Pure Pursuit](https://wiki.purduesigbots.com/software/control-algorithms/basic-pure-pursuit) | Lookahead circle intersection and path-smoothing theory |
