#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(__dirname, '..');
const docsDir = path.join(siteDir, 'src', 'content', 'docs');

const HELP = `Usage:
  node scripts/scaffold-page.mjs <type> <slug> --title "..." --description "..." [options]

Types:
  lesson            -> src/content/docs/lessons/<slug>.md (or .mdx with --mdx)
  troubleshooting   -> src/content/docs/troubleshooting/<slug>.md
  reference         -> src/content/docs/toolchains/<slug>.md (or .mdx with --mdx)
  workflow          -> src/content/docs/team-workflow/<slug>.md

Required options:
  --title "..."           Page title (frontmatter)
  --description "..."     One-sentence page description (frontmatter)

Optional flags (lesson):
  --stage "..."           Stage label (default: "Elective")
  --minutes <number>      Estimated minutes (default: 35)
  --toolchain "..."       Toolchain string (default: "PROS 4 / LemLib v0.5.6")
  --hardware "..."        Robot access string (default: "Robot check · offline practice")

General flags:
  --mdx                   Create an .mdx file (for lesson or reference using Starlight Tabs)
  --dry-run               Print target path, contents, and checklist without writing files
  -h, --help              Show this help message
`;

function parseArgs(argv) {
  const args = [];
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '-h' || token === '--help') {
      opts.help = true;
    } else if (token === '--dry-run') {
      opts['dry-run'] = true;
    } else if (token === '--mdx') {
      opts.mdx = true;
    } else if (token.startsWith('--')) {
      const eq = token.indexOf('=');
      if (eq !== -1) {
        opts[token.slice(2, eq)] = token.slice(eq + 1);
      } else {
        const next = argv[i + 1];
        if (!next || next.startsWith('--')) {
          throw new Error(`Missing value for flag ${token}`);
        }
        opts[token.slice(2)] = next;
        i += 1;
      }
    } else {
      args.push(token);
    }
  }
  return { args, opts };
}

