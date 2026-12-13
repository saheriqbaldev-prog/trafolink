// Gets the exported static website (dist/) ready for GitHub Pages:
// writes each page's title, description, canonical link and social-share tags into its HTML,
// builds sitemap.xml, the 404 page and the .nojekyll marker.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const seo = require(path.join(root, 'src/data/seo.json'));
const siteTs = fs.readFileSync(path.join(root, 'src/data/site.ts'), 'utf8');
const SITE_URL = siteTs.match(/SITE_URL = '([^']+)'/)[1];
const SITE_NAME = 'Trafo Link (Pvt) Ltd';
const OG_IMAGE = SITE_URL + '/og-image.jpg';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === '_expo' || e.name === 'assets' ? [] : walk(p);
    return e.name.endsWith('.html') ? [p] : [];
  });
}

// Expo also writes template pages for the [slug] routes and a developer sitemap: not for visitors
for (const f of walk(dist)) {
  const name = path.basename(f);
  if (name.includes('[') || name === '_sitemap.html') fs.rmSync(f);
}

// dist file -> public URL path (GitHub Pages serves about.html at /about and products/index.html at /products/)
function routeOf(file) {
  const rel = path.relative(dist, file).split(path.sep).join('/');
  if (rel === 'index.html') return { key: '/', url: '/' };
  if (rel.endsWith('/index.html')) {
    const dir = '/' + rel.slice(0, -'/index.html'.length);
    return { key: dir, url: dir + '/' };
  }
  const p = '/' + rel.slice(0, -'.html'.length);
  return { key: p, url: p };
}

function headTags(entry, url) {
  const title = url === '/' ? entry.title : `${entry.title} | ${SITE_NAME}`;
  const full = SITE_URL + url;
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(entry.description)}"/>`,
    `<link rel="canonical" href="${full}"/>`,
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:site_name" content="${SITE_NAME}"/>`,
    `<meta property="og:title" content="${esc(title)}"/>`,
    `<meta property="og:description" content="${esc(entry.description)}"/>`,
    `<meta property="og:url" content="${full}"/>`,
    `<meta property="og:image" content="${OG_IMAGE}"/>`,
    `<meta property="og:image:width" content="1200"/>`,
    `<meta property="og:image:height" content="630"/>`,
    `<meta property="og:image:alt" content="Trafo Link (Pvt) Ltd - Committed to Engineering Excellence"/>`,
    `<meta property="og:locale" content="en_PK"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<meta name="twitter:title" content="${esc(title)}"/>`,
    `<meta name="twitter:description" content="${esc(entry.description)}"/>`,
    `<meta name="twitter:image" content="${OG_IMAGE}"/>`,
  ].join('');
}

const urls = [];
for (const file of walk(dist)) {
  if (path.basename(file) === '+not-found.html') continue;
  const { key, url } = routeOf(file);
  const entry = seo[key];
  if (!entry) {
    console.warn('no SEO entry for', key);
    continue;
  }
  let html = fs.readFileSync(file, 'utf8').replace(/<title[^>]*>[\s\S]*?<\/title>/g, '');
  html = html.replace(/<meta name="robots"[^>]*>/g, '');
  html = html.replace('<meta charSet="utf-8"/>', '<meta charSet="utf-8"/>' + headTags(entry, url));
  fs.writeFileSync(file, html);
  urls.push(url);
}

// 404 page: the app's own "Page Not Found" screen, kept out of search results
const nf = path.join(dist, '+not-found.html');
if (fs.existsSync(nf)) {
  let html = fs.readFileSync(nf, 'utf8').replace(/<title[^>]*>[\s\S]*?<\/title>/g, '');
  html = html.replace(
    '<meta charSet="utf-8"/>',
    `<meta charSet="utf-8"/><title>Page Not Found | ${SITE_NAME}</title><meta name="robots" content="noindex"/>`,
  );
  fs.writeFileSync(path.join(dist, '404.html'), html);
  fs.rmSync(nf);
}

// sitemap.xml for Google Search Console
const today = new Date().toISOString().slice(0, 10);
const order = (u) => (u === '/' ? 0 : u.split('/').length);
urls.sort((a, b) => order(a) - order(b) || a.localeCompare(b));
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls
    .map(
      (u) =>
        `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : order(u) === 2 ? '0.8' : '0.6'}</priority></url>`,
    )
    .join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// Without this file GitHub Pages hides folders that start with "_", such as _expo/ (the app code).
fs.writeFileSync(path.join(dist, '.nojekyll'), '');

console.log(`SEO tags written to ${urls.length} pages; sitemap.xml, 404.html and .nojekyll ready`);
