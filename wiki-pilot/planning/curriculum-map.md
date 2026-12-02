# VEX V5 programming curriculum map

Use the [placement quiz specification](placement-quiz.md) to choose an initial lesson. Each path builds toward the shared stages. A student may pass individual lesson checkpoints and skip those lessons. Entry checks and shared robot checkpoints require the evidence shown below.

## Four entry paths

| Entry path | Lesson sequence | Entry checkpoint |
|---|---|---|
| A. New to programming and VEX | `first-blocks-program` First Blocks Program. Connect to the Brain, download, and run a short project. → `sequence-blocks-actions` Sequence Drive, Turn, and Mechanism Actions. Repeat a move from a marked start and compare before and after changing one setting. → `blocks-loops-and-sensors` Use Loops, Conditions, and Sensors. → `blocks-to-cpp-translation` Translate a Routine to C++ and Extract Functions. | Run the same short routine in Blocks and C++. Independently change one behavior and show the result in both versions. |
| B. Coding or CCC experience, new to VEX | `vex-toolchain-and-deploy` Set Up VEXcode and Deploy to the Brain. → `configure-vex-hardware` Configure ports, directions, cartridges, external gearing and units. → `controller-and-sensor-inputs` Read live controller and sensor inputs. → `ccc-to-vex-template` CCC-to-VEX Competition Template. Connect initialization, autonomous, and driver control. | Run driver control and a basic autonomous from one project. Verify which code runs in each mode and what happens on disable. |
| C. VEX Blocks experience, new to C++ | `blocks-to-cpp-translation` Translate a familiar Blocks routine. → `port-controller-and-mechanisms` Recreate mappings and mechanism behavior. → `cpp-functions-and-build-errors` Extract functions and diagnose a compiler error. → `port-blocks-autonomous` Port autonomous into a C++ competition project. | Port a working program and show that driver control and autonomous both behave as intended on the robot. |
| D. VEX C++ or PROS experience | `diagnose-robot-configuration` Diagnose an unfamiliar port, direction, gearing, or sensor configuration. → `read-and-modify-team-project` Read and modify a small part of a known-good project. → `verify-competition-modes` Verify driver control and a repeatable autonomous. → `diagnose-motion-from-logs` Diagnose a motion fault from readings and logs. | Use the four checks to find the first shared stage with missing evidence. Identify the active framework before editing. |

## Six shared stages

| Stage and lessons | Practice challenge | Robot checkpoint |
|---|---|---|
| **1. Driver and mechanism control** · `driver-and-mechanism-control`. Drive styles, joystick deadband, button mapping, motor direction, and subsystem boundaries. | Add a deadband and map a button to a mechanism. Explain how commands are grouped by subsystem. | A driver can drive forward, turn, and operate one mechanism predictably. Verify neutral behavior and document the motor directions. |
| **2. First match autonomous** · `first-match-autonomous`. Plan a scoring sequence, extract reusable moves, and define a start pose. | Combine a drive, turn, and mechanism action into one scoring attempt. Mark the starting position and heading. | Run the whole scoring routine from the marked setup. Record the outcome and any failure point across repeated trials. |
| **3. Sensor feedback** · `sensor-feedback`. Calibrate encoders and inertial sensor as applicable. Use consistent units, an error tolerance, and a timeout. | Replace a timed movement with feedback and compare final errors. | Run five trials per approach from the same setup. Record errors and demonstrate a safe timeout. Explain when the feedback helped. |
| **4. Motion control tuning** · `pid-tuning-lab`. Start with P, then explore D and I when warranted. Read logs and apply output limits. | Tune one drive or turn, change one gain at a time, and compare peak overshoot and settling. | Demonstrate a repeatable movement with a safe stop. Record target, final error, peak overshoot and settling time across baseline and revised trials. Explain which change helped. |
| **5. Match-ready routine** · `match-ready-routine`. Select a routine, adapt it to field sides, coordinate mechanisms, and verify mode transitions. | Test routine selection for both sides and practice recovery from a failed autonomous action. | Agree on a success criterion and trial count with a mentor before testing. Meet that target and run a complete practice match with field control or a competition switch, including the transition to driver control. |
| **6. Maintain and hand off team code** · `team-code-handoff`. Git review, testing, rollback, robot configuration, and match-day troubleshooting. | Prepare a reviewed change, document the build and port map, and practice reverting it. | A teammate uses the handoff notes to deploy to the team robot, select the right routine, and diagnose a common fault. Identify the known-good revision and show how to restore it. |

