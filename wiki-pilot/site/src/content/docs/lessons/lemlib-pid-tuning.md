---
title: "LemLib PID Tuning"
description: "Tune LemLib v0.5.6 angular and lateral controllers in the order the LemLib docs recommend: kP and kD first, kI only if needed, then exit conditions and slew."
lesson:
  stage: Elective · LemLib & PROS · Beginner–Intermediate
  minutes: 50
  toolchain: PROS 4 · LemLib v0.5.6
  hardware: Robot check · offline practice
---

**Hardware** — The robot from [LemLib Install and First Move](/lessons/lemlib-install-and-first-move/), a charged battery, cool motors (below `45 °C`), and a marked start position on field tiles.

## Goal

Tune the angular (turning) controller, then the lateral (driving) controller, so turns and drives settle quickly without oscillating. Change one value at a time and keep a log.

## Prerequisites

Complete [LemLib Install and First Move](/lessons/lemlib-install-and-first-move/) and the transferable [PID Tuning Lab](/lessons/pid-tuning-lab/), which explains what P, I, and D do.

## Safety and setup

- Test from the same marked start every time, on a fresh battery.
- Keep a partner on the disable switch. A badly tuned controller can oscillate hard.
- Stop and let motors cool if any drive motor reaches `55 °C`; gains tuned on hot motors will be wrong on cool ones.

## Worked example

### How LemLib's controller settings are laid out

```cpp title="PROS 4 + LemLib v0.5.6 · ControllerSettings fields"
lemlib::ControllerSettings angularController(
    2,    // kP
    0,    // kI
    10,   // kD
    3,    // anti-windup range
    1,    // small error range
    100,  // small error timeout (ms)
    3,    // large error range
    500,  // large error timeout (ms)
    0     // maximum acceleration (slew)
);
```

### Step 1: Tune angular kP and kD

While tuning kP and kD, turn everything else off so only P and D act. Set kI, the anti-windup range, both error ranges, both timeouts, and slew to `0`:

```cpp title="PROS 4 + LemLib v0.5.6 · angular tuning settings (illustrative)"
lemlib::ControllerSettings angularController(2, 0, 10, 0, 0, 0, 0, 0, 0);
```

Use a turn with a very long timeout so the controller can show you how it settles:

```cpp title="PROS 4 + LemLib v0.5.6 · angular tuning test"
void autonomous() {
  chassis.setPose(0, 0, 0);
  chassis.turnToHeading(90, 100000);
}
```

Then repeat this loop:

1. Raise **kP** until the robot overshoots and oscillates around `90°`.
2. Raise **kD** until the oscillation stops.
3. Repeat steps 1–2 until no amount of kD stops the oscillation. Then go back to the last kP and kD that settled cleanly.

Log every trial: kP, kD, peak heading, final heading, and roughly how long it took to settle.

### Step 2: Only if needed, tune angular kI

kI is a last resort for a robot that settles a little short every time.

1. Turn the robot to several targets between `10°` and `180°` and record the steady-state error for each.
2. Average those errors, then add `50%`. Use that as the **anti-windup range**, so kI only acts near the target.
3. Raise kI in small steps until the steady-state error goes away without new oscillation.

### Step 3: Tune lateral kP and kD

Repeat Step 1 for driving. Zero the extra lateral settings, and use a long timeout:

```cpp title="PROS 4 + LemLib v0.5.6 · lateral tuning test (illustrative)"
lemlib::ControllerSettings lateralController(10, 0, 3, 0, 0, 0, 0, 0, 0);

void autonomous() {
  chassis.setPose(0, 0, 0);
  chassis.moveToPoint(0, 24, 100000);
}
```

If you need lateral kI, use moves between `5 in` and `48 in` to measure the steady-state error, then follow Step 2.

### Step 4: Exit conditions and slew

Once both controllers settle well, add exit conditions back so motions finish in a reasonable time. Start from the LemLib defaults (`1` / `100 ms` small error, `3` / `500 ms` large error), then shrink the timeouts while the robot still ends inside your tolerance.

For slew (maximum acceleration) on the lateral controller, start high and lower it until the wheels stop slipping or the robot stops tipping at launch. LemLib's docs test this with:

```cpp title="PROS 4 + LemLib v0.5.6 · slew test"
chassis.setPose(0, 0, 0);
chassis.moveToPoint(0, 48, 10000);
```

## Practice task

1. Tune angular kP and kD with the long-timeout `turnToHeading(90, 100000)` test and keep a trial log.
2. Tune lateral kP and kD with `moveToPoint(0, 24, 100000)`.
3. Restore exit conditions and run five `90°` turns and five `24 in` drives with normal timeouts.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Write the angular tuning settings with every extra value zeroed. | Only kP and kD are non-zero. |
| Match | Tune angular kP and kD and log at least six trials. | Final settings reach `90°` with no sustained oscillation, and the log shows one change per trial. |
| Challenge | Tune lateral kP and kD, restore exit conditions, and run five drives. | All five drives end within your agreed tolerance and none hits the timeout. |

<details>
<summary>Check your work: the robot oscillates around <code>90°</code> and raising kD makes it buzz or jitter</summary>

kD is now amplifying sensor noise. Go back to the last kD that settled cleanly and lower kP slightly instead.

</details>

<details>
<summary>Common mistake: tuning with the error ranges and timeouts still on</summary>

- **Symptom:** Motions stop early and look tuned, but end in a different place each time.
- **Fix:** Zero the error ranges and timeouts while tuning kP and kD, so you see the controller's real behavior. Add them back last.

</details>

## Completion check

1. Show the trial log for angular and lateral tuning, one change per trial.
2. Demonstrate five turns and five drives that end within tolerance with normal timeouts.
3. Mark this lesson passed and continue to [LemLib Project Structure and Library Conventions](/lessons/lemlib-project-conventions/).

## Robot-free option

Given this angular log, pick the next change: kP `2`/kD `10` settles at `90.4°`; kP `4`/kD `10` overshoots to `97°` and oscillates; kP `4`/kD `20` overshoots to `92°` and settles. (Answer: keep kP `4`, raise kD a little more and re-test before raising kP again.) Tuning itself needs the robot.

## Sources and version notes

Reference baseline: PROS 4 + LemLib v0.5.6. Procedure and test code follow the [LemLib v0.5.6 PID tuning tutorial](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/4_pid_tuning.html). Robot behavior not bench-verified for this page.
