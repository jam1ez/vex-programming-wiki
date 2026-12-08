# VEX Programming Wiki — Fact-Check Report

Review date: 2026-11-30
Scope: every page under `wiki-pilot/site/src/content/docs/` (home, Start Here, Curriculum, 41 lessons, Toolchains, Troubleshooting, Team Workflow), plus the content-bearing components (`EntryCards`, `LearningRoadmap`, `BenchLinks`) and the quiz data (`questions.json`, `catalog.json`, `placement.mjs`).
No site files were edited. Protected files (lessons, quiz) are reported on only.

## Status update (2026-12-08)

- Nearly every ERROR and INCONSISTENT item below was already fixed in commit `d9c1448`. On re-check, these were still open and are now fixed:
  - The unconfirmed "white signal wire closest to the Brain screen" claim on `toolchains/vex-hardware-and-sensors.mdx` and `troubleshooting/pneumatics-not-firing.md` now points to the VEX Knowledge Base 3-Wire port guide.
  - `std::clamp` in the VEXcode tab of `clean-architecture-and-multitasking.mdx` was replaced with `std::max`/`std::min`.
- Still open, on purpose:
  - Quiz routing for G1 + V0 (§1 item 12) is quiz logic; it needs a separate decision.
  - Old High Stakes game terms are still in the lessons.
  - Items marked VERIFY.
- Added since this report: EZ-Template & PROS track (6 lessons) and two beginner LemLib lessons (install, PID tuning), so both tracks now run from install to advanced.

## How to read this report

| Tag | Meaning |
|---|---|
| **ERROR** | Factually wrong or code that will not compile / behaves opposite to what the text says. Fix first. |
| **INCONSISTENT** | Two pages disagree, or a page disagrees with itself. |
| **MISLEADING** | Technically defensible but likely to teach the wrong thing. |
| **VERIFY** | Could not confirm; check against an official source before trusting. |
| **MINOR** | Wording, typo, missing include, stale game reference. |

Confidence note: items tagged ERROR were checked against the code on the page and, where marked, against the official docs fetched on 2026-11-30. Items from memory of VEX/PROS APIs that I could not fetch are tagged VERIFY.

---

## 1. Top-priority fixes (summary)

1. **EZ-Template `LEFT_SWING` is described backwards** (ERROR, confirmed against EZ-Template v3.2.2 docs). `toolchains/ez-template.mdx` says `pid_swing_set(ez::LEFT_SWING, …)` "Locks left side and swings right side". The EZ docs show LEFT_SWING *drives the left side with PID* and holds the right side. LemLib's `lemlib::DriveSide::LEFT` is the *locked* side. So every place the wiki shows the two as "equivalent" side-by-side tabs (`ez-template.mdx`, `pros-motion-workshop.mdx`) actually swings in opposite directions.
2. **Gear-ratio convention contradicts itself across pages** (ERROR / INCONSISTENT). The same "36:48" ratio is used as a speed *reduction* (600 → 450 RPM) on one page and as a speed *increase* on another. Worked answers on `sensor-feedback.md` and `cpp-types-loops-and-units.md` are wrong for the 450 RPM drivetrain used everywhere else. Details in §2.
3. **"Back into the goal" autonomous examples start facing the wrong way** (ERROR). `lemlib-auton-patterns.md` and `full-auton-and-skills-architecture.mdx` set heading `90°` (facing +X) and then `moveToPoint` to a point further +X with `.forwards = false`. The robot must spin 180° before backing in. Start heading should be `-90°` (`270°`).
4. **`chassis.pid_tuner_print_terminal_set();` will not compile** (ERROR, confirmed). EZ-Template's signature is `void pid_tuner_print_terminal_set(bool input)`. Also, the snippet runs `autonomous()` on a single **B** press during driver control; the official example requires **B + DOWN** held, to prevent accidental triggering.
5. **`chassis.pid_drive_exit_condition_set(...)` placed at file scope** in `pros-motion-workshop.mdx` (ERROR). A function call statement outside a function body does not compile.
6. **`vex::task intakeMonitor(monitorIntakeTask);` with `int monitorIntakeTask(void*)`** in `toolchains/vexcode.mdx` (VERIFY, likely ERROR). VEXcode's `vex::task` takes `int (*)(void)`, or `int (*)(void*)` *plus* an argument. The one-argument form with a `void*` callback probably won't compile. `cpp-headers-and-parallel-tasks.md` uses the correct `int fn()` form, so the two pages also disagree.
7. **`std::clamp` / "C++17" in VEXcode code** (INCONSISTENT / VERIFY). `toolchains/vexcode.mdx` and `cpp-types-loops-and-units.md` both state VEXcode uses a "C++11 SDK", yet `cpp-essentials-for-vex.mdx`, `port-controller-and-mechanisms.md`, and others use `std::clamp` (C++17) with `vex::` objects. Confirm the compiler standard of the installed VEXcode 4.6 and either drop the "C++11" label or replace `std::clamp`.
8. **"VEXcode C++ and PROS 4 both run on the same … C++ compiler"** (`vexcode-to-pros-migration.mdx`) (ERROR). VEXcode uses Clang; PROS uses the `arm-none-eabi-gcc` toolchain. Related: `cpp-functions-and-build-errors.md` shows only Clang wording (`use of undeclared identifier`), which PROS users won't see (GCC says `'x' was not declared in this scope`).
9. **Missing migration gotcha: velocity vs voltage** (MISLEADING). VEXcode `spin(…, percent)` is closed-loop *velocity* control. PROS `move()` is open-loop *voltage*. The migration lesson treats `fwd * 0.25` in both as equivalent behaviour; robot feel and autonomous distances will differ.
10. **Git "restore the tagged baseline" uses the wrong command** (ERROR). `team-code-handoff.md` tags `known-good-practice`, then "restores the tagged baseline" with `git checkout -- .`. That only discards uncommitted edits back to `HEAD`; it never returns to the tag. It also permanently deletes uncommitted work without a warning. Use `git switch --detach known-good-practice` (as `competition-day-checklist.md` already does) and add a caution.
11. **`pros::battery::get_capacity()` printed with `%d`** (`brain-screen-selector-and-telemetry.mdx`) (ERROR). In PROS 4 it returns `double`; `%d` is undefined behaviour and prints garbage. Use `%.0f`.
12. **Placement quiz routing** (MISLEADING, logic in protected `placement.mjs`). `chooseRoute` sends someone with G1 ("I have made a program using Blocks or another visual tool") and no VEX experience to **Path B**, which is the text-coding/CCC C++ path. A Scratch-only student would likely be better served by Path A or C.

