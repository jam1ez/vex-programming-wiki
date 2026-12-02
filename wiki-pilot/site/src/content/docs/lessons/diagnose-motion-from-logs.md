---
title: Diagnose Motion from Logs
description: Read time-stamped motion logs to separate sensor sign bugs, saturation caps, friction stalls, and overshoot before editing gains.
lesson:
  stage: Entry D · Team code
  minutes: 35
  toolchain: VEXcode V5 C++ or PROS 4
  hardware: Robot check · offline practice
---

**Hardware** — Computer for log inspection. A V5 robot with a calibrated Inertial or Rotation sensor is needed only for the live log-capture portion.

## Goal

Interpret a CSV log of `time_ms,target_deg,actual_deg,error_deg,command_pct,status` to pinpoint the exact millisecond a movement deviates and select one targeted follow-up test.

## Prerequisites

A repeatable starting pose and familiarity with feedback loops or [PID Tuning Lab](/lessons/pid-tuning-lab/).

## Safety and setup

When capturing logs on a robot, route the USB cable clear of wheels (or stream over the V5 Controller's wireless link), keep the velocity cap low (`20–30%`), and include a 2–3 second timeout so a misconfigured sign stops quickly. Buffer samples in an array during the fast control loop and `printf` them *after* the motors stop so serial printing never stalls the 10–20 ms loop.

## Worked example

### Transferable concept

![Three-panel motion trace chart comparing wrong-sign runaway, underdamped oscillation, and tuned PD settling inside a 3-degree band.](/figures/motion-log-diagnosis.svg)

Guessing PID gains without looking at a trace wastes practice time. Every faulty run leaves a distinct signature in its time-series numbers:

| Trace symptom | What the numbers show | Likely root cause | Next single check |
|---|---|---|---|
| **Runaway** | `command` is `+20%`, yet `actual` goes `0° → −12° → −35°` (`|error|` grows) | **Wrong sensor or motor sign** | Disable immediately; verify motor & IMU signs manually |
| **Cap-limited / sluggish** | `command` pinned at `+20%` the whole run; `actual` creeps slowly and hits timeout | **Output cap too low or mechanical friction** | Check drivetrain friction & gearing before raising cap |
| **Crosses target & rings** | `actual` crosses `90°` (`83° → 104° → 86° → 96°`) | **Insufficient damping (`kD` too low for `kP`)** | Add small `kD` with `kP`, cap, and pose fixed |
| **Stops short & freezes** | `error` plateaus at `+6°` while `command` is tiny (`+1.5%`) until timeout | **Static friction deadzone (`kP` too small near target)** | Check settling tolerance / minimum power or small anti-windup `kI` |

### Toolchain-specific example

Inspect this sample CSV trace from a `90.0°` right turn capped at `±20.0%` with a `3000 ms` timeout (`kP = 0.25, kD = 0.0`):

```csv title="Hypothetical P-only turn trace (buffered and printed after stop)"
time_ms,target_deg,actual_deg,error_deg,command_pct,status
0,90.0,0.0,90.0,20.0,running
200,90.0,18.4,71.6,17.9,running
400,90.0,46.2,43.8,10.95,running
600,90.0,78.5,11.5,2.88,running
800,90.0,99.4,-9.4,-2.35,running
1000,90.0,87.1,2.9,0.73,running
1200,90.0,91.2,-1.2,-0.30,settled
```

Reading the trace:
- Between `0 ms` and `200 ms`, `error = 90.0°` would request `0.25 * 90 = 22.5%`, so the cap clamps `command_pct` to `20.0%`.
- At `600 ms`, the robot is still moving fast (`32°` in `200 ms`) with `command_pct = +2.88%`, so inertia carries it past `90.0°` to a peak of **`99.4°`** (`+9.4°` overshoot) at `800 ms`.
- It settles within `±3°` for `200 ms` and exits cleanly with status `settled` at `1200 ms`.

To reduce that `9.4°` overshoot, the single clean experiment is adding a small `kD` while holding `kP = 0.25`, `maxPercent = 20.0`, and the start pose fixed.

## Practice task

1. Capture (or load from the team's last practice) a CSV trace for one drive or turn baseline with at least 6 time samples.
2. Mark on the log: (a) where output leaves saturation, (b) peak value and overshoot, (c) where it first enters the tolerance band, and (d) exit reason.
3. Make **one** targeted fix suggested by the trace (sign fix, timeout adjustment, or one gain step), capture a second trace from the same start, and compare side-by-side.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | On a provided CSV trace, mark the saturation exit, peak overshoot, and first entry into tolerance. | All three points are marked at the correct `time_ms` row. |
| Match | Capture your own baseline trace of at least six samples and label its exit reason. | The trace comes from a marked start, and its exit reason matches what you saw. |
| Challenge | Make one targeted change suggested by the trace and capture a second trace from the same start. | Before/after traces are compared side by side with one stated conclusion. |

## Completion check

- Present baseline and revised traces under identical starting conditions.
- Identify the first sample where the baseline deviated from expectation and explain what the evidence supports (and what next measurement would verify it further).
- Mark this lesson passed in [How to Use Checkpoints](/start-here/how-to-use-checkpoints/) and enter the shared curriculum at [Driver and Mechanism Control](/lessons/driver-and-mechanism-control/) or [PID Tuning Lab](/lessons/pid-tuning-lab/).

## Robot-free option

Diagnose this 4-row trace for a `90°` turn (`kP = 0.30, kD = 0.0, cap = 25%`):
`0 ms: actual 0.0°, cmd +25.0%` → `200 ms: actual -11.2°, cmd +25.0%` → `400 ms: actual -28.6°, cmd +25.0%` → `600 ms: aborted by partner`.
State the exact bug (sensor sign or motor direction reversed: positive command caused negative measured rotation) and why raising `kP` or `kD` would make it worse.

## Sources and version notes

Console logging uses standard `std::printf` over USB/wireless in VEXcode V5 C++ and PROS 4. [V5 Console API](https://api.vex.com/v5/home/cpp/Console.html) · [PROS 4 Terminal & Debugging](https://pros.cs.purdue.edu/v5/pros-4/tutorials/debugging.html)
