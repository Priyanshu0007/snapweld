#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const templateDir = path.resolve(__dirname, '..');

const projectName = process.argv[2];

if (!projectName) {
  console.log('\n❌ Please specify a project directory:');
  console.log('   node bin/create.js my-react-single-app\n');
  process.exit(1);
}

const targetDir = path.resolve(process.cwd(), projectName);

if (fs.existsSync(targetDir)) {
  console.error(`\n❌ Error: Directory "${projectName}" already exists at ${targetDir}.\n`);
  process.exit(1);
}

console.log(`\n🚀 Initializing new Single-File React project in "${projectName}"...\n`);

function copyRecursive(src, dest) {
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    const base = path.basename(src);
    if (base === 'node_modules' || base === 'dist' || base === '.git' || base === '.DS_Store') {
      return;
    }
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach((child) => {
      copyRecursive(path.join(src, child), path.join(dest, child));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

// Copy template
copyRecursive(templateDir, targetDir);

// Update package.json name
const pkgPath = path.join(targetDir, 'package.json');
if (fs.existsSync(pkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  pkg.name = projectName;
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2), 'utf8');
}

console.log('✅ Project scaffolded successfully!\n');
console.log('Next steps:');
console.log(`  1. cd ${projectName}`);
console.log('  2. npm install');
console.log('  3. npm run dev          # Start local Vite dev server');
console.log('  4. npm run build:single # Build 1-File standalone HTML bundle\n');