---

## 2. Cross-page inconsistencies

### 2.1 Gear ratio convention (high impact)

| Page | What it says | Implied meaning of "36:48" |
|---|---|---|
| `toolchains/control-theory-and-math.mdx` | `ratio = drivenTeeth / drivingTeeth`; "`36 / 48 = 0.75` for speed"; then "600 RPM blue motor driving a `36:48` speed ratio: `600 * (36/48) = 450 RPM`" | Formula says 0.75 = speed-up (wheel faster). Example computes a reduction (wheel slower). The example also doesn't use the page's own formula: `cartridgeRPM / ratio` with 0.75 gives 800 RPM, not 450. |
| `toolchains/ez-template.mdx`, `toolchains/lemlib.mdx` | `450 // 600 * 36/48` | Reduction: motor 36T drives wheel 48T. |
| `lessons/sensor-feedback.md` (Match drill) | `wheelRevs = (720/360) / 0.75 = 2.667` | Speed-up: wheel turns *more* than the motor. Contradicts the 450 RPM chassis. For a 36T→48T reduction the answer is `2 × 0.75 = 1.5` wheel revs ≈ 15.3 in, not 27.23 in. |
| `lessons/cpp-types-loops-and-units.md` | `kGearRatio = 36.0/48.0`; `motorDeg = wheelRevs * 360 * kGearRatio` | Implies the motor turns *less* than the wheel (speed-up). Inverted for the standard 450 RPM build. |
| `lessons/diagnose-robot-configuration.md` | "External gear ratio (driven/driving)" | Consistent with control-theory formula. |

**Fix:** pick one convention site-wide, e.g. "ratio = wheel (driven) teeth ÷ motor (driving) teeth; 36T motor → 48T wheel = 1.333; wheel RPM = 600 / 1.333 = 450". Then correct the worked answers on the two lessons above.

### 2.2 Swing-turn side semantics

See §1 item 1. Pages showing EZ `LEFT_SWING` and LemLib `DriveSide::LEFT` as equivalents: `toolchains/ez-template.mdx` (motion table + chained example tabs), `lessons/pros-motion-workshop.mdx` (swing tabs). To make the tabs equivalent, use `ez::RIGHT_SWING` opposite `DriveSide::LEFT` (or vice versa), and fix the table description.

