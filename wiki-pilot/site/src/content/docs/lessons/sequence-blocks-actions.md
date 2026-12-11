---
title: Sequence Drive, Turn, and Mechanism Actions
description: Predict the order of three Blocks actions and change one timing or distance value.
lesson:
  stage: Entry A · Blocks
  minutes: 25
  toolchain: VEXcode V5 Blocks
  hardware: V5 practice chassis and one unloaded mechanism
---

**Hardware** — V5 practice chassis with a configured Drivetrain and one unloaded mechanism. Ask a mentor to verify the physical ports, speeds, and direction.

## Goal

Make a small drive, turn, and mechanism move happen in order. Explain which blocks wait and which let the stack continue immediately.

## Prerequisites

Build the motor stack in [First Blocks Program](/lessons/first-blocks-program/) first.

## Safety and setup

Start with the chassis supported and wheels clear. Verify access to **Stop**. Test the mechanism separately at a mentor-approved low speed and within its safe travel limits. Use a clear, marked area for the complete sequence.

In **Devices**, open the Drivetrain settings. Measure your own wheel diameter, track width (left-to-right wheel center spacing), and wheelbase (front-to-back axle spacing). Match the gear ratio and cartridge to your build. The image shows where the fields are; its settings belong to the example.

![Devices panel under Drivetrain Settings, showing Wheel Size, Track Width, Wheelbase, Gear Ratio, and Gear Cartridge.](../../../assets/blocks/drivetrain-settings.png)

## Build the sequence

![Connected Blocks stack with 15 percent drive and turn speeds, a forward move of 100 mm, a right turn of 45 degrees, and a 0.2 second Motor1 spin, followed by motor and drivetrain stops.](../../../assets/blocks/drive-turn-mechanism.png)

1. Under **when started**, add the two blue Drivetrain settings blocks. Set drive and turn velocity to **15%**.
2. Add a **drive for** block. Choose **forward** and enter **100 mm**. Attach a **turn for** block below it. Choose **right** and enter **45 degrees**.
3. Leave both movement blocks in their default waiting form. A waiting block finishes its move before the next block starts. The expand arrow reveals the **and don't wait** option, which lets the next block start while the drivetrain is still moving.
4. Add a motor-velocity block and set it to the safe speed your mentor approved. Then add the illustrated **spin**, **wait 0.2 seconds**, and motor **stop** blocks. Pick the same mechanism motor in both Motion blocks. The picture uses **Motor1** and omits the separate motor-velocity block.
5. Finish with **stop driving**. Trace the order before testing.

## Practice

Mark the starting position and direction. Predict where the robot will face after the 45-degree turn. Change the turn to 90 degrees and compare the two runs. If you were to select **and don't wait**, explain why the mechanism might move during the turn and why the final **stop driving** could cut the turn short. Keep the waiting form for the first floor tests.

## Optional reading · Reuse a motor pulse

A custom block gives a sequence a name. In the pink **pulse** definition below, the number input **durationSec** controls how long the motor spins. The definition sets brake mode, waits for that duration, then stops the motor. A call block performs the definition using the number you enter.

![Pink pulse definition with a durationSec input connected to the wait block between starting and stopping Motor1 at 15 percent.](../../../assets/blocks/pulse-definition.png)

This capture shows the definition only. The example project leaves the two pulse calls disconnected from a start block. **Coming soon:** a screenshot of both calls connected to **when started** in a separate practice project.

## Sources and version notes

[Drivetrain configuration](https://kb.vex.com/hc/en-us/articles/360035592052-Configuring-a-2-Motor-Drivetrain-No-Gyro-in-VEXcode-V5) · [Drivetrain Blocks](https://api.vex.com/v5/home/blocks/drivetrain.html) · [My Blocks](https://api.vex.com/v5/home/blocks/Logic/My_Blocks.html)
