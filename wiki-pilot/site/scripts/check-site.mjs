import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(__dirname, '..');
const distDir = path.join(siteDir, 'dist');
const srcDir = path.join(siteDir, 'src');

const errors = [];
const fail = (msg) => errors.push(msg);

function walk(dir, ext) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, ext));
    else if (!ext || entry.name.endsWith(ext)) out.push(full);
  }
  return out.sort();
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function getAttr(attrs, name) {
  const m = attrs.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[1] ?? m[2] ?? m[3] ?? '') : null;
}

// 1. Static HTML audit across dist/**/*.html
if (!fs.existsSync(distDir)) {
  console.error('dist/ does not exist. Run npm run build first.');
  process.exit(1);
}

const htmlFiles = walk(distDir, '.html');
if (htmlFiles.length === 0) fail('No HTML files found in dist/.');

const genericLinks = new Set(['here', 'click here', 'read more', 'more', 'link']);
const emojiRegex = /[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u;

for (const file of htmlFiles) {
  const rel = path.relative(distDir, file);
  const raw = fs.readFileSync(file, 'utf8');
  const html = raw
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<template\b[^>]*>[\s\S]*?<\/template>/gi, '');

  const htmlTag = html.match(/<html\b([^>]*)>/i);
  const lang = htmlTag ? getAttr(htmlTag[1], 'lang') : null;
  if (!lang || !lang.toLowerCase().startsWith('en')) {
    fail(`${rel}: missing or invalid <html lang> (${lang})`);
  }

  // Headings
  const headings = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({
    level: Number(m[1]),
    text: stripTags(m[2]),
  }));
  const h1Count = headings.filter((h) => h.level === 1).length;
  if (h1Count !== 1) fail(`${rel}: expected 1 <h1>, found ${h1Count}`);
  let prevLevel = 0;
  for (const h of headings) {
    if (prevLevel && h.level > prevLevel + 1) {
      fail(`${rel}: skipped heading level h${prevLevel} -> h${h.level} ("${h.text}")`);
    }
    prevLevel = h.level;
  }

  // Images
  for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
    const attrs = m[1];
    const alt = getAttr(attrs, 'alt');
    const src = getAttr(attrs, 'src');
    if (alt === null || alt.trim() === '') {
      fail(`${rel}: <img> missing alt text (src=${src})`);
    }
    if (src && src.startsWith('/') && !src.startsWith('//')) {
      const target = path.join(distDir, src.split(/[?#]/)[0].slice(1));
      if (!fs.existsSync(target)) fail(`${rel}: missing image asset ${src}`);
    }
  }

  // Links
  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = m[1];
    const href = getAttr(attrs, 'href');
    const aria = getAttr(attrs, 'aria-label');
    const inner = stripTags(m[2]);
    const hasImgAlt = /<img\b[^>]*alt="[^"]+"/i.test(m[2]);
    if (!inner && !aria && !hasImgAlt) {
      fail(`${rel}: empty link (href=${href})`);
    }
    if (inner && genericLinks.has(inner.toLowerCase())) {
      fail(`${rel}: generic link text "${inner}" (href=${href})`);
    }
    if (href && href.startsWith('/') && !href.startsWith('//')) {
      const cleanPath = href.split(/[?#]/)[0].slice(1);
      const exact = path.join(distDir, cleanPath);
      const indexFile = path.join(distDir, cleanPath, 'index.html');
      if (!fs.existsSync(exact) && !fs.existsSync(indexFile)) {
        fail(`${rel}: broken internal link ${href}`);
      }
    }
  }

  // Emoji check in <main>
  const mainMatch = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i);
  if (mainMatch && emojiRegex.test(stripTags(mainMatch[0]))) {
    fail(`${rel}: emoji found in <main>`);
  }
}

// 2. Quiz & catalog sync check
const catalog = JSON.parse(fs.readFileSync(path.join(srcDir, 'quiz/catalog.json'), 'utf8'));
const questions = JSON.parse(fs.readFileSync(path.join(srcDir, 'quiz/questions.json'), 'utf8'));
const allLessonSlugs = new Set([
  ...Object.values(catalog.paths).flat(),
  ...Object.keys(catalog.lessons),
  ...Object.values(questions.practice).flat(),
]);
for (const slug of allLessonSlugs) {
  const built = path.join(distDir, 'lessons', slug, 'index.html');
  if (!fs.existsSync(built)) {
    fail(`Quiz/catalog references missing lesson page: /lessons/${slug}/`);
  }
}

// 3. CSS guardrails (wiki.css + Astro component <style> blocks)
function stripBalancedBlock(css, headerRegex) {
  let out = css;
  while (true) {
    const m = headerRegex.exec(out);
    if (!m) break;
    const braceStart = out.indexOf('{', m.index);
    if (braceStart === -1) break;
    let depth = 0;
    let end = braceStart;
    for (; end < out.length; end++) {
      if (out[end] === '{') depth++;
      else if (out[end] === '}') {
        depth--;
        if (depth === 0) break;
      }
    }
    out = out.slice(0, m.index) + out.slice(end + 1);
  }
  return out;
}

