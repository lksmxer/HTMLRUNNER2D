// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(rootDir, 'www');

const RUNTIME_ENTRIES = [
  'index.html',
  'styles.css',
  'boot.js',
  'theme.js',
  'learn.js',
  'questions.js',
  'questions-rendszer.js',
  'manifest.json',
  'sw.js',
  '.well-known',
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
