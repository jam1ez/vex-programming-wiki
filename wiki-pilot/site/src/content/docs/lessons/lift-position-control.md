---
title: Lift Position Control
description: Build a bounded position loop for a lift and test its hold, travel limits and fault handling.
lesson:
  stage: Elective · Subsystems & Match
  minutes: 40
  toolchain: Transferable C++ concepts
  hardware: Robot check · offline practice
---

**Hardware** — Team lift with documented travel limits, position/rotation sensor, rigid stand, and mentor-approved safe holding behavior.

## Goal

Drive a lift to a sensor target without exceeding mechanical stops, and handle disabled states, missing sensors, and gravity loads safely.

## Prerequisites

Complete [Sensor Feedback](/lessons/sensor-feedback/) and [PID Tuning Lab](/lessons/pid-tuning-lab/), and verify your lift sensor's units and sign while supported.

## Safety and setup

- Never put hands below an unsupported lift; keep clear of pinch points.
- Start unloaded, inside a conservative travel range, with a low output cap (`12–20%`).
- Never rely solely on motor `brake` mode to hold a heavy lift; define a safe fallback if the sensor disconnects or loses zero.

## Worked example

### Transferable concept

![Lift arm diagram showing minDeg and maxDeg software travel limits, gravity torque scaling as cos(theta), and the bounded single-owner control gate.](/figures/lift-hold-gravity-ff.svg)

Use a `10°–70°` safe travel window, target `45°`, and `kP = 0.6 %/deg`:
- At `30°`: `error = +15°` → `request = +9%` (lift up).
- At `50°`: `error = -5°` → `request = -3%` (lower gently).
- At or beyond either limit (`<= 10°` down or `>= 70°` up): **block outward motion** even if a caller asks for it.

```text
on each control update:
  if disabled, sensor invalid, reference lost, or timed out:
    enter configured safe state
  else:
    target = clamp(requestedTarget, minDeg, maxDeg)
    cmd = clamp(kp * (target - position), -limitPct, +limitPct)
    if at min limit and cmd < 0, or at max limit and cmd > 0: cmd = 0
    send cmd through the single lift motor owner
```

For persistent gravity sag under load, test a small constant gravity feedforward term (`kG`) separately from P/D tuning after limits are verified.

### Offline C++17 command helper

```cpp title="C++17 · bounded lift command helper"
#include <algorithm>

double liftRequest(double positionDeg, double targetDeg,
                   double minDeg, double maxDeg,
                   double kp, double limitPercent) {
  const double safeTarget = std::clamp(targetDeg, minDeg, maxDeg);
  const double request = std::clamp(kp * (safeTarget - positionDeg),
                                    -limitPercent, limitPercent);
  if ((positionDeg <= minDeg && request < 0.0) ||
      (positionDeg >= maxDeg && request > 0.0)) {
    return 0.0;
  }
  return request;
}
```

At `positionDeg = {15, 30, 45, 50}` with `targetDeg = 45, minDeg = 10, maxDeg = 70, kp = 0.6, limitPercent = 12`, `liftRequest` returns **`12%, 9%, 0%, and -3%`**.

## Practice task

1. Pick two safe interior targets and run repeated trials from the same start, logging target, measured angle, requested command, and stop reason.
2. Make one small documented `kP` change and compare before/after settling.
3. Verify the limit-blocking branch near your upper/lower bound using a safe supported check or trace.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | On paper, compute the command for three angles inside, at, and beyond each soft limit. | Every out-of-range case blocks motion in the unsafe direction. |
| Match | Run repeated trials to two safe interior targets, logging target, angle, command, and stop reason. | Each trial settles within tolerance or stops by timeout, never at a hard stop. |
| Challenge | Make one documented `kP` change and test the limit-blocking branch near a bound. | Before/after settling is compared, and the limit branch stops the lift safely. |

## Completion check

- Demonstrate two bounded moves and explain the feedback sign.
- Show outward motion blocked at the travel limit and explain the safe fallback on disable or missing sensor.
- Compare trials before and after one gain change, then mark **Lift Position Control** passed.

## Robot-free option

Evaluate `liftRequest` for `positionDeg = {15, 30, 45, 50}`, then trace `targetDeg = 85` (clamped to `70`) and a missing sensor fault.

## Sources and version notes

[VEX V5 Rotation Sensor API](https://api.vex.com/v5/home/cpp/Smart_Port_Devices/Rotation_Sensor.html) · [VEX motor API](https://api.vex.com/v5/home/cpp/Motors_and_MotorControllers/motor_and_motor_group.html) · [Purdue SIGBots Feedforward](https://wiki.purduesigbots.com/software/control-algorithms/feedforward)
