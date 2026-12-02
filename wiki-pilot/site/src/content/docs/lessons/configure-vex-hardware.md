---
title: Configure VEX Hardware
description: Diagnose a mismatch between the Brain, your wiring and your VEXcode project.
lesson:
  stage: Entry B · VEX setup
  minutes: 25
  toolchain: VEXcode V5 or VS Code VEX extension
  hardware: Robot check · offline practice
---

**Hardware** — V5 Brain, battery, USB data cable, and a two-motor drivetrain supported with its wheels free. Use your actual port map or the practice fixture in this lesson. Bring a known test slot and a charged battery.

## Goal

Identify the actual devices before changing code. Match the project to the Brain, then establish that positive commands mean forward for both sides.

## Prerequisites

- A working VEXcode V5 or VS Code **VEX** extension setup that can build, upload, and stop a project (see [Set Up VEXcode and Deploy to the Brain](/lessons/vex-toolchain-and-deploy/)).
- A V5 Brain, a charged battery, and a USB data cable.
- A two-motor drivetrain supported on a stand with its wheels free.

## Safety and setup

Stop the project and power off before moving cables. Support the chassis so the wheels clear the stand. Keep hands, wires, and loose clothing away from motion. Use the lowest practical speed for a brief test and make sure your partner can stop the project.

## Worked example

![Top-down VEX V5 chassis diagram showing left and right motor polarity signs and wheel-face spin directions for forward travel.](/figures/motor-polarity-top-view.svg)

The two names in your project describe what the code expects. The Brain's **Devices** screen shows what the Brain actually sees.

| Device | Seen on Brain | Project expects | What to do |
|---|---:|---:|---|
| Left drive | Smart Port 1 | Smart Port 1 | Verify direction after the project starts. |
| Right drive | Smart Port 2 | Smart Port 4 | Correct the project or wiring to match your port map. Change one thing. |
| Inertial sensor | Smart Port 3 | Smart Port 3 | Keep the chassis still during calibration. Read a changing value during a manual turn. |

1. Open **Devices** on the Brain screen and record which Smart Port each motor and sensor uses.
2. Open your project configuration:
   - In **VEXcode V5**, open **Devices**, select each motor, and set the matching Smart Port and cartridge.
   - In **VS Code** with the **VEX** extension, open your C++ device definitions (such as `src/robot-config.cpp` or `src/main.cpp`, depending on your template) and match each `PORT` and gear cartridge to the Brain's **Devices** screen.
3. Build, upload, and run a brief, low-speed forward command for one motor at a time on the stand.

<details>
<summary>Show paste-ready C++ solo motor direction check for a fresh <code>src/main.cpp</code> (no GUI Devices configured)</summary>

```cpp title="VEXcode V5 C++ 4.6 · low-speed solo motor check on blocks (illustrative; use in a fresh project without duplicate Devices definitions)"
#include "vex.h"
using namespace vex;

motor LeftDrive(PORT1, ratio18_1, false);
motor RightDrive(PORT2, ratio18_1, true); // Flip true/false if wheel spins backward

int main() {
  vexcodeInit();
  LeftDrive.spin(forward, 15, percent);
  wait(600, msec);
  LeftDrive.stop(brake);

  wait(400, msec);

  RightDrive.spin(forward, 15, percent);
  wait(600, msec);
  RightDrive.stop(brake);
}
```

</details>
4. If a mirrored motor spins backward on a positive command, set its reversal flag in **Devices** (VEXcode V5) or in the motor constructor in C++ (VS Code), then upload and retest.
5. Record the verified port, cartridge, and reversal setting for each side.

When the Brain's **Devices** screen and your project match on every Smart Port, the port check passes. When a positive command moves both sides forward on the stand, the direction check passes.

| Symptom | First check |
|---|---|
| Device is missing on the Brain **Devices** screen | Check the Smart Cable seating at both ends, try a known-good port or cable, and follow the [missing device guide](/troubleshooting/device-not-detected/). |
| Project expects a different Smart Port than the Brain | Change one thing—either move the cable to match your port map or update the port in your project, then re-upload. |
| One side spins backward on a positive command | Set the software reversal for that side only, re-upload, and verify on the stand (see [One Side Drives Backward](/troubleshooting/one-side-backwards/)). |
| Inertial sensor value does not change or drifts | Keep the chassis completely still during calibration, then turn it by hand and check the live reading on the Brain. |

A cartridge ratio and the external ratio describe different parts of the system. If an external gear train takes two motor-output revolutions for one wheel revolution, 720° of motor-output movement predicts one wheel revolution before slip. Write the ratio convention in your notes.

## Practice task

Record the left and right ports, cartridges, external ratio, and direction settings. Check one motor at a time and correct one mismatch. If there is no mismatch, explain what the Brain and project would show if the device were missing versus configured in the wrong port.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Fill in the port, cartridge, ratio, and direction table from the robot alone, without opening code. | Every drive and mechanism motor has a row, checked on the Devices screen. |
| Match | Compare the table to the project configuration and command each side forward at low speed on the stand. | Both sides spin forward for a positive command, with any mismatch corrected and noted. |
| Challenge | Have a teammate unplug one motor without telling you, then find it. | You identify the missing device from the Brain and project within two minutes. |

## Completion check

- Show that the Brain detects the devices in the documented slots and the project matches them.
- On the supported chassis, demonstrate both logical forward directions and a reliable stop.
- Explain one configuration mistake and how you ruled out other possible causes.

If the port is correct but the wheel runs backwards, follow [One Side Drives Backward](/troubleshooting/one-side-backwards/). Next, [verify the competition modes](/lessons/verify-competition-modes/).

## Robot-free option

Use the table above to identify the first edit, then predict what happens if the right drive still runs backward after that change. Check your answer against the direction guidance above. The final check requires the physical robot.

## Sources and version notes

The **Devices** workflow applies to VEXcode V5, and the C++ device-definition notes apply to VS Code with the VEX extension. The VS Code notes were not tested on a V5 Brain for this page, so file names and template layouts may differ. Record your VEXcode V5 or VS Code version, VEX extension version (if used), and Brain firmware version in your notes when testing. [VEX V5 sensor troubleshooting](https://kb.vex.com/hc/en-us/articles/14661626721172-Troubleshooting-VEX-V5-Sensors) · [Configuring V5 Smart Motors](https://kb.vex.com/hc/en-us/articles/360035954091-Configuring-V5-Smart-Motors-in-VEXcode-V5)
