---
title: First Blocks Program
description: Configure one V5 Smart Motor and run a short program that starts and stops it.
lesson:
  stage: Entry A · Blocks
  minutes: 25
  toolchain: VEXcode V5 Blocks
  hardware: Robot check · offline practice
---

**Hardware** — V5 Brain, charged battery, USB cable, and one secured V5 Smart Motor (`18:1` green cartridge) in Smart Port 1. Keep wheels clear or use an unloaded bench motor.

## Goal

Spin one motor at low speed for a fixed time, stop it explicitly, then change the wait duration and predict the result.

## Prerequisites

No coding experience required. Read [VEX V5 in 2 minutes & Toolchain Setup](/start-here/setup-and-toolchains/) first (and keep the [VEX Programming Glossary](/start-here/glossary/) open if any term is unfamiliar), or ask a mentor to show you the numbered Smart Ports, motor cartridge color, and the Brain's **Stop** button.

## Safety and setup

1. Power off before plugging or unplugging Smart Cables; keep hands, hair, and loose cables clear.
2. Open a new **V5 Blocks** project in VEXcode V5.
3. Open **Devices**, add a Motor named `Motor1` on **Port 1** matching your physical cartridge, and select a mentor-approved Brain slot.

![VEXcode V5 IDE toolbar and Devices drawer workflow showing Devices, Motor1 configuration, Slot 2 selection, Download, Run, and Stop.](/figures/ide-vexcode-devices-workflow.svg)

## Worked example

### Transferable concept

A motor keeps spinning until told to stop. Placing a `wait` block between **spin** and **stop** controls how long the motor runs—longer wait means more rotation under the same battery and load.

- **Velocity (`20%`):** Commands the motor to spin at 20% of its cartridge top speed (slow and safe for first desk tests).
- **Stopping (`brake`):** Tells the motor to resist rolling once stopped instead of coasting freely.
- **Brain slot (`Slots 2–8`):** Program storage slots on the V5 Brain; keep Slot 1 for match code and upload bench tests to Slot 2 or higher.

### Toolchain-specific example

![VEXcode V5 Blocks stack mapped line-for-line to VEXcode V5 C++ statements.](/figures/vexcode-blocks-vs-cpp.png)

Assemble this stack in VEXcode V5 Blocks 4.6 (**Motion** + **Control** categories):

```text
when started
  set [Motor1] velocity to (20) [%]
  set [Motor1] stopping to [brake]
  spin [Motor1] [forward]
  wait (1) seconds
  stop [Motor1]
```

Connect via USB, select your practice slot, click **Download**, clear the bench, and click **Run**. Use **Stop** immediately if anything behaves unexpectedly.

## Practice task

1. Change `wait (1) seconds` to `wait (2) seconds`, predict what changes, and run again.
2. Record what `Motor1` did for both `1 s` and `2 s`.
3. Stretch: add a `0.5 s` pause after `stop [Motor1]`, then run a second short pulse in reverse.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Predict what changes when `wait (1) seconds` becomes `wait (2) seconds`. | The prediction states the motor spins longer before the stop. |
| Match | Run both versions on a supported motor and record what you see. | Recorded behavior matches the prediction for both `1 s` and `2 s`. |
| Challenge | Add a `0.5 s` pause and a short reverse pulse after the stop. | The motor stops, waits, then spins briefly in reverse and stops again. |

## Completion check

- Point to Smart Port 1 on the Brain and show `Motor1` configured on Port 1 in **Devices**.
- Download and run both `1 s` and `2 s` versions cleanly on the Brain.
- Explain what the `wait` block changed and why `stop [Motor1]` is required.
- Mark **First Blocks Program** passed, then continue to [Sequence Drive, Turn, and Mechanism Actions](/lessons/sequence-blocks-actions/).

## Robot-free option

Build the stack offline in VEXcode V5 Blocks or draw a timeline showing `Motor1` state (`spinning` vs `stopped`) at `0 s`, `1 s`, and `2 s` for both runs.

## Sources and version notes

Reference baseline: VEXcode V5 4.6 Blocks. [V5 motor configuration](https://kb.vex.com/hc/en-us/articles/360035954091-Configuring-V5-Smart-Motors-in-VEXcode-V5) · [V5 Blocks Smart Motor](https://api.vex.com/v5/home/blocks/motion/smart_motor.html)
