// Publishes dist/ to the gh-pages branch of this repo's "origin" remote.
// The branch is rebuilt from scratch on every deploy, so it only ever holds the
// web build (no .gitignore that could drop folders such as assets/node_modules).
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'dist');
const message = process.argv[2] || 'Deploy web build';

const git = (args, cwd) => execFileSync('git', args, { cwd, stdio: 'inherit' });
const gitOut = (args, cwd) => execFileSync('git', args, { cwd }).toString().trim();

if (!fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('dist/index.html is missing. Run "npm run build:web" first.');
  process.exit(1);
}

const remote = gitOut(['remote', 'get-url', 'origin'], root);
fs.rmSync(path.join(dist, '.git'), { recursive: true, force: true });

git(['init', '-q', '-b', 'gh-pages'], dist);
git(['add', '-A', '-f', '.'], dist);
git(['commit', '-q', '-m', message], dist);
git(['push', '-q', '-f', remote, 'gh-pages'], dist);
fs.rmSync(path.join(dist, '.git'), { recursive: true, force: true });

console.log('Published dist/ to the gh-pages branch of ' + remote);
