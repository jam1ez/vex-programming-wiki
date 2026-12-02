# Placement quiz specification

The quiz asks two opening questions, then displays one route. The route determines the practical questions and the starting-lesson priorities. The opening answers carry no skill credit.

Run the quiz and checkpoint controls entirely in the browser. Keep answers, scores, and checkpoint marks in the current page's memory. Collect no names, email addresses, other identity data, or analytics. Use no cookies, browser storage, network submissions, or URL parameters for answers or progress. Reloading or closing the page clears the session. Lesson links can open separately while the quiz remains open.

## Two opening questions

**Q1. What general coding experience do you have?** Choose the closest description, considering both inside and outside VEX.

- G0. I have followed examples or watched someone code. I have yet to make or change a program myself.
- G1. I have made or changed a program using Blocks or another visual coding tool.
- G2. I have written or changed a text-based program, for example in Python, Java, C++, or for the CCC.

**Q2. Which VEX programming work have you personally completed?** Choose the highest entry that applies.

- V0. I have yet to make or change a VEX program.
- V1. I have made or changed a VEXcode Blocks program.
- V2. I have written or changed a VEXcode V5 C++ program.
- V3. I have written or changed a PROS C or C++ program.

Both answers are required. For either single-select question, show the answer text without the IDs. Apply this complete routing table even if the answers seem inconsistent. Q2 controls routing whenever it reports VEX work.

| Q2 | Q1 G0 | Q1 G1 | Q1 G2 |
|---|---|---|---|
| V0 | A · 3 | B · 4 | B · 4 |
| V1 | C · 4 | C · 4 | C · 4 |
| V2 | D · 5 | D · 5 | D · 5 |
| V3 | D · 5 | D · 5 | D · 5 |

Changing either opening answer after a route has appeared clears practical answers and results and recalculates the route. Checkpoint marks belong to lessons and stay available until the page is reset. Require an answer to every practical question before showing results. A student can use “Not sure yet” on any question.

## Practical question bank

