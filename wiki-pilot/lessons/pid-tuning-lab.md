---
title: PID Tuning Lab
description: Tune a sensor-based turn by comparing proportional and derivative control across repeated trials.
---

**Toolchain** — VEXcode V5 C++ Competition Template, 4.6 editor reference. The example uses C++11 syntax and the V5 SDK. LemLib v0.5.6 is a separate reading reference for PROS teams.

**Hardware** — The two-motor V5 training chassis from **CCC-to-VEX Competition Template** with direct drive and 18:1 green cartridges on ports 1 and 2. Add a rigidly mounted V5 Inertial Sensor named `TurnSensor` on port 3. Use a V5 Controller, competition switch or practice field control, and a marked test area. Record the actual wheel diameter, gearing, sensor orientation, and directions on the lab sheet.

**Estimated time** — 40 minutes, including an offline trace and six short trials if the robot is ready.

**Robot-free** — Partly. Calculate commands and compare the hypothetical trial results offline. The checkpoint requires trials on a configured robot.

## Goal

Tune a right turn by comparing P-only with PD. Explain the effect of your change using peak overshoot, final error, time to settle, and the stop reason.

## Prerequisites

Complete **Sensor Feedback** or show that you can calibrate and read an inertial sensor in degrees, compute signed error, and explain why a timeout matters. Have a competition project that disables correctly and a repeatable test start.

## Safety and setup

Use a practice copy of the two-motor project. Disconnect unrelated mechanisms, use the approved test slot, and designate a person to disable. Clear the area and mark the start and target heading. Keep the chassis stationary during calibration. Disable before resetting the start pose, connecting cables, changing code, or handling the robot.

On the stand, verify that both wheels respond to the existing drive commands as expected at low speed. In the cleared floor area, manually rotate the disabled chassis right after calibration and confirm its sensor rotation increases. A positive turn command must drive the left side forward and the right side backward, which should increase the measured rotation. Ask the mentor to stop immediately if the first powered movement turns the wrong way, approaches the boundary, or behaves unexpectedly. Keep the 20% velocity cap and 3-second timeout throughout this exercise. Use the VEXcode Console with the serial connection and any cable routed clear of the moving robot.

## Worked example

### Transferable concept

At each sample, subtract the measured rotation from the target. P multiplies the current error. D multiplies the change in error per second. At a fixed target, D opposes a fast approach and can reduce overshoot. I accumulates error over time. Leave I at zero in this lab to isolate the effect of D. An integral term can help with a persistent bias once the setup is verified, and needs a strategy to limit accumulation when output is capped.

For a 90° target, suppose rotation changes from 74° to 78° in 0.10 s. Error falls from 16° to 12°, so its rate is −40°/s. At `kP = 0.50` and `kD = 0.08`, P requests 6.0 percentage points, D subtracts 3.2, and the command is +2.8%. These gains are for the arithmetic exercise.

| Setup | Target (°) | Peak measured rotation (°) | Rotation at stop (°) | Time to qualify as settled (s) |
|---|---:|---:|---:|---:|
| P only | 90 | 98 | 91 | 1.24 |
| Same P with D | 90 | 93 | 90 | 1.08 |

**Hypothetical example.** The first run overshoots by 8° and ends with −1° signed error. The second overshoots by 3° and ends with 0° signed error. For this positive turn, overshoot is the largest recorded rotation above the target, or zero if it never crosses. The settling time is elapsed time when the measured error has stayed within ±3° for 200 ms. A timed-out or interrupted run is recorded separately.

### Toolchain-specific example

Start with the [CCC-to-VEX exercise](ccc-to-vex-template.md) and add `TurnSensor` as an individual inertial device in **Devices**. Keep its motor helpers, `usercontrol()`, and `main()`. Add the three includes beside `vex.h`. Replace the old `autonomous()` with this block from `TurnSample` onward. The example uses continuous rotation relative to the start of each turn, so passing a compass wrap point does not introduce a sudden jump in error.

```cpp
#include <algorithm>
#include <cmath>
#include <cstdio>

// Place these definitions after stopDrive() and commandMotor().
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
  const double kP = 0.25;  // Velocity percentage points per degree
  const double kD = 0.0;   // Velocity percentage points per degree/second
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
      if (inBandSinceMs < 0.0) {
        inBandSinceMs = nowMs;
      }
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
    const TurnSample& sample = samples[i];
    std::printf("%.0f,%.2f,%.2f\n",
                sample.timeMs, sample.rotationDeg, sample.commandPercent);
  }
}
```

With the competition system disabled and the chassis stationary, add this inside `main()` after `stopDrive()` and before registering callbacks. If the message does not report readiness, keep the robot disabled, fix the connection, and restart the project.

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

After the preflight, enable Autonomous for one turn and disable before moving the robot. Record the last sampled rotation at stop and use the time and rotation columns to compare trials. Console output is buffered in the example until after the stop command, and a disable may interrupt the callback before it prints. Record such a run as interrupted. If the turn moves away from the target, recheck motor direction and sensor orientation before touching gains. If it barely moves, check cap saturation, friction, and readings before changing the controller.

## Practice task

1. Use `kD = 0` and run three baseline trials from the same marked pose. Record `kP`, target, peak rotation, signed final error, time to qualify as settled, and stop reason. Use the same surface, battery and robot setup as closely as practical.
2. With the mentor, choose a small positive `kD` to test. If the baseline consistently stops short before it begins to overshoot, first check the drive or establish a useful P-only baseline. Once you select the baseline, keep its `kP` and everything else fixed for the PD comparison.
3. Run three PD trials and compare the results. Keep the gain change only if the data support it. For a stretch, plot rotation and command versus time and mark the first crossing of 90°.

## Completion check

- Demonstrate the turn from the marked start and verify a safe stop. Show logged results for at least three baseline and three changed trials, including failures.
- Calculate peak overshoot and signed final error. Identify settled and timed-out runs.
- Explain whether the one change helped and identify the next test if the runs remain inconsistent.

If the results vary widely, reset the start and battery conditions, verify calibration and signs, and repeat the baseline. After completing the demonstration and comparison, mark **PID Tuning Lab** passed in the current quiz session. Next, **Match-Ready Routine**.

## Robot-free option

Using the hypothetical table, compute the signed final error in each run and explain how a run can end near the target after a large overshoot. As a second calculation, predict the P and PD commands for a sample at 80° when the preceding sample was 78° and the interval was 0.10 s. With the worked gains they are +5.0% and +3.4%. The completion check still requires six robot trials and a safe stop.

## Sources and version notes

Reference baseline is VEXcode V5 4.6. SDK compilation, installed versions, Brain firmware, and robot trial results are pending. The listed gains are teaching starting values. Use the recorded robot data to decide whether a change helped. LemLib v0.5.6 uses its own controller, units, and tuning settings. Those values are project-specific. [VEXcode 4.6 release notes](https://kb.vex.com/hc/en-us/articles/40258869082260-New-Features-in-VEXcode-4-60) · [V5 Inertial Sensor C++ API](https://api.vex.com/v5/home/cpp/Smart_Port_Devices/Inertial_Sensor.html) · [V5 timer](https://api.vex.com/v5/home/cpp/Logic/Custom_timer.html) · [V5 Console](https://api.vex.com/v5/home/cpp/Console.html) · [LemLib v0.5.6 PID guide](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/4_pid_tuning.html)
