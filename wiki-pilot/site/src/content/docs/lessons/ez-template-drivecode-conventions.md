---
title: EZ-Template Driver Control Conventions
description: Build a clean EZ-Template v3.2.2 opcontrol() loop with the built-in drive styles, joystick curves, active brake, piston toggles, and safe practice-only auton testing.
lesson:
  stage: Elective · EZ-Template & PROS · Intermediate
  minutes: 35
  toolchain: PROS 4 · EZ-Template v3.2.2
  hardware: Robot check · offline practice
---

**Hardware** — Configured PROS 4 + EZ-Template v3.2.2 drivetrain, V5 Controller (`master`), and one mechanism (intake or pneumatic clamp). Prop the chassis with wheels clear for the first check.

## Goal

Write an `opcontrol()` loop that uses one EZ-Template drive style, tuned joystick curves, an optional active brake, and single-owner mechanism code, while keeping the 10 ms loop EZ-Template expects.

## Prerequisites

Complete [Driver and Mechanism Control](/lessons/driver-and-mechanism-control/) and [EZ-Template Project Structure and Library Conventions](/lessons/ez-template-project-conventions/).

## Safety and setup

- Start on blocks with wheels clear. Agree who will disable.
- Keep `pros::delay(ez::util::DELAY_TIME);` at the bottom of the loop. EZ-Template uses it for its timer math.
- Only run autonomous from the controller while **no** competition switch or field is connected, and only with the robot clear.

## Worked example

### Transferable concept

EZ-Template gives you the whole drive mixer. Your job is to pick one style, tune how it feels, and keep mechanisms in the same loop with one owner each.

| EZ-Template call | What it does | Notes |
|---|---|---|
| `chassis.opcontrol_tank()` | Left stick drives left side, right stick drives right side | The example project's default |
| `chassis.opcontrol_arcade_standard(ez::SPLIT)` | Left Y throttle, right X turn | `ez::SINGLE` puts both on the left stick |
| `chassis.opcontrol_arcade_flipped(ez::SPLIT)` | Right Y throttle, left X turn | Flipped arcade |
| `chassis.opcontrol_curve_default_set(left, right)` | Starting joystick curve values | With tank, only the first value is used |
| `chassis.opcontrol_curve_buttons_toggle(true)` | Lets the driver adjust curves with controller buttons | Defaults: LEFT/RIGHT arrows adjust the left curve, Y/A adjust the right curve |
| `chassis.opcontrol_drive_activebrake_set(kP)` | Holds the drive in place when sticks are released | `0` disables it; EZ-Template recommends about `2` |
| `chassis.drive_brake_set(MOTOR_BRAKE_COAST)` | Brake mode for driver control | Set at the top of `opcontrol()` |

### Toolchain-specific example

Set curve and brake options once in `initialize()`, before `chassis.initialize()`:

```cpp title="PROS 4 + EZ-Template v3.2.2 · driver options in initialize() (illustrative)"
chassis.opcontrol_curve_buttons_toggle(true);   // Driver can tune curves with buttons
chassis.opcontrol_drive_activebrake_set(2.0);   // ~2 recommended; 0 disables
chassis.opcontrol_curve_default_set(0.0, 0.0);  // Comment out if you save curves on an SD card
```

Then keep `opcontrol()` short:

```cpp title="PROS 4 + EZ-Template v3.2.2 · opcontrol() with mechanisms (illustrative)"
void opcontrol() {
  chassis.drive_brake_set(MOTOR_BRAKE_COAST);

  while (true) {
    // Practice-only tools: PID tuner and running auton from the controller
    if (!pros::competition::is_connected()) {
      if (master.get_digital_new_press(DIGITAL_X)) {
        chassis.pid_tuner_toggle();
      }
      // Hold B + DOWN together so a single bump cannot start autonomous
      if (master.get_digital(DIGITAL_B) && master.get_digital(DIGITAL_DOWN)) {
        pros::motor_brake_mode_e_t preference = chassis.drive_brake_get();
        autonomous();
        chassis.drive_brake_set(preference);
      }
      chassis.pid_tuner_iterate();
    }

    // Pick ONE drive style
    chassis.opcontrol_arcade_standard(ez::SPLIT);
    // chassis.opcontrol_tank();

    // Held intake: one owner, explicit neutral
    if (master.get_digital(DIGITAL_R1)) {
      intake.move(127);
    } else if (master.get_digital(DIGITAL_R2)) {
      intake.move(-127);
    } else {
      intake.move(0);
    }

    // Rising-edge piston toggle built into ez::Piston
    clamp.button_toggle(DIGITAL_A);

    pros::delay(ez::util::DELAY_TIME);  // Keep this; EZ-Template timers depend on it
  }
}
```

<details>
<summary>Check your work: why use <code>clamp.button_toggle(DIGITAL_A)</code> instead of checking <code>get_digital(DIGITAL_A)</code>?</summary>

`get_digital()` is `true` on every loop while the button is held, so a 10 ms loop would flip the piston many times per press. `button_toggle()` only flips on the press edge, once per press.

</details>

## Practice task

1. Try `opcontrol_tank()` and `opcontrol_arcade_standard(ez::SPLIT)` with your driver for two minutes each and record which one they choose.
2. With `opcontrol_curve_buttons_toggle(true)`, let the driver adjust the curve with the arrow and Y/A buttons, then write the final values into `opcontrol_curve_default_set()`.
3. Compare active brake `0` and `2.0` while the robot is pushed on the floor by a teammate at low speed.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Write which buttons and sticks your driver uses for drive, intake, and clamp. | Every control has one owner and a released state. |
| Match | Tune the curve with the driver and copy the values into `opcontrol_curve_default_set()`. | The robot starts the next session with the tuned feel and no creep at neutral. |
| Challenge | Add the B + DOWN practice auton trigger behind `!pros::competition::is_connected()`. | Auton runs only with both buttons held and never while a competition switch is attached. |

<details>
<summary>Common mistake: removing <code>pros::delay(ez::util::DELAY_TIME)</code> or making it longer</summary>

- **Symptom:** Curves, active brake, and the PID tuner behave strangely, or the controller feels laggy.
- **Fix:** Keep `pros::delay(ez::util::DELAY_TIME);` as the loop delay. Move slow work, such as controller screen printing, to its own task.

</details>

## Completion check

1. Demonstrate one drive style, tuned curve values, and zero creep at neutral.
2. Show that each mechanism has exactly one owner and a defined released state.
3. Show that the practice auton trigger needs two buttons and is skipped when a competition switch is connected.
4. Mark this lesson passed and continue to [EZ-Template Autonomous Patterns](/lessons/ez-template-auton-patterns/).

## Robot-free option

Write a complete `opcontrol()` for split arcade, an R1/R2 intake, and an A-button clamp. Trace what happens over three loop passes when A is held the whole time. The driver feel check still needs the robot.

## Sources and version notes

Reference baseline: PROS 4 + EZ-Template v3.2.2. The curve, active brake, and practice-auton code follow the v3.2.2 example project. Robot behavior not bench-verified for this page. [EZ-Template documentation](https://ez-robotics.github.io/EZ-Template/)
