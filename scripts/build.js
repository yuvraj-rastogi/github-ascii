/**
 * Zero-dependency build script for static deployment (e.g., Vercel).
 * Copies client-side ES modules and stylesheets from src/ into public/src/
 * so the static outputDirectory ("public") is self-contained.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'public', 'src');

const CLIENT_DIRS = [
  'components',
  'features/customization',
  'services',
  'styles'
];

const CLIENT_FILES = [
  'App.js',
  'main.js',
  'utils/dom.js'
];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const dir of CLIENT_DIRS) {
  const from = path.join(SRC, dir);
  const to = path.join(OUT, dir);
  if (fs.existsSync(from)) {
    fs.cpSync(from, to, { recursive: true });
  }
}

for (const file of CLIENT_FILES) {
  const from = path.join(SRC, file);
  const to = path.join(OUT, file);
  if (fs.existsSync(from)) {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
  }
}

console.log('Build complete: client assets copied to public/src');
