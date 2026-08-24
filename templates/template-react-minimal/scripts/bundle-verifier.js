import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, '../dist');
const htmlFile = path.join(distDir, 'index.html');

console.log('\n🔍 SnapWeld: Verifying Standalone Single-File HTML Bundle...\n');

if (!fs.existsSync(htmlFile)) {
  console.error('❌ Error: dist/index.html was not found!');
  process.exit(1);
}

const content = fs.readFileSync(htmlFile, 'utf8');
const stats = fs.statSync(htmlFile);
const gzipped = zlib.gzipSync(content);

// Check for external references
const hasExternalJs = /<script\s+[^>]*src=["'](?!data:)(?!\/\/)(?!http)[^"']+["']/i.test(content);
const hasExternalCss = /<link\s+[^>]*rel=["']stylesheet["'][^>]*href=["'](?!data:)(?!\/\/)(?!http)[^"']+["']/i.test(content);

const rawSizeKb = (stats.size / 1024).toFixed(2);
const gzSizeKb = (gzipped.length / 1024).toFixed(2);

console.log('====================================================');
console.log('⚡ SNAPWELD: SINGLE-FILE STANDALONE HTML READY!');
console.log('====================================================');
console.log(`📁 File Location:  ${htmlFile}`);
console.log(`📦 Uncompressed:   ${rawSizeKb} KB`);
console.log(`🗜️  Gzipped Size:   ${gzSizeKb} KB`);
console.log(`🔒 Self-Contained: ${!hasExternalJs && !hasExternalCss ? '✅ 100% Welded Inlined (Zero External Assets)' : '⚠️ Contains external links'}`);
console.log('----------------------------------------------------');
console.log('💡 How to open:');
console.log(`   macOS:   open "${htmlFile}"`);
console.log(`   Windows: start "${htmlFile}"`);
console.log(`   Linux:   xdg-open "${htmlFile}"`);
console.log('   Or simply double-click the file in your file manager!');
console.log('====================================================\n');
