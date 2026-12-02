---
title: C++ Types, Loops, Conditionals, and Units
description: Bridge Blocks variables, repeat stacks, and wait-until blocks to C++ types, integer-division rules, loops, and explicit unit enums.
lesson:
  stage: Entry C · Blocks to C++
  minutes: 25
  toolchain: VEXcode V5 C++
  hardware: Robot-free · local build
---

**Hardware** — Computer with VEXcode V5 or a local C++ compiler. **No physical robot is required to pass this lesson.**

## Goal

Choose the right C++ data types (`int`, `double`, `bool`, `constexpr`), prevent silent integer-division bugs, and translate Blocks conditions and loops into bounded C++ loops with explicit units.

## Prerequisites

Complete [Translate a Routine to C++ and Extract Functions](/lessons/blocks-to-cpp-translation/) or know how to read a short VEXcode C++ snippet. Keep [C++ Essentials for VEX](/toolchains/cpp-essentials-for-vex/) open as a syntax reference.

## Safety and setup

Practice on a local scratch copy of your project with no robot connected. When you later move loop code onto a physical robot, always include both a **sensor exit condition** and a **millisecond timeout** inside every `while` loop so a disconnected sensor cannot lock up `autonomous()`.

## Worked example

### Transferable concept

VEXcode Blocks hides variable types and converts units automatically. C++ requires you to be explicit—three silent bugs trip up almost every programmer transitioning from Blocks:

![C++ types, integer division truncation trap, and explicit unit enum mapping for VEX V5.](/figures/cpp-types-division-units.svg)

| Blocks construct | C++ translation | Silent bug to avoid |
|---|---|---|
| `set [ratio] to ((36) / (48))` | `double ratio = 36.0 / 48.0;` | Writing `36 / 48` computes integer `0` before storing in `double` |
| `if <(err) > (3)> then ... else ...` | `if (err > 3.0) { ... } else { ... }` | Writing `=` (assignment) instead of `==` (comparison) |
| `repeat (4)` | `for (int i = 0; i < 4; ++i) { ... }` | Off-by-one `<= 4` runs **5** times instead of 4 |
| `wait until <(dist) < (150)>` | `while (dist >= 150 && t < 2000) { wait(20, msec); }` | Omitting `wait(20, msec)` starves Brain background tasks |

### Toolchain-specific example

```cpp title="VEXcode V5 C++ 4.6 · types, safe division, and bounded sensor wait (illustrative)"
#include "vex.h"

using namespace vex;

constexpr double kGearRatio = 48.0 / 36.0; // driven/driving = 1.333 (36T motor -> 48T wheel, 450 RPM)
constexpr double kWheelCircumIn = 3.25 * 3.14159;

double inchesToMotorDeg(double inches) {
  double wheelRevs = inches / kWheelCircumIn;
  return wheelRevs * 360.0 * kGearRatio;
}

bool waitForObjectMm(double thresholdMm, int timeoutMs) {
  timer guard;
  while (DistSensor.objectDistance(mm) > thresholdMm) {
    if (guard.time(msec) >= timeoutMs) return false; // Timed out safely
    wait(20, msec);                                  // Yield CPU every tick
  }
  return true;
}
```

## Practice task

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Evaluate `int a = 5 / 2;`, `double b = 5 / 2;`, and `double c = 5.0 / 2.0;` on paper. | Correctly predicts `2`, `2.0`, and `2.5` and explains why `b` is not `2.5`. |
| Match | Rewrite a Blocks `wait until <(TurnSensor rotation) > (90)>` stack into a bounded C++ `while` loop with a `1500 msec` timeout and `20 msec` sleep. | Exits on either `>= 90.0` degrees or `1500 ms` without hanging. |
| Challenge | Write `double wheelRpm(double cartridgeRpm, int motorTeeth, int wheelTeeth)` using `double` casts so `wheelRpm(600, 36, 48)` returns `450.0`. | No integer truncation for any valid tooth counts. |

<details>
<summary>Check your work: why does <code>double b = 5 / 2;</code> equal <code>2.0</code>?</summary>

C++ evaluates the right-hand side `5 / 2` **before** assigning to `b`. Because both `5` and `2` are `int`, integer division truncates `2.5` to `2`, which is then widened to `2.0`. Use `5.0 / 2.0` or `static_cast<double>(motorTeeth) / wheelTeeth`.

</details>

<details>
<summary>Common mistake: forgetting <code>wait(20, msec)</code> inside a <code>while</code> loop</summary>

- **Symptom:** The V5 Brain screen freezes or background tasks stall while waiting for a sensor.
- **Fix:** Always include `vex::wait(20, vex::msec);` (or `pros::delay(10);` in PROS) inside every polling `while` loop.

</details>

## Completion check

1. Explain the difference between `int`, `double`, `bool`, and `constexpr` using one VEX example for each.
2. Convert a Blocks `repeat` and `wait until` stack into C++ with explicit units (`msec` vs `sec`) and a timeout guard.
3. Mark this lesson passed and continue to [Configure MotorGroups and Sensors in C++](/lessons/cpp-devices-and-sensors/).

## Robot-free option

This entire lesson completes offline on paper or with a local compiler (`c++ -std=c++17 -fsyntax-only` on your helper functions).

## Sources and version notes

Reference baseline: VEXcode V5 4.6 C++ SDK (Clang toolchain). See [C++ Essentials for VEX](/toolchains/cpp-essentials-for-vex/) and [VEXcode Reference](/toolchains/vexcode/).
