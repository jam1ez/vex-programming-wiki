---
title: First Match Autonomous
description: Build a short routine that a teammate can start, run and reproduce.
lesson:
  stage: Shared stage 2
  minutes: 35
  toolchain: VEXcode C++ or a team PROS starter
  hardware: Robot check · offline practice
---

**Hardware** — Configured V5 chassis, field control or a competition switch, tape for the start and target, and a team-approved test area. Use a mechanism only after you have tested it separately.

## Goal

Write a short autonomous from reusable moves and measure how reliably it finishes.

## Prerequisites

[Verify Competition Modes](/lessons/verify-competition-modes/) first. Bring one movement you can start and stop predictably.

## Safety and setup

Mark the starting position, heading and clearance boundary. Start with a supported chassis and one low-output move. Verify disable before testing on the floor. For each floor attempt, keep clear and have a partner ready to disable.

## Worked example

A two-move routine can drive to a tape line and make a short turn toward a second mark. Add a scoring or mechanism action only when both moves work individually. Decide before testing what counts as success. For example, both moves complete within their allotted time, and the robot finishes inside your marked target zone.

| Step | Intended result | When to stop or abort |
|---|---|---|
| Drive | Reach the first mark. | Stop within tolerance. On timeout, stop and skip the next step. |
| Turn | Finish facing the target. | Stop inside the heading tolerance or abort at its timeout. |
| Optional mechanism | Perform one scoring action. | Use its safe travel limit and stop condition. |

**VEXcode V5 C++ worked example**

```cpp title="VEXcode V5 C++ 4.6 · bounded two-move autonomous helper (illustrative)"
bool driveTimedChecked(int speedPct, int durationMs) {
  vex::timer stepTimer;
  LeftDrive.spin(vex::forward, speedPct, vex::percent);
  RightDrive.spin(vex::forward, speedPct, vex::percent);
  while (stepTimer.time(vex::msec) < durationMs) {
    if (!Competition.isEnabled() || !Competition.isAutonomous()) {
      LeftDrive.stop(vex::brake);
      RightDrive.stop(vex::brake);
      return false;
    }
    vex::wait(20, vex::msec);
  }
  LeftDrive.stop(vex::brake);
  RightDrive.stop(vex::brake);
  return true;
}
```

**Transferable pseudocode**

```text
on autonomous:
  if drive_to_mark finishes within tolerance and before timeout:
    if turn_to_target finishes within tolerance and before timeout:
      perform the separately tested scoring action, if fitted
  go to the agreed safe stop
```

In **VEXcode V5 C++**, place the routine in the registered Autonomous callback from the [competition template lesson](/lessons/ccc-to-vex-template/). Begin with a short timed drive and turn within the marked area. Prepare the feedback-based completion checks in [Sensor Feedback](/lessons/sensor-feedback/); a timed movement alone cannot prove that the robot reached its mark.

<details>
<summary>Show paste-ready <code>autonomous()</code> callback for VEXcode C++</summary>

```cpp title="VEXcode V5 C++ 4.6 · paste inside src/main.cpp autonomous() callback (illustrative)"
void autonomous() {
  if (!driveTimedChecked(20, 700)) return; // Drive to first tape mark
  vex::wait(150, vex::msec);

  // Short capped turn toward target mark
  LeftDrive.setTimeout(1000, vex::msec);
  RightDrive.setTimeout(1000, vex::msec);
  LeftDrive.spinFor(vex::forward, 180, vex::degrees, 20, vex::velocityUnits::pct, false);
  RightDrive.spinFor(vex::reverse, 180, vex::degrees, 20, vex::velocityUnits::pct, true);

  LeftDrive.stop(vex::brake);
  RightDrive.stop(vex::brake);
}
```

</details>

In a **PROS** starter, use its `autonomous()` entry point. Use the exact versioned chassis calls your team uses. LemLib and EZ-Template differ in how they wait and cancel. A wait returning can allow code to continue while a controller still drives. Verify the library’s cancellation and motion behavior before adding an overlapping action. [LemLib motion chaining](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/8_motion_chaining.html) · [EZ-Template exiting movements](https://ez-robotics.github.io/EZ-Template/tutorials/exiting_movements)

## Practice task

Test each move independently. Run the same sequence from the marked start at least five times. Record whether each trial met your criterion and the first failed step. Try one deliberately short timeout on a safe test, then confirm the next movement is skipped.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Draw the two-move route with the start pose, target zone, and a timeout for each move. | Every step has a written success criterion and a timeout. |
| Match | Run the full sequence five times from the marked start. | The trial sheet shows each result and the first failed step, including failures. |
| Challenge | Force one short timeout on a supervised test. | The robot stops safely and every later move is skipped. |

## Completion check

A teammate can reproduce your setup and run the complete routine. Show the trial sheet, including failures, and demonstrate a stop on timeout or disable. Explain what you would change first to improve reliability.

## Robot-free option

Draw the route on paper. Mark the starting pose, target, turn direction and the maximum time for each step. Trace the routine for a drive failure and a successful drive followed by a turn failure. The final reliability evidence requires a robot.

## Sources and version notes

VEXcode V5 C++ and PROS 4 are framework references. LemLib v0.5.6 and EZ-Template v3.2.2 are library references. Record the actual project version and motor layout at the bench.
