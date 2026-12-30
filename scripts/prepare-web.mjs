import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(rootDir, 'www');

const RUNTIME_ENTRIES = [
  'index.html',
  'styles.css',
  'theme.js',
  'learn.js',
  'questions.js',
  'manifest.json',
  'sw.js',
  'fonts',
  'icons',
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

for (const entry of RUNTIME_ENTRIES) {
  const src = path.join(rootDir, entry);
  const dest = path.join(outDir, entry);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing runtime asset: ${entry}`);
  }
  fs.cpSync(src, dest, { recursive: true });
}

console.log(`Prepared www/ with ${RUNTIME_ENTRIES.length} runtime entries.`);
