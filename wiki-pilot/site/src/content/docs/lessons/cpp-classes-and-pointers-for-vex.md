---
title: Pointers, References, and Subsystem Classes for VEX
description: Understand address-of pointers (&leftMotors), nullptr optional sensors, const references, and clean subsystem classes in PROS and LemLib codebases.
lesson:
  stage: Entry D · Team code
  minutes: 35
  toolchain: PROS 4 · LemLib v0.5.6 or VEXcode C++
  hardware: Robot-free · local build
---

**Hardware** — Computer with PROS CLI or local C++17 compiler. **No physical robot is required to pass this lesson.**

## Goal

Read and write pointer (`*`, `&`, `nullptr`) and reference (`&`, `const&`) signatures used throughout PROS, LemLib, and EZ-Template, encapsulate one subsystem in a C++ class, and prevent dangling-pointer crashes and ODR linker errors.

## Prerequisites

Complete [Read and Modify a Team Project](/lessons/read-and-modify-team-project/) and review [C++ Essentials for VEX](/toolchains/cpp-essentials-for-vex/).

## Safety and setup

Work in a practice branch or local scratch file (`c++ -std=c++17 -fsyntax-only` or `pros make`). Dereferencing a dangling pointer or `nullptr` on a V5 Brain triggers a **Data Abort** crash on the Brain screen—always check object lifetime before uploading!

## Worked example

### Transferable concept

When students open a LemLib or PROS team repo, the single most confusing line is usually:

```cpp
lemlib::Drivetrain drivetrain(&leftMotors, &rightMotors, 12.5, lemlib::Omniwheel::NEW_325, 450, 2);
lemlib::OdomSensors sensors(&verticalWheel, nullptr, nullptr, nullptr, &imu);
```

Why does it use `&` and `nullptr`? Hardware objects (`MotorGroup`, `Imu`) represent single physical devices on the Brain—copying them creates duplicate handles that obscure single ownership (and some hardware wrappers are non-copyable). Passing `&leftMotors` passes the memory **address** of the single real object, and passing `nullptr` explicitly says "this optional sensor is not installed":

![Memory lifetime diagram showing global static MotorGroup and Imu objects pointed to by lemlib::Drivetrain and OdomSensors versus a dangling local variable bug.](/figures/cpp-pointers-lemlib-memory.svg)

| Syntax | Meaning | Where you see it in VEX |
|---|---|---|
| `T& ref` | Non-null alias to an existing object | `void logPose(const lemlib::Pose& p)` (avoids copying) |
| `T* ptr` + `&obj` | Optional non-owning address (can be `nullptr`) | `lemlib::OdomSensors(&vert, nullptr, nullptr, nullptr, &imu)` |
| `ptr->method()` | Call a method through a pointer (guard `if (ptr)`) | `if (tracker != nullptr) tracker->get_position();` |
| `class Intake { ... }` | Bundles motor ref + state + methods in one owner | Keeps `autonomous()` and `opcontrol()` clean |

### Toolchain-specific example

Notice how `IntakeSubsystem` stores a **reference** (`pros::Motor&`) to a global motor so it can never be null, while optional sensors use a **pointer** checked against `nullptr`:

```cpp title="PROS 4 · subsystem class with reference motor and optional sensor pointer (illustrative)"
#include "pros/motors.hpp"
#include "pros/optical.hpp"

class IntakeSubsystem {
 public:
  // Motor is required (reference); optical sensor is optional (pointer, may be nullptr)
  IntakeSubsystem(pros::Motor& motor, pros::Optical* opt = nullptr)
      : motor_(motor), optical_(opt) {}

  void setSpeed(int cmd) {
    cmd_ = cmd;
    motor_.move(cmd_);
  }

  bool seesObject() const {
    return optical_ != nullptr && optical_->get_proximity() > 200;
  }

 private:
  pros::Motor& motor_;
  pros::Optical* optical_;
  int cmd_ = 0;
};
```

## Practice task

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Explain what each of the 5 arguments in `lemlib::OdomSensors(&v1, nullptr, &h1, nullptr, &imu)` means. | Correctly identifies 1 vertical wheel, 1 horizontal wheel, 1 IMU, and 2 absent trackers. |
| Match | Spot the crash bug: a student defines `pros::Imu imu(20);` **inside** `initialize()` and passes `&imu` to a global `OdomSensors`. Explain what breaks and fix it. | Identifies dangling pointer after `initialize()` returns; moves `imu` to global/static lifetime. |
| Challenge | Wrap a 2-state mechanism (such as a pneumatic clamp or intake) into a small `.hpp`/`.cpp` class storing `pros::adi::DigitalOut&` with `toggle()` and `set(bool)` methods. | Compiles cleanly across two `.cpp` files with zero ODR (`multiple definition`) linker errors. |

<details>
<summary>Check your work: why did passing <code>&amp;imu</code> from a local variable inside <code>initialize()</code> crash the Brain?</summary>

A local variable declared inside `initialize()` lives on the stack and is destroyed as soon as `initialize()` finishes. When LemLib's background odometry task later calls `imu->get_rotation()`, it reads freed stack memory and causes a V5 Brain Data Abort crash. Always declare hardware objects at global/file scope (or `static`).

</details>

<details>
<summary>Common mistake: defining <code>pros::Motor intake(5);</code> directly in a <code>.hpp</code> header</summary>

- **Symptom:** Linker prints `multiple definition of 'intake'` when two `.cpp` files `#include` the header.
- **Fix:** Write `extern pros::Motor intake;` in the `.hpp` header and define `pros::Motor intake(5);` in exactly **one** `.cpp` file (or pass `pros::Motor&` into a subsystem class).

</details>

## Completion check

1. Explain `&obj`, `nullptr`, `const&`, and `->` on real PROS / LemLib configuration lines.
2. Identify and fix one dangling-pointer lifetime bug and one header ODR bug.
3. Mark this lesson passed and continue to [Verify Competition Modes](/lessons/verify-competition-modes/).

## Robot-free option

This entire lesson completes offline using `pros make` or `c++ -std=c++17 -fsyntax-only` on mock stubs—no physical robot is required.

## Sources and version notes

Reference baselines: C++17, PROS 4, and LemLib v0.5.6. See [C++ Essentials for VEX](/toolchains/cpp-essentials-for-vex/), [LemLib Reference](/toolchains/lemlib/), and [Clean Architecture & Multitasking](/lessons/clean-architecture-and-multitasking/).
