# Curriculum Research Dossier (BLRS Wiki, LemLib v0.5.6, & VEX Docs)

Compiled November 26, 2026 for Step 1 of the curriculum improvement rollout. Every hardware limit, API signature, and diagram below was verified against the upstream repositories or official documentation before authoring Steps 2–6.

---

## 1. Source Audit & Licensing Matrix

| Source | License / Terms | How We Use It | Verification & Pitfalls Flagged |
|---|---|---|---|
| **LemLib v0.5.6** (`github.com/LemLib/LemLib`, tag `v0.5.6`) | MIT ([lemlib-v0.5.6-LICENSE.txt](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/public/figures/lemlib-v0.5.6-LICENSE.txt)) | Direct v0.5.6 technical specs, wheel constants, tuning sequences, and 10 local figure files | Checked `docs/tutorials/2..8`. Keep PROS/LemLib examples pinned to v0.5.6. |
| **Purdue SIGBots BLRS-Wiki** (`github.com/purduesigbots/BLRS-Wiki`, `master`) | CC BY-SA 2.0 ([blrs-wiki-CC-BY-SA-2.0.txt](file:///Users/jamie/Projects/VEX-Programming-Wiki/wiki-pilot/site/public/figures/blrs-wiki-CC-BY-SA-2.0.txt)) | V5 hardware/sensor specs, odometry math, pneumatics practices, and 3 local figure files | **Filter legacy Cortex content** (e.g., 2-Wire Motor 393, Cortex M3, old VEXnet keys). **Do not copy** the VEXcode snippet in `subsystem-toggling.md` (`prev_value` is assigned right before the `if`, breaking rising-edge detection). |
| **VEX KB & C++ API** (`kb.vex.com`, `api.vex.com`) | Reference only (no copied text/images) | Verified V5 Smart Motor, Optical, Distance, 3-wire ADI, Controller, and `vex::task` APIs & specs | Pair with hand-authored SVGs and clean original prose. |
| **PROS 4 Docs** (`pros.cs.purdue.edu`) | Reference only | Verified `pros::Task`, `pros::Mutex`, `pros::MotorGroup`, `pros::adi::DigitalOut`, `pros::Optical`, `pros::Distance`, `pros::Imu` | Keep PROS 4 examples clearly labeled separately from VEXcode C++. |

---

## 2. Verified VEX V5 Hardware, Sensor & Firmware Data

### V5 Smart Motor (`11W` Continuous, Cortex-M0 Internal Loop)
- **Specs (`BLRS-Wiki/electronics/vex/vex-electronics/motors.md`):** `11W` continuous power, `2.1 Nm` peak torque, `2.5 A` stall current limit, internal `10 ms` PID loop on an onboard Cortex-M0 microcontroller.
- **Gear Cartridges:** `36:1` Red (`100 RPM`), `18:1` Green (`200 RPM`), `6:1` Blue (`600 RPM`).
- **Thermal Throttling Tiers (VEX Firmware / VEX KB):**
  - `55 °C`: Maximum motor current cut to **1/2**
  - `60 °C`: Maximum motor current cut to **1/4**
  - `65 °C`: Maximum motor current cut to **1/8**
  - `70 °C`: Motor **disabled** until it cools down
- **VEXos >8-Motor Current Limiting (`BLRS-Wiki/.../v5-electronics-observations.md`):** Since VEXos `1.0.8`, the Brain dynamically limits motor current when using more than 8 motors.
- **Brain Smart Port ESD Precautions:** Metal shavings, loose crimps, and static discharge can permanently damage RS-485 Smart Port chips; clean metal debris off the chassis, route pre-crimped cables cleanly, and keep anti-static practices during competitions.
- **Telemetry APIs:**
  - VEXcode C++ (`vex::motor`): `.temperature(temperatureUnits::celsius)`, `.voltage(voltageUnits::volt)`, `.current(currentUnits::amp)`, `.efficiency(percentUnits::pct)`.

### V5 Smart Sensors
- **Optical Sensor (`BLRS-Wiki/.../optical-sensor.md` + VEX KB + PROS 4):**
  - Hue wheel runs `0°–360°` (red wraps across `350°–10°`); hue thresholds tolerate venue lighting shifts better than raw RGB.
  - Optimal color detection distance: **closer than `100 mm`**.
  - Built-in programmable white LED (`0–100%`) stabilizes illumination against ambient venue lights.
  - API differences: VEXcode (`Optical1.hue()`, `Optical1.isNearObject()`); PROS (`pros::Optical`, `get_hue()`, saturation, and `0–255` analog proximity).
- **Distance Sensor (`BLRS-Wiki/.../distance.md` + VEX KB + PROS 4):**
  - Class 1 infrared laser rangefinder: **`20–2,000 mm`** nominal range (up to ~`2,100 mm` in optimal conditions); reports distance, object size, and approach velocity.
  - APIs: VEXcode `Distance1.objectDistance(distanceUnits::mm)`; PROS `pros::Distance::get()` plus `0–63` confidence score.
- **Inertial Sensor / IMU (`BLRS-Wiki/.../imu.md`):**
  - 3-axis `±4g` accelerometer + `±1000°/s` gyroscope; needs ~`2 s` stationary calibration during `pre_auton()` / `initialize()`.
- **Rotation Sensor (`BLRS-Wiki/.../rotation-sensor.md`):**
  - Absolute angle `0–36000` centidegrees (`get_angle`, survives power cycles) vs. relative multi-turn position (`get_position`, resets to zero on power cycle).

### Pneumatics, 3-Wire ADI, & Controller Linking
- **Pneumatics (`BLRS-Wiki/.../best-practices-pneumatics.md` + VEX KB):**
  - Legal limit: `100 psi`; tune airflow regulator to minimum force needed for more actuations per reservoir fill; pressurize at every opportunity; use Teflon tape on threaded fittings; never service pressurized lines (depressurize via regulator/flow switch first).
  - Troubleshooting: normal brief exhaust puff on actuation vs. continuous leak at fittings; use manual valve buttons on the solenoid body to isolate mechanical/air faults from code; temporarily swap in a 3-wire LED to verify code signal.
  - APIs: VEXcode `vex::digital_out`; PROS `pros::adi::DigitalOut('A', false)` / `.set_value(true)`.
- **3-Wire ADI Wiring (`kb.vex.com`):** Insert 3-wire connectors fully with the **white signal wire closest to the V5 Brain screen**; tape extension junctions against vibration.
- **Controller Linking (`kb.vex.com`):** Verify VEXos firmware alignment across Brain, Controller, and Smart Devices; inspect Brain Devices screen; use a paperclip in the recessed rear **reset button** if the Controller freezes or drops link; confirm a competition template is active for field-control tests.

### Multitasking (`api.vex.com`, `pros.cs.purdue.edu`)
- **VEXcode C++:** `int bgTask(void*) { while (...) { vex::task::sleep(20); } return 0; }` launched with `vex::task myTask(bgTask);`.
- **PROS 4:** `pros::Task` + `pros::Mutex` / `pros::MutexGuard` for thread-safe shared target state (`pros::delay(10)` inside task loops), maintaining single actuator ownership per motor/solenoid.

---

## 3. Verified LemLib v0.5.6 Configuration, Tuning & Motion Data

### Measured Wheel Diameters (`docs/tutorials/2_configuration.md`)
| Wheel Type | Actual Size (in) | LemLib v0.5.6 Constant |
|---|---:|---|
| New 2" | `2.125` | `lemlib::Omniwheel::NEW_2` |
| New 2.75" / Old 2.75" | `2.75` | `lemlib::Omniwheel::NEW_275` / `OLD_275` |
| Half-Cut New 2.75" | `2.744` | `lemlib::Omniwheel::NEW_275_HALF` |
| Half-Cut Old 2.75" | `2.74` | `lemlib::Omniwheel::OLD_275_HALF` |
| New 3.25" / Old 3.25" | `3.25` | `lemlib::Omniwheel::NEW_325` / `OLD_325` |
| Half-Cut 3.25" (New/Old) | `3.246` | `lemlib::Omniwheel::NEW_325_HALF` / `OLD_325_HALF` |
| New 4" | `4.00` | `lemlib::Omniwheel::NEW_4` |
| Old 4" | `4.18` | `lemlib::Omniwheel::OLD_4` |
| Half-Cut New 4" | `3.995` | `lemlib::Omniwheel::NEW_4_HALF` |
| Half-Cut Old 4" | `4.175` | `lemlib::Omniwheel::OLD_4_HALF` |

### Motor Reversal Sign Convention (Top-Down View, Looking at Wheel Face vs Shaft)
- **Left side:** Clockwise → Reversed (`-port`), Counter-Clockwise → Forward (`+port`)
- **Right side:** Clockwise → Forward (`+port`), Counter-Clockwise → Reversed (`-port`)
- Cartridges: `pros::MotorGearset::red` (`100 RPM`), `green` (`200 RPM`), `blue` (`600 RPM`).

### Odometry Setup Hierarchy (`2_configuration.md`)
- **Heading:** Recommended `1x IMU`; Acceptable `2x parallel tracking wheels`; Not Recommended `IMEs`.
- **Lateral (Vertical):** Recommended `1x vertical tracking wheel`; Acceptable `IMEs`.
- **Horizontal:** Recommended `1x horizontal tracking wheel` (strongly recommended on omniwheel-only drivetrains); Acceptable `traction wheels`; Not Recommended `omniwheel-only without horizontal wheel`.

### PID Tuning, Motion Chaining & Pure Pursuit (`4_pid_tuning.md`, `7_pure_pursuit.md`, `8_motion_chaining.md`)
- **Tuning sequence:** Zero out `kI`, `antiWindup`, small/large error ranges & timeouts, and `slew` while tuning `kP` and `kD`. Add `kI` only as a last resort when PD leaves steady-state error; set `antiWindup` range to **`1.5×` average steady-state error** measured across `10°–180°` turns. Keep angular `slew = 0` unless extreme mass risks motor burnout.
- **Motion Chaining:** Pass `.minSpeed` so the chassis skips deceleration between waypoints, combined with `earlyExitRange` (inches for linear, degrees for angular) or custom sensor-triggered cancellation (`while (chassis.isInMotion() && !condition()) { pros::delay(10); } chassis.cancelMotion();`).
- **Pure Pursuit:** Decrease `lookahead` for tighter curve tracking, increase for faster/smoother tracking; confirm robot starts at the path origin rather than the checkered end flag.

---

## 4. Local Figure Inventory (`wiki-pilot/site/public/figures/`)

### Hand-Authored SVGs (Existing)
- `arcade-tank-mixing.svg` (`4.4K`) — Controller deadband, curve, Tank/Arcade/Curvature mixing, ratio-safe cap
- `competition-mode-flow.svg` (`5.1K`) — Pre-Auton, Disabled, Autonomous, Driver Control lifecycle
- `heading-wrap-model.svg` (`4.6K`) — Wrapped `[0°, 360°)` seam vs. continuous `rotation(degrees)`
- `pid-control-loop.svg` (`4.4K`) — Parallel P/I/D loop with saturation cap and timeout

### LemLib v0.5.6 (`MIT`, `lemlib-v0.5.6-LICENSE.txt`)
- `lemlib-v0.5.6-pd-flowchart.png` (`5.5K`, `506×409`) — PD tuning loop *(existing)*
- `lemlib-v0.5.6-i-flowchart.png` (`19K`, `466×389`) — Integral + anti-windup flowchart *(existing)*
- `lemlib-v0.5.6-track-width.png` (`36K`, `672×356`) — Wheel-center track width measurement *(existing)*
- `lemlib-v0.5.6-tracking-wheel-distance.png` (`25K`, `1111×1101`) — Tracking wheel offset from center *(existing)*
- `lemlib-v0.5.6-swing-turn.svg` (`8.0K`) — Swing turn geometry *(existing)*
- `lemlib-v0.5.6-move-to-point.svg` (`8.1K`) — Point-to-point motion *(existing)*
- `lemlib-v0.5.6-move-to-pose.svg` (`8.1K`) — Boomerang pose motion *(existing)*
- `lemlib-v0.5.6-chain-with-turn.svg` (`32K`) — Chained turn + move *(existing)*
- `lemlib-v0.5.6-tracking-wheel.png` (`180K`, `570×541`) — Tracking wheel assembly *(new)*
- `lemlib-v0.5.6-drive-curve.jpeg` (`87K`, `1119×875`) — Exponential joystick drive curve *(new)*
- `lemlib-v0.5.6-path-around-obstacle.svg` (`34K`) — Obstacle path problem *(new)*
- `lemlib-v0.5.6-boomerang-chaining.svg` (`50K`) — Chained `moveToPose` around obstacle *(new)*
- `lemlib-v0.5.6-boomerang-coords.svg` (`51K`) — Coordinate-labeled boomerang chaining *(new)*

### Purdue SIGBots BLRS-Wiki (`CC BY-SA 2.0`, `blrs-wiki-CC-BY-SA-2.0.txt`)
- `blrs-optical-hue-wheel.png` (`148K`, `500×500`) — 0°–360° optical hue wheel *(new)*
- `blrs-odom-tracking-center.png` (`20K`, `622×252`) — Tracking-wheel center & `sL`, `sR`, `sS` offsets *(new)*
- `blrs-odom-arc-model.png` (`32K`, `620×311`) — Arc-based odometry motion model *(new)*

---

## 5. Six-Step Curriculum Rollout Plan

1. **Step 1 (Done):** Scrape BLRS Wiki, LemLib v0.5.6, and VEX/PROS docs; download licensed figures locally; compile this dossier.
2. **Step 2:** Deepen thin bridge lessons (`blocks-to-cpp-translation.md`, `sequence-blocks-actions.md`, `vex-toolchain-and-deploy.md`, `team-code-handoff.md`), embed `lemlib-v0.5.6-drive-curve.jpeg` into `driver-and-mechanism-control.md`, add `<details>` prediction checks, and normalize `lesson.stage` metadata across all lessons.
3. **Step 3:** Add high-frequency VEX V5 competition lessons (`motor-thermal-and-voltage.md`, `pneumatics-and-adi.md`, `concurrent-tasks-and-selectors.md`, `optical-and-distance-sorting.md`) using verified specs + `blrs-optical-hue-wheel.png`, and wire them cleanly into sidebar/catalog/library.
4. **Step 4:** Split `odometry-and-path-following.md` / expand advanced electives cleanly using `blrs-odom-*.png` + `lemlib-v0.5.6-tracking-wheel.png` + `lemlib-v0.5.6-boomerang-*.svg` + `lemlib-v0.5.6-path-around-obstacle.svg`, plus add a VEXcode → PROS 4 bridge guide and measured wheel diameter reference table.
5. **Step 5:** Add the 3 missing pit troubleshooting pages (Controller/radio drops, Motor thermal throttling/weakness, Inertial calibration hangs) and a printable **Port Map & PID Trial Log** worksheet formatted for `@media print`.
6. **Step 6:** Full site audit (`npm run check` + `node scripts/check-site.mjs --browser` + `placement.mjs` route verification) across all new and updated lessons.
