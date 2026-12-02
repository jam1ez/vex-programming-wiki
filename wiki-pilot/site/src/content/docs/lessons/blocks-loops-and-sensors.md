---
title: Use Loops, Conditions, and Sensors
description: Repeat an action safely and branch on live sensor readings instead of blind timing.
lesson:
  stage: Entry A · Blocks
  minutes: 30
  toolchain: VEXcode V5 Blocks
  hardware: Robot check · offline practice
---

**Hardware** — V5 Brain, charged battery, USB data cable, and one configured sensor (Distance Sensor on Smart Port 4 or Optical/Bumper sensor on a documented port) plus one safely supported drivetrain or unloaded mechanism on Smart Port 1. Keep the chassis stationary for the first sensor-reading check.

## Goal

Use a bounded repeat loop and an `if / else` branch to respond to a sensor reading and stop predictably when the loop ends.

## Prerequisites

Complete [Sequence Drive, Turn, and Mechanism Actions](/lessons/sequence-blocks-actions/) and have one sensor configured in **Devices**.

## Safety and setup

Power off before plugging in a sensor cable. Keep the robot stationary on the stand for the first threshold test so you can test the sensor by hand without unexpected wheel motion. Agree who will press **Stop** before running any test that moves a motor.

## Worked example

### Transferable concept

A **loop** repeats a block of steps a known number of times (or until a safe stop condition is met), while an **`if / else` condition** checks a live measurement against a **threshold** before deciding what to do next.

Boundary cases matter: if the threshold condition is `distance < 150 mm`, a reading of `150 mm` is **false** and takes the `else` branch, whereas `149 mm` is **true**. Always choose a **bounded** loop (such as `repeat (3)` or a timeout) instead of an unbounded `forever` loop during autonomous tests so the program stops on its own.

| Sample | Sensor reading (mm) | Condition (`reading < 150`) | Branch taken | Counter after step |
|---:|---:|---|---|---:|
| 1 | 210 | False | `else` (print `Clear`) | 1 |
| 2 | 150 | False (boundary!) | `else` (print `Clear`) | 2 |
| 3 | 120 | True | `if` (print `Object near`) | 3 · loop exits |

### Toolchain-specific example

Assemble this stack in VEXcode V5 Blocks 4.6 after adding a Distance Sensor named `FrontDistance` on Smart Port 4. Printing to the Brain screen lets you prove the branch logic before commanding any motor.

```text title="VEXcode V5 Blocks 4.6 · bounded sensor check"
when started
  clear all rows
  repeat (3)
    if <(FrontDistance object distance in [mm]) < (150)> then
      print [Object near]
    else
      print [Clear]
    end
    set cursor to next row
    wait (0.5) seconds
  end
  print [Check finished]
```

Once the screen output matches your hand movements in front of the sensor, you can replace the `print` blocks in a second supervised test with a low-speed (15%) drive-until-near loop that also includes a `3.0` second safety timeout.

## Practice task

1. Run the 3-sample loop while keeping the robot stationary. Move a notebook or game piece closer and farther across the `150 mm` threshold between samples.
2. Change the threshold from `150 mm` to `200 mm` and change the repeat count from `3` to `4`. Predict which readings flip branches before running again.
3. Stretch: insert `reset timer` right before a `wait until <(FrontDistance object distance in [mm]) < (150) or (timer > 3.0)>` stop guard for a 15% velocity bench test with wheels clear of the table.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | On paper, trace the 3-sample loop for readings `120`, `180`, and `150` mm with a `150 mm` threshold. | Names the branch taken for every reading, including the `150` edge case. |
| Match | Run the loop on the stand, moving an object across the threshold between samples. | Each Brain line matches the branch you predicted before the run. |
| Challenge | Add the `wait until` distance-or-timer guard and test it with nothing in front of the sensor. | The motor stops by the `3.0 s` timer with no object present. |

## Completion check

- Show live readings on both sides of your chosen threshold (`<` and `>=`) and explain what happens right at the boundary value.
- Show that the loop exits cleanly after the configured number of iterations without pressing Stop manually.
- Use [How to Use Checkpoints](/start-here/how-to-use-checkpoints/) to mark this lesson passed for the current session, then continue to [Translate a Routine to C++ and Extract Functions](/lessons/blocks-to-cpp-translation/).

## Robot-free option

Trace the following five sensor readings in order through `repeat (4)` with threshold `distance < 180 mm`: `220, 180, 179, 95, 40`. Write the exact lines printed on the Brain screen (the four loop readings plus the final line after the loop) and identify which reading is never reached because the loop stops after four samples. (Answers: `Clear`, `Clear`, `Object near`, `Object near`, followed by `Check finished`, and `40` is never read.)

## Sources and version notes

Reference baseline is VEXcode V5 Blocks 4.6. Installed app version and Brain firmware pending school verification. [V5 Distance Sensor overview](https://kb.vex.com/hc/en-us/articles/360050927131-Using-the-V5-Distance-Sensor) · [VEXcode Blocks Control](https://api.vex.com/v5/home/blocks/control/index.html)