const cssSources = [
  { name: 'src/styles/wiki.css', css: fs.readFileSync(path.join(srcDir, 'styles/wiki.css'), 'utf8') },
  ...walk(path.join(srcDir, 'components'), '.astro').flatMap((file) => {
    const txt = fs.readFileSync(file, 'utf8');
    return [...txt.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => ({
      name: path.relative(siteDir, file),
      css: m[1],
    }));
  }),
];

for (const { name, css } of cssSources) {
  if (/gradient\(/i.test(css)) fail(`${name}: CSS gradient() is disallowed`);
  if (/outline\s*:\s*(none|0)\b/i.test(css)) fail(`${name}: outline: none/0 is disallowed`);

  let stripped = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\([^)]*\)/gi, '');
  stripped = stripBalancedBlock(stripped, /:root\b[^{]*\{/);
  stripped = stripBalancedBlock(stripped, /@media\s+print\b[^{]*\{/);
  stripped = stripBalancedBlock(stripped, /\.sl-markdown-content\s+img\[src[\^*]='\/figures\/'\][^{]*\{/);

  const hexMatches = stripped.match(/#[0-9a-fA-F]{3,8}\b/g);
  if (hexMatches) {
    fail(`${name}: raw hex color(s) outside :root/@media print: ${[...new Set(hexMatches)].join(', ')}`);
  }
}

// 4. Optional live browser check (--browser)
async function runBrowserChecks() {
  const base = 'http://127.0.0.1:4321';
  const chromePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (!fs.existsSync(chromePath)) {
    fail('--browser requested, but Google Chrome was not found at ' + chromePath);
    return;
  }
  try {
    const res = await fetch(base + '/');
    if (!res.ok) throw new Error('HTTP ' + res.status);
  } catch (e) {
    fail('--browser requested, but preview server is not reachable at ' + base + ' (' + e.message + ')');
    return;
  }

  const profileDir = fs.mkdtempSync('/tmp/vex_check_chrome_');
  const chrome = spawn(
    chromePath,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--remote-debugging-port=9229',
      '--remote-debugging-address=127.0.0.1',
      `--user-data-dir=${profileDir}`,
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  try {
    for (let i = 0; i < 40; i++) {
      try {
        const r = await fetch('http://127.0.0.1:9229/json/version');
        if (r.ok) break;
      } catch {}
      await new Promise((r) => setTimeout(r, 200));
    }

    const targets = await (await fetch('http://127.0.0.1:9229/json/list')).json();
    const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
    await new Promise((res, rej) => {
      ws.onopen = res;
      ws.onerror = rej;
    });

    let cid = 0;
    const pending = new Map();
    const requests = [];
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === 'Network.requestWillBeSent') requests.push(msg.params.request.url);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    };
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const id = ++cid;
        pending.set(id, { resolve, reject });
        ws.send(JSON.stringify({ id, method, params }));
      });
    const evalJS = async (expression) => {
      const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.text);
      return r.result?.value;
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');

    const goto = async (route, width = 1440, height = 900, theme = 'light') => {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width <= 480 });
      await send('Page.navigate', { url: base + route });
      await new Promise((r) => setTimeout(r, 350));
      await evalJS(`document.documentElement.dataset.theme = ${JSON.stringify(theme)}; true;`);
      await new Promise((r) => setTimeout(r, 100));
    };

    const routes = ['/', '/lessons/pid-tuning-lab/', '/start-here/placement-quiz/', '/lessons/'];
    for (const route of routes) {
      for (const theme of ['dark', 'light']) {
        await goto(route, 1440, 900, theme);
        const r = await evalJS(`(async () => {
          await document.fonts.ready;
          function parseColor(str) {
            if (!str || str === 'transparent') return [0,0,0,0];
            const m = str.match(/rgba?\\((\\d+\\.?\\d*),\\s*(\\d+\\.?\\d*),\\s*(\\d+\\.?\\d*)(?:,\\s*(\\d+\\.?\\d*))?\\)/);
            return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null;
          }
          function blend(fg, bg) {
            const a = fg[3];
            return [fg[0]*a + bg[0]*(1-a), fg[1]*a + bg[1]*(1-a), fg[2]*a + bg[2]*(1-a), 1];
          }
          function lum([r,g,b]) {
            const s = [r,g,b].map(v => { v /= 255; return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
            return 0.2126*s[0] + 0.7152*s[1] + 0.0722*s[2];
          }
          function ratio(c1, c2) {
            const l1 = lum(c1), l2 = lum(c2);
            return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05);
          }
          function getBg(el) {
            const chain = [];
            let cur = el;
            while (cur && cur.nodeType === 1) {
              const bg = parseColor(getComputedStyle(cur).backgroundColor);
              if (bg && bg[3] > 0) chain.push(bg);
              cur = cur.parentElement;
            }
            let acc = [255,255,255,1];
            for (let i = chain.length - 1; i >= 0; i--) acc = blend(chain[i], acc);
            return acc;
          }
          function isVis(el) {
            const rect = el.getBoundingClientRect();
            const cs = getComputedStyle(el);
            return rect.width > 0 && rect.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0;
          }
          const textFailures = [];
          for (const el of document.querySelectorAll('*')) {
            if (!isVis(el)) continue;
            if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
            const cs = getComputedStyle(el);
            const fg = parseColor(cs.color);
            const bg = getBg(el);
            if (!fg || !bg) continue;
            const cr = ratio(blend(fg, bg), bg);
            const fs = parseFloat(cs.fontSize);
            const fw = parseInt(cs.fontWeight, 10) || 400;
            const min = (fs >= 24 || (fs >= 18.66 && fw >= 700)) ? 3.0 : 4.5;
            if (cr < min) textFailures.push(el.tagName + ':' + cr.toFixed(2));
          }
          const borderFails = [];
          for (const sel of ['.wiki-button', '.wiki-lesson-summary', '.wiki-library-filters select', '.placement fieldset', '.placement select']) {
            const el = document.querySelector(sel);
            if (!el || !isVis(el)) continue;
            const b = parseColor(getComputedStyle(el).borderTopColor);
            const bg = el.parentElement ? getBg(el.parentElement) : getBg(el);
            if (b && ratio(blend(b, bg), bg) < 3.0) borderFails.push(sel);
          }
          return {
            overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
            textFailures,
            borderFails,
            hasPlex: [...document.fonts].some(f => f.family.includes('IBM Plex Sans') && f.status === 'loaded')
          };
        })()`);
        if (r.overflowX > 0) fail(`${route} (${theme} 1440px): horizontal overflow ${r.overflowX}px`);
        if (r.textFailures.length) fail(`${route} (${theme}): text contrast failures ${r.textFailures.slice(0, 5).join(', ')}`);
        if (r.borderFails.length) fail(`${route} (${theme}): border contrast < 3:1 on ${r.borderFails.join(', ')}`);
        if (!r.hasPlex) fail(`${route} (${theme}): IBM Plex Sans font not loaded`);
      }

      // 320px + 200% text resize
      await goto(route, 320, 640, 'light');
      const ox320 = await evalJS('document.documentElement.scrollWidth - document.documentElement.clientWidth');
      if (ox320 > 0) fail(`${route} (320px): horizontal overflow ${ox320}px`);

      await goto(route, 1280, 900, 'light');
      const zoom = await evalJS(`(() => {
        document.documentElement.style.fontSize = '200%';
        const h = document.querySelector('header');
        return {
          ox: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          hh: h ? h.getBoundingClientRect().height : 0,
          sp: parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
        };
      })()`);
      if (zoom.ox > 0) fail(`${route} (200% zoom): horizontal overflow ${zoom.ox}px`);
      if (zoom.sp <= zoom.hh) fail(`${route} (200% zoom): scroll-padding-top (${zoom.sp}) <= header height (${zoom.hh})`);
    }

    // Quiz routes A, B, C, D check
    for (const [rt, q1, q2] of [['A', 'G0', 'V0'], ['B', 'G2', 'V0'], ['C', 'G1', 'V1'], ['D', 'G2', 'V3']]) {
      await goto('/start-here/placement-quiz/', 1440, 900, 'light');
      const ok = await evalJS(`(async () => {
        const f = document.querySelector('[data-quiz-form]');
        const a = f.querySelector('input[name="Q1"][value="${q1}"]');
        const b = f.querySelector('input[name="Q2"][value="${q2}"]');
        a.checked = true; a.dispatchEvent(new Event('change', { bubbles: true }));
        b.checked = true; b.dispatchEvent(new Event('change', { bubbles: true }));
        for (const fs of f.querySelectorAll('[data-question-list] fieldset')) {
          const inp = fs.querySelector('input');
          inp.checked = true; inp.dispatchEvent(new Event('change', { bubbles: true }));
        }
        f.requestSubmit();
        await new Promise(r => setTimeout(r, 40));
        const resVis = !document.querySelector('[data-results]').hidden;
        const focusOk = document.activeElement?.id === 'placement-results';
        document.querySelector('[data-quiz-reset]').click();
        return resVis && focusOk && document.querySelector('[data-results]').hidden;
      })()`);
      if (!ok) fail(`Quiz route ${rt} interactive check failed`);
    }

    const external = requests.filter((u) => !u.startsWith(base) && !u.startsWith('data:'));
    if (external.length) fail(`External network requests detected: ${external.join(', ')}`);

    ws.close();
  } finally {
    await new Promise((res) => {
      chrome.once('exit', res);
      chrome.kill();
      setTimeout(res, 1500);
    });
    fs.rmSync(profileDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

if (process.argv.includes('--browser')) {
  await runBrowserChecks();
}

if (errors.length) {
  console.error(`CHECK FAILED (${errors.length} issue(s)):`);
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
} else {
  console.log(`CHECK PASSED (${htmlFiles.length} HTML files, ${allLessonSlugs.size} catalog slugs, ${cssSources.length} CSS sources${process.argv.includes('--browser') ? ', browser audit' : ''}).`);
}
