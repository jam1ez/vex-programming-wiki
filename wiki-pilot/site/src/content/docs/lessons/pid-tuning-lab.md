---
title: PID Tuning Lab
description: Tune a sensor-based turn by comparing proportional and derivative control across repeated trials.
lesson:
  stage: Shared stage 4
  minutes: 40
  toolchain: VEXcode V5 C++
  hardware: Robot check · offline practice
---

**Hardware** — Two-motor V5 training chassis (`LeftDrive` port 1, `RightDrive` port 2, 18:1 green cartridges) plus a rigidly mounted Inertial Sensor (`TurnSensor` port 3), Controller, competition switch, and marked test area.

## Goal

Tune a `90°` right turn by comparing **P-only** against **PD**. Use peak overshoot, final error, settling time, and stop reason to justify one gain change.

## Prerequisites

Complete [Sensor Feedback](/lessons/sensor-feedback/) (calibrated inertial sensor in degrees, signed error, timeout). Start from a competition project that disables cleanly.

## Safety and setup

- Use a **practice copy** and mentor-approved Brain slot; disconnect unrelated mechanisms.
- Keep the chassis **still during calibration**; disable before resetting start pose or editing code.
- **Stand & sign preflight:**
  1. On a stand with wheels clear, confirm forward drive commands move both sides forward.
  2. On the floor while **disabled**, rotate the robot right by hand and confirm `TurnSensor.rotation(degrees)` **increases**.
  3. Keep the `20%` speed cap and `3 s` timeout active for all trials; route USB cables clear of wheels.

## Worked example

### Transferable concept

![Closed-loop PID block diagram showing error computation, parallel P, I with anti-windup, and D branches, saturation cap, timeout, and sensor feedback.](/figures/pid-control-loop.svg)

| Term | Formula | What it does | When to adjust in this lab |
|---|---|---|---|
| **P (Proportional)** | `kP * error` | Pushes harder when far from target | Start here (`kD = 0`) until turn crosses target smoothly |
| **D (Derivative)** | `kD * (error - prevError) / dt` | Opposes fast approach to brake overshoot | Add small `kD` once P-only overshoots |
| **I (Integral)** | `kI * sum(error * dt)` | Fixes tiny steady offset from friction | Leave at **`0`** here to isolate D |

**Arithmetic check (`90°` target, `kP = 0.50`, `kD = 0.08`):**  
If rotation rises from `74°` to `78°` in `0.10 s`, error drops from `16°` to `12°` (`rate = -40°/s`).  
`P = 0.50 * 12 = +6.0%`, `D = 0.08 * (-40) = -3.2%`, total command = **`+2.8%`**.

| Setup (hypothetical) | Target (°) | Peak rotation (°) | Rotation at stop (°) | Settling time (s) |
|---|---:|---:|---:|---:|
| P only | 90 | 98 (`+8°` overshoot) | 91 (`-1°` error) | 1.24 |
| Same P with D | 90 | 93 (`+3°` overshoot) | 90 (`0°` error) | 1.08 |

*Settling time* is elapsed time until error stays inside `±3°` for `200 ms`.

### Toolchain-specific example

Start from [CCC-to-VEX Competition Template](/lessons/ccc-to-vex-template/), add `TurnSensor` in **Devices**, include `<algorithm>`, `<cmath>`, `<cstdio>`, and replace `autonomous()`:

```cpp
#include <algorithm>
#include <cmath>
#include <cstdio>

struct TurnSample {
  double timeMs;
  double rotationDeg;
  double commandPercent;
};

void autonomous() {
  if (!TurnSensor.installed() || TurnSensor.isCalibrating()) {
    stopDrive();
    std::printf("Turn skipped: inertial sensor not ready\n");
    return;
  }

  const double targetDeg = 90.0;
  const double kP = 0.25;  // % per degree
  const double kD = 0.0;   // % per deg/s
  const double maxPercent = 20.0;
  const double timeoutMs = 3000.0;

  const double startRotation = TurnSensor.rotation(degrees);
  timer elapsed;
  double previousMs = 0.0;
  double previousError = targetDeg;
  double inBandSinceMs = -1.0;
  const char* stopReason = "disabled or mode changed";
  TurnSample samples[160];
  int sampleCount = 0;

  while (Competition.isEnabled() && Competition.isAutonomous()) {
    double nowMs = elapsed.time(msec);
    if (nowMs >= timeoutMs || sampleCount == 160) {
      stopReason = "timeout or sample limit";
      break;
    }
    if (!TurnSensor.installed() || TurnSensor.isCalibrating()) {
      stopReason = "sensor unavailable";
      break;
    }

    double rotation = TurnSensor.rotation(degrees) - startRotation;
    double error = targetDeg - rotation;
    if (std::fabs(error) <= 3.0) {
      if (inBandSinceMs < 0.0) inBandSinceMs = nowMs;
      if (nowMs - inBandSinceMs >= 200.0) {
        samples[sampleCount++] = {nowMs, rotation, 0.0};
        stopReason = "settled";
        break;
      }
    } else {
      inBandSinceMs = -1.0;
    }

    double dtSeconds = (nowMs - previousMs) / 1000.0;
    double rate = sampleCount > 0 && dtSeconds > 0.0
                    ? (error - previousError) / dtSeconds : 0.0;
    double request = kP * error + kD * rate;
    double command = std::max(-maxPercent, std::min(maxPercent, request));
    samples[sampleCount++] = {nowMs, rotation, command};

    commandMotor(LeftDrive, command);
    commandMotor(RightDrive, -command);
    previousMs = nowMs;
    previousError = error;
    wait(20, msec);
  }

  stopDrive();
  std::printf("%s, target %.1f deg\n", stopReason, targetDeg);
  std::printf("time_ms,rotation_deg,command_pct\n");
  for (int i = 0; i < sampleCount; ++i) {
    std::printf("%.0f,%.2f,%.2f\n",
                samples[i].timeMs, samples[i].rotationDeg, samples[i].commandPercent);
  }
}
```

