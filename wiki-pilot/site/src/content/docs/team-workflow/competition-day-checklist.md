---
title: Competition Day Checklist & Pit Recovery
description: Software inspection checks, practice switch dry run, 60-second pre-match routine, and rapid pit recovery steps.
---

Tournament days leave zero time for guesswork. Print this checklist and keep it in your pit binder.

## Morning software inspection (before matches begin)

- [ ] **Slot 1 verified:** Latest tagged competition build is uploaded to **Slot 1**; experimental/practice builds live only on **Slots 2–8**.
- [ ] **Firmware & radio:** Brain VEXos, Controller firmware, and all Smart Devices pass inspection with zero red port icons.
- [ ] **Competition switch dry run:** Test `Disabled → Autonomous (15s) → Disabled → Driver (1:45) → Disabled` on a stand.
- [ ] **Backup laptop ready:** Offline repo checked out on a charged laptop with a **micro-USB data cable** (for the V5 Brain and Controller; add a USB-C adapter if your laptop only has USB-C ports) and spare Smart Cables.

## 60-second pre-match field checklist

1. **Place robot** on the starting tile using your physical alignment jig.
2. **Select routine** on the Brain touchscreen (`Red Left` / `Red Right` / `Blue Left` / `Blue Right` / `None`).
3. **Keep robot still** if re-initializing IMU; verify IMU reading shows `0.0°` (or expected start angle) and not drifting.
4. **Confirm Battery `>= 75%`** and **all drive motors `< 45 °C`**.
5. **Confirm Controller link** and hand the field cable to the drive team—never touch the robot once field control enables.

## Rapid pit recovery (when a match fails)

1. **Read symptoms first:** Did it fail to start ([Autonomous Does Not Start](/troubleshooting/autonomous-does-not-start/)), drift ([Odometry Drift](/troubleshooting/odometry-drift/)), or lose torque ([Motor Overheating](/troubleshooting/motor-overheating/))?
2. **Check hardware before code:** Inspect broken Smart Cables, bent shafts, loose tracking-wheel springs, and motor temperatures.
3. **One fix or rollback:** If time is under 10 minutes before the next queue, revert to your last tagged build (`git switch --detach <tag>`) rather than tuning PID under pressure.
