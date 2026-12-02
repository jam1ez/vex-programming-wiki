---
title: CCC-to-VEX Competition Template
description: Turn a familiar function-and-loop exercise into a V5 project that responds to match modes.
---

**Toolchain** — VEXcode V5 C++ Competition Template, 4.6 editor reference. The code uses C++11 syntax and the V5 SDK. No PROS or third-party library is used.

**Hardware** — V5 Brain and battery, V5 Controller, USB data cable, and a direct-drive training chassis with one 18:1 green motor on each side. The example uses `LeftDrive` on port 1 and `RightDrive` on port 2, with forward configured to drive the chassis forward on both sides. Use a school practice field-control system or competition switch for the mode check.

**Estimated time** — 40 minutes.

**Robot-free** — Partly. Trace and edit the program offline. The checkpoint requires testing the same project in both competition modes and while disabled.

## Goal

Place initialization, a short autonomous action, and joystick control in their proper parts of a competition project. Explain which part runs during each match period.

## Prerequisites

Read a function, an `if` condition, and a loop in C++. Be able to download a project, match a device name to a Smart Port, and read a controller input. Work through **Set Up VEXcode and Deploy to the Brain**, **Configure VEX Hardware**, or **Read Controller and Sensor Inputs** if those checks are new to you.

## Safety and setup

Use a practice copy and an approved Brain slot. Secure the chassis with its wheels clear for the first tests. Leave mechanisms disconnected. A mentor or partner controls enable and disable. While disabled, configure both drive motors and a primary Controller named `Controller1` in **Devices**. Confirm both physical port numbers and cartridges. Set motor reversal for your build and confirm the directions at low speed on the stand.

Open a VEXcode V5 C++ Competition Template. Use its editor-generated device configuration. In the editable source that contains `main()`, replace the template functions and registration with the example below, keeping only one competition object and one `main()`. Keep the generated configuration files and their `vexcodeInit()` function. If the template already has drivetrain or Controller actions configured, remove those automatic mappings for this exercise so the callbacks below own the two motors.

## Worked example

### Transferable concept

In a CCC program, `main()` usually drives the solution from start to finish. In a competition project it sets up hardware and registers functions, then the competition system selects the function for the current mode. Initialization prepares the robot with its motors stopped. Autonomous follows a fixed plan. Driver Control repeats input → command → short wait so it can respond to the next input.

### Toolchain-specific example

Use this VEXcode V5 C++ example with the device names above. `Axis3` is the left stick's vertical axis. Both sides use the same input here so the student can focus on the mode transition.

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

Read the expected behavior before enabling anything.

| Mode | Expected result |
|---|---|
| Project starts disabled | Setup runs. Wheels stay stopped. |
| Autonomous enabled | Both sides receive a 15% forward command for about 0.5 seconds and stop. Joystick movement has no effect. |
| Disabled during motion | Drive output ceases. Confirm this on the stand before moving to a practice area. |
| Driver Control enabled | Axis3 controls both sides up to 20% speed. Releasing the stick stops both sides. |

If the routine starts in the wrong period, stop and inspect the two registration calls and where motor commands are made. If one wheel turns backward, stop and check that side's device reversal and port before retrying.

## Practice task

Change the autonomous duration to 300 ms. Predict what changes in Autonomous and what stays the same in Driver Control. Download again and record expected and observed behavior for disabled startup, Autonomous, disable during motion, Driver Control, and a final disable. For a stretch, compare a stick value of 5 to a value of 50 and explain the effect of the deadband before testing.

## Completion check

- On the same project, demonstrate the changed autonomous action and joystick-controlled forward and reverse on the training robot.
- Demonstrate no motion at disabled startup, no joystick control in Autonomous, stopping on disable, and joystick-neutral stopping in Driver Control.
- Point to the two callback registrations and explain why initialization contains no move.

If a mode does not respond, verify the Controller link and competition mode indicator with the mentor before changing code. After passing, mark **CCC-to-VEX Competition Template** passed in the current quiz session and continue to **Driver and Mechanism Control**.

## Robot-free option

Trace the mode table on paper. Predict the commanded speeds for Axis3 values of 0, 5, 50, and −50, then change the autonomous duration and explain why those values stay the same. Answers are 0%, 0%, +10%, and −10%. A controlled robot demonstration is required for the checkpoint.

## Sources and version notes

Reference baseline is VEXcode V5 4.6. Exact installed app, SDK, and Brain firmware are pending verification. The example uses VEXcode's generated device configuration and was not built in the VEXcode SDK or run on a robot in Phase 2. [VEXcode 4.6 release notes](https://kb.vex.com/hc/en-us/articles/40258869082260-New-Features-in-VEXcode-4-60) · [Competition C++ API](https://api.vex.com/v5/home/cpp/Competition.html) · [Controller axes](https://api.vex.com/v5/home/cpp/Controller/Axis.html) · [Motor commands](https://api.vex.com/v5/home/cpp/Motors_and_MotorControllers/motor_and_motor_group.html) · [Custom timer](https://api.vex.com/v5/home/cpp/Logic/Custom_timer.html) · [V5 competition modes](https://kb.vex.com/hc/en-us/articles/360036168431-Connecting-to-the-VEX-V5-Competition-Field)
