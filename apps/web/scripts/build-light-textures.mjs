// Writes 512 px WebP copies of the PBR maps to `public/textures-512/`.
// The scene loads these at normal detail; "High" material detail loads the original PNGs.
// Needs `cwebp` (brew install webp). Run again after changing a texture set.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../public/textures');
const out = resolve(root, '../textures-512');
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const maps = walk(root).filter((f) => /^(pbr|trim-sheets)/.test(relative(root, f)) && f.endsWith('.png') && !/\/(orm|anisotropy)\.png$/.test(f));

rmSync(out, { recursive: true, force: true });
let before = 0;
let after = 0;
for (const file of maps) {
  const target = join(out, relative(root, file).replace(/\.png$/, '.webp'));
  mkdirSync(dirname(target), { recursive: true });
  const quality = file.endsWith('/albedo.png') ? '80' : '88';
  execFileSync('cwebp', ['-quiet', '-q', quality, '-m', '6', '-sharp_yuv', '-resize', '512', '512', file, '-o', target]);
  before += statSync(file).size;
  after += statSync(target).size;
}
console.log(`${maps.length} maps: ${(before / 1e6).toFixed(1)} MB -> ${(after / 1e6).toFixed(1)} MB`);
