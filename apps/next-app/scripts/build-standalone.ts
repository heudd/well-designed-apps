#!/usr/bin/env tsx

import { execSync } from 'child_process';
import { existsSync, cpSync } from 'fs';
import { join } from 'path';

const projectRoot = process.cwd();
const buildDir = join(projectRoot, 'out');
const standaloneDir = join(buildDir, 'standalone');
const publicDir = join(projectRoot, 'public');
const staticDir = join(buildDir, 'static');

console.log('🏗️  Building Next.js standalone...');

// 1. Build the app
execSync('npm run build', { stdio: 'inherit' });

// 2. Copy public directory if it exists
if (existsSync(publicDir)) {
  console.log('📁 Copying public directory...');
  cpSync(publicDir, join(standaloneDir, 'public'), { recursive: true });
}

// 3. Copy static directory if it exists
if (existsSync(staticDir)) {
  console.log('� Copying static assets...');
  cpSync(staticDir, join(standaloneDir, 'out', 'static'), { recursive: true });
}

console.log('✅ Standalone build complete!');
console.log(`� Location: ${standaloneDir}`);
console.log('� Start with: cd out/standalone && node server.js');
