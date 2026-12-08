import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const rawBase = (process.env.SITE_BASE || '/').replace(/\/+$/, '');
const siteBase = rawBase ? (rawBase.startsWith('/') ? rawBase : `/${rawBase}`) : '/';

function prefixBaseLinks(base) {
  return {
    name: 'prefix-base-links',
    hooks: {
      'astro:build:done': ({ dir }) => {
        if (!base || base === '/') return;
        const root = fileURLToPath(dir);
        const walk = (d) => {
          const out = [];
          for (const e of fs.readdirSync(d, { withFileTypes: true })) {
            const p = path.join(d, e.name);
            if (e.isDirectory()) out.push(...walk(p));
            else if (e.name.endsWith('.html')) out.push(p);
          }
          return out;
        };
        const hrefRe = /href="\/((?:lessons|start-here|curriculum|toolchains|troubleshooting|team-workflow|figures)(?:\/[^"]*)?)?"/g;
        const srcRe = /src="\/(figures\/[^"]*)"/g;
        for (const file of walk(root)) {
          const orig = fs.readFileSync(file, 'utf8');
          const next = orig
            .replace(hrefRe, (_, rest = '') => `href="${base}/${rest}"`)
            .replace(srcRe, (_, rest) => `src="${base}/${rest}"`);
          if (next !== orig) fs.writeFileSync(file, next);
        }
      },
    },
  };
}

