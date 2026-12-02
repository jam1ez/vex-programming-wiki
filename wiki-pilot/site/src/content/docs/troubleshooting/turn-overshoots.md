---
title: Turns Overshoot
description: Separate setup, sensor, friction, and PID gain issues when a turn swings past its target.
---

## 30-second check

Keep your speed cap (`20%–35%`) and `2–3 s` timeout in place, then log `time_ms,target,actual,error,command` across two runs from the same tape mark. Check whether it overshoots once and stops, or oscillates back and forth.

![Three-panel motion trace chart comparing wrong-sign runaway, underdamped oscillation, and tuned PD settling inside a 3-degree band.](/figures/motion-log-diagnosis.svg)

## Likely root causes

| Trace pattern | Root cause | Fix |
|---|---|---|
| Robot spins endlessly past target | Wrong motor/IMU sign or disconnected sensor | Disable; verify IMU sign and `installed()` |
| Crosses target and oscillates (`83° → 104° → 86°`) | `kP` too high for current `kD` | Lower `kP` or increase `kD` in small steps with `kP` fixed |
| Stops `5°+` past target without reversing | Wait exited on first crossing or `minSpeed`/`earlyExit` active | Require settling window (`±3°` for `200 ms`) or set `minSpeed = 0` |
| Overshoots only on slick tiles or heavy turns | Momentum + wheel scrub or loose IMU mount | Rigidly mount IMU and add small slew / higher `kD` |

## Step-by-step fix

1. **Verify calibration, sign, and mechanical tightness** (no loose shaft collars or flexing IMU bracket).
2. **Capture a baseline P-only trace** (`kI = 0, kD = 0`) from a marked pose.
3. **Change one setting at a time:** increase `kD` in small increments until overshoot drops without jittering; only then adjust `kP` if rise time is too slow.

See [PID Tuning Lab](/lessons/pid-tuning-lab/) and [Diagnose Motion from Logs](/lessons/diagnose-motion-from-logs/).