### 2.3 Optical red-hue window

- `toolchains/vex-hardware-and-sensors.mdx` table and figure caption: red wraps `350°–10°`.
- The same page's VEXcode snippet, plus `optical-sorting-and-intake.mdx`: `hue >= 345 || hue <= 15`.
Pick one window, or state that the window is tuned per venue.

### 2.4 Hardware file naming

- `toolchains/pros.mdx`: `include/robot-config.hpp` + `src/robot-config.cpp`.
- `lemlib-project-conventions.md`, `lemlib-drivecode-conventions.md`, `read-and-modify-team-project.md`, `curriculum/electives.md`: `robot.hpp` / `robot.cpp`.
- `lemlib-project-conventions.md` acknowledges both. Either name works, but the reference page and the lessons should default to the same one.

### 2.5 Practice-slot guidance

- `start-here/setup-and-toolchains.mdx`: practice on "Slot 2 or 3".
- `start-here/glossary.md`: Slots 2–8 for practice.
- `team-workflow/competition-day-checklist.md`: experimental builds "only on Slots 4–8".

### 2.6 Battery and temperature thresholds

| Page | Battery | Motor temp before tuning |
|---|---|---|
| `testing-and-tuning-protocol.md` | ≥ 70% | pause at ≥ 50 °C |
| `competition-day-checklist.md` | ≥ 75% | < 45 °C |
| `full-auton-and-skills-architecture.mdx` | ≥ 80% | < 45 °C |
| `motor-overheating.md` | — | < 50 °C |
| `pid-tuning-lab.md`, `hardware-telemetry-diagnostics.mdx` | — | < 45 °C |

Not wrong individually, but a single house number would be clearer.

### 2.7 PROS CLI build command

Most pages use `pros make` (the documented command). `read-and-modify-team-project.md`, `clean-architecture-and-multitasking.mdx`, `pure-pursuit-and-path-generation.mdx`, and `team-workflow/git-for-vex-teams.md` use `pros build`. **VERIFY** that `pros build` is a valid alias in the team's CLI version; otherwise standardise on `pros make`.

### 2.8 Wheel diameter facts

