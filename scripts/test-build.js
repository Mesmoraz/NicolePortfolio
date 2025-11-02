#!/usr/bin/env node

/**
 * Test build script to verify local build works before deployment
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔧 Testing local build...\n');

try {
  // Check if out directory exists and remove it
  const outDir = path.join(__dirname, '..', 'out');
  if (fs.existsSync(outDir)) {
    console.log('🧹 Cleaning previous build...');
    fs.rmSync(outDir, { recursive: true, force: true });
  }

  // Run build
  console.log('🏗️  Building application...');
  execSync('npm run build', { stdio: 'inherit' });

  // Check if out directory was created
  if (!fs.existsSync(outDir)) {
    throw new Error('Build failed: out directory not created');
  }

  // Check critical files
  const criticalFiles = [
    'index.html',
    '_next/static',
    'bio/index.html',
    'contact/index.html'
  ];

  console.log('\n✅ Checking critical files...');
  for (const file of criticalFiles) {
    const filePath = path.join(outDir, file);
    if (!fs.existsSync(filePath)) {
      throw new Error(`Critical file missing: ${file}`);
    }
    console.log(`  ✓ ${file}`);
  }

  console.log('\n🎉 Build test successful! Ready for GitHub Pages deployment.');
  
} catch (error) {
  console.error('\n❌ Build test failed:', error.message);
  process.exit(1);
}