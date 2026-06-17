/**
 * Builds React app + assembles cPanel upload folder:
 *   deploy/Dairyfarm/  → upload to public_html/Dairyfarm/
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const repoRoot = path.join(root, '..');
const deployRoot = path.join(repoRoot, 'deploy', 'Dairyfarm');

function rm(dir) {
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
}

function mkdirp(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  mkdirp(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function copyFile(src, dest) {
  mkdirp(path.dirname(dest));
  fs.copyFileSync(src, dest);
}

console.log('→ favicon + npm run build:prod');
execSync('node scripts/create-favicon.mjs', { cwd: root, stdio: 'inherit' });
execSync('npm run build:prod', { cwd: root, stdio: 'inherit' });

console.log('→ Assembling deploy/Dairyfarm ...');
rm(deployRoot);
mkdirp(deployRoot);

// Frontend (CRA build → static/; also copy as assets/ for your folder layout)
copyDir(path.join(root, 'build'), deployRoot);
const staticDir = path.join(deployRoot, 'static');
const assetsDir = path.join(deployRoot, 'assets');
if (fs.existsSync(staticDir)) {
  copyDir(staticDir, assetsDir);
}

// Backend inside Dairyfarm
copyDir(path.join(repoRoot, 'backend', 'api'), path.join(deployRoot, 'api'));
copyDir(path.join(repoRoot, 'backend', 'config'), path.join(deployRoot, 'config'));
copyDir(path.join(repoRoot, 'backend', 'middleware'), path.join(deployRoot, 'middleware'));
copyFile(
  path.join(repoRoot, 'backend', 'legacy-api.php'),
  path.join(deployRoot, 'legacy-api.php')
);

// Uploads (writable on server)
const uploadsAnimals = path.join(deployRoot, 'uploads', 'animals');
mkdirp(uploadsAnimals);
fs.writeFileSync(path.join(uploadsAnimals, '.htaccess'), `Options -Indexes
<IfModule mod_headers.c>
  Header set Access-Control-Allow-Origin "*"
</IfModule>
`);

// Protect config
const configHtaccess = path.join(deployRoot, 'config', '.htaccess');
fs.writeFileSync(configHtaccess, 'Require all denied\n');

console.log('\n✓ Ready: ' + deployRoot);
console.log('  Upload ALL contents to: public_html/Dairyfarm/');
console.log('  URL: https://yubi.co.in/Dairyfarm');
console.log('  API: https://yubi.co.in/Dairyfarm/api');
