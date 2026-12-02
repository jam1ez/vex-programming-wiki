---
title: One Side Drives Backward
description: Narrow down and fix a reversed drivetrain motor or MotorGroup safely.
---

## 30-second check

Prop the chassis on a stand with wheels clear. Spin each drive side individually from the Brain **Devices** screen at `+20%`—if the wheels turn backward when commanded positive, reverse that motor's sign in code.

![Top-down VEX V5 chassis diagram showing left and right motor polarity signs and wheel-face spin directions for forward travel.](/figures/motor-polarity-top-view.svg)

## Likely root causes

| Observation | Root cause | Fix |
|---|---|---|
| Whole left or right side spins opposite | Side reversal flag or port sign wrong | Flip `reverse` flag (VEXcode) or port sign (`{-1, 2}` in PROS) |
| One motor fights others on the same shaft | One motor reversed incorrectly relative to its geared partners | Test each port solo and match shaft rotation direction |
| Forward works in auton, backward in driver | Inverted stick axis sign in `opcontrol` | Check `Axis3` / `LEFT_Y` sign and arcade `L = F + T, R = F - T` |

## Step-by-step fix

1. **Disable and support the chassis** with all wheels clear of the bench.
2. **Test each port individually** from Brain **Devices** (or a 10% solo test) so geared motors never fight each other.
3. **Match code to wiring:** in PROS, negate reversed ports (`pros::MotorGroup left({-1, 2, -3})`). In VEXcode **Devices**, toggle **Reverse** on the mismatched motor.
4. **Re-test forward and reverse** at `15%–20%` speed and confirm neutral stops cleanly.

See [Configure VEX Hardware](/lessons/configure-vex-hardware/) and [Diagnose Robot Configuration](/lessons/diagnose-robot-configuration/).
