---
title: CCC-to-VEX Competition Template
description: Turn a familiar function-and-loop exercise into a V5 project that responds to match modes.
lesson:
  stage: Entry B · VEX setup
  minutes: 40
  toolchain: VEXcode V5 C++
  hardware: Robot check · offline practice
---

**Hardware** — V5 Brain, battery, Controller (`Controller1`), USB cable, and direct-drive chassis (`LeftDrive` port 1, `RightDrive` port 2, 18:1 green cartridges) plus a competition switch or field control.

## Goal

Place initialization, a short autonomous move, and joystick control in their proper Competition Template callbacks and verify every match-mode transition.

## Prerequisites

Read a C++ function, `if`, and loop. Be able to deploy to the Brain and match devices to ports (see [Configure VEX Hardware](/lessons/configure-vex-hardware/) and [Read Controller and Sensor Inputs](/lessons/controller-and-sensor-inputs/)).

## Safety and setup

1. Open a **practice copy** of the VEXcode V5 C++ Competition Template on a mentor-approved Brain slot.
2. In **Devices**, configure `LeftDrive` (port 1), `RightDrive` (port 2), and `Controller1`, and remove any auto-generated Controller drive bindings so your callbacks own both motors.
3. Prop the chassis with wheels clear, disconnect mechanisms, and assign a partner to toggle the competition switch.

## Worked example

### Transferable concept

In contest programming (like CCC), `main()` runs straight from start to finish. On a competition robot, `main()` sets up hardware and registers callbacks—then the field switch decides which callback runs:

![VEX V5 Competition mode lifecycle showing Pre-Auton initialization, Disabled, 15-second Autonomous, mid-match Disabled, and 1:45 Driver Control.](/figures/competition-mode-flow.svg)

### Toolchain-specific example

Keep the generated `vexcodeInit()` call and replace the template's callbacks and `main()` in your source file with this complete program:

```cpp
#include "vex.h"

using namespace vex;

competition Competition;

void stopDrive() {
  LeftDrive.stop(brake);
  RightDrive.stop(brake);
}

void commandMotor(motor& driveMotor, double signedPercent) {
  if (signedPercent == 0.0) {
    driveMotor.stop(brake);
    return;
  }
  directionType direction = signedPercent > 0 ? forward : reverse;
  double speed = signedPercent > 0 ? signedPercent : -signedPercent;
  driveMotor.spin(direction, speed, percent);
}

void autonomous() {
  timer elapsed;
  while (Competition.isEnabled() && Competition.isAutonomous() &&
         elapsed.time(msec) < 500) {
    commandMotor(LeftDrive, 15);
    commandMotor(RightDrive, 15);
    wait(20, msec);
  }
  stopDrive();
}

void usercontrol() {
  while (Competition.isEnabled() && Competition.isDriverControl()) {
    int stick = Controller1.Axis3.position();
    double speed = (stick > -8 && stick < 8) ? 0.0 : stick * 0.20;
    commandMotor(LeftDrive, speed);
    commandMotor(RightDrive, speed);
    wait(20, msec);
  }
  stopDrive();
}

int main() {
  vexcodeInit();
  stopDrive();
  Competition.autonomous(autonomous);
  Competition.drivercontrol(usercontrol);

  while (true) {
    wait(100, msec);
  }
}
```

| Mode | Expected behavior | If something goes wrong |
|---|---|---|
| **Starts disabled** | Setup finishes; wheels stay still | Move any motor commands out of `main()` / `pre_auton` |
| **Autonomous enabled** | Drives forward at `15%` for `0.5 s`, then stops; stick ignored | Check `Competition.autonomous(...)` registration |
| **Disabled mid-motion** | Wheels stop immediately | Verify competition switch link and loop guard |
| **Driver Control enabled** | `Axis3` drives both sides up to `20%`; neutral stops | Check motor port/reversal in **Devices** |

## Practice task

1. **Warmup:** Change the autonomous duration from `500 ms` to `300 ms` and predict how Driver Control behaves.
2. **Match:** Download and test all four rows of the mode table with your partner toggling the competition switch (including disabling mid-autonomous).
3. **Challenge:** Update `usercontrol()` so `Axis3` drives forward/back and `Axis1` turns left/right without removing the `20%` bench cap.

### Graded check-your-work drills

<details>
<summary>Warmup drill: what speed is sent when <code>Axis3</code> reads <code>6</code> with a <code>±8</code> deadband?</summary>

`0.0%` — any stick input strictly inside `(-8, 8)` is zeroed by the deadband so joystick spring jitter cannot creep the robot.

</details>

<details>
<summary>Match drill: trace what happens if you put <code>driveForward()</code> inside <code>main()</code> before <code>while (true)</code></summary>

The robot moves immediately on power-up while field control expects **Disabled**—breaking tournament rules and skipping `autonomous()` mode timing.

</details>

<details>
<summary>Common mistake: Autonomous runs Driver Control or does nothing at all</summary>

Verify both `Competition.autonomous(autonomous);` and `Competition.drivercontrol(usercontrol);` are registered in `main()` before the final `while (true)` wait loop, and confirm no auto-generated **Devices** Controller bindings override your callbacks.

</details>

## Completion check

- Demonstrate disabled startup, the `300 ms` autonomous move, mid-motion disable stop, and Driver Control neutral stop from one project.
- Point to both `Competition` registrations and explain why initialization never commands drive motion.
- Mark **CCC-to-VEX Competition Template** passed, then continue to [Driver and Mechanism Control](/lessons/driver-and-mechanism-control/).

## Robot-free option

Predict `commandMotor` speed for `Axis3 = 0, 5, 50, -50` (**`0%, 0%, +10%, -10%`**) and explain why changing autonomous to `300 ms` leaves Driver Control unchanged. Physical mode verification still requires hardware.

## Sources and version notes

Reference baseline: VEXcode V5 4.6 Competition Template. [Competition C++ API](https://api.vex.com/v5/home/cpp/Competition.html) · [V5 competition field connection](https://kb.vex.com/hc/en-us/articles/360036168431-Connecting-to-the-VEX-V5-Competition-Field)
