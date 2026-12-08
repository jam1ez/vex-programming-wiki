---
title: EZ-Template Autonomous Patterns
description: Write EZ-Template v3.2.2 autonomous routines with drive, turn, and swing PID, the right wait for each step, mid-motion triggers, chaining, slew, and mirrored sides.
lesson:
  stage: Elective · EZ-Template & PROS · Intermediate
  minutes: 40
  toolchain: PROS 4 · EZ-Template v3.2.2
  hardware: Robot check · offline practice
---

**Hardware** — PROS 4 + EZ-Template v3.2.2 robot with a calibrated IMU, competition switch, and marked field tiles.

## Goal

Write clear EZ-Template autonomous routines by choosing the right motion call for each step, the right wait after it, and a safe way to run the same routine on the other side of the field.

## Prerequisites

Complete [PROS Motion Workshop](/lessons/pros-motion-workshop/) and [EZ-Template Project Structure and Library Conventions](/lessons/ez-template-project-conventions/).

## Safety and setup

- Start every routine from a marked tape position and record it in the routine's comment.
- Keep speeds low (`60–80` out of `127`) and test each motion alone before combining.
- Keep a partner on the disable switch for every floor test.

## Worked example

### Transferable concept

EZ-Template motions start a PID target and return immediately. A **wait** call decides when the next line runs. Most autonomous bugs are the wrong wait.

| Call | What it does | Use it when |
|---|---|---|
| `chassis.pid_drive_set(24_in, 110)` | Drives straight, holding heading | Straight moves; negative distance drives backward |
| `chassis.pid_drive_set(36_in, 110, true)` | Same, with slew at the start | Long drives; only when the distance is longer than the slew distance plus a few inches |
| `chassis.pid_turn_set(90_deg, 90)` | Turns in place to an absolute heading | Heading changes |
| `chassis.pid_swing_set(ez::LEFT_SWING, 45_deg, 110, 45)` | Drives the **left** side with PID; the right side runs at the last value (`45`) or holds at `0` | Arcs around a corner |
| `chassis.pid_wait()` | Waits until the full exit condition settles | Before scoring, clamping, or the last move |
| `chassis.pid_wait_until(12_in)` | Waits until that much of the move is done | Starting a mechanism mid-drive |
| `chassis.pid_speed_max_set(40)` | Changes the speed cap of the running motion | Slowing down near the end of a drive |
| `chassis.pid_wait_quick_chain()` | Exits early near the target and carries speed into the next move | Transit moves; never before a precise action |

`pid_turn_set` targets are **absolute** headings measured from where the IMU was reset in `autonomous()`, so `90_deg` twice does not turn 180°.

### Toolchain-specific example

```cpp title="PROS 4 + EZ-Template v3.2.2 · src/autons.cpp routine (illustrative)"
// Start: back edge on the tape line, facing away from the goal
void red_left() {
  // 1. Back into the goal, then clamp only after the drive settles
  chassis.pid_drive_set(-24_in, 80);
  chassis.pid_wait();
  clamp.set(true);
  pros::delay(150);

  // 2. Turn toward the next game piece
  chassis.pid_turn_set(90_deg, 80);
  chassis.pid_wait();

  // 3. Start the intake partway through the drive, slow down near the end
  chassis.pid_drive_set(30_in, 100, true);
  chassis.pid_wait_until(12_in);
  intake.move(127);
  chassis.pid_wait_until(24_in);
  chassis.pid_speed_max_set(40);
  chassis.pid_wait();

  // 4. Swing around the corner (left side drives, right side runs at 30)
  chassis.pid_swing_set(ez::LEFT_SWING, 180_deg, 90, 30);
  chassis.pid_wait();
  intake.move(0);
}
```

### Chaining transit moves

Chaining saves the settle time on moves that only get the robot somewhere. Keep a full `pid_wait()` on the last move and before any scoring step.

