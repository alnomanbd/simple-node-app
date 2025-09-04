// build.js
const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist');
const srcFile = path.join(__dirname, 'server.js');
const destFile = path.join(distDir, 'server.js');

// Create dist/ directory if it doesn't exist
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir);
}

// Copy server.js to dist/
fs.copyFileSync(srcFile, destFile);

console.log('✅ Build complete: server.js copied to dist/');