export default defineConfig({
  site: 'https://jam1ez.github.io',
  base: siteBase,
  server: { host: '127.0.0.1' },
  trailingSlash: 'always',
  integrations: [starlight({
    title: 'VEX Programming Wiki',
    description: 'A VEX V5 learning path from your first program to competition-ready code.',
    components: {
      Header: './src/components/WikiHeader.astro',
      Search: './src/components/WikiSearch.astro',
      Sidebar: './src/components/WikiSidebar.astro',
      Hero: './src/components/WikiHero.astro',
      PageTitle: './src/components/WikiPageTitle.astro',
      Footer: './src/components/WikiFooter.astro',
    },
    customCss: [
      '@fontsource/ibm-plex-sans/400.css',
      '@fontsource/ibm-plex-sans/500.css',
      '@fontsource/ibm-plex-sans/600.css',
      '@fontsource/ibm-plex-sans/700.css',
      '@fontsource/ibm-plex-mono/400.css',
      '@fontsource/ibm-plex-mono/600.css',
      './src/styles/wiki.css',
    ],
    sidebar: [
      { label: 'Start Here', collapsed: true, items: [
        { label: 'Home', link: '/' },
        'start-here/placement-quiz',
        'start-here/setup-and-toolchains',
        'start-here/how-to-use-checkpoints',
        'start-here/glossary',
      ] },
      { label: 'Foundations', collapsed: true, items: [
        'curriculum/entry-paths',
        { label: 'Learning Roadmap', slug: 'curriculum/shared-stages' },
        { label: 'Lesson Library', link: '/lessons/' },
        { label: 'Path A · Blocks', collapsed: true, items: [
          'lessons/first-blocks-program',
          'lessons/sequence-blocks-actions',
          'lessons/blocks-loops-and-sensors',
          'lessons/blocks-to-cpp-translation',
        ] },
        { label: 'Path B · Coding / CCC', collapsed: true, items: [
          'lessons/vex-toolchain-and-deploy',
          'lessons/configure-vex-hardware',
          'lessons/controller-and-sensor-inputs',
          'lessons/ccc-to-vex-template',
        ] },
        { label: 'Path C · Blocks to C++', collapsed: true, items: [
          'lessons/blocks-to-cpp-translation',
          'lessons/cpp-types-loops-and-units',
          'lessons/cpp-devices-and-sensors',
          'lessons/port-controller-and-mechanisms',
          'lessons/cpp-functions-and-build-errors',
          'lessons/cpp-headers-and-parallel-tasks',
          'lessons/port-blocks-autonomous',
        ] },
        { label: 'Path D · C++ / PROS', collapsed: true, items: [
          'lessons/diagnose-robot-configuration',
          'lessons/hardware-telemetry-diagnostics',
          'lessons/vexcode-to-pros-migration',
          'lessons/read-and-modify-team-project',
          'lessons/cpp-classes-and-pointers-for-vex',
          'lessons/verify-competition-modes',
          'lessons/diagnose-motion-from-logs',
        ] },
        { label: 'Core Stages', collapsed: true, items: [
          'lessons/driver-and-mechanism-control',
          'lessons/first-match-autonomous',
          'lessons/sensor-feedback',
          'lessons/pid-tuning-lab',
          'lessons/match-ready-routine',
          'lessons/team-code-handoff',
        ] },
      ] },
      { label: 'Advanced', collapsed: true, items: [
        { label: 'Track Overview', slug: 'curriculum/electives' },
        { label: 'LemLib & PROS', collapsed: false, items: [
          'lessons/lemlib-install-and-first-move',
          'lessons/lemlib-pid-tuning',
          'lessons/pros-motion-workshop',
          'lessons/lemlib-project-conventions',
          'lessons/lemlib-drivecode-conventions',
          'lessons/lemlib-auton-patterns',
        ] },
        { label: 'EZ-Template & PROS', collapsed: false, items: [
          'lessons/ez-template-install-and-first-move',
          'lessons/ez-template-pid-tuning',
          'lessons/ez-template-project-conventions',
          'lessons/ez-template-drivecode-conventions',
          'lessons/ez-template-auton-patterns',
          'lessons/ez-template-odometry-and-pure-pursuit',
        ] },
        { label: 'Pathing & Localization', collapsed: false, items: [
          'lessons/tracking-wheel-calibration',
          'lessons/odometry-and-path-following',
          'lessons/motion-chaining-and-boomerang',
          'lessons/pure-pursuit-and-path-generation',
          'lessons/distance-wall-resets-and-mcl',
        ] },
        { label: 'Subsystems & Match', collapsed: false, items: [
          'lessons/lift-position-control',
          'lessons/optical-sorting-and-intake',
          'lessons/clean-architecture-and-multitasking',
          'lessons/brain-screen-selector-and-telemetry',
          'lessons/full-auton-and-skills-architecture',
        ] },
      ] },
      { label: 'Troubleshoot', collapsed: true, items: [
        { label: 'All Bench Fixes', link: '/troubleshooting/' },
        { label: 'Hardware & Wiring', collapsed: false, items: [
          'troubleshooting/device-not-detected',
          'troubleshooting/one-side-backwards',
          'troubleshooting/motor-overheating',
          'troubleshooting/pneumatics-not-firing',
        ] },
        { label: 'Motion & Code', collapsed: false, items: [
          'troubleshooting/autonomous-does-not-start',
          'troubleshooting/build-and-upload-errors',
          'troubleshooting/heading-jumps',
          'troubleshooting/turn-overshoots',
          'troubleshooting/odometry-drift',
        ] },
      ] },
      { label: 'Reference', collapsed: true, items: [
        { label: 'Toolchains & Libraries', collapsed: false, items: [
          'toolchains/vexcode',
          'toolchains/pros',
          'toolchains/lemlib',
          'toolchains/ez-template',
        ] },
        { label: 'Concepts & Standards', collapsed: false, items: [
          'toolchains/vex-hardware-and-sensors',
          'toolchains/cpp-essentials-for-vex',
          'toolchains/control-theory-and-math',
          'toolchains/coding-standards-and-style',
          'start-here/coding-good-practices',
        ] },
      ] },
      { label: 'Team', collapsed: true, items: [
        'team-workflow/competition-day-checklist',
        'team-workflow/git-for-vex-teams',
        'team-workflow/testing-and-tuning-protocol',
        'team-workflow/match-day-handoff',
        'team-workflow/submit-a-lesson',
      ] },
    ],
  }), prefixBaseLinks(siteBase)],
});