```cpp title="PROS 4 + EZ-Template v3.2.2 · chained transit moves (illustrative)"
void transit_example() {
  chassis.pid_drive_set(24_in, 110);
  chassis.pid_wait_quick_chain();   // carry speed into the turn

  chassis.pid_turn_set(45_deg, 90);
  chassis.pid_wait_quick_chain();

  chassis.pid_drive_set(18_in, 80);
  chassis.pid_wait();               // full settle at the target
}
```

How early a chained move exits is set in `default_constants()`:

```cpp title="PROS 4 + EZ-Template v3.2.2 · chain and slew constants (illustrative)"
chassis.pid_turn_chain_constant_set(3_deg);
chassis.pid_swing_chain_constant_set(5_deg);
chassis.pid_drive_chain_constant_set(3_in);

chassis.slew_turn_constants_set(3_deg, 70);
chassis.slew_drive_constants_set(3_in, 70);
chassis.slew_swing_constants_set(3_in, 80);
```

### Running a routine on the other side

`chassis.odom_theta_flip()` flips turn directions, so a routine tested on one side can run as its mirror image. Before relying on it, check this season's field: if the two starting positions are a mirror of each other, a flip is correct; if they are a 180° rotation, the same routine runs unflipped from the rotated start. Test the flipped routine on its own side before a match.

```cpp title="PROS 4 + EZ-Template v3.2.2 · mirrored routine (illustrative)"
void blue_right() {
  chassis.odom_theta_flip();  // mirror turn directions
  red_left();
}
```

Declare `blue_right()` in `autons.hpp` and add it to `autons_add()`.

## Practice task

1. Run `red_left()` one step at a time, adding the next step only after the previous one works three times in a row.
2. Replace one `pid_wait()` on a transit move with `pid_wait_quick_chain()` and compare total time over three runs.
3. Add a `pid_wait_until()` trigger for a mechanism and record where on the field it actually starts.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | For each line of `red_left()`, write whether the robot is moving or stopped when the next line runs. | Correctly marks every `pid_wait_until()` step as still moving. |
| Match | Chain one transit move and keep the final move settled. | Total time drops and the final position stays within your tolerance. |
| Challenge | Run the mirrored routine on the other side five times. | Five logged trials with any failure traced to its first step. |

<details>
<summary>Check your work: what happens if <code>clamp.set(true)</code> comes right after <code>pid_drive_set(-24_in, 80)</code> with no wait?</summary>

`pid_drive_set` returns immediately, so the clamp fires at the starting tile before the robot reaches the goal. Put `chassis.pid_wait();` between them.

</details>

<details>
<summary>Common mistake: two <code>pid_turn_set(90_deg, ...)</code> calls only turn the robot once</summary>

- **Symptom:** The second turn does nothing.
- **Fix:** Turn targets are absolute headings. Use `180_deg` for the second turn.

</details>

## Completion check

1. Show a routine that uses `pid_wait()` before every scoring action and at least one `pid_wait_until()` trigger.
2. Show timed runs with and without chaining on a transit move.
3. Explain how `ez::LEFT_SWING` decides which side moves, and how your team runs the routine on the other side.
4. Mark this lesson passed and continue to [EZ-Template Odometry and Pure Pursuit](/lessons/ez-template-odometry-and-pure-pursuit/).

## Robot-free option

Starting at heading `0°`, trace the robot's heading after each line of `red_left()`. Then mark every point where a mechanism could act while the drive is still moving. A floor test is still required for the checkpoint.

## Sources and version notes

Reference baseline: PROS 4 + EZ-Template v3.2.2. Constants and wait behavior follow the v3.2.2 example project and documentation. Robot behavior not bench-verified for this page. [EZ-Template Swing Movements](https://ez-robotics.github.io/EZ-Template/tutorials/swing_movements) · [EZ-Template Mirroring Autons](https://ez-robotics.github.io/EZ-Template/tutorials/mirror_autons)
