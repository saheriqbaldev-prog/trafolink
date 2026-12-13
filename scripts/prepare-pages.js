// Gets the exported web build (dist/) ready for GitHub Pages.
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const indexPath = path.join(dist, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

// This is a preview of the app, not the company's official website, so keep it out of
// Google results where it would compete with trafolink.pk. Delete this line to allow indexing.
if (!html.includes('name="robots"')) {
  html = html.replace('<head>', '<head><meta name="robots" content="noindex, nofollow" />');
}
fs.writeFileSync(indexPath, html);

// GitHub Pages has no app routing, so links like /products/ev-chargers would 404 on refresh.
// Serving the app as the 404 page lets the router open the right screen.
fs.writeFileSync(path.join(dist, '404.html'), html);

// Without this file GitHub Pages hides folders that start with "_", such as _expo/ (the app code).
fs.writeFileSync(path.join(dist, '.nojekyll'), '');

console.log('dist/ is ready for GitHub Pages');
