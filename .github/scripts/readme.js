#!/usr/bin/env node
// Rewrites the download section of README.md from latest.json, so the links always point at the
// newest release. The release workflow runs it after it has written latest.json; it is safe to run
// by hand: node .github/scripts/readme.js
// Only the text between the two "downloads" markers changes. The guides are written by hand.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..');
const readmePath = path.join(root, 'README.md');
const START = '<!-- downloads:start -->';
const END = '<!-- downloads:end -->';

const latest = JSON.parse(fs.readFileSync(path.join(root, 'latest.json'), 'utf8'));
const files = latest.files || [];

const mb = (bytes) => (bytes >= 10485760 ? Math.round(bytes / 1048576) : (bytes / 1048576).toFixed(1)) + ' MB';
const find = (platform, arch, kind) => files.find((f) => f.platform === platform && f.arch === arch && f.kind === kind);
const link = (f, label) => `[**${label}**](${f.url})`;

// [section, what it is for, platform, arch, kind]
const ROWS = [
  ['Windows', 'Any Windows PC: one installer for every processor', 'windows', '', 'exe'],
  ['Windows', '64-bit Intel or AMD (most PCs)', 'windows', 'x64', 'exe'],
  ['Windows', 'ARM64 (Snapdragon PCs)', 'windows', 'arm64', 'exe'],
  ['Windows', '32-bit', 'windows', 'ia32', 'exe'],
  ['macOS', 'Apple silicon (M1 and newer)', 'mac', 'arm64', 'dmg'],
  ['macOS', 'Intel Mac', 'mac', 'x64', 'dmg'],
  ['Linux', 'Debian, Ubuntu, Mint (.deb), 64-bit Intel or AMD', 'linux', 'x64', 'deb'],
  ['Linux', 'Debian, Ubuntu (.deb), ARM64', 'linux', 'arm64', 'deb'],
  ['Linux', 'Any distribution (AppImage), 64-bit Intel or AMD', 'linux', 'x64', 'AppImage'],
  ['Linux', 'Any distribution (AppImage), ARM64', 'linux', 'arm64', 'AppImage'],
  ['Android', 'Andromon Companion, the phone app', 'android', '', 'apk'],
  ['Web', 'The web version, to host yourself (zip)', 'web', '', 'zip'],
];

const out = [];
const date = String(latest.date || '').slice(0, 10);
out.push(`**Andromon ${latest.version}**${latest.build ? ` (build ${latest.build})` : ''}${date ? ` · released ${date}` : ''}` +
  ` · [release notes](${latest.release}) · [changelog](CHANGELOG.md)`);
out.push('');
out.push('| System | For | Download | Size |');
out.push('|---|---|---|---:|');
let last = '';
const listed = new Set();
for (const [section, what, platform, arch, kind] of ROWS) {
  const f = find(platform, arch, kind);
  if (!f) continue;
  listed.add(f.name);
  out.push(`| ${section === last ? '' : `**${section}**`} | ${what} | ${link(f, f.name)} | ${mb(f.size)} |`);
  last = section;
}
// Anything the table above does not know about yet still gets a link.
for (const f of files) {
  if (listed.has(f.name)) continue;
  out.push(`| **${f.platform}** | ${[f.arch, f.kind].filter(Boolean).join(' ')} | ${link(f, f.name)} | ${mb(f.size)} |`);
}
out.push('');
out.push(`Checksums: [SHA256SUMS.txt](${latest.release.replace('/tag/', '/download/')}/SHA256SUMS.txt)` +
  ' · every release: [Releases](https://github.com/Deshan555/Andromon_Releases/releases)');

const readme = fs.readFileSync(readmePath, 'utf8');
const a = readme.indexOf(START);
const b = readme.indexOf(END);
if (a < 0 || b < a) {
  console.error(`README.md has no ${START} … ${END} block: nothing changed`);
  process.exit(1);
}
const next = readme.slice(0, a + START.length) + '\n' + out.join('\n') + '\n' + readme.slice(b);
if (next !== readme) fs.writeFileSync(readmePath, next);
console.log(`README.md: downloads for ${latest.version} (${files.length} files)`);
