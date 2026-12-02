---
title: Odometry Drifts or Tracks Backwards
description: Isolate wrong encoder sign, wheel diameter error, loose tracking pivots, and offset bugs in odometry.
---

## 30-second check

Disable motors, set pose to `(0, 0, 0)`, and push the robot **forward `24 in`** along a tape line, then **spin `360°`** in place. Separate linear scale error from angular offset error before editing PID gains.

## Likely root causes

| Push / spin test result | Root cause | Fix |
|---|---|---|
| Pushing forward makes `y` decrease | Vertical tracking wheel port/encoder sign reversed | Negate Rotation/encoder port sign in constructor |
| Pushing `24 in` reports `26.5 in` or `22.0 in` | Wrong wheel diameter constant or foam compression | Re-measure effective diameter (`nomDiam * actual / reported`) |
| `360°` spin shifts `(x, y)` by `> 1 in` | Wrong perpendicular offset (`sL`/`sR`/`sS`) or loose pivot | Measure `10x` spin offset and check spring tension on wheel |
| Pose drifts only during high-speed autonomous | Wheel slip or missing `pros::delay(10)` starving odom task | Add slew rate limiting and ensure loops yield CPU |

## Step-by-step fix

1. **Test signs first:** forward push increases `+y`; right push increases `+x`; clockwise turn increases `+theta`.
2. **Calibrate straight diameter** with three `24 in` pushes along a wall or tape line.
3. **Calibrate offsets** with a `10`-turn in-place spin (`offset = deltaWheel / (10 * 2 * pi)`).
4. **Inspect spring tension and couplers**—a bouncing tracking wheel on tile seams cannot be fixed in software.

See [Tracking-Wheel Calibration](/lessons/tracking-wheel-calibration/) and [Odometry and Path Following](/lessons/odometry-and-path-following/).
