---
title: Motor Overheating or Losing Power
description: Diagnose V5 motor thermal throttling, mechanical friction, and 8+ motor Brain current caps.
---

## 30-second check

Tap **Devices** on the Brain (or print `motor.temperature()`) right after a practice run. Any V5 Smart Motor at **`55 °C` or above** is already being throttled by VEXos firmware (`1/2` power at `55 °C`, `1/4` at `60 °C`, `0 A` cutoff at `70 °C`).

## Likely root causes

| Observation | Root cause | Fix |
|---|---|---|
| Drive feels sluggish late in practice | Motors `>= 55 °C` (VEXos thermal throttling) | Cool motors below `45 °C` before tuning; use `coast` in driver control |
| One motor in a group is hot while partners are cool | One motor reversed incorrectly relative to its geared partners, or a bad cartridge | Test motors solo on stand; verify all spin in the same shaft direction |
| Lift/intake stalls and trips `55 °C` fast | High mechanical friction, binding bearings, or `hold` fighting stall | Free-spin axle by hand; lower `hold` load with rubber bands / gearbox |
| Whole robot loses punch with 9+ motors | VEXos `> 8` motor current limit | Reduce active motor count or limit peak current on auxiliary motors |

## Step-by-step fix

1. **Check temperatures** on all motors (start tuning `< 45 °C` and pause if any drive motor reaches `>= 50 °C`).
2. **Spin shafts by hand** with motors unplugged/coasting to catch bent axles, tight collars, or rubbing chain.
3. **Audit `MotorGroup` signs** so paired motors never fight each other.
4. **Never tune PID on hot motors**—gains tuned at `60 °C` (`25%` current) will overshoot violently on cool `30 °C` motors at a match!

See [VEX V5 Hardware & Sensors](/toolchains/vex-hardware-and-sensors/).
