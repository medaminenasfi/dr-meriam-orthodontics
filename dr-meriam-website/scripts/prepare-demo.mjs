// Post-processes the demo build (dist/demo/browser) for static hosting on Cloudflare Pages:
// SPA fallback, no indexing (the real clinic site stays the canonical one), no sitemap.
import { readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const out = join(process.cwd(), 'dist', 'demo', 'browser');
if (!existsSync(out)) {
  console.error(`Demo build not found at ${out}. Run "ng build --configuration demo" first.`);
  process.exit(1);
}

// Every unknown path serves the app shell; Angular's router renders the page (or the 404 page).
writeFileSync(join(out, '_redirects'), '/* /index.html 200\n');

const headers = readFileSync(join(out, '_headers'), 'utf8');
writeFileSync(join(out, '_headers'), headers.replace(/^\/\*$/m, '/*\n  X-Robots-Tag: noindex, nofollow'));

writeFileSync(join(out, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
rmSync(join(out, 'sitemap.xml'), { force: true });

const indexPath = join(out, 'index.html');
let html = readFileSync(indexPath, 'utf8');
html = html
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace(/\s*<meta property="og:url"[^>]*>/, '')
  .replace('<meta name="viewport"', '<meta name="robots" content="noindex, nofollow">\n  <meta name="viewport"')
  .replace(/<title>(.*?)<\/title>/, '<title>$1 (Portfolio demo)</title>');
writeFileSync(indexPath, html);

console.log(`Demo prepared in ${out}`);
