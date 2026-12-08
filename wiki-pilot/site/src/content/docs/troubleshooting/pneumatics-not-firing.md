---
title: Pneumatics or 3-Wire Device Won't Fire
description: Separate air pressure, solenoid wiring, 3-wire orientation, and software logic in two minutes.
---

## 30-second check

Press the **manual override button** directly on the pneumatic solenoid valve while pressurized. If the cylinder does not move, the bug is **plumbing/air**; if it fires manually but ignores your Controller, the bug is **3-wire cable or code**.

![V5 Brain 3-Wire Port A pin orientation, solenoid manual override check, air cylinder, and rising-edge button toggle logic.](/figures/pneumatics-3wire-adi.svg)

## Likely root causes

| Check result | Root cause | Fix |
|---|---|---|
| Manual valve button does nothing | Empty tank, closed shutoff valve, or kinked tubing | Pressurize (`<= 100 psi`), open valve, inspect fittings |
| Manual works; 3-wire LED stays off on toggle | Wrong `A–H` port, reversed 3-wire plug, or button logic bug | Re-seat the plug using the orientation in the VEX Knowledge Base 3-Wire port guide; check port letter |
| Continuous hissing sound | Loose push-to-connect fitting or un-taped threads | Trim tubing end square and re-seat firmly; add Teflon tape to NPT threads |
| Fires repeatedly while button held | Code checks `pressing()` instead of rising edge (`new_press`) | Use `get_digital_new_press()` (PROS) or `now && !prev` edge check |

## Step-by-step fix

1. **Depressurize safely** before disconnecting fittings or tubing.
2. **Test the electrical signal** with a spare 3-wire LED plugged into the same Brain `A–H` port while pressing your Controller button.
3. **Verify wire orientation:** compare the plug with the VEX Knowledge Base 3-Wire port guide; a reversed plug will not drive the solenoid.
4. **Verify code state:** initialize `DigitalOut` / `digital_out` to `false` (or your safe retracted state) on startup.

See [VEX V5 Hardware & Sensors](/toolchains/vex-hardware-and-sensors/) and [Driver and Mechanism Control](/lessons/driver-and-mechanism-control/).
