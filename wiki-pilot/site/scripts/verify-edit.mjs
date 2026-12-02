#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(siteDir, '..', '..');
const docsDir = path.join(siteDir, 'src', 'content', 'docs');
const promptFile = path.join(repoRoot, 'VEX_Programming_Wiki_Prompt.md');
const EXPECTED_PROMPT_SHA256 = 'b4a53fcdaf78ef61af26eaa4c47e590d5ebc4cb87116c796b3fe204d667c6a6d';

const args = new Set(process.argv.slice(2));
if (args.has('-h') || args.has('--help')) {
  console.log(`Usage: node scripts/verify-edit.mjs [options]

Options:
  --skip-build         Run doc/sync lint checks only (no Astro build)
  --browser            Run doc/sync lint + build + live headless browser audit
  --allow-prompt-edit  Skip VEX_Programming_Wiki_Prompt.md SHA-256 check
  -h, --help           Show this help message
`);
  process.exit(0);
}

const skipBuild = args.has('--skip-build');
const runBrowser = args.has('--browser');
const allowPromptEdit = args.has('--allow-prompt-edit');

function walkDocs(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkDocs(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out.sort();
}

function stripFencedCodeBlocks(text) {
  return text.replace(/```[\s\S]*?```/g, '').replace(/~~~[\s\S]*?~~~/g, '');
}

function stripInlineCode(text) {
  return text.replace(/`[^`\n]+`/g, '');
}

function checkInternalHref(href, rel, failures) {
  if (!href || !href.startsWith('/') || href.startsWith('//')) return;
  const clean = href.split('#')[0].split('?')[0];
  if (clean === '/' || clean === '') return;
  if (!clean.endsWith('/') && !/\.[a-z0-9]{2,6}$/i.test(clean)) {
    failures.push(`${rel}: internal link "${href}" must end with "/" (trailingSlash: 'always').`);
  }
}

function runDocAndSyncLint() {
  const failures = [];

  // 1. Prompt integrity check
  if (!allowPromptEdit) {
    if (!fs.existsSync(promptFile)) {
      failures.push('VEX_Programming_Wiki_Prompt.md is missing.');
    } else {
      const hash = crypto.createHash('sha256').update(fs.readFileSync(promptFile)).digest('hex');
      if (hash !== EXPECTED_PROMPT_SHA256) {
        failures.push(
          `VEX_Programming_Wiki_Prompt.md was modified (expected SHA-256 ${EXPECTED_PROMPT_SHA256}, got ${hash}). Revert it or pass --allow-prompt-edit if explicitly instructed.`
        );
      }
    }
  }

  const catalog = JSON.parse(fs.readFileSync(path.join(siteDir, 'src', 'quiz', 'catalog.json'), 'utf8'));
  const astroConfig = fs.readFileSync(path.join(siteDir, 'astro.config.mjs'), 'utf8');
  const benchLinks = fs.readFileSync(path.join(siteDir, 'src', 'components', 'BenchLinks.astro'), 'utf8');

  const docFiles = walkDocs(docsDir);
  for (const file of docFiles) {
    const rel = path.relative(docsDir, file);
    const raw = fs.readFileSync(file, 'utf8');
    const noFences = stripFencedCodeBlocks(raw);

    // 2a. Literal backticks inside <summary>...</summary>
    for (const m of noFences.matchAll(/<summary\b[^>]*>([\s\S]*?)<\/summary>/gi)) {
      if (m[1].includes('`')) {
        failures.push(`${rel}: literal backtick in <summary> ("${m[1].trim().slice(0, 60)}"); use <code>...</code> instead.`);
      }
    }

    // 2b. Unbalanced <details> / </details>
    const openDetails = (noFences.match(/<details\b/gi) || []).length;
    const closeDetails = (noFences.match(/<\/details>/gi) || []).length;
    if (openDetails !== closeDetails) {
      failures.push(`${rel}: unbalanced <details> tags (${openDetails} open vs ${closeDetails} close).`);
    }

    // 2c & 2d. Inline style= and internal trailing slashes (outside inline code spans)
    const prose = stripInlineCode(noFences);
    if (/\bstyle\s*=\s*(?:"|'|`|\{\{)/i.test(prose)) {
      failures.push(`${rel}: inline style= attribute found in doc content; use CSS classes from src/styles/wiki.css.`);
    }

    // Markdown links: [text](/path...)
    for (const m of prose.matchAll(/!?\[[^\]]*\]\(\s*([^)\s]+)(?:\s+["'][^"']*["'])?\s*\)/g)) {
      checkInternalHref(m[1], rel, failures);
    }
    // HTML <a href="/...">
    for (const m of prose.matchAll(/<a\b[^>]*\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
      checkInternalHref(m[1] ?? m[2] ?? '', rel, failures);
    }

    // 3. Bidirectional lesson sync
    if (rel.startsWith('lessons/') && rel !== 'lessons/index.mdx') {
      const slug = path.basename(rel).replace(/\.(md|mdx)$/, '');
      if (!/^##\s+Completion check\b/m.test(noFences)) {
        failures.push(`${rel}: missing "## Completion check" heading (required by WikiPageTitle.astro).`);
      }
      if (!/^##\s+Robot-free option\b/m.test(noFences)) {
        failures.push(`${rel}: missing "## Robot-free option" heading (required by WikiPageTitle.astro).`);
      }
      if (!Object.prototype.hasOwnProperty.call(catalog.lessons, slug)) {
        failures.push(`${rel}: slug "${slug}" missing from src/quiz/catalog.json under "lessons".`);
      }
      if (!new RegExp(`['"]lessons/${slug}['"]`).test(astroConfig)) {
        failures.push(`${rel}: 'lessons/${slug}' missing from sidebar in astro.config.mjs.`);
      }
    }

    // 4. Troubleshooting sync
    if (rel.startsWith('troubleshooting/') && rel !== 'troubleshooting/index.mdx') {
      const slug = path.basename(rel).replace(/\.(md|mdx)$/, '');
      if (!new RegExp(`['"]troubleshooting/${slug}['"]`).test(astroConfig)) {
        failures.push(`${rel}: 'troubleshooting/${slug}' missing from sidebar in astro.config.mjs.`);
      }
      if (!new RegExp(`['"]${slug}['"]`).test(benchLinks)) {
        failures.push(`${rel}: '${slug}' missing from symptoms array in src/components/BenchLinks.astro.`);
      }
    }
  }

  return { failures, docCount: docFiles.length };
}

