# Pilot and contribution plan

## Anonymous pilot

Invite six to ten students with representation from each entry path. Run the pilot once a local quiz preview exists, using shared school laptops or a facilitator's loopback preview station. Participation requires no account. Allow 40–60 minutes and rotate pairs through a robot station and offline exercises. One student operates the controls while the other observes and records test evidence for the exercise. Swap roles. A mentor supervises robot runs.

| Session step | What students do | What the facilitator checks |
|---|---|---|
| Placement · 5–8 min | Complete the quiz individually and open its recommended destination. | Is the question wording clear? Can students find the recommendation and explain one revisit skill? |
| Lesson trial · 25–40 min | Try a sample matched to their experience, or do its offline task while waiting. Compare the placement recommendation to the prerequisites and checkpoint. | Can they locate required hardware, make the requested change, and explain the completion criteria? |
| Debrief · 5 min | Optionally flag one unclear step or suggest one fix. | Tally common friction points for quiz wording, navigation, device setup, and checkpoint instructions. |

If the quiz points to a lesson still being written, follow its checkpoint page and choose one of the available samples with the facilitator. Invite at least one student to try the mode exercise and one to try the tuning worksheet, including if the robot is occupied.

The quiz retains only current-page state and clears on reload or close. The facilitator may make offline aggregate tallies and paraphrase anonymous comments. Keep feedback separate from quiz answers and checkpoint marks. Collect no names, email addresses, individual scores, response histories, or identifiers. Delete raw debrief notes after consolidating action items. Bench logs used for the exercise can record robot results without student identity. Project approval and participation decisions stay with the school team.

Use three debrief prompts: “Which instruction slowed you down?”, “What evidence would show you passed?”, and “Did the starting lesson match what you needed?” Fix unclear placement rules or unsafe setup instructions before expanding the pilot. Ask a second student to repeat the corrected step on a later local session.

## Reviewed contributions

1. Start from a known-good revision or dated copy. Use a local branch when Git is available, or supply a local patch and retain the baseline. Give the change a brief rationale, link the lesson ID, and use the [lesson template](lesson-template.md).
2. Record the VEX platform, language, exact editor/extension/SDK or kernel and library versions used, Brain firmware where relevant, and the starter baseline. Include a device table with Smart Ports, reversal, cartridges, gearing, wheel dimensions, sensor orientation, and units as applicable.
3. Document safety steps, stop/disable behavior, and the tested configuration. Attach a test record with the local build result, what ran offline or on the robot, trial conditions, expected and actual outcomes, and relevant logs. State any check still pending.
4. Ask a second student lead or mentor to review the diff, follow the lesson from its prerequisites, and check the links. For starter code, the reviewer or mentor repeats the relevant safe robot checks, including applicable mode transitions. Incorporate requested changes and record approval before treating the edit as the supported starter.
5. Keep a local known-good tag or dated archive and the robot configuration it needs. For a merged Git change, revert it in a reviewed follow-up. For a patch, restore the baseline copy. Rebuild the restored project and verify the required behavior before it returns to the practice robot. Keep the rollback instructions with the handoff.

### Minimum change record

| Field | What to include |
|---|---|
| Change | Lesson IDs, affected starter files, and reason |
| Versions | Toolchain, library pins, firmware, and baseline revision or dated copy |
| Robot configuration | Build name, port map, directions, gearing, sensors, and units |
| Safety | Support and clearance, enable/disable owner, and stop checks |
| Testing evidence | Steps, observed results, conditions and pending checks |
| Rollback | Known-good baseline, restore or revert steps, and smoke check |
| Review | Reviewer, date, and decision |
