---
title: Sensor Feedback
description: Measure a movement with sensors and compare feedback with a timed baseline.
lesson:
  stage: Shared stage 3
  minutes: 35
  toolchain: VEXcode V5 C++
  hardware: Robot check · offline practice
---

**Hardware** — Configured V5 chassis, Inertial Sensor (`TurnSensor` port 3) or encoder, Controller, competition switch, and marked test floor.

## Goal

Use live sensor readings to compute signed error, avoid `0° / 360°` wrap bugs, and stop a move inside a tolerance band or safety timeout.

## Prerequisites

Complete [First Match Autonomous](/lessons/first-match-autonomous/) or demonstrate a safe timed autonomous move.

## Safety and setup

- Start **disabled** and keep the chassis **completely still** during IMU calibration (~2 s).
- Confirm sensor sign by rotating the disabled robot clockwise by hand and checking Brain live values.
- Use a low output cap (`20%`) and short timeout (`1–2 s`) with a partner ready to disable.

## Worked example

### Transferable concept

- `heading(degrees)` wraps from `359° → 0°`. Subtracting naively across the seam (`5° - 355° = -350°`) spins the robot the wrong way!
- `rotation(degrees)` is continuous (`… 355°, 365°, 450° …`), making `currentRot - startRot` ideal for relative turns.

![Comparison of wrapped 0 to 360 degree heading versus continuous inertial rotation.](/figures/heading-wrap-model.svg)

Hypothetical `+45°` turn with `±3°` tolerance and `1,000 ms` timeout:

| Time | Relative rotation | Signed error | Decision |
|---:|---:|---:|---|
| `0 ms` | `0°` | `+45°` | Turn clockwise at capped output |
| `380 ms` | `30°` | `+15°` | Keep turning |
| `620 ms` | `43°` | `+2°` | Inside `±3°` → stop |
| `1,000 ms` (stalled trial) | `30°` | `+15°` | Timeout reached → stop and log failure |

### Transferable helpers & VEXcode C++ turn

```cpp title="C++17 · shortest wrapped heading error & encoder distance"
#include <cmath>

double wrapErrorDeg(double targetDeg, double currentDeg) {
  double err = std::fmod(targetDeg - currentDeg, 360.0);
  if (err > 180.0) err -= 360.0;
  if (err < -180.0) err += 360.0;
  return err;
}

double motorDegToInches(double motorDeg, double wheelDiameterIn, double gearRatio) {
  double wheelRevs = (motorDeg / 360.0) / gearRatio;
  return wheelRevs * (3.14159265358979323846 * wheelDiameterIn);
}
```

```cpp title="VEXcode V5 C++ 4.6 · capped feedback turn with timeout"
void turnByDegrees(double deltaDeg, double maxPct, double timeoutMs) {
  double startRot = TurnSensor.rotation(degrees);
  timer elapsed;

  while (Competition.isEnabled() && Competition.isAutonomous()) {
    if (elapsed.time(msec) >= timeoutMs) break;
    double error = deltaDeg - (TurnSensor.rotation(degrees) - startRot);
    if (std::fabs(error) <= 3.0) break;

    double speed = (error > 0) ? maxPct : -maxPct;
    LeftDrive.spin(forward, speed, percent);
    RightDrive.spin(reverse, speed, percent);
    wait(20, msec);
  }
  LeftDrive.stop(brake);
  RightDrive.stop(brake);
}
```

## Practice task

1. **Warmup:** Run **5 timed turns** and **5 feedback turns** from the exact same marked start pose and log error + stop reason.
2. **Match:** Force one short timeout under supervision (`timeoutMs = 300`) and verify the robot stops safely without hanging.
3. **Challenge:** Replace `TurnSensor.rotation(degrees) - startRot` with absolute `wrapErrorDeg(targetHeading, TurnSensor.heading(degrees))` and test turning from `350°` to `10°`.

### Graded check-your-work drills

<details>
<summary>Warmup drill: compute <code>wrapErrorDeg(target = 10°, current = 350°)</code></summary>

`10 - 350 = -340`. Adding `360` shifts it into `[-180, +180]` giving **`+20°`** (a short clockwise turn across the `360° / 0°` seam).

</details>

<details>
<summary>Match drill: convert <code>720°</code> of motor rotation into inches on a <code>3.25 in</code> wheel driven by a <code>36T</code> motor gear turning a <code>48T</code> wheel gear</summary>

`ratio = driven / driving = 48 / 36 = 1.333`, so `wheelRevs = (720 / 360) / (48 / 36) = 1.50 rev` → `1.50 * 3.14159 * 3.25` = **`15.32 inches`**.

</details>

<details>
<summary>Common mistake: robot spins endlessly past the target instead of slowing down</summary>

Check sensor sign while disabled (`rotation(degrees)` must increase when turned in the direction of a positive command). If it decreases, negate the motor turn polarity or sensor sign.

</details>

## Completion check

- Show both 5-trial tables and explain whether feedback reduced spread.
- Demonstrate a safe timeout stop and state the exact units and positive turn direction.
- Mark **Sensor Feedback** passed, then advance to [PID Tuning Lab](/lessons/pid-tuning-lab/).

## Robot-free option

For target `+45°` (`±3°` band, `1,000 ms` timeout), compute error and decision at `33°` (`500 ms` → **`+12°`, keep turning**), `46°` (`800 ms` → **`-1°`, stop in band**), and `40°` at `1,000 ms` (**`+5°`, stop on timeout**).

## Sources and version notes

[V5 Inertial Sensor API](https://api.vex.com/v5/home/cpp/Smart_Port_Devices/Inertial_Sensor.html) · [Control Theory & Robot Math](/toolchains/control-theory-and-math/)
