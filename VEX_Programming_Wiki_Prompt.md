# VEX Programming Wiki Prompt

I’m leading programming for my school’s VEX V5 robotics program. Help me design a website and searchable wiki that takes students from their current skill level to independently contributing code to a competition team. Plan the curriculum, placement system, and website structure before building the site.

## 1. Place students by skill

Build a short placement quiz that checks general programming, VEX hardware setup, competition code, and autonomous control separately. Ask what students have personally done. Include practical checks such as reading a short C++ function, identifying a reversed motor, explaining when autonomous code runs, or diagnosing a turn that overshoots.

Recommend a starting lesson and show any gaps to fill along the way. Let students skip individual lessons by completing their checkpoints. Show how this works for a complete beginner, a CCC student with no VEX experience, a VEX Blocks student, and a returning VEX programmer who can write driver control but has never tuned a PID controller.

## 2. Design several entry paths

| Starting experience | Stages | Checkpoint before joining the shared curriculum |
|---|---|---|
| **New to programming** | 1. Connect to the robot and run a first Blocks project → 2. Sequence drive, turn, and mechanism actions → 3. Use loops, conditions, and sensor readings → 4. Rebuild a familiar routine in C++ and turn repeated actions into functions | Run the same routine in Blocks and C++, then change one behaviour independently. |
| **Programming or CCC experience, new to VEX** | 1. Set up the toolchain and deploy to the Brain → 2. Configure motor ports, directions, gear ratios, and units → 3. Read live controller and sensor inputs → 4. Use the competition template to connect initialization, autonomous, and driver control | Run driver control and a basic autonomous on the robot from the same project and verify the mode transitions. |
| **VEX Blocks experience, new to C++** | 1. Translate a known Blocks project into C++ → 2. Recreate controller mappings and mechanism behaviour → 3. Extract reusable functions and debug compile errors → 4. Port the existing autonomous into a C++ competition project | Port a working robot program and demonstrate that both modes behave as intended. |
| **VEX C++ or competition experience** | 1. Diagnose an unfamiliar robot configuration → 2. Read and modify an existing team project → 3. Demonstrate driver control and a repeatable autonomous → 4. Diagnose a motion problem using sensor readings and logs | Use the results to enter at the first shared stage where they need practice. |

## 3. Develop a shared path to competition readiness

Give each stage its own lessons, practice challenges, and a checkpoint on the robot.

| Stage | What students learn | Evidence they can move on |
|---|---|---|
| **1. Driver and mechanism control** | Drive styles, joystick deadbands, button mapping, motor direction, and organizing code by subsystem | A driver can operate the drivetrain and one mechanism using predictable controls. |
| **2. Build a first match autonomous** | Break a scoring plan into steps, use reusable movements, set a consistent starting pose, and test the full routine | The robot completes a short scoring routine from a repeatable setup. The student records where runs fail. |
| **3. Add sensor feedback** | Compare timed moves with encoder-based distance and inertial heading. Cover calibration, units, acceptable error, and timeouts. | The student replaces a timed move with a feedback-based move and compares the results across trials. |
| **4. Tune motion control** | Start with proportional control, then introduce derivative and integral terms where useful. Cover overshoot, settling, output limits, and reading logs. | The student tunes a drive or turn, records before-and-after results, and explains which change helped. |
| **5. Build a match-ready routine** | Select routines, adapt to field sides, coordinate mechanisms with drivetrain movement, and test the transition to driver control | The student meets a reliability target agreed with a mentor and demonstrates a full practice match with field control or a competition switch. |
| **6. Maintain the team’s code** | Use Git to review, test, and revert changes. Document robot configuration and match-day debugging steps. | A teammate can deploy the code, select the correct routine, and diagnose a common issue using the handoff notes. |

Define **competition-ready** as being able to independently implement, test, debug, and hand off driver control and a repeatable autonomous routine for a team robot. Add elective stages for odometry, tracking wheel calibration, driving to a pose, pure pursuit, motion chaining, and advanced mechanism control. Give each elective prerequisites so a student can see what they need before attempting it.

## 4. Use the references to develop original lessons

- Use the **official VEX Library and VEXcode API** for hardware setup, controller configuration, Blocks and C++ examples, and competition modes. [VEX Library](https://kb.vex.com/) · [Blocks Competition Template](https://kb.vex.com/hc/en-us/articles/360035592072-Using-the-Blocks-Competition-Template-in-VEXcode-V5) · [VEXcode V5 C++ Competition API](https://api.vex.com/v5/home/cpp/Competition.html)
- Use **PROS documentation** for PROS setup and project structure. Use **LemLib** for examples of drivetrain configuration, PID tuning, odometry, pure pursuit, and motion chaining. [PROS First Time Users Guide](https://pros.cs.purdue.edu/v5/pros-4/new-users.html) · [LemLib documentation](https://lemlib.readthedocs.io/en/stable/)
- Use **EZ-Template** for examples of drive, turn, and swing movements, exit conditions, tuning, and mirroring autonomous routines. Use the **Purdue SIGBots Wiki** for the theory behind topics such as pure pursuit and its prerequisites. [EZ-Template documentation](https://ez-robotics.github.io/EZ-Template/) · [Purdue SIGBots Wiki](https://wiki.purduesigbots.com/)

Distinguish concepts that transfer between toolchains from code that only works in a specific environment. Recommend one default toolchain for the school’s starter projects based on what the teams already use. Label each example with its toolchain, library version where relevant, and required hardware.

## 5. Plan the site and first release

Include a **Start Here** placement quiz, a curriculum map, a searchable lesson library, and a troubleshooting wiki organized by symptoms students recognize, such as “one side drives backward” or “my turns overshoot.” Give every lesson a goal, prerequisites, required hardware, estimated time, worked example, practice task, and completion check. Flag what students can do without a robot so they can keep working while another team uses it.

Return a **curriculum map, placement questions and routing rules, site map, reusable lesson template, and three sample lessons** covering a first Blocks program, a CCC-to-VEX competition template exercise, and a PID tuning lab. Propose a small pilot that students from different experience levels can try. Show how future student leads can add lessons and update starter projects. Keep accounts and progress tracking optional for the pilot.
