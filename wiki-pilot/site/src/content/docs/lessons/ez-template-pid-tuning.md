---
title: "EZ-Template PID Tuning"
description: "Tune EZ-Template v3.2.2 drive, turn, and swing constants with the built-in controller PID tuner, then set exit conditions and save the values in default_constants()."
lesson:
  stage: Elective · EZ-Template & PROS · Beginner–Intermediate
  minutes: 50
  toolchain: PROS 4 · EZ-Template v3.2.2
  hardware: Robot check · offline practice
---

**Hardware** — The robot from [EZ-Template Install and First Move](/lessons/ez-template-install-and-first-move/), a charged battery, cool motors (below `45 °C`), and a marked start position on field tiles.

## Goal

Use EZ-Template's on-controller PID tuner to tune turns, drives, and swings without re-uploading between trials, then copy the final values into `default_constants()`.

## Prerequisites

Complete [EZ-Template Install and First Move](/lessons/ez-template-install-and-first-move/) and the transferable [PID Tuning Lab](/lessons/pid-tuning-lab/).

## Safety and setup

- The tuner and controller-started autons only run when **no** competition switch or field is connected. Keep a partner ready to grab the robot or pull the battery.
- Test from the same marked start on a fresh battery.
- Rest the robot if any drive motor reaches `55 °C`.

## Worked example

### Step 1: Turn on the tuner

The v3.2.2 example project already has this in `opcontrol()`. If yours does not, add it:

```cpp title="PROS 4 + EZ-Template v3.2.2 · PID tuner in opcontrol() (illustrative)"
void opcontrol() {
  chassis.drive_brake_set(MOTOR_BRAKE_COAST);

  while (true) {
    if (!pros::competition::is_connected()) {
      // X turns the tuner on and off
      if (master.get_digital_new_press(DIGITAL_X)) {
        chassis.pid_tuner_toggle();
      }
      // Hold B + DOWN to run the selected auton for a trial
      if (master.get_digital(DIGITAL_B) && master.get_digital(DIGITAL_DOWN)) {
        pros::motor_brake_mode_e_t preference = chassis.drive_brake_get();
        autonomous();
        chassis.drive_brake_set(preference);
      }
      chassis.pid_tuner_iterate();  // reads the tuner buttons
    }

    chassis.opcontrol_tank();
    pros::delay(ez::util::DELAY_TIME);
  }
}
```

Optional tuner settings go in `initialize()`:

```cpp title="PROS 4 + EZ-Template v3.2.2 · tuner options (illustrative)"
chassis.pid_tuner_print_brain_set(true);     // show values on the Brain
chassis.pid_tuner_print_terminal_set(true);  // also print to the PROS terminal
chassis.pid_tuner_increment_p_set(0.25);
chassis.pid_tuner_increment_i_set(0.25);
chassis.pid_tuner_increment_d_set(1.0);
chassis.pid_tuner_increment_start_i_set(5.0);
```

With the tuner on, the controller screen shows the constants. In the example project, the arrow buttons move between constants and A and Y raise or lower the selected value. Check the comments in your project's `main.cpp` for the exact buttons in your version.

### Step 2: Make a test auton for each motion type

```cpp title="PROS 4 + EZ-Template v3.2.2 · tuning test autons (illustrative)"
void tune_turn() {
  chassis.pid_turn_set(90_deg, 110);
  chassis.pid_wait();
}

void tune_drive() {
  chassis.pid_drive_set(24_in, 110);
  chassis.pid_wait();
}

void tune_swing() {
  chassis.pid_swing_set(ez::LEFT_SWING, 90_deg, 110);
  chassis.pid_wait();
}
```

Register them in `autons_add()` and select one on the Brain screen.

### Step 3: Tune in this order

Tune turns first, then drives, then swings. For each:

1. Set kI to `0` with the tuner.
2. Raise **kP** until the motion overshoots and oscillates.
3. Raise **kD** until the oscillation stops.
4. Repeat until more kD no longer helps, then keep the last clean pair.
5. Only if the motion settles a little short every time, add a small **kI**. The fourth turn value, Start I, sets how close to the target kI starts acting.

Return the robot to the marked start between trials, hold B + DOWN to run the trial, and write down the result.

### Step 4: Exit conditions and saving

Exit conditions decide when `pid_wait()` returns. The defaults in the example are a good start:

```cpp title="PROS 4 + EZ-Template v3.2.2 · exit conditions (illustrative)"
// small exit time, small error, big exit time, big error, velocity exit time, mA timeout
chassis.pid_turn_exit_condition_set(90_ms, 3_deg, 250_ms, 7_deg, 500_ms, 500_ms);
chassis.pid_swing_exit_condition_set(90_ms, 3_deg, 250_ms, 7_deg, 500_ms, 500_ms);
chassis.pid_drive_exit_condition_set(90_ms, 1_in, 250_ms, 3_in, 500_ms, 500_ms);
```

The tuner changes values only while the program runs. When you are happy, copy the final numbers into `default_constants()` in `src/autons.cpp`, rebuild, and re-test once:

```cpp title="PROS 4 + EZ-Template v3.2.2 · saved constants (illustrative)"
chassis.pid_turn_constants_set(3.0, 0.05, 20.0, 15.0);  // kP, kI, kD, Start I
chassis.pid_drive_constants_set(20.0, 0.0, 100.0);
chassis.pid_swing_constants_set(6.0, 0.0, 65.0);
```

## Practice task

1. Add the tuner and the three test autons, then build and upload.
2. Tune turns, drives, and swings in that order, logging each trial.
3. Copy the values into `default_constants()` and run five trials of each motion.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Add the tuner code and confirm X turns it on and off. | Constants appear on the controller only when no competition switch is attached. |
| Match | Tune turn kP and kD with at least six logged trials. | The final pair reaches `90°` without sustained oscillation. |
| Challenge | Tune drive and swing, save all values, and run five trials of each. | All trials end within tolerance after a fresh upload with the saved constants. |

<details>
<summary>Check your work: tuning looked great, but after re-uploading the robot behaves like before</summary>

The tuner does not save to your code. Copy the final values into `default_constants()`, rebuild, and upload.

</details>

<details>
<summary>Common mistake: tuning drives before turns</summary>

- **Symptom:** Drives curve or wander, and the drive gains never seem right.
- **Fix:** Heading control during drives depends on good turning behavior. Tune turns first, then drives.

</details>

## Completion check

1. Show the trial log for turns, drives, and swings.
2. Show the saved values in `default_constants()` and five clean trials of each motion after a fresh upload.
3. Mark this lesson passed and continue to [EZ-Template Project Structure and Library Conventions](/lessons/ez-template-project-conventions/).

## Robot-free option

Given this turn log, pick the next change: kP `3`/kD `20` stops at `88°`; kP `5`/kD `20` overshoots to `98°` and oscillates; kP `5`/kD `30` overshoots to `92°` and settles. (Answer: keep kP `5`, raise kD a little more and re-test.) Tuning itself needs the robot.

## Sources and version notes

Reference baseline: PROS 4 + EZ-Template v3.2.2. Tuner calls follow the [EZ-Template PID tuner docs](https://ez-robotics.github.io/EZ-Template/docs/pid_tuner) and the v3.2.2 example project. Robot behavior not bench-verified for this page.
