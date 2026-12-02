---
title: First Blocks Program
description: Configure one V5 Smart Motor and run a short program that starts and stops it.
---

**Toolchain** — VEXcode V5 Blocks, 4.6 editor reference. The installed school version and Brain firmware are pending verification. The block listing shows what to assemble in the editor.

**Hardware** — V5 Brain, charged battery, USB data cable, and one secured V5 Smart Motor with an 18:1 green cartridge in Smart Port 1. Use an unloaded motor or a supported robot with the wheels clear. No Controller or sensor is required.

**Estimated time** — 25 minutes.

**Robot-free** — Partly. Build or trace the block stack offline. The checkpoint requires configuring, downloading, and running it on V5 hardware.

## Goal

Make one motor spin at low speed for a set time and stop. Change its run time and predict the result before running again.

## Prerequisites

No programming experience is required. With a mentor, find the numbered Smart Ports, identify the motor's cartridge, and locate the project-stop control.

## Safety and setup

Power off before changing connections. Secure the motor on the bench or support the chassis so the wheels can spin freely. Disconnect a loaded mechanism. Keep hands, loose hair, and cables clear. Agree who will press **Stop** before starting any run.

Connect the Brain by USB, turn it on, and choose or create a **V5 Blocks** project. In **Devices**, add a Motor named `Motor1` on port 1 with the cartridge and direction matching the test motor. Use a free, mentor-approved program slot.

## Worked example

### Transferable concept

A program can start a motor, wait, and explicitly stop it. The wait delays the next instruction while the motor is already turning. A longer command usually means more rotation under similar conditions. Exact travel depends on the hardware and load.

### Toolchain-specific example

Assemble this stack in VEXcode V5 Blocks 4.6. The motor blocks appear under **Motion** after you configure the motor. The wait block is under **Control**.

```text
when started
  set [Motor1] velocity to (20) [%]
  set [Motor1] stopping to [brake]
  spin [Motor1] [forward]
  wait (1) seconds
  stop [Motor1]
```

Save the project. Select the approved slot and **Download**. When the bench is clear, select **Run**. The motor should start, spin for about one second, and stop. Use **Stop** if it keeps spinning. If nothing turns, check the selected slot, device name, cable, and configured Smart Port with the project stopped. Verify direction at low speed with the wheels clear.

## Practice task

Change only the wait from 1 to 2 seconds. Predict which command happens later, then run again. Record both wait values and what the motor did. For a stretch, add a short pause after the stop and a second low-speed pulse with its own stop block.

## Completion check

- Point to the Smart Port and show that `Motor1` matches it in Devices.
- Download to the approved slot and show the motor start and stop in both runs.
- Explain what the wait changed and what the stop block did.

If either run differs from the plan, stop the project. Trace the stack from the start block, then check the slot and device mapping before retrying. After passing, mark **First Blocks Program** passed in the current quiz session. Next, **Sequence Drive, Turn, and Mechanism Actions**.

## Robot-free option

Build the stack in the editor without a connection, or trace it on paper. Draw motor state at 0, 1, and 2 seconds for each program. The physical port check and both runs still require V5 hardware.

## Sources and version notes

The editor version is a reference baseline. The block stack was checked against the public API. Editor execution and robot verification are pending. [VEXcode 4.6 release notes](https://kb.vex.com/hc/en-us/articles/40258869082260-New-Features-in-VEXcode-4-60) · [V5 motor configuration](https://kb.vex.com/hc/en-us/articles/360035954091-Configuring-V5-Smart-Motors-in-VEXcode-V5) · [V5 Blocks Smart Motor](https://api.vex.com/v5/home/blocks/motion/smart_motor.html) · [V5 project download and run](https://api.vex.com/v5/home/vexcode_tutorials/download-and-start-a-project.html)
