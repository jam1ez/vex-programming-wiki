---
title: Match-Ready Routine
description: Qualify a repeatable routine, catch failed steps, and verify the autonomous-to-driver transition.
lesson:
  stage: Shared stage 5
  minutes: 45
  toolchain: VEXcode C++ or team PROS starter
  hardware: Robot check · offline practice
---

**Hardware** — Practice field with game props, competition robot, Controller, and field control or competition switch.

## Goal

Qualify one autonomous routine across **both field sides** to an agreed reliability target, handle failed moves safely, and verify the Autonomous → Disabled → Driver transition.

## Prerequisites

Complete [Sensor Feedback](/lessons/sensor-feedback/) and [PID Tuning Lab](/lessons/pid-tuning-lab/), with working driver control.

## Safety and setup

- Freeze mechanical changes for the trial block and keep your previous stable build ready for rollback.
- Test every mechanism individually before combining it with drivetrain moves.
- Agree on the pass bar with your mentor beforehand (for example **8/10 clean runs per side**).

## Worked example

### Transferable concept

```text title="Autonomous failure-safe state flow"
PRECHECK → DRIVE_TO_MARK → TURN_TO_TARGET → SCORE → FINISH
                  │               │          │
                  └──── failure, timeout, or disable ────→ SAFE STOP
```

- **Never infer success just because a function returned.** Confirm pose or timeout status before actuating a clamp or lift.
- **Mirroring geometry:** Reflecting across the Y-axis (`X = 0` centerline) maps `(x, y, heading)` to `(-x, y, -heading)` when `+y` is forward and `+theta` is clockwise—check this season's field symmetry first (some games are 180° rotationally symmetric rather than mirrored) and verify asymmetric mechanisms physically on both sides!

### Side selection & mirroring examples

```cpp title="PROS 4 + EZ-Template v3.2.2 · Brain selector & X-axis flip (illustrative game example)"
void red_right_auton();
void blue_left_auton();

// Register inside initialize()
ez::as::auton_selector.autons_add({
  {"Red Right\nScores 2 game pieces", red_right_auton},
  {"Blue Left (Mirrored)\nMirrors Red Right", blue_left_auton},
});

void blue_left_auton() {
  chassis.odom_x_flip(); // Mirrors X coordinates and turn headings (check field symmetry first)
  red_right_auton();
}
```

```cpp title="PROS 4 + LemLib v0.5.6 · explicit side sign"
void runCornerAuton(bool isBlueSide) {
  const float sign = isBlueSide ? -1.0f : 1.0f;
  chassis.setPose(sign * -48.0f, -24.0f, sign * 90.0f);
  chassis.moveToPoint(sign * -24.0f, -24.0f, 1400);
  chassis.turnToHeading(sign * 0.0f, 900);
  chassis.waitUntilDone();
}
```

## Practice task

1. Log 10 trials on Red and 10 trials on Blue (side, revision, starting pose, end pose, first failed step).
2. Run a full simulated match (`15 s` Auton → Disabled → `1:45` Driver) on the competition switch.
3. Practice restoring your previous known-good routine once to verify pit recovery.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Prepare a trial sheet with side, revision, start pose, end pose, and first failed step columns. | A teammate can fill it in without asking you what any column means. |
| Match | Log ten trials on each field side. | Both sides meet the agreed reliability target, with failures recorded. |
| Challenge | Run a full simulated match on the switch, then restore the known-good routine. | Auton → Disabled → Driver works, and the rollback succeeds within your pit time limit. |

## Completion check

- Meet the agreed reliability target on **both** field sides and demonstrate a full match transition on the competition switch.
- Hand selection instructions and trial notes to a teammate who runs the test without coaching.
- Mark **Match-Ready Routine** passed, then finish with [Team Code Handoff](/lessons/team-code-handoff/).

## Robot-free option

Mirror a 3-point routine `[(0, 0, 0°), (24, 12, 45°), (24, 36, 90°)]` across the Y-axis (**`[(0, 0, 0°), (-24, 12, -45°), (-24, 36, -90°)]`**) and state what action to skip if step 2 exits on timeout.

## Sources and version notes

[LemLib v0.5.6 Motion Chaining](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/8_motion_chaining.html) · [EZ-Template Mirroring](https://ez-robotics.github.io/EZ-Template/tutorials/mirror_autons) · [Auton Testing & Tuning Protocol](/team-workflow/testing-and-tuning-protocol/)
