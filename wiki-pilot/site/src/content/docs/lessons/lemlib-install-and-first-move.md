---
title: "LemLib Install and First Move"
description: "Install PROS 4 in VS Code, add LemLib v0.5.6 to a new project, configure a minimal chassis, and run your first turn and drive."
lesson:
  stage: Elective · LemLib & PROS · Beginner
  minutes: 45
  toolchain: PROS 4 · LemLib v0.5.6
  hardware: Robot check · offline practice
---

**Hardware** — Computer with internet access, V5 Brain, USB data cable, a drivetrain with verified ports and directions, and a V5 Inertial Sensor. Tracking wheels are not needed for this lesson.

## Goal

Go from an empty computer to a robot that turns to `90°` and drives `24 in` using LemLib. Along the way, learn where LemLib lives in a PROS project and how to read the robot's pose.

## Prerequisites

Complete [Diagnose Robot Configuration](/lessons/diagnose-robot-configuration/) or [Configure VEX Hardware](/lessons/configure-vex-hardware/) so you know every drive port, which motors are reversed, the cartridge color, and the wheel size. Basic C++ reading is enough; see [C++ Essentials for VEX](/toolchains/cpp-essentials-for-vex/).

## Safety and setup

- Use a practice Brain slot, never the team's competition slot.
- Run the first motion with the robot on blocks or with a partner ready to disable.
- Keep the robot completely still while the IMU calibrates.

## Worked example

### Step 1: Install PROS in VS Code

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open the **Extensions** view, search `PROS`, and install the extension published by **sigbots**.
3. When VS Code offers to install the PROS toolchain, choose **Install it now** and wait for it to finish. This needs an internet connection once.
4. A PROS icon appears in the left sidebar. That menu holds project, build, upload, and terminal actions.

### Step 2: Create a project

1. Select the PROS icon, then **Create Project**.
2. Pick an empty folder, choose **v5**, and pick the PROS 4 kernel version your team uses.
3. Accept the workspace-trust prompt for your own project folder only.

### Step 3: Add LemLib

Open the PROS **integrated terminal** from the PROS menu and run:

```sh title="Add LemLib to the project"
pros c add-depot LemLib https://raw.githubusercontent.com/LemLib/LemLib/depot/stable.json
pros c apply LemLib@0.5.6
```

The first line tells PROS where LemLib's releases live. The second installs LemLib into this project and records the version in `project.pros`. Writing `@0.5.6` pins the version so every teammate gets the same library. Without it, `pros c apply LemLib` installs the latest stable release.

Check it worked:

```sh title="Confirm installed versions"
pros conduct info-project
```

### Step 4: Configure a minimal chassis

At the top of `src/main.cpp`, add the LemLib include and a chassis that uses only the IMU for heading. Replace the ports, gearset, track width, wheel, and RPM with your robot's real values.

```cpp title="PROS 4 + LemLib v0.5.6 · minimal chassis in src/main.cpp (illustrative)"
#include "main.h"
#include "lemlib/api.hpp"

pros::MotorGroup leftMotors({-1, 2, -3}, pros::v5::MotorGears::blue);
pros::MotorGroup rightMotors({11, -12, 13}, pros::v5::MotorGears::blue);
pros::Imu imu(20);

lemlib::Drivetrain drivetrain(&leftMotors, &rightMotors,
                              12.5,                         // track width (in)
                              lemlib::Omniwheel::NEW_325,   // wheel
                              450,                          // wheel RPM
                              2);                           // horizontal drift

// No tracking wheels yet: motor encoders + IMU
lemlib::OdomSensors sensors(nullptr, nullptr, nullptr, nullptr, &imu);

// Starting values from the LemLib docs; you tune these in the next lesson
lemlib::ControllerSettings lateralController(10, 0, 3, 3, 1, 100, 3, 500, 20);
lemlib::ControllerSettings angularController(2, 0, 10, 3, 1, 100, 3, 500, 0);

lemlib::Chassis chassis(drivetrain, lateralController, angularController, sensors);
```

### Step 5: Calibrate, move, and read the pose

```cpp title="PROS 4 + LemLib v0.5.6 · first move and pose readout (illustrative)"
void initialize() {
  pros::lcd::initialize();
  chassis.calibrate();  // keep the robot still

  // Show the pose on the Brain screen
  pros::Task screenTask([] {
    while (true) {
      lemlib::Pose pose = chassis.getPose();
      pros::lcd::print(0, "X: %.1f in", pose.x);
      pros::lcd::print(1, "Y: %.1f in", pose.y);
      pros::lcd::print(2, "Theta: %.1f deg", pose.theta);
      pros::delay(50);
    }
  });
}

void autonomous() {
  chassis.setPose(0, 0, 0);
  chassis.turnToHeading(90, 2000, {.maxSpeed = 60});
  chassis.waitUntilDone();
  chassis.moveToPoint(24, 0, 3000, {.maxSpeed = 60});
  chassis.waitUntilDone();
}
```

Build and upload from the PROS menu (**Build and Upload**) to your practice slot. Run autonomous from a competition switch. The robot should turn to face `+x` (right), then drive about `24 in` in that direction. The screen should end near `X: 24, Y: 0, Theta: 90`.

LemLib's frame: `+y` is the direction the robot faced at `setPose(0, 0, 0)`, `+x` is to its right, and heading increases clockwise.

## Practice task

1. Install PROS and LemLib, then record the output of `pros conduct info-project`.
2. Run the turn-and-drive routine three times and record the final screen pose and the measured position.
3. Push the disabled robot `24 in` forward by hand after `setPose(0, 0, 0)` and check that `Y` reads about `24`.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Install PROS and LemLib and build the empty project. | `pros make` finishes with 0 errors and `project.pros` lists LemLib 0.5.6. |
| Match | Run the turn-and-drive routine three times. | The robot turns right, then drives right, every time, and stops within `3 in` of the target. |
| Challenge | Do the disabled push test forward and to the right. | `Y` rises when pushed forward and `X` rises when pushed right. |

<details>
<summary>Check your work: the robot turns left instead of right on <code>turnToHeading(90, ...)</code></summary>

The IMU or a drive side is reversed relative to LemLib's clockwise-positive heading. Re-check motor reversal on a stand first, then confirm the IMU heading increases when you turn the disabled robot clockwise by hand.

</details>

<details>
<summary>Common mistake: <code>pros c apply LemLib</code> says the template is not found</summary>

- **Symptom:** The apply command fails.
- **Fix:** Run the `pros c add-depot ...` line first, in the same project, while online. Then run the apply command again.

</details>

## Completion check

1. Show `pros conduct info-project` with LemLib 0.5.6 installed.
2. Demonstrate the turn-and-drive routine with the final pose on the Brain screen.
3. Mark this lesson passed and continue to [LemLib PID Tuning](/lessons/lemlib-pid-tuning/).

## Robot-free option

Install PROS and LemLib and build the project with your robot's values. Then predict the final pose of `turnToHeading(90)` followed by `moveToPoint(24, 0)`, and of `turnToHeading(-90)` followed by `moveToPoint(-24, 0)`. The movement check needs the robot.

## Sources and version notes

Reference baseline: PROS 4 + LemLib v0.5.6. Install commands follow the [LemLib v0.5.6 Getting Started tutorial](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/1_getting_started.html). Robot behavior not bench-verified for this page.
