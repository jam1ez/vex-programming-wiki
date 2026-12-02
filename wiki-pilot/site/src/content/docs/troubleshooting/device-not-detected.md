---
title: A Device Is Missing on the Brain
description: Distinguish a dead Smart Cable, damaged Smart Port, or wrong project port declaration.
---

## 30-second check

Open **Devices** on the Brain home screen. Look at the physical port number (`1–21`): if the icon is **missing or red**, fix hardware/cabling first; if the icon shows **live values** on a different port than your code, update your code.

## Likely root causes

| Brain Devices screen | Meaning | First action |
|---|---|---|
| Icon present on Port X, code uses Port Y | Software port mismatch | Update port number in **Devices** or constructor |
| Port X blank / blinking red | Loose cable, bad crimp, or dead port | Power off, swap to a factory-crimped cable, test known-good port |
| Sensor shows `0` or frozen value | Outdated firmware or stalled calibration | Update VEXos and inspect sensor mounting |

## Step-by-step fix

1. **Stop the project and power off** the Brain before unplugging or plugging any Smart Cable (good team habit to prevent ESD or short-circuit port damage).
2. **Check the cable ends** for bent pins, loose hand crimps, or aluminum shavings inside the Brain port (metal shavings cause electrical shorts).
3. **Swap one part at a time:** try a factory-crimped VEX cable first, then try a known-good spare Smart Port.
4. **Confirm live readings** in Brain **Devices**, update your documented port map, and re-test only the affected subsystem.

See [VEX V5 Hardware & Sensors](/toolchains/vex-hardware-and-sensors/) and [VEX V5 sensor troubleshooting](https://kb.vex.com/hc/en-us/articles/14661626721172-Troubleshooting-VEX-V5-Sensors).
