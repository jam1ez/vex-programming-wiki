import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { requiredSidebar, electiveSidebar } from './src/quiz/tracks.mjs';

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
    pagination: false,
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
        { label: 'How Progress Works', slug: 'start-here/how-to-use-checkpoints' },
        'start-here/glossary',
      ] },
      { label: 'Foundations', collapsed: true, items: [
        'curriculum/entry-paths',
        { label: 'Learning Roadmap', slug: 'curriculum/shared-stages' },
        { label: 'Lesson Library', link: '/lessons/' },
        ...requiredSidebar,
      ] },
      { label: 'Advanced', collapsed: true, items: [
        { label: 'Track Overview', slug: 'curriculum/electives' },
        ...electiveSidebar,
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
