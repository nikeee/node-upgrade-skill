#!/usr/bin/env node
// Lists the replacements.fyi entries for the dependencies of a package.json.
// Usage: node scan.mjs [path/to/package.json]
//
// Only names that appear in the public index are requested, so the names of
// private packages never leave the machine.
import { readFile } from 'node:fs/promises';

const SITE = 'https://replacements.fyi';
const DOC_BASE = {
  node: 'https://nodejs.org/',
  mdn: 'https://developer.mozilla.org/en-US/docs/',
  e18e: 'https://e18e.dev/docs/replacements/',
};

async function get(path) {
  const res = await fetch(`${SITE}/${path}`, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`GET ${SITE}/${path} failed: HTTP ${res.status}`);
  return res;
}

function docUrl(url) {
  if (!url) return '';
  if (typeof url === 'string') return url;
  return DOC_BASE[url.type] + url.id + (url.type === 'e18e' ? '.md' : '');
}

const pkg = JSON.parse(await readFile(process.argv[2] ?? 'package.json', 'utf8'));
const deps = Object.keys({
  ...pkg.dependencies,
  ...pkg.devDependencies,
  ...pkg.optionalDependencies,
  ...pkg.peerDependencies,
});

const index = await (await get('llms.txt')).text();
const known = new Set(
  Array.from(index.matchAll(/\[json\]\(https:\/\/replacements\.fyi\/(.+?)\.json\)/g), (m) => m[1]),
);
if (known.size === 0) throw new Error('No packages found in llms.txt, its format may have changed');

console.log(`engines.node: ${pkg.engines?.node ?? 'not set'}`);

const hits = deps.filter((dep) => known.has(dep));
for (const dep of hits) {
  const entry = await (await get(`${dep}.json`)).json();
  console.log(`\n${dep}  guide: ${docUrl(entry.url) || 'none'}`);
  for (const r of entry.replacements) {
    const node = r.engines?.find((e) => e.engine === 'nodejs')?.minVersion;
    const cells = [r.type.padEnd(10), r.replacementModule ?? r.id, node && `node >= ${node}`, docUrl(r.url)];
    console.log(`  ${cells.filter(Boolean).join('  ')}`);
    if (r.description) console.log(`      ${r.description}`);
    if (r.example) console.log(r.example.replace(/^/gm, '      | '));
  }
}

const misses = deps.filter((dep) => !known.has(dep));
console.log(`\n${hits.length} of ${deps.length} dependencies have an entry on ${SITE}`);
if (misses.length > 0) console.log(`No entry (not requested): ${misses.join(', ')}`);
console.log('"node >= x" is the first release that ships the API, possibly as experimental. No version means unknown.');
