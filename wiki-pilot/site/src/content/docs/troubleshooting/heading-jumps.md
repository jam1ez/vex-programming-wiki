---
title: Heading Jumps or Wraps
description: Fix 0/360 degree wrap jumps, reversed IMU sign, and calibration drift before tuning a turn.
---

## 30-second check

Leave the robot **disabled** on the floor, open the Brain **Devices** Inertial view, and rotate the chassis slightly **counter-clockwise** from `0°` (or across the `355° → 5°` seam) by hand. Watch whether the number climbs/drops smoothly as continuous `rotation()` or jumps across `359° ↔ 0°` as wrapped `heading()`.

![Comparison of wrapped 0 to 360 degree heading versus continuous inertial rotation.](/figures/heading-wrap-model.svg)

## Likely root causes

| Symptom | Root cause | Fix |
|---|---|---|
| Robot spins the long way (`350°`) near `0°` | Using wrapped `heading()` (`0..360`) without shortest-angle math | Use continuous `rotation(degrees)` or `wrapErrorDeg()` in `[-180, +180]` |
| Turn accelerates away from target endlessly | IMU sign opposite to motor turn direction | Negate turn output or flip sensor sign after manual test |
| Heading drifts while parked still | Robot bumped during ~`2 s` calibration | Keep robot motionless during `calibrate()` and wait for `!isCalibrating()` |

## Step-by-step fix

1. **Calibrate stationary:** never touch or roll the robot until calibration finishes.
2. **Choose the right reading:** use `TurnSensor.rotation(degrees) - startRot` for relative turns, or normalize absolute heading error into `[-180°, +180°]` (see [Control Theory & Robot Math](/toolchains/control-theory-and-math/)).
3. **Verify sign manually** on the floor while disabled before running a capped (`20%`) timed test.

See [Sensor Feedback](/lessons/sensor-feedback/) and [VEX V5 Inertial API](https://api.vex.com/v5/home/cpp/Smart_Port_Devices/Inertial_Sensor.html).