Every question is single-select unless marked “Select all correct actions.” Present the choice text only. Letters and score annotations are the internal answer key. The code examples in B1, C1, and D1 use standard C++ (C++11 or later) and require no robot or VEX library. A1 describes VEXcode V5 Blocks behavior in words. A3, B3, and D3 describe transferable mode behavior. C3 uses the VEXcode V5 Blocks Competition Template as its reference. No question depends on an exact installed editor version. [VEXcode Blocks Competition Template](https://api.vex.com/v5/home/vexcode_tutorials/competition.html)

### A. New to coding and VEX · 3 questions

**A1. A motor spins forward, waits one second, then stops. What changes if the wait becomes two seconds?**

- a. The motor is commanded to spin for longer before the stop. **Code reading**
- b. The robot is guaranteed to travel exactly twice as far.
- c. The stop command happens first.
- d. Not sure yet.

**A2. A supported wheel turns opposite the intended direction during a low-speed check. What should you check first?**

- a. Change the speed so the wheel goes the other way.
- b. Compare the configured port and direction with the robot's build notes, then check the correction at low speed with the wheels clear. **VEX hardware setup**
- c. Change the gear cartridge setting to reverse the wheel.
- d. Not sure yet.

**A3. Your team is preparing an automatic turn that goes too far. Which actions make sense? Select all correct actions.**

- a. Put the routine under the Autonomous event so it runs during that match period. **Competition-template behavior, correct**
- b. Put the routine under Driver Control so it will run before the driver takes over. **Competition-template behavior, incorrect**
- c. Start each trial from the same marked position and heading. **Autonomous control, correct**
- d. Change the starting heading after each trial to help compare turn accuracy. **Autonomous control, incorrect**
- e. Record the target and measured heading, then compare before and after changing one setting. **Debugging/tuning, correct**
- f. Change several settings at once and keep whichever run looks best. **Debugging/tuning, incorrect**
- g. Not sure yet. **Exclusive**

### B. Coding or CCC, new to VEX · 4 questions

**B1. What does this function return for `doubleCount(3)`?**

```cpp
int doubleCount(int count) {
  return count * 2;
}
```

- a. `5`.
- b. It moves a motor twice.
- c. `6`. **Code reading**
- d. Not sure yet.

**B2. The left motor is wired to Smart Port 1, but the project configures it on port 2. What is the best first fix?**

- a. Change the gear cartridge setting.
- b. Update the configured port to match the build, verify direction at low speed with the wheels clear, and document the mapping. **VEX hardware setup**
- c. Download the same project again without checking the configuration.
- d. Not sure yet.

**B3. You are adding a short scoring routine to a competition project. Which actions will make the routine run in the right period and let you compare runs? Select all correct actions.**

- a. Run the routine from initialization as soon as the project starts. **Competition-template behavior, incorrect**
- b. Attach the routine to Autonomous and put joystick handling in Driver Control. **Competition-template behavior, correct**
- c. Judge repeatability from the fastest run with no record of where it started. **Autonomous control, incorrect**
- d. Mark the starting pose and record whether each trial reaches the scoring position. **Autonomous control, correct**
- e. Not sure yet. **Exclusive**

**B4. A 90° turn repeatedly ends near 112°. What is the best next test?**

- a. Increase all gains and remove the timeout.
- b. Change the starting pose and target at the same time.
- c. Keep the start, target, and timeout fixed. Record a baseline, change one relevant setting, and compare repeated trials. **Debugging/tuning**
- d. Not sure yet.

### C. VEX Blocks · 4 questions

**C1. A Blocks routine repeats a drive command four times. Assume `driveForwardCm` issues one blocking drive command. What does this C++ equivalent command?**

```cpp
for (int i = 0; i < 4; ++i) {
  driveForwardCm(10);
}
```

- a. Four 10 cm commands in sequence. **Code reading**
- b. One 10 cm command.
- c. Four commands that run at the same time.
- d. Not sure yet.

**C2. The left side drives backward when both sides receive a forward command. What should you do first?**

- a. Reverse both sides and change the joystick mapping at the same time.
- b. Compensate by holding the joystick sideways.
- c. Check the port, side assignment, and reverse setting against the wiring. Verify the correction at low speed with the wheels clear. **VEX hardware setup**
- d. Not sure yet.

**C3. You are porting a working Blocks program to a C++ competition project. Which behaviors should the port preserve? Select all correct actions.**

- a. Run the Autonomous sequence during Autonomous and process joystick input during Driver Control. **Competition-template behavior, correct**
- b. Start both mode stacks on download and leave them running together. **Competition-template behavior, incorrect**
- c. Test the port from the same marked pose as the working Blocks version and compare the scoring outcome. **Autonomous control, correct**
- d. Choose a different starting pose each run and compare elapsed time alone. **Autonomous control, incorrect**
- e. Not sure yet. **Exclusive**

**C4. A turn overshoots on one run and undershoots on the next. Which test helps isolate the cause?**

- a. Change target, speed, and several settings each time.
- b. Mark the start pose, hold the target and setup as steady as practical, and log several errors before changing one setting. **Debugging/tuning**
- c. Turn off feedback and judge the result by sound.
- d. Not sure yet.

### D. VEX C++ or PROS · 5 questions

**D1. Which sensor values will this C++ helper request to be logged? Assume `logDistance` logs one number.**

```cpp
void logFarReadings(const int (&readingsCm)[3]) {
  for (int distanceCm : readingsCm) {
    if (distanceCm > 20) {
      logDistance(distanceCm);
    }
  }
}
```

The readings are `{18, 20, 27}` cm.

- a. `20` and `27`.
- b. `27` only. **Code reading**
- c. `18`, `20`, and `27`.
- d. Not sure yet.

**D2. A team project downloads successfully, but one motor is configured on the wrong port and the left side moves backward. What is the best diagnostic sequence?**

- a. Disable and secure the robot. Compare wiring with the declared ports and directions. Correct one mismatch at a time and verify each at low output with the wheels clear. **VEX hardware setup**
- b. Change the heading PID gains until the motor direction looks right.
- c. Change the ports in code and swap physical wiring simultaneously, then run at full speed.
- d. Not sure yet.

**D3. Driver control works, but the scoring routine is called during project startup and starts before the scheduled Autonomous period. Where should the scoring call go?**

- a. In the driver loop, immediately before reading the joystick.
- b. In initialization, after a timed delay that approximates the start of the match.
- c. In the project's autonomous entry point or registered autonomous callback. Keep initialization and driver control in their own entry points. **Competition-template behavior**
- d. Not sure yet.

**D4. A teammate needs to reproduce your scoring routine's reliability test. Which record lets them compare the results?**

- a. A video of the fastest run.
- b. The project revision and routine, robot configuration, marked starting pose, success criterion, and the outcomes of repeated trials. **Autonomous control**
- c. A list of run times from different starting positions without scoring outcomes.
- d. Not sure yet.

**D5. A 90° turn with P-only control logs 83°, 104°, 86°, 96°, then 89° at successive samples. Sensor sign is verified and output is within its limit during the oscillation. Which test most directly checks whether derivative damping helps?**

- a. Add integral gain first and remove the output cap so the turn reaches the target sooner.
- b. Increase P and D together while changing the target angle.
- c. Introduce a small D term with P unchanged. Keep the start pose, target, cap, and timeout fixed, then compare peak overshoot and settling across trials. **Debugging/tuning**
- d. Not sure yet.

## Score each skill

Report five separate results in this order. For each required skill, use **Demonstrated in quiz** or **Revisit**. A correct quiz answer records reasoning evidence. A lesson checkpoint records a separate demonstration.

| Route | Code reading | VEX hardware setup | Competition-template behavior | Autonomous control | Debugging/tuning |
|---|---|---|---|---|---|
| A | A1 a | A2 b | A3 a without b | A3 c without d | A3 e without f |
| B | B1 c | B2 b | B3 b without a | B3 d without c | B4 c |
| C | C1 a | C2 c | C3 a without b | C3 c without d | C4 b |
| D | D1 b | D2 a | D3 c | D4 b | D5 c |

Every route checks every skill. For a single-select question, any other option yields **Revisit** for its one skill. For a multi-select question, award each skill only if its correct action is selected and its paired incorrect action is clear. An omitted pair or a pair with both selected yields **Revisit** for that skill only. “Not sure yet” clears other selections for that question, and selecting any other option clears it. “Not sure yet” yields **Revisit** for every skill mapped to that question. A multi-select question with no selections is unanswered. Never compute or display a total, percentage, or rank.

## Recommend one starting lesson

Use lesson IDs from the [curriculum map](curriculum-map.md). Build the candidate list by appending the applicable priority entries from left to right. For A, B, and C, append the selected route's entry sequence in order. For every route, append all six shared lessons in order. Route D uses its entry lessons as targeted reviews and uses the shared stages as its default progression. Keep only the first occurrence of each ID. Remove IDs whose lesson checkpoints are marked passed. Recommend the first remaining ID as the single starting lesson. If the list is empty, recommend `team-code-handoff` as an optional refresher and show that the checkpoints in the recommended sequence are passed. It remains passed.

| Route | Priority entries in evaluation order |
|---|---|
| A | If code reading or hardware is **Revisit**, append `first-blocks-program`. Always append `sequence-blocks-actions`. |
| B | If hardware is **Revisit**, append `vex-toolchain-and-deploy` and `configure-vex-hardware` in that order. If code reading is **Revisit**, append `controller-and-sensor-inputs`. Always append `ccc-to-vex-template`. |
| C | If hardware is **Revisit**, append `configure-vex-hardware`. Always append `blocks-to-cpp-translation`. |
| D | If hardware is **Revisit**, append `diagnose-robot-configuration`. If code reading is **Revisit**, append `read-and-modify-team-project`. If competition behavior is **Revisit**, append `verify-competition-modes`. If autonomous is **Revisit**, append `first-match-autonomous`. If tuning is **Revisit**, append `pid-tuning-lab`. |

The lesson is the suggested point to open. Show its prerequisites so a student can establish any missing prerequisite before hands-on work. For example, the PID lab requires basic sensor feedback and a repeatable motion test. A quiz result or an initial placement never sets a checkpoint to passed.

Show a separate **Skills to revisit** list in the same five-skill order, with a practice link for each listed skill. Use “No quiz skills to revisit” for an empty list. Keep the skill result visible even if the student later passes a linked checkpoint, so it still describes this attempt.

| Skill | A practice link | B practice link | C practice link | D practice link |
|---|---|---|---|---|
| Code reading | `first-blocks-program` | `controller-and-sensor-inputs` | `blocks-to-cpp-translation` | `read-and-modify-team-project` |
| VEX hardware setup | `first-blocks-program` | `configure-vex-hardware` | `configure-vex-hardware` | `diagnose-robot-configuration` |
| Competition-template behavior | `ccc-to-vex-template` | `ccc-to-vex-template` | `port-blocks-autonomous` | `verify-competition-modes` |
| Autonomous control | `sequence-blocks-actions` | `first-match-autonomous` | `port-blocks-autonomous` | `first-match-autonomous` |
| Debugging/tuning | `sequence-blocks-actions` | `pid-tuning-lab` | `pid-tuning-lab` | `pid-tuning-lab` |

## Skip individual lessons

Each lesson defines observable completion criteria. A completion check can be robot-free when the lesson explicitly offers equivalent evidence. A robot-based check still needs the specified robot demonstration.

From the quiz page, let the student select a lesson by title and record **Mark checkpoint passed** after meeting that lesson's visible criteria. Offer **Clear checkpoint pass** for corrections. A new session starts with all checkpoints unmarked. Recalculate the starting lesson after each change using the same ordering. A pass excludes only that lesson and grants neither prerequisite credit for other lessons nor credit for an entire stage. A checkpoint that needs more work remains unmarked and the student can retry it after practice.

## Worked results

Examples use the option IDs above. Checkpoint state starts empty unless stated.

| Student | Opening answers and route responses | Starting lesson | Skills to revisit |
|---|---|---|---|
| Complete beginner | G0/V0 → A. A1 d, A2 d, A3 g. | First Blocks Program | All five |
| CCC student new to VEX | G2/V0 → B. B1 c, B2 b, B3 d only, B4 c. | CCC-to-VEX Competition Template | Competition-template behavior |
| VEX Blocks student | G1/V1 → C. C1 d, C2 c, C3 a and c, C4 b. | Translate a Routine to C++ and Extract Functions | Code reading |
| Returning programmer who writes driver control and has never tuned PID | G2/V3 → D. D1 b, D2 a, D3 c, D4 b, D5 d. | PID Tuning Lab | Debugging/tuning |
| Mixed result with PID reasoning demonstrated | G2/V2 → D. D1 b, D2 a, D3 b, D4 b, D5 c. | Verify Competition Modes | Competition-template behavior |

In the mixed case, D5 demonstrates PID tuning reasoning and D3 flags a competition-setup gap. The robot-based PID lab checkpoint remains available as a separate demonstration. If the student completes and marks that checkpoint while competition setup still needs practice, **Verify Competition Modes** remains the recommendation. Marking **Verify Competition Modes** passed then advances the recommendation to **Driver and Mechanism Control**, the first shared lesson without a recorded pass. The quiz's original competition result remains visible, and the PID lab stays skipped for this session.
