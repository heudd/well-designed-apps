#!/usr/bin/env node

import { spawn } from 'child_process';

/**
 * Simple script to start both Express and Next.js standalone servers
 */

console.log('🚀 Starting Express server...');
const expressServer = spawn('node', ['dist/index.js'], {
  stdio: 'inherit'
});

console.log('🚀 Starting Next.js standalone server...');
const nextServer = spawn('node', ['../next-app/out/standalone/well-designed-apps/apps/next-app/server.js'], {
  stdio: 'inherit'
});

// Handle Express server events
expressServer.on('error', (error) => {
  console.error('❌ Failed to start Express server:', error.message);
  process.exit(1);
});

expressServer.on('exit', (code) => {
  if (code !== 0) {
    console.error(`❌ Express server exited with code ${code}`);
    process.exit(code || 1);
  }
});

// Handle Next.js server events
nextServer.on('error', (error) => {
  console.error('❌ Failed to start Next.js server:', error.message);
  process.exit(1);
});

nextServer.on('exit', (code) => {
  if (code !== 0) {
    console.error(`❌ Next.js server exited with code ${code}`);
    process.exit(code || 1);
  }
});
