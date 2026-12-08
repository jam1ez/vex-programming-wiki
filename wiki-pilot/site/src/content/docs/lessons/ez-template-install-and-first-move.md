---
title: "EZ-Template Install and First Move"
description: "Install PROS 4 in VS Code, open the EZ-Template v3.2.2 example project, set up the drive constructor, and run your first drive and turn from the Brain-screen selector."
lesson:
  stage: Elective · EZ-Template & PROS · Beginner
  minutes: 45
  toolchain: PROS 4 · EZ-Template v3.2.2
  hardware: Robot check · offline practice
---

**Hardware** — Computer with internet access, V5 Brain, USB data cable, a drivetrain with verified ports and directions, and a V5 Inertial Sensor. EZ-Template requires an IMU.

## Goal

Go from an empty computer to a robot that drives `24 in` and turns to `90°` using EZ-Template, selected from the Brain screen.

## Prerequisites

Complete [Diagnose Robot Configuration](/lessons/diagnose-robot-configuration/) or [Configure VEX Hardware](/lessons/configure-vex-hardware/) so you know every drive port, which motors are reversed, the cartridge, the external gearing, and the wheel size.

## Safety and setup

- Use a practice Brain slot, never the team's competition slot.
- Run the first motion with the robot on blocks or with a partner ready to disable.
- Keep the robot still while the IMU calibrates after the program starts.

## Worked example

### Step 1: Install PROS in VS Code

1. Install [Visual Studio Code](https://code.visualstudio.com/).
2. Open the **Extensions** view, search `PROS`, and install the extension published by **sigbots**.
3. When VS Code offers to install the PROS toolchain, choose **Install it now** and wait for it to finish.
4. A PROS icon appears in the left sidebar. It holds build, upload, and terminal actions.

### Step 2: Get the example project

EZ-Template is easiest to start from its example project, which already contains the library, a `main.cpp`, and sample autons.

1. Open the [EZ-Template releases page](https://github.com/EZ-Robotics/EZ-Template/releases) and download `EZ-Template-Example-Project.zip` from the **v3.2.2** release. The "latest" download link can point to a newer version than this wiki covers.
2. Unzip it to a folder you can find again, outside cloud-synced folders.
3. In VS Code, choose **File → Add Folder to Workspace** and open the unzipped folder. Accept the trust prompt for your own folder only.
4. Run `pros conduct info-project` in the PROS integrated terminal and record the PROS kernel and EZ-Template versions.

### Step 3: Set up the drive

Open `src/main.cpp` and edit the `ez::Drive` constructor to match your robot:

```cpp title="PROS 4 + EZ-Template v3.2.2 · drive constructor in src/main.cpp (illustrative)"
ez::Drive chassis(
    // The first motor listed on each side is used for sensing
    {1, 2, 3},     // Left chassis ports (negative port reverses)
    {-4, -5, -6},  // Right chassis ports (negative port reverses)

    7,      // IMU port
    4.125,  // Wheel diameter (4" wheels without screw holes measure 4.125")
    343);   // Wheel RPM = cartridge RPM * (motor gear / wheel gear)
```

Work out the wheel RPM from your gearing. For a blue `600 RPM` cartridge with a `36T` motor gear driving a `48T` wheel gear: `600 * (36 / 48) = 450`.

### Step 4: Upload and check the basics

1. Save all files, then choose **Build and Upload** from the PROS menu, using your practice slot.
2. When the program starts, watch the IMU loading bar on the Brain. If it turns fully red, the IMU is missing or on the wrong port.
3. Drive with the controller using the example's tank control. If the motors sound like they are running but the drive locks up, one motor on a side is set to the wrong direction. Fix its port sign.

### Step 5: Run your first autons

The example project already defines `drive_example` and `turn_example` in `src/autons.cpp`. A minimal version of each looks like this:

```cpp title="PROS 4 + EZ-Template v3.2.2 · first drive and turn (illustrative)"
void drive_example() {
  chassis.pid_drive_set(24_in, 80);
  chassis.pid_wait();
}

void turn_example() {
  chassis.pid_turn_set(90_deg, 70);
  chassis.pid_wait();
}
```

On the Brain screen, use the left and right buttons to page to **Drive** or **Turn**. The page shown when autonomous starts is the one that runs. Run it from a competition switch.

## Practice task

1. Install PROS, open the example project, and record `pros conduct info-project`.
2. Set the constructor to your robot and confirm tank driving works with no locked-up side.
3. Run the drive and turn autons three times each and record the measured distance and final heading.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Compute the wheel RPM for your robot's cartridge and gears. | The number in the constructor matches your calculation. |
| Match | Run the drive and turn autons three times each. | The drive ends within `2 in` of `24 in`, and the turn ends within `3°` of `90°`. |
| Challenge | Add a new auton that drives `12 in`, turns to `90°`, and drives back `-12 in`, and register it in `autons_add()`. | It appears on the Brain screen and runs from the switch. |

<details>
<summary>Check your work: the robot drives about <code>32 in</code> when asked for <code>24 in</code></summary>

The distance scales with wheel diameter and wheel RPM. A wheel RPM that is too low, or a diameter that is too small, makes EZ-Template think the robot moved less than it did, so it drives further. Re-check both numbers against the real build.

</details>

<details>
<summary>Common mistake: the new auton never appears on the Brain screen</summary>

- **Symptom:** The function builds, but you cannot select it.
- **Fix:** Declare it in `include/autons.hpp` and add it to `ez::as::auton_selector.autons_add({...})` in `initialize()`.

</details>

## Completion check

1. Show `pros conduct info-project` with EZ-Template 3.2.2.
2. Demonstrate the drive and turn autons selected from the Brain screen.
3. Mark this lesson passed and continue to [EZ-Template PID Tuning](/lessons/ez-template-pid-tuning/).

## Robot-free option

Install PROS, open the example project, set the constructor for a robot you describe on paper, and build with `pros make`. Calculate the wheel RPM for three gear setups. The movement check needs the robot.

## Sources and version notes

Reference baseline: PROS 4 + EZ-Template v3.2.2. Steps follow the [EZ-Template installation tutorial](https://ez-robotics.github.io/EZ-Template/tutorials/installation) and the v3.2.2 example project. Robot behavior not bench-verified for this page.