Add calibration inside `main()` right after `stopDrive()` while disabled:

```cpp
if (TurnSensor.installed()) {
  TurnSensor.calibrate();
  timer calibration;
  while (TurnSensor.isCalibrating() && calibration.time(msec) < 5000) {
    wait(20, msec);
  }
}
if (TurnSensor.installed() && !TurnSensor.isCalibrating()) {
  std::printf("Inertial ready. Check rotation sign before enabling.\n");
} else {
  std::printf("Inertial not ready. Leave disabled and restart.\n");
  return 1;
}
```

Samples print after `stopDrive()` so serial output never slows the `20 ms` control loop.

## Practice task

1. **Warmup (`kD = 0`):** Run 3 baseline trials from the same tape mark. Log `kP`, peak rotation, final error, settling time, and stop reason.
2. **Match (add `kD`):** Keep `kP`, cap, and pose fixed; test one small positive `kD` across 3 trials and compare overshoot and settling time.
3. **Challenge:** Plot `rotation_deg` and `command_pct` vs. `time_ms` from your CSV console log and mark where saturation ends (`command < 20%`).

### Graded check-your-work drills

<details>
<summary>Warmup drill: compute P and PD output when <code>target = 90°</code>, <code>prevError = 14°</code>, <code>error = 10°</code> over <code>dt = 0.10 s</code> (<code>kP = 0.50, kD = 0.08</code>)</summary>

`rate = (10 - 14) / 0.10 = -40°/s`. `P = 0.50 * 10 = +5.0%`, `D = 0.08 * (-40) = -3.2%`, so PD output = **`+1.8%`** (notice `D` brakes early as error shrinks!).

</details>

<details>
<summary>Match drill: why did a <code>90°</code> turn with <code>kP = 0.25</code> stay pinned at <code>20.0%</code> for the first <code>300 ms</code>?</summary>

Because `0.25 * 90 = 22.5%` exceeds `maxPercent = 20.0%`, the saturation clamp caps output at `20.0%` until `error` drops below `80°`.

</details>

<details>
<summary>Common mistake 1: robot jitters rapidly (<code>±3%</code>) right around the target</summary>

`kD` is too high, amplifying tiny IMU sample noise into rapid positive/negative motor kicks. Cut `kD` by 30%–50%.

</details>

<details>
<summary>Common mistake 2: tuning works at <code>35 °C</code> then falls short <code>10 min</code> later</summary>

Motors crossed `55 °C` and hit VEXos thermal throttling (`50%` current cap). Cool motors below `45 °C` before comparing PID runs.

</details>

## Completion check

- Demonstrate one safe turn and stop from the marked start.
- Present logs for 3 baseline and 3 changed trials (including any timeouts/failures), with calculated overshoot and final error.
- Explain whether `kD` helped and what single test comes next if trials still vary. Next: [Match-Ready Routine](/lessons/match-ready-routine/).

## Robot-free option

1. Compute signed final error (`target - stop`) for both hypothetical rows above (`-1°` and `0°`), and explain how a run can overshoot by `8°` yet finish near `90°`.
2. Predict P and PD commands when rotation moves from `78°` to `80°` in `0.10 s` at `kP = 0.50, kD = 0.08` (**`+5.0%`** and **`+3.4%`**). Physical trials are still required for the robot check.

## Starting with an untuned robot

Follow this loop when tuning any new PID mechanism or drivetrain (adjust **one** setting per test):

![LemLib’s decision flow loops between observing oscillation, changing kD, and recording kP and kD before trying a larger kP.](/figures/lemlib-v0.5.6-pd-flowchart.png)

### When to test integral

Only add `kI` after P and D are verified if friction leaves a persistent small offset. Always pair `kI` with an anti-windup range so error does not accumulate while motors are saturated.

![LemLib v0.5.6 integral tuning flowchart checking steady-state offset against anti-windup range and kI adjustments.](/figures/lemlib-v0.5.6-i-flowchart.png)

Flowcharts from LemLib v0.5.6 documentation. Copyright © 2024 Liam Teale and LemLib contributors. [MIT license notice](/figures/lemlib-v0.5.6-LICENSE.txt) · [LemLib v0.5.6 PID guide](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/4_pid_tuning.html)

## Sources and version notes

Reference baseline: VEXcode V5 4.6 (robot verification pending).

| Resource | Best for |
|---|---|
| [VEXcode 4.6 Release Notes](https://kb.vex.com/hc/en-us/articles/40258869082260-New-Features-in-VEXcode-4-60) | Editor baseline and V5 SDK compatibility |
| [V5 Inertial Sensor API](https://api.vex.com/v5/home/cpp/Smart_Port_Devices/Inertial_Sensor.html) | `calibrate()`, `isCalibrating()`, and continuous `rotation(degrees)` |
| [LemLib v0.5.6 PID Tuning Guide](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/4_pid_tuning.html) | Step-by-step PD oscillation loop and `antiWindup` sizing |
| [Purdue SIGBots PID Theory](https://wiki.purduesigbots.com/software/control-algorithms/pid-controller) | Deeper math behind discrete P, I, D, and integral windup |
