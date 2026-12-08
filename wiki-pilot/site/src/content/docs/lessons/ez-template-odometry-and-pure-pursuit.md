---
title: EZ-Template Odometry and Pure Pursuit
description: Add tracking wheels to an EZ-Template v3.2.2 robot, set the starting pose, and drive to points, poses, and multi-point paths with pid_odom_set.
lesson:
  stage: Elective · EZ-Template & PROS · Advanced
  minutes: 45
  toolchain: PROS 4 · EZ-Template v3.2.2
  hardware: Robot check · offline practice
---

**Hardware** — PROS 4 + EZ-Template v3.2.2 robot with an IMU, optional tracking wheels on Rotation Sensors, and marked field tiles.

## Goal

Set up EZ-Template odometry, confirm the pose matches tape marks, and use `pid_odom_set` for single points, boomerang poses, and multi-point pure pursuit paths.

## Prerequisites

Complete [EZ-Template Autonomous Patterns](/lessons/ez-template-auton-patterns/) and [Tracking-Wheel Calibration](/lessons/tracking-wheel-calibration/) if your robot has tracking wheels.

## Safety and setup

- Do a disabled push test before any enabled odometry motion.
- Keep speeds at `60–80` out of `127` until the pose matches floor marks.
- Keep a partner on the disable switch; a wrong sign can drive the robot away from the target.

## Worked example

### Transferable concept

EZ-Template's frame: `+x` is right, `+y` is forward, and `+theta` is clockwise. A routine usually starts at `(0, 0)` facing `0°`.

| EZ-Template call | What it does |
|---|---|
| `chassis.odom_xyt_set(0_in, 0_in, 0_deg)` | Sets the starting pose |
| `chassis.pid_odom_set({{0_in, 24_in}, fwd, 110})` | Drives to a point |
| `chassis.pid_odom_set({{24_in, 24_in, 90_deg}, fwd, 110})` | Adding an angle makes it a boomerang move that arrives at that heading |
| `chassis.pid_odom_set({{{6_in, 10_in}, fwd, 110}, {{0_in, 30_in}, fwd, 110}}, true)` | A list of points is followed with pure pursuit; `true` enables slew |
| `chassis.pid_odom_set(24_in, 110, true)` | Straight drive that uses odometry for heading and distance |
| `chassis.pid_turn_set({24_in, 24_in}, fwd, 90)` | Turns to face a point |
| `chassis.pid_wait_until_index(1)` | Waits until the robot passes point index `1` of a path |
| `rev` instead of `fwd` | Drives to the point backward |

### Toolchain-specific example

Tracking wheels are declared next to the chassis in `src/main.cpp` and attached in `initialize()`:

```cpp title="PROS 4 + EZ-Template v3.2.2 · tracking wheels (illustrative)"
// Port (negative reverses), wheel diameter, distance from wheel to robot center
ez::tracking_wheel horiz_tracker(8, 2.75, 4.0);
ez::tracking_wheel vert_tracker(9, 2.75, 4.0);

void initialize() {
  // ...
  chassis.odom_tracker_back_set(&horiz_tracker);  // wheel behind the center
  chassis.odom_tracker_left_set(&vert_tracker);   // wheel left of the center
  // ...
}
```

Pushing the robot forward and right by hand should make the trackers read positive. If one reads negative, make its port negative.

Odometry tuning constants live in `default_constants()`:

```cpp title="PROS 4 + EZ-Template v3.2.2 · odometry constants (illustrative)"
chassis.pid_odom_angular_constants_set(6.5, 0.0, 52.5);
chassis.pid_odom_boomerang_constants_set(5.8, 0.0, 32.5);
chassis.pid_odom_turn_exit_condition_set(90_ms, 3_deg, 250_ms, 7_deg, 500_ms, 750_ms);
chassis.pid_odom_drive_exit_condition_set(90_ms, 1_in, 250_ms, 3_in, 500_ms, 750_ms);

chassis.odom_turn_bias_set(0.9);              // turning priority in odom motions (max 1.0)
chassis.odom_look_ahead_set(7_in);            // pure pursuit look-ahead
chassis.odom_boomerang_distance_set(16_in);   // max carrot distance from the target
chassis.odom_boomerang_dlead_set(0.625);      // how aggressive the end of boomerang is
```

A routine that uses all three motion types:

```cpp title="PROS 4 + EZ-Template v3.2.2 · odometry routine (illustrative)"
void odom_route() {
  chassis.odom_xyt_set(0_in, 0_in, 0_deg);

  // 1. Single point
  chassis.pid_odom_set({{0_in, 24_in}, fwd, 100});
  chassis.pid_wait();

  // 2. Path through (12, 30) to (24, 36); start intake after passing index 0
  chassis.pid_odom_set({{{12_in, 30_in}, fwd, 100},
                        {{24_in, 36_in}, fwd, 100}},
                       true);
  chassis.pid_wait_until_index(0);
  intake.move(127);
  chassis.pid_wait();

  // 3. Boomerang back to the start, arriving facing 0 deg
  chassis.pid_odom_set({{0_in, 0_in, 0_deg}, rev, 90});
  chassis.pid_wait();
  intake.move(0);
}
```

<details>
<summary>Check your work: robot starts at <code>(0, 0)</code> facing <code>0°</code> and is pushed 10 in while facing <code>90°</code>. What should the pose read?</summary>

Facing `90°` points along `+x`, so the pose should read about `(10, 0, 90°)`. If `x` goes negative, a tracker sign or the IMU direction does not match EZ-Template's frame.

</details>

## Practice task

1. With the robot disabled, set `(0, 0, 0°)`, push it 24 in forward, then spin it 360° by hand. Compare the printed pose with the tape.
2. Run the single-point move to `(0, 24)` three times and measure the final error.
3. Change `odom_look_ahead_set()` between two values on the same path and compare how closely the robot follows it.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Do the disabled push and spin test. | `y` rises when pushed forward and `(x, y)` returns near `(0, 0)` after the spin. |
| Match | Run the single-point move three times. | All three end within your agreed tolerance of `(0, 24)`. |
| Challenge | Compare two look-ahead values on one path. | You record which value tracked better and keep it. |

<details>
<summary>Common mistake: the robot drives the wrong way or circles the target</summary>

- **Symptom:** The first odometry move heads away from the point or orbits it.
- **Fix:** Re-check tracker signs and the IMU direction with the disabled push test before changing any constants.

</details>

## Completion check

1. Show the disabled push and spin results next to the tape measurements.
2. Show a single-point move and one path or boomerang move that end within tolerance.
3. Explain when you would use a point, a pose with an angle, or a list of points.
4. Mark this lesson passed in the current session.

## Robot-free option

On graph paper, plot the three moves in `odom_route()` from `(0, 0, 0°)`. Mark where `pid_wait_until_index(0)` releases the intake and which way the robot faces on the return move. Floor tests are still required for the checkpoint.

## Sources and version notes

Reference baseline: PROS 4 + EZ-Template v3.2.2. Call forms and constants follow the v3.2.2 example project and odometry documentation. Robot behavior not bench-verified for this page. [EZ-Template Odom Movements](https://ez-robotics.github.io/EZ-Template/tutorials/odom_movements)
