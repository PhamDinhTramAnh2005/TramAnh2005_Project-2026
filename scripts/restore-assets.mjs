import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const root = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('asset-data/manifest.json', root), 'utf8'));
await mkdir(new URL('public/assets/', root), { recursive: true });
for (const asset of manifest) {
  const parts = await Promise.all(asset.parts.map(part => readFile(new URL(`asset-data/${part}`, root), 'utf8')));
  const bytes = Buffer.from(parts.join(''), 'base64');
  if (createHash('sha256').update(bytes).digest('hex') !== asset.sha256) throw new Error(`Asset integrity check failed: ${asset.name}`);
  await writeFile(new URL(`public/assets/${asset.name}`, root), bytes);
}
console.log(`Restored ${manifest.length} original Figma assets.`);
