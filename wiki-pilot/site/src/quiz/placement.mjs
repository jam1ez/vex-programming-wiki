export const skills = [
  'Code reading', 'VEX hardware setup', 'Competition-template behavior',
  'Autonomous control', 'Debugging/tuning',
];

export function chooseRoute(coding, vex) {
  if (!coding || !vex) return null;
  if (vex === 'V2' || vex === 'V3') return 'D';
  if (vex === 'V1') return 'C';
  return coding === 'G2' ? 'B' : 'A';
}

// Each skill is graded by a [question, correct, incorrect] check (or a list of
// checks): the correct option must be chosen and its paired distractor absent.
export function scoreSkills(bank, route, answers) {
  return bank.grading[route].map((entry, index) => {
    const checks = typeof entry[0] === 'string' ? [entry] : entry;
    return {
      name: skills[index],
      passed: checks.every(([question, correct, incorrect]) =>
        Boolean(answers[question]?.has(correct)) && !answers[question]?.has(incorrect)),
      practice: bank.practice[route][index],
    };
  });
}

export function recommendLesson(route, scores, passed, paths) {
  const [code, hardware, competition, autonomous, tuning] = scores.map((score) => score.passed);
  const priorities = {
    A: [(!code || !hardware) && 'first-blocks-program', 'sequence-blocks-actions'],
    B: [
      !hardware && 'vex-toolchain-and-deploy',
      !hardware && 'configure-vex-hardware',
      !code && 'controller-and-sensor-inputs',
      'ccc-to-vex-template',
    ],
    C: [!hardware && 'configure-vex-hardware', 'blocks-to-cpp-translation'],
    D: [
      !hardware && 'diagnose-robot-configuration',
      !code && 'read-and-modify-team-project',
      !competition && 'verify-competition-modes',
      !autonomous && 'first-match-autonomous',
      !tuning && 'pid-tuning-lab',
    ],
  };

  const ordered = new Set([
    ...priorities[route].filter(Boolean),
    ...(route === 'D' ? [] : paths[route]),
    ...paths.shared,
  ]);
  const id = [...ordered].find((lesson) => !passed.has(lesson));
  return { id: id ?? 'team-code-handoff', refresher: !id };
}
