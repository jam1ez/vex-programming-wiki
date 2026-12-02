---
title: Auton Testing & Tuning Protocol
description: Disciplined 10-trial test procedure, battery/thermal controls, starting jig setup, and log sheet for reliable autonomous.
---

Autonomous routines fail in matches mostly because of inconsistent testing conditions—not random "VEX magic."

## Pre-test environmental controls

- **Battery floor:** Never tune or qualify autonomous below **`75%` battery**; swap to a fresh battery if voltage sags.
- **Motor temperature cap:** Target **`< 45 °C`** before starting a tuning batch, and pause if any drive motor reaches **`>= 50 °C`** (firmware thermal throttling begins at `55 °C`).
- **Starting jig & tape mark:** Align the exact same corner/wheel edge against a rigid preload jig or marked tile seam every trial.
- **Clean tiles & wheels:** Wipe foam dust off omni/traction wheels with a damp towel before qualifying runs.

## 10-trial reliability log sheet

Change **one** variable between batches, and log all 10 runs (including failures—never cherry-pick the one lucky run):

| Trial # | Side | Battery % | Max drive temp (°C) | Outcome (Pass / Fail) | First failed step & measured error |
|---:|---|---:|---:|---|---|
| 1 | Red | 88% | 38°C | Pass | — |
| 2 | Red | 87% | 40°C | Fail | Step 3 turn stopped `6°` short (`timeout`) |

## Field-side mirroring verification

Never assume a mirrored Blue routine works just because Red passed `10/10`:
1. Confirm asymmetric intakes, wall-stakes, or field elements clear obstacles on **both** sides.
2. Run a separate `10`-trial batch on Blue and record both pass counts in your [Match-Day Handoff](/team-workflow/match-day-handoff/).
