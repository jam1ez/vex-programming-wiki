---
title: Port Controller and Mechanism Mappings
description: Translate Blocks controller stick and button events into a clean single-owner C++ driver loop.
lesson:
  stage: Entry C · Blocks to C++
  minutes: 35
  toolchain: VEXcode V5 C++
  hardware: Robot check · offline practice
---

**Hardware** — V5 Brain, charged battery, linked V5 Controller (`Controller1`), two-motor drivetrain (`LeftDrive` on port 1, `RightDrive` on port 2), and one mentor-approved mechanism motor (`IntakeMotor` on port 5, 11W or 5.5W, unloaded or inside verified travel limits).

## Goal

Recreate your Blocks joystick and mechanism button mappings inside a C++ `usercontrol()` loop with explicit neutral/release behavior and single motor ownership.

## Prerequisites

Complete [Translate a Routine to C++ and Extract Functions](/lessons/blocks-to-cpp-translation/) and bring a working Blocks controller mapping. Review [C++ Essentials for VEX](/toolchains/cpp-essentials-for-vex/) if `bool`, `std::max`, or `std::abs` look unfamiliar.

## Safety and setup

Disable automatic Controller button/stick bindings inside the VEXcode **Devices** panel so your `usercontrol()` loop is the **only** owner of `LeftDrive`, `RightDrive`, and `IntakeMotor`. Support the chassis with wheels clear for the first test. Confirm the mechanism's safe spin direction and neutral brake mode (`coast`, `brake`, or `hold`) with a mentor before enabling.

## Worked example

### Transferable concept

Every mechanism button needs three defined states: **pressed**, **released (neutral)**, and **conflicting buttons pressed together**. In Blocks, `when Controller1 button R1 pressed` events can accidentally fight with another event or forget to stop on release. In a C++ `while` loop, an `if / else if / else` chain guarantees exactly one command is sent to each motor every 20 ms:

| Input state | Motor command | Why |
|---|---|---|
| `R1` held (`L1` not held) | Spin intake forward (`+60%`) | Pulls game elements in |
| `L1` held (`R1` not held) | Spin intake reverse (`-60%`) | Outtakes / clears jam |
| Neither held (or both held) | `stop(coast)` or `stop(hold)` | Explicit safe neutral state |

For one-button latches (such as a pneumatic clamp or toggleable mode), detect a **rising edge** (`pressedNow && !pressedBefore`) instead of checking `pressing()` directly—otherwise the latch flips 50 times per second while the finger stays on the button.

### Toolchain-specific example

Use this VEXcode V5 C++ `usercontrol()` loop inside a Competition Template project where `LeftDrive`, `RightDrive`, `IntakeMotor`, and `Controller1` are configured in **Devices**.

```cpp title="VEXcode V5 C++ 4.6 · single-owner driver + mechanism loop"
#include "vex.h"
#include <algorithm>
#include <cmath>

using namespace vex;

int deadband(int raw) {
  return std::abs(raw) < 8 ? 0 : raw;
}

void setIntake(bool inHeld, bool outHeld) {
  if (inHeld && !outHeld) {
    IntakeMotor.spin(forward, 60, percent);
  } else if (outHeld && !inHeld) {
    IntakeMotor.spin(reverse, 60, percent);
  } else {
    IntakeMotor.stop(coast);
  }
}

void usercontrol() {
  bool clampOpen = false;
  bool prevA = false;

  while (Competition.isEnabled() && Competition.isDriverControl()) {
    // 1. Drivetrain: split arcade (Axis3 forward, Axis1 turn), capped at 25% for bench test
    int fwd = deadband(Controller1.Axis3.position());
    int trn = deadband(Controller1.Axis1.position());
    int left = fwd + trn;
    int right = fwd - trn;
    double scale = 25.0 / std::max(100, std::max(std::abs(left), std::abs(right)));
    LeftDrive.spin(forward, left * scale, percent);
    RightDrive.spin(forward, right * scale, percent);

    // 2. Held mechanism (R1/L1)
    setIntake(Controller1.ButtonR1.pressing(), Controller1.ButtonL1.pressing());

    // 3. Rising-edge toggle example (Button A)
    bool currA = Controller1.ButtonA.pressing();
    if (currA && !prevA) {
      clampOpen = !clampOpen;
      // Clamp.set(clampOpen); // Uncomment once a vex::digital_out Clamp is configured
      Brain.Screen.printAt(10, 40, "Clamp state: %s   ", clampOpen ? "OPEN  " : "CLOSED");
    }
    prevA = currA;

    wait(20, msec);
  }
  LeftDrive.stop(brake);
  RightDrive.stop(brake);
  IntakeMotor.stop(coast);
}
```

## Practice task

1. Fill out a two-column truth table listing `(R1, L1)` combinations `(0,0)`, `(1,0)`, `(0,1)`, and `(1,1)` and the resulting `IntakeMotor` command.
2. Port your Blocks drive style (tank or arcade) and mechanism button mapping into `usercontrol()`. Verify on the stand that releasing any button immediately applies the chosen stop mode (`coast` vs `hold`).
3. Swap `IntakeMotor.stop(coast)` to `brake` or `hold` only if your mechanism is a lift/arm that must resist gravity, and explain the difference to a teammate.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Complete the `(R1, L1)` truth table for all four button combinations. | Every row has one defined `IntakeMotor` command, including both pressed. |
| Match | Port your drive style and intake mapping into `usercontrol()` and test on the stand. | Releasing every button applies the chosen stop mode at once. |
| Challenge | Pick the stop mode for a lift or arm and justify it to a teammate. | The explanation covers gravity load, motor heat, and why `coast` is unsafe there. |

## Completion check

- Demonstrate matching drive and mechanism control on the supported chassis, including neutral stick stop and button release stop.
- Demonstrate holding `ButtonA` for 1 full second and show that `clampOpen` toggles **once**, not repeatedly.
- Mark this lesson passed in [How to Use Checkpoints](/start-here/how-to-use-checkpoints/) and continue to [Extract C++ Functions and Fix Build Errors](/lessons/cpp-functions-and-build-errors/).

## Robot-free option

Trace `currA` and `prevA` across five 20 ms loop ticks where `ButtonA` is `[false, true, true, true, false]`, starting with `clampOpen = false` and `prevA = false`. Record `clampOpen` after each tick (`false, true, true, true, true`).

## Sources and version notes

Reference baseline is VEXcode V5 4.6 C++ API. [V5 Motor stop modes](https://api.vex.com/v5/home/cpp/Motors_and_MotorControllers/motor_and_motor_group.html) · [Controller Button API](https://api.vex.com/v5/home/cpp/Controller/Button.html)
