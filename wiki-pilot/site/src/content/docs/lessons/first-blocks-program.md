---
title: First Blocks Program
description: Configure one V5 Smart Motor and run a short program that starts and stops it.
lesson:
  stage: Entry A · Blocks
  minutes: 45
  toolchain: VEXcode V5 Blocks
  hardware: V5 Brain and one Smart Motor
---

**Hardware** — V5 Brain, charged battery, USB data cable, and one secured V5 Smart Motor with a green 18:1 cartridge in Smart Port 1. Keep wheels clear or use an unloaded bench motor.

## Goal

Connect a stack of blocks, spin one motor for a second, then change the duration and predict what happens.

## Prerequisites

No coding experience required. Follow the [VEXcode V5 setup guide](/start-here/setup-and-toolchains/) first. Ask a mentor to show you the numbered Smart Ports and where to stop a program on the Brain.

## Read the editor

A **program** is a set of instructions. A **block** represents an instruction or a value. The yellow **when started** block is an event. Running the program starts the blocks attached underneath it, in order from top to bottom.

<div class="wiki-blocks-annotated">

![VEXcode V5 showing the Drivetrain toolbox on the left and several example stacks in the workspace on the right. An added pointer indicates a drive block in the toolbox.](../../../assets/blocks/vexcode-workspace.png)

<span class="wiki-blocks-pointer" aria-hidden="true"></span>
<span class="wiki-blocks-marker wiki-blocks-toolbox" aria-hidden="true">1</span>
<span class="wiki-blocks-marker wiki-blocks-workspace" aria-hidden="true">2</span>
<span class="wiki-blocks-marker wiki-blocks-start" aria-hidden="true">3</span>
<span class="wiki-blocks-marker wiki-blocks-devices" aria-hidden="true">4</span>
<span class="wiki-blocks-marker wiki-blocks-download" aria-hidden="true">5</span>
<span class="wiki-blocks-marker wiki-blocks-run" aria-hidden="true">6</span>
<span class="wiki-blocks-marker wiki-blocks-stop" aria-hidden="true">7</span>
</div>

The pointer and numbered labels were added to a real VEXcode screenshot to show where a drag begins. The capture contains several separate examples. Rebuild each example in a fresh project before using a robot.

1. **Toolbox** on the left. Choose a category to see its blocks.
2. **Workspace** on the right. Assemble your program here.
3. **Start block** above the blue drivetrain stack. The curved top marks the start of that stack.
4. **Devices** in the blue strip below the toolbar. Set up the hardware used by the project.
5. **Download** on the top toolbar. Send the program to the selected slot.
6. **Run** next to Download. Start the program.
7. **Stop** next to Run. Stop the program.

## Drag and connect

Point at the body of a block in the toolbox. Press and hold the mouse or trackpad, move the pointer into the workspace, and release near the bottom of **when started**. VEXcode adds a copy of the toolbox block. When the shapes snap together, the instruction is part of the stack. A loose command outside the stack will not run when that start block fires.

![The yellow when started block snapped directly above the purple clear screen block.](../../../assets/blocks/snapped-blocks.png)

## Safety and setup

1. Turn the Brain off before plugging or unplugging Smart Cables. Secure the motor, and keep hands, hair, and loose cables clear.
2. Open a new **V5 Blocks** project. In **Devices**, choose **Add a device**, then **Motor**, then **Port 1**. VEXcode names the first motor **Motor1**. Match the green 18:1 cartridge used in this setup, leave the direction set to **Normal**, and choose **Done**. The device selection in each motor block must match this name.

   ![VEXcode Devices panel for a motor named Motor1 on Smart Port 1. The 18:1 200 rpm gear cartridge is selected and the direction switch is set to Normal.](../../../assets/blocks/motor1-devices.png)

3. Save the project and choose a mentor-approved practice slot. Use a slot your team has set aside for testing.

## Build the motor stack

Compare your stack with the picture after each step. Each picture shows only the blocks added so far.

1. In **Motion**, find the block that sets motor velocity. Snap it under **when started**, select **Motor1**, and change the speed from 50 to **20%**.

   ![The when started block with one block snapped below it: set Motor1 velocity to 20 percent.](../../../assets/blocks/first-motor-step-1-velocity.png)

2. Snap the block that sets motor stopping below velocity. Set **Motor1** to **brake** so it slows more promptly when stopped.

   ![The stack now has set Motor1 stopping to brake below the velocity block.](../../../assets/blocks/first-motor-step-2-brake.png)

3. Add the block that spins **Motor1** **forward**. This command keeps the motor spinning while the stack moves to the next instruction.

   ![The stack now ends with spin Motor1 forward.](../../../assets/blocks/first-motor-step-3-spin.png)

4. In **Logic**, add the **wait** block and set it to **1 second**. The motor keeps spinning during the wait.

   ![The stack now ends with an orange wait 1 seconds block below spin Motor1 forward.](../../../assets/blocks/first-motor-step-4-wait.png)

5. Add the Motion block that stops **Motor1**. Follow the connected stack with your finger from start to stop before you run it.

   ![Six connected VEXcode blocks. Under when started, Motor1 is set to 20 percent velocity and brake stopping, spins forward, waits one second, then stops.](../../../assets/blocks/first-motor.png)

Connect the Brain by USB and turn it on. Select the practice slot and choose **Download**. Clear the bench before choosing **Run**. Use **Stop** immediately if you see unexpected movement.

## Practice

Predict how the motor will behave if you change just the wait from one second to two seconds. Try the change on the supported bench setup and describe what changed and what stayed the same. Restore one second before experimenting with direction. Test only one change at a time.

## Sources and version notes

The figures show the captured VEXcode V5 interface. The **Devices** panel and the five motor-stack pictures come from a fresh VEXcode V5 4.68.0 practice project on macOS, with no Brain connected. See VEX's [VEXcode V5 guide](https://kb.vex.com/hc/en-us/articles/360047130071-Coding-with-VEXcode-V5), [Smart Motor configuration guide](https://kb.vex.com/hc/en-us/articles/360035954091-Configuring-V5-Smart-Motors-in-VEXcode-V5) and [Smart Motor Blocks reference](https://api.vex.com/v5/home/blocks/motion/smart_motor.html).
