// Checks the course exercises. Usage:
//   npm run verify -- 3.3              one section
//   npm run verify -- --upto 3.3       every section up to 3.3
//   npm run verify                     every section
//   add --runtime to also build, start and check the running app
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { spawn, spawnSync } from 'node:child_process';

const read = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : '');
const has = (f, re) => re.test(read(f));
const pkg = () => JSON.parse(read('package.json') || '{}');

// README notes: the "## <id> …" section exists, its _TODO_ placeholder is gone, and it has some real text.
function notes(id, minWords = 15) {
  const m = read('README.md').match(new RegExp(`^##+ ${id.replace('.', '\\.')}\\b[^\\n]*\\n([\\s\\S]*?)(?=^##+ |(?![\\s\\S]))`, 'm'));
  if (!m) return `README has no "## ${id}" section`;
  if (/_TODO_/.test(m[1])) return `README section ${id} still has the _TODO_ placeholder`;
  if (m[1].split(/\s+/).filter(Boolean).length < minWords) return `README section ${id} needs a few more sentences`;
  return true;
}
const check = (ok, msg) => (ok ? true : msg);

const SECTIONS = {
  '1.1': () => [check(existsSync('node_modules/next'), 'run npm install'), check(existsSync('app/page.tsx'), 'app/page.tsx is missing')],
  '1.2': () => [notes('1.2'), check(/2\.5/.test(read('README.md')) && /200\s*ms/.test(read('README.md')) && /0\.1\b/.test(read('README.md')), 'README 1.2 should state LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1')],
  '1.3': () => [notes('1.3')],
  '2.1': () => [notes('2.1')],
  '2.2': () => [check(has('scripts/psi.ps1', /param\s*\(/i) && has('scripts/psi.ps1', /\$Url/), 'scripts/psi.ps1 should take a -Url parameter')],
  '2.3': () => [notes('2.3', 5)],
  '2.4': () => [notes('2.4')],
  '3.1': () => [notes('3.1')],
  '3.2': () => [
    check(has('lib/data.ts', /['"]use cache['"]/) && has('lib/data.ts', /cacheLife\(/), "lib/data.ts should use 'use cache' and cacheLife()"),
    check(!has('lib/data.ts', /await connection\(\)/), 'lib/data.ts still calls connection() on every request'),
  ],
  '3.3': () => [
    check(!has('components/Hero.tsx', /use client|useEffect/), 'Hero.tsx should be a Server Component (no "use client" or useEffect)'),
    check(has('components/Hero.tsx', /fetchPriority=["{']*high/), 'the hero image needs fetchPriority="high"'),
    check(!has('components/Hero.tsx', /loading=["']lazy/), 'never lazy-load the hero'),
  ],
  '3.4': () => [
    check(has('components/Hero.tsx', /from ['"]next\/image['"]/), 'Hero.tsx should use next/image'),
    check(has('next.config.ts', /image\/avif/), 'next.config.ts should list image/avif in images.formats'),
  ],
  '3.5': () => [
    check(has('app/layout.tsx', /next\/font\/local/), 'app/layout.tsx should load the font with next/font/local'),
    check(!has('app/layout.tsx', /fonts\.googleapis/), 'the Google Fonts stylesheet is still in app/layout.tsx'),
    check(!has('app/layout.tsx', /<script src=["']\/analytics\.js/), '/analytics.js is still a parser-blocking <script>'),
    check(existsSync('app/fonts') && readdirSync('app/fonts').some((f) => f.endsWith('.woff2')), 'app/fonts has no .woff2 files'),
  ],
  '4.1': () => [notes('4.1')],
  '4.2': () => [
    check(!has('components/Promo.tsx', /use client|setTimeout/), 'Promo.tsx should be a Server Component rendered in the initial HTML'),
    check(/<Image[^>]*className=["']thumb["'][^>]*width=/s.test(read('app/page.tsx')) || /<Image[^>]*width=[^>]*className=["']thumb/s.test(read('app/page.tsx')), 'the thumbnail should be a next/image with width and height'),
  ],
  '4.3': () => [
    check(!has('app/globals.css', /@keyframes promo-in[^}]*margin-top/), 'the promo-in animation still animates margin-top'),
    check(has('app/globals.css', /@keyframes promo-in[^}]*transform/), 'animate promo-in with transform'),
  ],
  '5.1': () => [notes('5.1')],
  '5.2': () => [
    check(has('lib/yield.ts', /export (async )?function yieldToMain/), 'lib/yield.ts should export yieldToMain'),
    check(!has('components/ProductList.tsx', /busy\((120|350|400)\)/), 'ProductList.tsx still has one long busy() block'),
  ],
  '5.3': () => [
    check(has('components/ProductList.tsx', /slice\(0,\s*100\)/), 'render at most 100 rows (slice(0, 100))'),
    check(has('app/globals.css', /content-visibility:\s*auto/) && has('app/globals.css', /contain-intrinsic-size/), 'add content-visibility: auto with contain-intrinsic-size'),
  ],
  '5.4': () => [check(has('components/ProductList.tsx', /useDeferredValue/) && has('components/ProductList.tsx', /memo\(/), 'use useDeferredValue and a memo()ized list')],
  '6.1': () => [notes('6.1')],
  '6.2': () => [notes('6.2')],
  '6.3': () => [notes('6.3')],
  '7.1': () => [
    check(!!pkg().dependencies?.['web-vitals'], 'npm install web-vitals@6'),
    check(existsSync('components/WebVitals.tsx'), 'components/WebVitals.tsx is missing'),
    check(has('app/api/vitals/route.ts', /export async function POST/), 'app/api/vitals/route.ts needs a POST handler'),
    check(has('app/layout.tsx', /<WebVitals/), 'render <WebVitals /> in app/layout.tsx'),
  ],
  '7.2': () => [
    check(has('components/WebVitals.tsx', /web-vitals\/attribution/), 'import from web-vitals/attribution'),
    check(!has('components/ProductList.tsx', /busy\(300\)/), 'remove the busy(300) regression again'),
  ],
  '7.3': () => [check(existsSync('scripts/p75.ps1'), 'scripts/p75.ps1 is missing')],
  '8.1': () => [
    check(existsSync('app/menu/page.tsx'), 'app/menu/page.tsx is missing'),
    check(has('components/Header.tsx', /next\/link/), 'Header.tsx should use next/link'),
  ],
  '8.2': () => [
    check(!has('components/ProductList.tsx', /['"]unload['"]/), "there's still an unload listener"),
    check(has('components/ProductList.tsx', /pagehide/) && has('components/ProductList.tsx', /pageshow/), 'use pagehide and pageshow'),
  ],
  '8.3': () => [check(has('next.config.ts', /async headers\(\)/), 'add headers() to next.config.ts')],
  '9.1': () => [
    check(existsSync('components/ChatFacade.tsx'), 'components/ChatFacade.tsx is missing'),
    check(!has('app/layout.tsx', /src=["']\/widget\.js/), 'the widget <Script> is still in app/layout.tsx'),
    check(!existsSync('public/analytics.js') && !has('app/layout.tsx', /analytics\.js/), 'remove /analytics.js'),
  ],
  '9.2': () => [check(existsSync('public/hero.json') && existsSync('app/csr/page.tsx'), 'add public/hero.json and app/csr/page.tsx'), notes('9.2')],
  '9.3': () => [check(has('components/WebVitals.tsx', /reportSoftNavs:\s*true/) && has('components/WebVitals.tsx', /navigationURL/), 'pass { reportSoftNavs: true } and use navigationURL')],
  '10.1': () => [
    check(has('lighthouserc.json', /largest-contentful-paint/), 'lighthouserc.json is missing or has no LCP assertion'),
    check(existsSync('.github/workflows/perf.yml'), '.github/workflows/perf.yml is missing'),
  ],
  '10.2': () => [
    check(existsSync('scripts/crux-history.ps1'), 'scripts/crux-history.ps1 is missing'),
    check(read('docs/perf-monitoring.md').split(/\s+/).length > 100, 'docs/perf-monitoring.md is missing or too short'),
  ],
  '10.3': () => [check(read('docs/vitals-lab-report.md').split(/\s+/).length > 200, 'docs/vitals-lab-report.md is missing or too short')],
};
const ORDER = Object.keys(SECTIONS);

// ---- args ----
const args = process.argv.slice(2);
const runtime = args.includes('--runtime');
const uptoIdx = args.indexOf('--upto');
let ids;
if (uptoIdx >= 0) {
  const last = ORDER.indexOf(args[uptoIdx + 1]);
  if (last < 0) fail(`Unknown section "${args[uptoIdx + 1]}". Sections: ${ORDER.join(', ')}`);
  ids = ORDER.slice(0, last + 1);
} else {
  const named = args.filter((a) => !a.startsWith('--'));
  for (const n of named) if (!SECTIONS[n]) fail(`Unknown section "${n}". Sections: ${ORDER.join(', ')}`);
  ids = named.length ? named : ORDER;
}
function fail(msg) { console.error(msg); process.exit(2); }

// ---- static checks ----
let failed = 0;
for (const id of ids) {
  const problems = SECTIONS[id]().filter((r) => r !== true);
  console.log(`${problems.length ? '✗' : '✓'} ${id}`);
  for (const p of problems) console.log(`    ${p}`);
  failed += problems.length ? 1 : 0;
}

// ---- runtime: build, start, fetch ----
if (runtime) {
  const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  console.log('\nBuilding…');
  const b = spawnSync(npm, ['run', 'build'], { stdio: 'inherit', shell: process.platform === 'win32' });
  if (b.status !== 0) { console.log('✗ runtime: npm run build failed'); process.exit(1); }
  const port = 3999;
  const srv = spawn(npm, ['run', 'start', '--', '-p', String(port)], { stdio: 'ignore', shell: process.platform === 'win32' });
  const stop = () => { try { process.platform === 'win32' ? spawnSync('taskkill', ['/pid', String(srv.pid), '/T', '/F']) : srv.kill(); } catch {} };
  try {
    let res;
    for (let i = 0; i < 60 && !res; i++) {
      try { res = await fetch(`http://localhost:${port}/`); } catch { await new Promise((r) => setTimeout(r, 500)); }
    }
    const html = res ? await res.text() : '';
    const rt = [check(res?.ok && html.includes('Trailhead Coffee'), 'the home page did not load')];
    if (ids.includes('3.2')) rt.push(check(/s-maxage/.test(res?.headers.get('cache-control') ?? ''), 'home page is not served with Cache-Control: s-maxage (still dynamic?)'));
    if (ids.includes('3.3')) rt.push(check(/<img[^>]*hero-img/.test(html), 'the hero <img> is not in the initial HTML'));
    if (ids.includes('4.2')) rt.push(check(/class="promo"/.test(html), 'the promo is not in the initial HTML'));
    if (ids.includes('8.1')) rt.push(check((await fetch(`http://localhost:${port}/menu`)).ok, '/menu did not load'));
    if (ids.includes('8.3') && existsSync('public/widget.js')) rt.push(check(/max-age=3600/.test((await fetch(`http://localhost:${port}/widget.js`)).headers.get('cache-control') ?? ''), '/widget.js is not cached for an hour'));
    const problems = rt.filter((r) => r !== true);
    console.log(`${problems.length ? '✗' : '✓'} runtime`);
    for (const p of problems) console.log(`    ${p}`);
    failed += problems.length ? 1 : 0;
  } finally { stop(); }
}

console.log(failed ? `\n${failed} check(s) failed.` : '\nAll checks passed.');
process.exit(failed ? 1 : 0);
