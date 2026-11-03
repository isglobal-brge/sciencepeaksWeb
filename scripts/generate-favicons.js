const fs = require('node:fs');
const path = require('node:path');

// Browser artwork is supplied by the approved brand kit, not derived from the full logo.
const publicDir = path.join(process.cwd(), 'public');
const faviconFiles = [
  'favicon.svg', 'favicon.ico', 'favicon-16.png', 'favicon-32.png',
  'apple-touch-icon.png', 'safari-pinned-tab.svg',
  'icon-192.png', 'icon-512.png', 'maskable-192.png', 'maskable-512.png',
];
const missing = faviconFiles.filter(file => !fs.existsSync(path.join(publicDir, file)));
if (missing.length) {
  console.error(`Missing browser icons: ${missing.join(', ')}`);
  process.exitCode = 1;
} else {
  console.log('Approved SciencePeaks browser icons are present.');
}
console.log('Update instructions: context/landing-redesign/brand/README.md');

module.exports = { faviconFiles, publicDir };
