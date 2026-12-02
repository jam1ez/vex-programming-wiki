---
title: Build, Linker, or Upload Fails
description: Read the first compiler or linker diagnostic and resolve USB/Brain upload failures quickly.
---

## 30-second check

Scroll to the **very first** `error:` line in your build terminal—ignore the cascade of later errors below it. If the build succeeds (`0 errors`) but upload fails, check the USB cable, VEXos utility, and Brain power.

## Common error patterns

| Message | What it means | Fix |
|---|---|---|
| `use of undeclared identifier 'x'` (Clang / VEXcode) or `'x' was not declared in this scope` (GCC / PROS) | Typo, missing `#include`, or helper defined below caller | Fix spelling, include `.hpp`, or add prototype above caller |
| `expected ';' before ...` | Missing semicolon on the **line above** the reported line | Inspect the previous non-empty line |
| `multiple definition of 'intake'` | Object defined inside a `.hpp` included by multiple `.cpp` files | Put `extern pros::Motor intake;` in `.hpp`, define once in `.cpp` |
| `undefined reference to 'fn()'` | Declared in `.hpp` but missing body in compiled `.cpp` | Implement matching signature in `.cpp` and confirm file builds |
| `No v5 ports were found` (PROS) / Brain not detected (VEXcode) | Charge-only USB cable, Brain asleep, or VEXcode/PROS fighting over port | Close other VEX tools using serial port; use a data-capable micro-USB cable |

## Step-by-step fix

1. **Fix only the top error**, then rebuild—most downstream errors vanish automatically.
2. **For linker errors** (`multiple definition` / `undefined reference`), audit `.hpp` vs `.cpp` ownership (see [C++ Essentials for VEX](/toolchains/cpp-essentials-for-vex/)).
3. **For upload locks**, quit VEXcode before running `pros upload` (and vice versa) so only one app holds the Brain serial port.

See [Extract C++ Functions and Fix Build Errors](/lessons/cpp-functions-and-build-errors/).
