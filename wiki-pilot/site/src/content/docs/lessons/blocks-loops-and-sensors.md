---
title: Use Loops, Conditions, and Sensors
description: Repeat a sensor reading a fixed number of times and choose what to print based on the distance.
lesson:
  stage: Entry A · Blocks
  minutes: 30
  toolchain: VEXcode V5 Blocks
  hardware: V5 Brain and V5 Distance Sensor
---

**Hardware** — V5 Brain, battery, USB data cable, and V5 Distance Sensor on Smart Port 4.

## Goal

Use a **repeat** loop to take three distance readings and an **if / else** block to choose what appears on the Brain screen.

## Prerequisites

Complete [Sequence Drive, Turn, and Mechanism Actions](/lessons/sequence-blocks-actions/) so you can trace a connected stack.

## Safety and setup

Turn the Brain off before connecting the Distance Sensor. Keep the robot stationary. In **Devices**, add the sensor as **FrontDistance** on **Port 4**. Use a fresh Blocks project for this example.

## Set up the Brain screen

Connect **clear screen** below **when started**. For a quick screen practice, add a cursor block set to row 1, column 1 and print **Practice A**. This places text in the first writing position on the Brain screen. Remove the two practice blocks before building the distance example.

![Screen practice stack that clears the Brain display, places its text cursor at row 1 column 1, then prints Practice A.](../../../assets/blocks/screen-practice.png)

## Build the distance check

![The start stack clears the screen and repeats three times. Each pass prints Object near below 150 mm or Clear otherwise, advances a row, and waits half a second. A final block prints Check finished after the loop.](../../../assets/blocks/distance-loop.png)

1. Place a **repeat** block below **clear screen** and set it to **3**. Anything inside its opening will run once per repetition.
2. Place an **if / else** block inside the repeat opening. Add a less-than comparison to its condition. Put the **FrontDistance** object-distance reading on the left, select **mm**, and type **150** on the right.
3. In the first opening, add a Screen block that prints **Object near**. In the **else** opening, print **Clear**.
4. Still inside **repeat**, place **set cursor to next row** and **wait 0.5 seconds** below the branch. Both run after either message.
5. Below the entire **repeat** block, add a final print block reading **Check finished**. That message prints once.

## Practice

Predict the first three lines if the readings are 120, 180, and 150 mm. A reported reading of exactly 150 mm goes to **Clear**. The sensor has about ±15 mm accuracy at this distance, so use positions comfortably below and above the threshold for the physical test. Keep the robot stationary and aim the sensor at a flat object. Change the threshold to 200 mm and predict which of those three readings now take a different branch.

## Sources and version notes

[Distance Sensor Blocks](https://api.vex.com/v5/home/blocks/sensing/distance-sensor.html) · [Control Blocks](https://api.vex.com/v5/home/blocks/Logic/Control.html) · [Screen Blocks](https://api.vex.com/v5/home/blocks/screen.html)