**Competition-ready** means independently implementing, testing, debugging, and handing off driver control and a repeatable autonomous routine for a team robot. Evidence includes predictable controls, recorded autonomous trials that meet the agreed reliability target, a complete practice match, and a handoff a teammate can use. Electives extend this core.

## Electives

| Topic | Prerequisites | Transferable outcome |
|---|---|---|
| Tracking-wheel calibration | Stage 3, encoder units, and a robot equipped with tracking wheels | Estimate effective circumference and wheel offsets from repeated measured straight and turning trials. |
| Odometry | Stage 3, coordinate frames and heading conventions, and calibrated sensors. Complete tracking-wheel calibration when using those wheels. | Track x, y, and heading. Compare the estimate with measured poses and explain drift. |
| Drive to a pose | Stage 4, working odometry, and agreed pose and heading conventions | Reach a target position and heading with measurable errors and a bounded stop. |
| Pure pursuit | Stage 4, working odometry, arrays and loops, trigonometry, and path/lookahead basics | Follow a waypoint path and compare tracking error at different lookahead distances. [Purdue SIGBots Basic Pure Pursuit](https://wiki.purduesigbots.com/software/control-algorithms/basic-pure-pursuit) |
| Motion chaining | Stage 4 and individually tested motions with safe exit conditions and timeouts | Transition between motions while preserving controlled stopping and cancellation. |
| Advanced mechanism control | Stages 1 and 3, known travel limits, and fail-safe stopping. Complete Stage 4 for a tuned position loop. | Control a mechanism from feedback and test limit handling and safe stop behavior. |

## Pilot starter and reference toolchains

Use **VEXcode V5 C++ with the official Competition Template** as the provisional shared starter and **VEXcode V5 Blocks** for the first on-ramp. This keeps the introductory deployment and device setup in one environment. The [audit](audit-and-assumptions.md) explains the school toolchain evidence and what to confirm before choosing the actual competition starter.

| Toolchain label | Transferable concepts | Toolchain-specific example plan |
|---|---|---|
| VEXcode V5 Blocks and VEXcode V5 C++ · exact installed version pending | Configure devices, sequence movement, read inputs, and handle competition modes. | Use Blocks event hats or VEXcode C++ competition callbacks. Use a V5 Brain, matching device configuration, and a Controller for driver control. Record the installed VEXcode version and Brain firmware when testing a starter. [Motor configuration](https://kb.vex.com/hc/en-us/articles/360035954091-Configuring-V5-Smart-Motors-in-VEXcode-V5) · [Blocks template](https://api.vex.com/v5/home/vexcode_tutorials/competition.html) · [C++ Competition API](https://api.vex.com/v5/home/cpp/Competition.html) |
| PROS 4 · reference family, exact kernel/CLI version pending | Apply initialization, autonomous, driver control, and safe disable behavior in a team project. | Teach the PROS project layout and its `initialize`, `autonomous`, and `opcontrol` entry points in a separately labeled project. Record the kernel and CLI versions and V5 hardware used. [PROS 4 First Time Users Guide](https://pros.cs.purdue.edu/v5/pros-4/new-users.html) |
| PROS + LemLib v0.5.6 · reference version | Configure a drivetrain, tune feedback, estimate pose, follow paths, and chain motions. | Use the versioned chassis, sensor and controller configuration. For an angular lab require an inertial sensor. For odometry labs specify the encoder or tracking-wheel layout. [LemLib v0.5.6 tutorials](https://lemlib.readthedocs.io/en/v0.5.6/tutorials/4_pid_tuning.html) |
| PROS + EZ-Template v3.2.2 · reference version | Compare drive, turn, and swing motions, exit conditions, tuning, and auton mirroring. | Use its chassis configuration and motion calls in an EZ-Template project. Verify port sign, wheel diameter, wheel RPM and IMU against that build. [EZ-Template v3.2.2](https://ez-robotics.github.io/EZ-Template/) |

These are documentation labels. Executable examples should state the actual framework and version, required hardware, port map and gear settings as applicable. Concept exercises and hypothetical logs can be read without a robot. Robot checkpoints depend on the configured hardware.