function yamlStr(value) {
  if (/[:#[\]{}&*!|>'"%@`]/.test(value) || value.trim() !== value) {
    return JSON.stringify(value);
  }
  return value;
}

function buildLessonTemplate({ title, description, stage, minutes, toolchain, hardware, mdx }) {
  const tabImport = mdx
    ? `\nimport { Tabs, TabItem } from '@astrojs/starlight/components';\n`
    : '';
  return `---
title: ${yamlStr(title)}
description: ${yamlStr(description)}
lesson:
  stage: ${yamlStr(stage)}
  minutes: ${minutes}
  toolchain: ${yamlStr(toolchain)}
  hardware: ${yamlStr(hardware)}
---
${tabImport}
**Hardware** — V5 Brain, Controller, and verified subsystem configuration (document exact ports, motor cartridges, gear ratios, and sensor units).

## Goal

State the single concrete skill or check the student will demonstrate.

## Prerequisites

Complete the prerequisite lesson or demonstrate the baseline check safely at the bench.

## Safety and setup

- Start **disabled** and place the robot on blocks or in a clear test lane with a partner ready to disable.
- Keep outputs capped (\`20%–35%\` or equivalent safe speed) and include an explicit safety timeout.
- Confirm sensor sign and port numbers before running under power.

## Worked example

### Transferable concept

Explain the core mechanism or algorithm and show expected values in a small table before looking at framework syntax.

### Toolchain-specific example

\`\`\`cpp title="${toolchain} · practice example (illustrative, verify on bench)"
// Replace with minimal, safe code for ${toolchain}.
// Label untested snippets clearly as illustrative.
\`\`\`

## Practice task

### Graded drills

| Level | Drill | Pass criteria |
|---|---|---|
| Warmup | Run the minimal baseline on blocks or in a short lane. | Output sign and units match expectation. |
| Match | Add a timeout, tolerance band, and bench log check. | Completes cleanly within tolerance with no runaway motion. |
| Challenge | Combine with a second check or recovery branch. | Recovers safely when a sensor or target check fails. |

<details>
<summary>Check your work: <code>expected_output</code> sign and timeout behavior</summary>

1. Verify that moving toward the target decreases signed error toward \`0\`.
2. Verify that blocking the mechanism triggers the timeout and stops motor output at \`0\`.

</details>

<details>
<summary>Common mistake: inverted sign or missing timeout</summary>

- **Symptom:** The mechanism drives away from the target or never exits.
- **Fix:** Check motor reversal and sensor direction while disabled before tuning any constants.

</details>

## Completion check

1. Observable criterion 1 (include exact measurement or log check).
2. Observable criterion 2 (safe stop on target or timeout).

- **Retry hint:** If the move fails, capture \`time_ms,target,actual,error,command\` and fix sign/units before changing gains.
- **Next step:** Record your bench values and continue to the next stage in the [Lesson Library](/lessons/).

## Robot-free option

Provide a concrete paper/trace/code-reading exercise students can complete without hardware, and note what still requires a bench check later.

## Sources and version notes

- Toolchain baseline: ${toolchain} (note exact tested version or mark bench verification pending).
`;
}

function buildTroubleshootingTemplate({ title, description }) {
  return `---
title: ${yamlStr(title)}
description: ${yamlStr(description)}
---

## 30-second check

State one safe, fast inspection students can run in under 30 seconds before changing code or wiring.

## Likely root causes

| Observation | Likely root cause | First fix |
|---|---|---|
| Symptom A | Cause A | Targeted check or fix A |
| Symptom B | Cause B | Targeted check or fix B |

## Step-by-step fix

1. **Check hardware and configuration while disabled:** inspect cables, Smart Ports, and reversal flags.
2. **Isolate one variable:** test a minimal example from a repeatable mark.
3. **Verify recovery:** confirm the symptom is gone across two consecutive runs.

See the [Bench Troubleshooting index](/troubleshooting/) or [Coding Good Practices](/start-here/coding-good-practices/).
`;
}

function buildReferenceTemplate({ title, description, mdx }) {
  const tabImport = mdx
    ? `\nimport { Tabs, TabItem } from '@astrojs/starlight/components';\n`
    : '';
  return `---
title: ${yamlStr(title)}
description: ${yamlStr(description)}
---
${tabImport}
**Reference baseline** — Document the exact version, scope, and assumptions covered on this page.

## Core configuration

Summarize the key setup pattern and link related lessons.

## Common APIs and patterns

| Pattern | When to use | Gotcha |
|---|---|---|
| Baseline pattern | Standard competition setup | Check port/sign and blocking vs non-blocking flags |

## Verification checklist

- Confirm tested API version against the school's installed toolchain before competition day.
`;
}

function buildWorkflowTemplate({ title, description }) {
  return `---
title: ${yamlStr(title)}
description: ${yamlStr(description)}
---

Summarize why this team process prevents mistakes at practice or competitions.

## Step-by-step checklist

1. **Before running:** verify slot, configuration, and safety stop.
2. **During testing:** change one variable at a time and record the result.
3. **After confirming:** save a dated backup or commit before match play.

## Common failure modes

| Failure | Early warning sign | Fix |
|---|---|---|
| Unverified change before matches | Different behavior than baseline | Revert to last verified build and test one change |
`;
}

function buildChecklist(type, slug, { title }) {
  if (type === 'lesson') {
    return [
      `1. src/quiz/catalog.json -> add under "lessons":`,
      `   "${slug}": { "title": ${JSON.stringify(title)}, "prerequisites": "State prerequisite." }`,
      `   (If part of paths A/B/C/D/shared, also add "${slug}" under "paths".)`,
      `2. astro.config.mjs -> add 'lessons/${slug}' to the target sidebar group.`,
      `3. If elective: add '${slug}' to recommendedSlugs or stretchSlugs in src/components/LessonLibrary.astro and add a table row in src/content/docs/curriculum/electives.md.`,
      `4. Verify: cd wiki-pilot/site && npm run verify:browser`,
    ].join('\n');
  }
  if (type === 'troubleshooting') {
    return [
      `1. src/components/BenchLinks.astro -> add [${JSON.stringify(title)}, ${JSON.stringify(slug)}] to symptoms.`,
      `2. astro.config.mjs -> add 'troubleshooting/${slug}' under the Troubleshoot sidebar group.`,
      `3. Verify: cd wiki-pilot/site && npm run verify`,
    ].join('\n');
  }
  if (type === 'reference') {
    return [
      `1. astro.config.mjs -> add 'toolchains/${slug}' under the Reference sidebar group.`,
      `2. Verify: cd wiki-pilot/site && npm run verify`,
    ].join('\n');
  }
  return [
    `1. astro.config.mjs -> add 'team-workflow/${slug}' under the Team Workflow sidebar group.`,
    `2. Verify: cd wiki-pilot/site && npm run verify`,
  ].join('\n');
}

function main() {
  let parsed;
  try {
    parsed = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}\n`);
    console.error(HELP);
    process.exit(1);
  }

  const { args, opts } = parsed;
  if (opts.help || args.length === 0) {
    console.log(HELP);
    process.exit(0);
  }

  const [type, slug] = args;
  const validTypes = new Set(['lesson', 'troubleshooting', 'reference', 'workflow']);
  if (!validTypes.has(type)) {
    console.error(`Invalid type "${type}". Expected one of: lesson, troubleshooting, reference, workflow.`);
    process.exit(1);
  }
  if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    console.error(`Invalid or missing slug "${slug ?? ''}". Use lowercase kebab-case matching /^[a-z0-9]+(?:-[a-z0-9]+)*$/.`);
    process.exit(1);
  }
  if (!opts.title || !opts.description) {
    console.error('Both --title "..." and --description "..." are required.');
    process.exit(1);
  }
  if (opts.mdx && type !== 'lesson' && type !== 'reference') {
    console.error(`--mdx is only supported for "lesson" and "reference" (got "${type}").`);
    process.exit(1);
  }

  const minutes = opts.minutes ? Number(opts.minutes) : 35;
  if (!Number.isFinite(minutes) || minutes <= 0) {
    console.error(`--minutes must be a positive number (got "${opts.minutes}").`);
    process.exit(1);
  }

  const folderMap = {
    lesson: 'lessons',
    troubleshooting: 'troubleshooting',
    reference: 'toolchains',
    workflow: 'team-workflow',
  };
  const ext = opts.mdx ? '.mdx' : '.md';
  const targetPath = path.join(docsDir, folderMap[type], `${slug}${ext}`);
  const relTarget = path.relative(siteDir, targetPath);

  if (fs.existsSync(targetPath)) {
    console.error(`Refusing to overwrite existing file: ${relTarget}`);
    process.exit(1);
  }

  const fields = {
    title: opts.title,
    description: opts.description,
    stage: opts.stage || 'Elective',
    minutes,
    toolchain: opts.toolchain || 'PROS 4 / LemLib v0.5.6',
    hardware: opts.hardware || 'Robot check · offline practice',
    mdx: Boolean(opts.mdx),
  };

  let content = '';
  if (type === 'lesson') content = buildLessonTemplate(fields);
  else if (type === 'troubleshooting') content = buildTroubleshootingTemplate(fields);
  else if (type === 'reference') content = buildReferenceTemplate(fields);
  else content = buildWorkflowTemplate(fields);

  const checklist = buildChecklist(type, slug, fields);

  if (opts['dry-run']) {
    console.log(`[DRY RUN] Target: ${relTarget}`);
    console.log('--- BEGIN FILE PREVIEW ---');
    console.log(content.trimEnd());
    console.log('--- END FILE PREVIEW ---\n');
    console.log('Required coupled-file checklist:');
    console.log(checklist);
    return;
  }

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, content, 'utf8');
  console.log(`Created ${relTarget}\n`);
  console.log('Required coupled-file checklist:');
  console.log(checklist);
}

main();
