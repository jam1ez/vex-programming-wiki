---
title: Sequence Drive, Turn, and Mechanism Actions
description: Predict the order of three Blocks actions and change one timing or distance value.
lesson:
  stage: Entry A · Blocks
  minutes: 25
  toolchain: VEXcode V5 Blocks
  hardware: Robot check · offline practice
---

**Hardware** — V5 practice chassis with a configured Drivetrain and one unloaded mechanism that can be tested safely. A mentor verifies the named devices.

## Goal

Write a sequence that drives, turns, runs one brief mechanism action, and reliably stops.

## Prerequisites

[First Blocks Program](/lessons/first-blocks-program/) and a configured drivetrain.

## Safety and setup

First test supported with the wheels clear, and verify **Stop** access. Test mechanisms separately with their safe travel limits. Use a clear, marked area for the complete sequence.

## Worked example

![VEXcode V5 Blocks stack showing blocking spin for 90 degrees moves and the expand arrow for non-waiting execution.](/figures/vexcode-blocks-spin-for.png)

Use the blocking form of the distance and turn blocks (`and wait`, the default). The next step starts after the current one completes. Compare that with the nonblocking (`and don't wait`) option before combining concurrent actions:

| Block form | Execution behavior | When to use |
|---|---|---|
| **Waiting (blocking)** | Halts the stack until the target distance/angle or timeout completes | Safe step-by-step sequences (`drive`, then `turn`, then `mechanism`) |
| **Non-waiting (`and don't wait`)** | Starts the motor command and advances immediately to the next block | Only when intentionally running a mechanism concurrently with a drive |

```text title="VEXcode V5 Blocks · stack to assemble"
when started
  set drive velocity to 15 %
  set turn velocity to 15 %
  drive forward for 100 mm
  turn right for 45 degrees
  spin Mechanism forward
  wait 0.2 seconds
  stop Mechanism
  stop driving
```

Set the mechanism to a mentor-approved low speed before running. If the mechanism keeps spinning after `0.2` seconds, check that `stop Mechanism` uses the exact same device name and is not skipped inside an unused branch.

<details>
<summary>Check your prediction: what happens if turn right has "and don't wait" checked?</summary>

`spin Mechanism forward` starts at almost the exact same moment as the turn, and `wait 0.2 seconds` + `stop driving` may cut off the 45° turn early before the robot finishes turning.

</details>

## Practice task

Mark the starting pose. Change just the turn angle (`45` to `90` degrees) and predict where the robot will face. Compare two runs. For a second exercise, trace how an indefinite `spin` without a `stop` block differs from a bounded action.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Predict the final heading when the turn changes from `45` to `90` degrees. | The prediction matches the robot within your marked tolerance. |
| Match | Run the drive, turn, and mechanism sequence twice from the marked start. | Both runs end in the same marked zone, and every action stops. |
| Challenge | Trace a version with an indefinite `spin` and no `stop` block, then fix it. | You explain the runaway risk and the fixed version stops on its own. |

## Completion check

Show the drive, turn, and mechanism actions in order and verify everything stops. Explain which one change produced the different result. Mark **Sequence Drive, Turn, and Mechanism Actions** passed, then continue to [Use Loops, Conditions, and Sensors](/lessons/blocks-loops-and-sensors/).

## Robot-free option

Trace the stack on a paper field and mark when the mechanism starts. Draw a second trace showing what could happen if the drive and turn blocks were set not to wait. The checkpoint requires a robot.

## Sources and version notes

VEXcode V5 Blocks reference. Use the mentor-approved configured drivetrain. [Turning in VEXcode](https://api.vex.com/v5/home/vexcode_tutorials/turning.html) · [Smart Motor blocks](https://api.vex.com/v5/home/blocks/motion/smart_motor.html)