- `ez-template.mdx`: "VEX 4" wheels without screw holes measure `4.125"`".
- `lemlib.mdx`: new 4" = `4.00`, old 4" = `4.18`.
- `tracking-wheel-calibration.mdx`: uses "nominal `2.0"`" in drills, while LemLib lists new 2" as `2.125`.
Clarify which wheel generation each number refers to, and use 2.125 as the starting value for new 2" wheels.

### 2.9 Mirroring Red ↔ Blue

`match-ready-routine.md`, `lemlib-auton-patterns.md`, and `ez-template.mdx` (`odom_x_flip()` "Running a tested Red auton on Blue") present an X-axis mirror as the way to convert a Red routine to Blue. Whether Blue is a *mirror* or a *180° rotation* of Red depends on the season's field layout. Many V5RC fields are rotationally symmetric, where the Blue copy is the same code from a rotated start pose, and mirroring gives the *other starting side* instead. Add a note: "check this season's field symmetry before mirroring".

### 2.10 Entry Path D start

- `EntryCards.astro` links Path D to `verify-competition-modes`.
- `curriculum/entry-paths.md` and `catalog.json` start Path D at `diagnose-robot-configuration`.

### 2.11 Path A → shared stages prerequisite gap

`blocks-to-cpp-translation.mdx` sends Path A learners to `driver-and-mechanism-control` after Entry Path A. That lesson requires `configure-vex-hardware` and `verify-competition-modes`, which are only in Paths B/D. Path A never teaches them.

### 2.12 Lesson title vs content

`vex-toolchain-and-deploy.mdx` is titled "Set Up VEXcode and Deploy", and `catalog.json` lists the prerequisite as "local VEXcode V5 editor". Most of the page is a VS Code + VEX extension install guide.

---

## 3. Page-by-page findings

### Home (`index.mdx`)
- No factual issues.

### Start Here

**`start-here/glossary.md`**
- Thermal throttling (½ at 55 °C, ¼ at 60, ⅛ at 65, 0 at 70), cartridge RPMs, 8 slots, 21 Smart Ports, heading vs rotation: consistent with VEX docs. ✔
- MINOR: "Brake … resists motion slightly" undersells it. Brake mode short-circuits the windings and resists strongly, just without position hold.
- MINOR: "RJ-style ports". V5 Smart Ports are RJ11-style (4P4C); saying so is clearer.

**`start-here/coding-good-practices.mdx`**
- MINOR: the "Yield inside every loop" block mixes VEXcode and PROS code in one `cpp` block without separation. Readers may paste both.
- MISLEADING: "Every `if (buttonPressed)` branch needs an `else` … `coast`, `brake`, or `hold`". Right for motors, but pneumatic toggles intentionally have no `else`.

**`start-here/setup-and-toolchains.mdx`**
- VERIFY: "Power off before plugging Smart Cables". VEX does not require this (Smart Ports are hot-pluggable). It's a fine cautious habit, but the reason given elsewhere (ESD) is debatable. Present it as team policy, not a hardware requirement.
- Versions: LemLib v0.5.6 is the current LemLib release (confirmed). EZ-Template v3.2.2 is the latest stable; **v4.0.0 betas exist** (confirmed). Consider a note that EZ-Template 4.0 is in beta and its API may differ.
- MINOR: "Charge the V5 Battery above 20%" is low for any motor testing compared with the 70–80% floors elsewhere.

**`start-here/how-to-use-checkpoints.md`**
- No factual issues.

### Curriculum

**`curriculum/entry-paths.md`**
- MINOR: "CCC" is never expanded on this page. It is the Canadian Computing Competition; `ccc-to-vex-template.md` only says "contest programming (like CCC)".

**`curriculum/electives.md`**
- "15s / 60s routines", "±72 in" field coordinates, `pid_wait_quick_chain()`: correct. ✔
- MINOR: prerequisites say "Stages 1, 3, & 4" but stages are not numbered on the roadmap page (`LearningRoadmap.astro` renders an `<ol>`, so numbers appear only implicitly). Name the stages.

**`curriculum/shared-stages.mdx`**
- No factual issues.

### Toolchains

**`toolchains/control-theory-and-math.mdx`**
- ERROR: gear-ratio example (§2.1).
- Wrapped heading error, arc odometry formulas, and TBH update rule: correct. ✔
- MINOR: the section is titled "Take-Back-Half (TBH) + Feedforward" but the code has no feedforward term.
- MINOR: "Position PID works poorly for flywheels because motor voltage cannot reverse hard…" is a muddled reason. The real issue is that a flywheel needs *velocity* control with a steady-state voltage, which pure P/D cannot hold without error.
- VERIFY: the Purdue link `…/control-algorithms/flywheel-velocity` may not exist; check it.

**`toolchains/cpp-essentials-for-vex.mdx`**
- MISLEADING: "Copying a `motor` object fails or loses hardware binding." Copying a `vex::motor` or `pros::Motor` compiles, and the copy still addresses the same port. Pass by reference for clarity and to avoid duplicate state, but the stated reason is wrong. (Same claim in `cpp-classes-and-pointers-for-vex.md`: "you never want to copy them".)
- INCONSISTENT: `std::clamp` with `vex::motor&` (see §1 item 7).

**`toolchains/ez-template.mdx`**
- ERROR: `LEFT_SWING` description (§1 item 1).
- ERROR: `pid_tuner_print_terminal_set()` missing its `bool` argument (§1 item 4).
- MISLEADING: autonomous triggered by a single `DIGITAL_B` press during opcontrol; the official example uses B + DOWN held and restores brake mode afterwards.
- MINOR: `default_constants()` omits `pid_heading_constants_set(...)`, which the v3.2 example template includes; drive-heading correction then uses defaults.
- Constructor, tracking wheels, `ez::Piston`, exit-condition values, and v2.x name mapping all match EZ-Template v3.2 docs. ✔

**`toolchains/lemlib.mdx`**
- Wheel constants, `Drivetrain`/`OdomSensors`/`ControllerSettings` order and values, `ExpoDriveCurve(3, 10, 1.019)`, motion signatures: match LemLib v0.5.6 docs. ✔
- MINOR: motor-reversal table says "from the robot's perspective, looking directly at the wheel face", which is ambiguous (inside vs outside). The table's answers are right for a viewer *outside* the robot looking at the wheel. Say "standing beside the robot, looking at the outside of the wheel".
- VERIFY: "set `antiWindup` to `1.5×` the average steady-state error measured across `10°–180°` motions". I could not find this rule in LemLib docs; cite a source or label it as a team rule of thumb.

**`toolchains/pros.mdx`**
- MINOR: LemLib lifecycle tab uses `chassis` without showing its definition (fine if labelled as a fragment).
- MINOR: Motor table types `move(int8_t …)`; PROS 4 takes `std::int32_t`.
- MINOR: lifecycle text omits `disabled()` and the 60 s Skills autonomous.
- Directory layout, Makefile auto-compiling `src/**`, PROS 3 → 4 renames: correct. ✔

**`toolchains/vex-hardware-and-sensors.mdx`**
- MISLEADING: "`2.1 Nm` peak torque" without a cartridge. VEX lists 2.1 Nm stall torque *with the 100 RPM (red) cartridge*; output torque scales with the cartridge.
- VERIFY: "Cortex-M0 controller with a `10 ms` internal PID loop".
- VERIFY: "Since VEXos `1.0.8`, the Brain dynamically limits motor current when more than 8 motors are active". The behaviour is real; the version number needs a source. The page also doesn't mention 5.5 W motors, which count differently toward the robot power budget.
- MISLEADING: "Keep aluminum shavings off Brain ports … as electrostatic discharge can permanently damage RS-485 port chips". Shavings cause shorts, not ESD. Split the two causes.
- INCONSISTENT: Rotation range `0–36000` here vs `0–35999` on `pros.mdx`.
- VERIFY (important for wiring): "insert with **white signal wire closest to the Brain screen**" (repeated in `pneumatics-not-firing.md`: "white signal pin always faces inward toward the Brain screen; black ground faces outward"). I could not confirm this orientation from an official VEX source. Check the VEX KB 3-Wire port article before students rely on it.
- MINOR: Distance sensor "(up to `2,100 mm`)" is unsourced.

**`toolchains/vexcode.mdx`**
- VERIFY / likely ERROR: `vex::task` with `void*` callback (§1 item 6).
- MINOR: Blocks tab drives `360 mm` while the C++ tab spins motors `360 degrees`; the two tabs are not equivalent.
- MINOR: "Always call `stop()` after `spin()`" is overstated; a following `spin()` or a `spinFor` is also fine.
- The `vex::task` global is shown at file scope while the comment says "Start once in `pre_auton()` or `main()`".
- "15-second Autonomous, 1:45 Driver Control" ✔. VEXcode 4.60 release notes exist (linked from `pid-tuning-lab.md`), so the 4.6 baseline is supported. ✔

**`toolchains/coding-standards-and-style.mdx`**
- No factual issues. Note that "Lifts: `hold`" here sits beside `lift-position-control.md`'s "Never rely solely on motor `brake` mode to hold a heavy lift". That isn't a contradiction, but cross-link them.

### Lessons — Entry Path A (Blocks)

**`first-blocks-program.md`**, **`sequence-blocks-actions.md`**
- No factual issues. The "and don't wait" explanation is correct. ✔

**`blocks-loops-and-sensors.md`**
- MINOR: Robot-free answer asks for "the exact four lines printed", but the stack also prints `Check finished`, which is a fifth line.
- MINOR: Stretch `wait until … or (timer > 3.0)` needs a `reset timer` block first, or the timer counts from program start.

**`blocks-to-cpp-translation.mdx`**
- Path A next-step prerequisite gap (§2.11).

### Lessons — Entry Path B

**`vex-toolchain-and-deploy.mdx`**
- ERROR: symptom table says "Confirm you are signed in to the Extensions view". VS Code does not require sign-in to search or install extensions.
- VERIFY: the pasted `main()` calls `vexcodeInit()`. Some VS Code VEX extension templates define `Brain` in `main.cpp` and do not provide `vexcodeInit()`. The page itself admits it was not tested on a Brain.
- Title vs content mismatch (§2.12).

**`configure-vex-hardware.md`**
- MINOR: the solo-check snippet defines `motor LeftDrive(...)` in `main.cpp`. If the project already configured `LeftDrive` in Devices, this is a duplicate-definition error. Say "in a fresh project only".

**`controller-and-sensor-inputs.md`**
- No factual issues.

**`ccc-to-vex-template.md`**
- No factual issues; `commandMotor`/`stopDrive` are defined here and reused (without being re-shown) by `driver-and-mechanism-control.mdx` and `pid-tuning-lab.md`. Say so in those lessons.

### Lessons — Entry Path C

**`cpp-types-loops-and-units.md`**
- ERROR: `inchesToMotorDeg` ratio direction (§2.1).
- INCONSISTENT: "VEXcode V5 4.6 C++11 SDK and standard C++17 semantics".

**`cpp-devices-and-sensors.md`**
- No factual issues.

**`port-controller-and-mechanisms.md`**
- MINOR: the clamp toggle only prints state; it never calls `Clamp.set(...)`, so students copying it get a toggle that does nothing physical.

**`cpp-functions-and-build-errors.md`**
- ERROR: "Compare the duplicated routine on the left" — there is no duplicated routine shown.
- INCONSISTENT: messages are Clang wording only, though the page claims "Clang / GCC … PROS 4" (§1 item 8).

**`cpp-headers-and-parallel-tasks.md`**
- MISLEADING: the intake monitor task runs forever and calls `IntakeMotor.spin/stop` every 20 ms in every mode. If driver code also commands `IntakeMotor` directly, two owners fight — the exact problem the wiki warns about elsewhere. State that driver control must also go through `setIntakeState()`.

**`port-blocks-autonomous.md`**
- MINOR: snippet declares `competition Competition;`; pasting into a Competition Template that already declares it gives a redefinition error.

### Lessons — Entry Path D

**`diagnose-robot-configuration.md`**
- MISLEADING: "reversing **only one** motor inside a geared `MotorGroup` causes motors … to fight". The worked example itself correctly reverses ports 1 and 3 but not 2. The problem is *incorrect* reversal, not reversing one motor. Same wording in `one-side-backwards.md` and `motor-overheating.md`.
- VERIFY: "confirm every port glows green" on the Devices screen.

**`hardware-telemetry-diagnostics.mdx`**
- Arithmetic and thermal levels in the robot-free answer: correct. ✔

**`vexcode-to-pros-migration.mdx`**
- ERROR: "same … C++ compiler" (§1 item 8).
- MISLEADING: missing velocity-vs-voltage note (§1 item 9).

**`read-and-modify-team-project.md`**
- MINOR: "full `127` voltage" — 127 is the `move()` scale, not volts (12,000 mV is full voltage).

**`cpp-classes-and-pointers-for-vex.md`**
- Copy claim overstated (see `cpp-essentials`). Otherwise correct; dangling-pointer and ODR explanations are accurate. ✔

**`verify-competition-modes.mdx`**
- MISLEADING: "putting a drive command inside `pre_auton()` … fail[s] inspection … motors would move while the robot is supposed to be disabled". Under field control, VEXos ignores motor commands while disabled, so the motors won't move then; they *will* move if the program is run without field control. Robot inspection does not test code. Reword around repeatability and safety on the bench.

**`diagnose-motion-from-logs.md`**
- All CSV arithmetic checked: commands = 0.25 × error, clamp at 20%. ✔
- MINOR: Goal lists columns `…,exit_reason`; sample CSV uses `status`.
- VERIFY: link `pros-4/tutorials/debugging.html`.

### Lessons — Shared stages

**`driver-and-mechanism-control.mdx`**
- All mixing arithmetic correct. ✔
- MINOR: VEXcode tab depends on `commandMotor`/`stopDrive` from another lesson without saying so.
- MINOR: LemLib tab loops at `pros::delay(25)`; other pages say 10–20 ms.

**`first-match-autonomous.md`**
- No factual issues.

**`sensor-feedback.md`**
- ERROR: Match drill gear-ratio answer (§2.1).
- Turn table, `wrapErrorDeg(10, 350) = +20°`, robot-free answers: correct. ✔

**`pid-tuning-lab.md`**
- All P/D arithmetic checked (`+2.8%`, `+1.8%`, `+3.4%`, saturation until error < 80°). ✔

**`match-ready-routine.md`**
- Mirroring caveat (§2.9).
- MINOR: EZ snippet uses `blue_left_auton` in `autons_add` before it is declared (needs a prototype).
- MINOR (staleness): "rings", "stakes", "mobile goal", "ladder touch", and "AWP" are VEX High Stakes (2024–25) game terms. Today is the 2026–27 season. Either label them "example game: High Stakes" or make them game-neutral. The same terms appear in `lemlib-auton-patterns.md`, `optical-sorting-and-intake.mdx`, `motion-chaining-and-boomerang.mdx`, `full-auton-and-skills-architecture.mdx`, `brain-screen-selector-and-telemetry.mdx`, `lemlib-project-conventions.md`, `clean-architecture-and-multitasking.mdx`, and `git-for-vex-teams.md`.

**`team-code-handoff.md`**
- ERROR: wrong restore command and no data-loss warning (§1 item 10).

### Lessons — Electives

**`pros-motion-workshop.mdx`**
- ERROR: file-scope `pid_drive_exit_condition_set` (§1 item 5).
- ERROR: swing-side equivalence (§2.2).
- VERIFY / likely MISLEADING: "call `drive_brake_set(MOTOR_BRAKE_COAST)` at the start of `opcontrol()`" as the fix for EZ's PID still holding. Brake mode doesn't stop the PID task. Check the EZ docs for the correct way (e.g. `drive_mode_set(ez::DISABLE)` / the opcontrol functions disabling PID).

**`lemlib-project-conventions.md`**
- MINOR: the reason given for keeping `ASSET(...)` out of headers is "keeps dependencies localized". The real reason is that `ASSET` defines an object, so including it in two `.cpp` files causes a multiple-definition linker error.
- MINOR: table names `redLeftAwp` but `main.cpp` calls `redLeftAuton()`.

**`lemlib-drivecode-conventions.md`**
- Driver-curve values, `desaturateBias` meaning, controller screen ~50 ms limit: correct. ✔

**`lemlib-auton-patterns.md`**
- ERROR: start heading for back-in (§1 item 3).
- MISLEADING: "Coordinate origin `(0, 0)` = center of the field" is presented as a LemLib rule. LemLib has no field frame; the origin is whatever `setPose` says. Field-center origin is a (good) team convention.

**`tracking-wheel-calibration.mdx`**
- All drill arithmetic correct. ✔
- See §2.8 for the 2" nominal size.

**`odometry-and-path-following.md`**
- Trig and designated-initializer order match LemLib v0.5.6. ✔

**`motion-chaining-and-boomerang.mdx`**
- No factual issues found; parameter table consistent with LemLib v0.5.6 behaviour (`earlyExitRange` only applies with `minSpeed > 0`). ✔

**`pure-pursuit-and-path-generation.mdx`**
- INCONSISTENT: Step 1 says the LemLib export has "velocity/curvature columns"; the robot-free task says the columns are `x, y, speed`. The latter matches LemLib's format.
- VERIFY: which path.jerryio format option matches LemLib **0.5** (the format menu has historically been labelled for LemLib 0.4.x).

**`distance-wall-resets-and-mcl.mdx`**
- Robot-free arithmetic correct. ✔
- MINOR: example uses `thetaDeg = 0` for a sensor facing the **+X** wall. In the LemLib frame, heading 0 faces +Y, so this only works for a side-mounted sensor. State the mount direction.
- MINOR: PROS distance confidence is only meaningful above ~200 mm; mention that very close readings can't be gated on confidence.

**`optical-sorting-and-intake.mdx`**
- ERROR (for 5.5 W motors): hardware line allows a 5.5 W *or* 11 W intake, but the jam check uses `current > 2.2 A`. A 5.5 W motor has a lower current limit and may never reach that, so jam recovery would never fire. Scale the threshold to the motor type.
- INCONSISTENT: VEXcode tab stops with `coast`; PROS tab uses `brake()` (default brake mode unknown). The state diagram says coast.
- Red-hue window (§2.3).
- MINOR: VEXcode tab uses `std::fabs` without `<cmath>`.

**`clean-architecture-and-multitasking.mdx`**
- MINOR: PROS tab uses `std::clamp` without `#include <algorithm>`.
- MINOR: lift uses `get_angle()` (wraps at 360°); `get_position()` is safer for a lift that may cross the sensor's zero.

**`brain-screen-selector-and-telemetry.mdx`**
- ERROR: `%d` with `get_capacity()` (§1 item 11).
- MINOR: `leftMotors.get_temperature()` on a `MotorGroup` returns one motor's temperature (index 0), not the hottest.
- MINOR: "V5 Brain (480 × 240 px)". The physical screen is 480 × 272; the user-drawable area is 480 × 240 (confirmed). Say "480 × 240 drawable".
- INCONSISTENT: the safety bullet says a bump must not change the routine mid-match, but the VEXcode `Brain.Screen.pressed` handler stays active in every mode.

**`full-auton-and-skills-architecture.mdx`**
- ERROR: start heading for back-in (§1 item 3).
- Game-term staleness (see `match-ready-routine.md`).

**`lessons/index.mdx`**
- "All 41 lessons" — count verified: 41. ✔

### Troubleshooting

**`autonomous-does-not-start.md`**, **`odometry-drift.md`**, **`turn-overshoots.md`**
- No factual issues.

**`build-and-upload-errors.md`**
- VERIFY: `No VEX V5 Brain found` is not an exact message from either tool. PROS says something like "No v5 ports were found". Quote real messages or mark it as paraphrased.

**`device-not-detected.md`**
- "power off … (prevents ESD port damage)" — see setup page note.

**`heading-jumps.md`**
- MISLEADING: the 30-second check rotates the robot **clockwise** 90° from 0° and asks whether it "wraps across 359° → 0°". A clockwise turn from 0° goes up to 90° and never wraps; the wrap only shows turning counter-clockwise.

**`motor-overheating.md`**
- Thermal levels and the >8-motor note are consistent with the hardware page (version VERIFY as above).

**`one-side-backwards.md`**
- "Only one motor in a `MotorGroup` reversed" wording (see `diagnose-robot-configuration.md`).

**`pneumatics-not-firing.md`**
- VERIFY: 3-wire orientation claim (see hardware page). This is the one wiring fact a student will act on physically, so confirm it first.

### Team Workflow

**`git-for-vex-teams.md`**
- `pros build` (§2.7).
- MINOR: `.gitignore` is fine for PROS (`bin/`); VEXcode projects build into `build/`. Both are listed. ✔

**`competition-day-checklist.md`**
- Slot range inconsistency (§2.5).
- MINOR: "USB-C / micro-USB data cable" — the V5 Brain and Controller use micro-USB; USB-C applies only to the laptop end.

**`match-day-handoff.md`**, **`submit-a-lesson.md`**, **`testing-and-tuning-protocol.md`**
- No factual issues beyond threshold consistency (§2.6).

### Components and quiz

**`EntryCards.astro`** — Path D link mismatch (§2.10).

**`LearningRoadmap.astro`**, **`BenchLinks.astro`** — link targets all exist. ✔

**`quiz/questions.json`** — every answer key checked against the question and code: all correct. ✔ (A4 = 3 spins; B1 = 6; B5 = 12; C5 spins; D1 = 27 only; D6 a=10, b=15; D8 `initialize()` blocking; D9 async.)

**`quiz/placement.mjs`**
- MISLEADING: G1 + V0 routes to Path B (§1 item 12).
- MINOR: Route A's practice lesson for "Competition-template behavior" is `ccc-to-vex-template` (a C++ lesson) for a learner on the Blocks path.

---

## 4. Verified correct (spot list)

These were checked and need no change: V5 cartridge RPMs; 8 program slots; 21 Smart Ports; thermal throttle steps; 15 s / 1:45 match timing and 60 s Skills; ±72 in field; LemLib v0.5.6 wheel constants, constructors, default PID values, `ExpoDriveCurve`, motion signatures and `async` default; EZ-Template v3.2 constructor, exit-condition defaults, `ez::Piston`, `pid_wait_until`, `pid_wait_quick_chain`, v2 → v3 renames; PROS 3 → 4 renames (`MotorGears`, `pros::adi::`); PROS Rotation/Optical/Distance/IMU ranges; `heading` vs `rotation`; arc-odometry formulas; TBH update; all lesson arithmetic except the gear-ratio items in §2.1; all quiz answer keys.

## 5. Version check (as of 2026-11-30)

| Item | Wiki baseline | Status |
|---|---|---|
| LemLib | v0.5.6 | Current latest release. ✔ (Its release note has a typo: `pros c apply LemLib@0.5.6 # installs LemLib@0.5.5`.) |
| EZ-Template | v3.2.2 | Latest stable ✔; **v4.0.0 beta** releases are out — add a note. |
| VEXcode V5 | 4.6 | Release notes for 4.60 exist. ✔ |
| PROS | 4 | ✔ |

## 6. Sources used for verification

- [EZ-Template Swing Movements](https://ez-robotics.github.io/EZ-Template/tutorials/swing_movements)
- [EZ-Template PID Tuner docs](https://ez-robotics.github.io/EZ-Template/docs/pid_tuner)
- [EZ-Template example project `main.cpp`](https://github.com/EZ-Robotics/EZ-Template/blob/main/EZ-Template-Example-Project/src/main.cpp)
- [EZ-Template releases](https://github.com/EZ-Robotics/EZ-Template/releases)
- [LemLib releases](https://github.com/LemLib/LemLib/releases)
- [V5 Robot Brain Overview (VEX KB)](https://kb.vex.com/hc/en-us/articles/360035953631-V5-Robot-Brain-Overview)
- [VEX V5 Screen API](https://api.vex.com/v5/home/cpp/Screen.html)
