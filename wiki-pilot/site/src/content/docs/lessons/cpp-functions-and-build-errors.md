---
title: Extract C++ Functions and Fix Build Errors
description: Move repeated VEX C++ actions into parameterized functions and diagnose real compiler diagnostics.
lesson:
  stage: Entry C · Blocks to C++
  minutes: 30
  toolchain: VEXcode V5 C++ or PROS 4
  hardware: Robot-free · local build
---

**Hardware** — Computer with VEXcode V5, PROS CLI, or a local C++ compiler. **No physical robot is required for this lesson.**

## Goal

Refactor duplicated movement steps into reusable functions with parameters, and read the **first** compiler or linker error to locate and fix the root cause quickly.

## Prerequisites

Complete [Translate a Routine to C++ and Extract Functions](/lessons/blocks-to-cpp-translation/) or know how to read a small C++ function and build a local practice project.

## Safety and setup

Work in a practice copy of your project so intentional compiler-error experiments never alter the team's competition build. Keep the robot disconnected while practicing build fixes.

## Worked example

### Transferable concept

Copy-pasting the same 4-line drive sequence three times makes autonomous routines fragile: changing speed or stop mode means editing three places. Extracting a **helper function** gives the action a clear name (`driveTimed`) and turns the differences (`speedPercent`, `durationMs`) into **parameters**.

When C++ fails to build, always read the **topmost error first**—later errors are often domino effects from the first syntax or declaration mistake.

| Compiler / linker message pattern | Meaning | Typical fix |
|---|---|---|
| `use of undeclared identifier 'driveForwad'` (Clang / VEXcode) or `'driveForwad' was not declared in this scope` (GCC / PROS) | Typo or function declared *below* its call site | Fix spelling or move prototype/definition above caller |
| `expected ';' after expression` | Missing semicolon on the *previous* line | Check the line right above the reported line number |
| `too few arguments to function call` | Call omits a required parameter | Pass all parameters or add a default value |
| `undefined reference to 'driveTimed(int, int)'` | Linker found a declaration in `.h` but no matching body in `.cpp` | Ensure the `.cpp` file defines the exact same signature and is compiled |

### Toolchain-specific example

Instead of copy-pasting the same 5-line drive block for every step, extract one parameterized helper. Notice that in C++, `driveTimed` must be declared (or fully defined) **before** `runPracticeAuton()` calls it.

```cpp title="VEXcode V5 C++ 4.6 · refactored helper with parameters"
#include "vex.h"

using namespace vex;

// Helper function defined above its callers
void driveTimed(int velocityPct, int durationMs) {
  LeftDrive.spin(forward, velocityPct, percent);
  RightDrive.spin(forward, velocityPct, percent);
  wait(durationMs, msec);
  LeftDrive.stop(brake);
  RightDrive.stop(brake);
}

void runPracticeAuton() {
  driveTimed(20, 600);   // Approach
  wait(150, msec);
  driveTimed(-15, 350);  // Back away cleanly
}
```

If someone mislabels the call `driveTimd(20, 600);` or omits the `;` after `wait(150, msec)`, the compiler prints the file path, line number, and column caret (`^`) pointing straight to the mismatch.

## Practice task

1. In a local practice project (or standalone C++ file), extract a repeated action into a function taking at least two parameters (for example `speed` and `durationMs`).
2. Intentionally introduce two separate build errors one at a time:
   - Call the function with a misspelled name.
   - Remove a semicolon or swap argument types / count.
3. Read the **first** diagnostic message in the build output, record its file path, line number, and category, then restore a clean build.

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Mark every repeated block of movement code in a practice file that could become one function. | Each repeated block is mapped to a proposed function name and parameter list. |
| Match | Extract one function with at least two parameters and replace every copy with calls. | The project builds cleanly and behaves the same as before on the stand. |
| Challenge | Introduce two different build errors one at a time and fix each from the first diagnostic only. | For each error you record file, line, and category, then restore a clean build. |

## Completion check

- Show a clean local build (`0 errors`) after extracting the parameterized function.
- Point to the exact file, line number, and explanation for two fixed compiler diagnostics.
- Mark this lesson passed in [How to Use Checkpoints](/start-here/how-to-use-checkpoints/) and continue to [Parallel Actions and Multi-File C++](/lessons/cpp-headers-and-parallel-tasks/).

## Robot-free option

This entire checkpoint runs locally on your computer with no robot attached. If VEXcode is unavailable at home, you can verify pure C++ helper syntax and compiler diagnostics using `c++ -std=c++17 -fsyntax-only` on a mock stub file.

## Sources and version notes

Compiler diagnostic wording follows Clang / GCC used in VEXcode V5 4.6 and PROS 4. [PROS 4 CLI build guide](https://pros.cs.purdue.edu/v5/pros-4/cli.html) · [VEXcode V5 C++ API](https://api.vex.com/v5/home/cpp/index.html)