function runCommand(cmd, cmdArgs) {
  const res = spawnSync(cmd, cmdArgs, {
    cwd: siteDir,
    stdio: 'inherit',
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
  });
  return res.status ?? 1;
}

async function isPreviewReachable(url) {
  try {
    const res = await fetch(url);
    return res.ok;
  } catch {
    return false;
  }
}

async function waitForPreview(url, timeoutMs = 15000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await isPreviewReachable(url)) return true;
    await new Promise((r) => setTimeout(r, 250));
  }
  return false;
}

async function main() {
  const { failures, docCount } = runDocAndSyncLint();
  if (failures.length) {
    console.error(`[FAIL] Doc/sync lint found ${failures.length} issue(s):`);
    for (const msg of failures) console.error(`[FAIL] ${msg}`);
    process.exit(1);
  }

  if (skipBuild && !runBrowser) {
    console.log(`VERIFY PASSED (doc/sync lint across ${docCount} docs).`);
    return;
  }

  if (runCommand('npm', ['run', 'build']) !== 0) {
    console.error('[FAIL] npm run build failed.');
    process.exit(1);
  }

  if (!runBrowser) {
    if (runCommand('node', ['scripts/check-site.mjs']) !== 0) {
      console.error('[FAIL] check-site.mjs failed.');
      process.exit(1);
    }
    console.log(`VERIFY PASSED (doc/sync lint across ${docCount} docs + build + static site check).`);
    return;
  }

  const previewUrl = 'http://127.0.0.1:4321/';
  const alreadyRunning = await isPreviewReachable(previewUrl);
  let spawnedPreview = null;

  try {
    if (!alreadyRunning) {
      spawnedPreview = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', '4321'], {
        cwd: siteDir,
        stdio: 'ignore',
        env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
      });
      const ready = await waitForPreview(previewUrl, 15000);
      if (!ready) {
        console.error(`[FAIL] Timed out waiting for temporary astro preview server at ${previewUrl}`);
        process.exit(1);
      }
    }

    if (runCommand('node', ['scripts/check-site.mjs', '--browser']) !== 0) {
      console.error('[FAIL] check-site.mjs --browser failed.');
      process.exit(1);
    }

    console.log(`VERIFY PASSED (doc/sync lint across ${docCount} docs + build + browser audit).`);
  } finally {
    if (spawnedPreview) {
      await new Promise((resolve) => {
        spawnedPreview.once('exit', resolve);
        spawnedPreview.kill();
        setTimeout(resolve, 1500);
      });
    }
  }
}

await main();
