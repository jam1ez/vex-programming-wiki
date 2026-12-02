---
title: Autonomous Does Not Start
description: Trace why autonomous code is skipped from Brain slot and field switch to initialization and callbacks.
---

## 30-second check

Confirm the Brain is running the **intended slot**, the Controller radio link is solid, and the competition switch is toggled to **Autonomous + Enable** (not Disabled).

## Likely root causes

| Symptom | Root cause | Fix |
|---|---|---|
| Screen freezes during startup | `pre_auton()` / `initialize()` never returns (e.g. infinite loop or missing IMU wait) | Bound calibration with a `5 s` timeout and remove drive loops from init |
| Brain switches to Auton, wheels stay still | `Competition.autonomous(...)` not registered or `autonomous()` empty | Register callback in `main()` or call selected auton in `autonomous()` |
| Wrong routine runs | Auton selector index not updated or saved | Print selected auton name on Brain screen before enabling |
| Stops immediately after starting | `while (Competition.isEnabled() && Competition.isAutonomous())` exited or motor timeout `0` | Check loop guards, battery, and motor `setTimeout` |

## Step-by-step fix

1. **Prop wheels clear** and verify Brain slot + Controller field switch indicators with a partner.
2. **Verify initialization finishes:** print `"Init done"` right at the end of `pre_auton()` or `initialize()`.
3. **Add a stationary print** (`std::printf("Auton started\n");`) on line 1 of `autonomous()` to prove the competition system entered the callback.
4. **Verify mode exit:** confirm disabling mid-run stops all motors cleanly.

See [Verify Competition Modes](/lessons/verify-competition-modes/) and [VEX competition indicators](https://kb.vex.com/hc/en-us/articles/360036168431-Connecting-to-the-VEX-V5-Competition-Field).
