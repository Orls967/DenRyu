// Proves that every file in `public/` and `docs/media/` is used by the product, docs or tests.
// It reads the source instead of a hand-kept list, so a removed feature shows up as unused files.
//
// A file counts as used when one of these holds:
//   1. A string or template literal in the source builds its path, and every filled-in part of the
//      template (`icon-${id}`) is a value that exists in the source or in `data/`.
//   2. Its directory is listed by a gallery, picker or player in the app.
//   3. A project document, test or HTML/CSS/manifest file names it.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import ts from 'typescript';

const web = resolve(import.meta.dirname, '..');
const root = resolve(web, '../..');
const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.name.startsWith('.') || ['node_modules', 'pkg', 'dist', '.venv', '__pycache__'].includes(e.name) ? [] : e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)],
  );
const read = (f) => readFileSync(f, 'utf8');

const assets = [
  ...walk(join(web, 'public')).map((f) => relative(join(web, 'public'), f)),
  ...walk(join(root, 'docs/media')).map((f) => `media/${relative(join(root, 'docs/media'), f)}`),
];
const assetSet = new Set(assets);
const dirs = new Set(assets.flatMap((a) => a.split('/').slice(0, -1).map((_, i, parts) => parts.slice(0, i + 1).join('/'))));

const sources = walk(join(web, 'src')).filter((f) => /\.(ts|tsx|css)$/.test(f) && !f.includes('/test/'));
const code = sources.map(read).join('\n');
const data = walk(join(root, 'data')).map(read).join('\n');
const packs = assets.filter((a) => /^(data-packs|models)\/.*\.json$/.test(a)).map((a) => read(join(web, 'public', a))).join('\n');
const docs = [
  ...readdirSync(root).filter((f) => f.endsWith('.md')).map((f) => join(root, f)),
  join(web, 'index.html'),
  join(web, 'public/site.webmanifest'),
  ...walk(join(web, 'src/test')),
  ...walk(join(root, 'apps/api/tests')),
].map(read).join('\n');

const text = `${code}\n${data}\n${packs}`;
// IDs such as `partial_load` appear as `partial-load` in file names, `scenario-a-normal` as `scenario-a`.
const values = `${text}\n${text.replaceAll('_', '-')}\n${text.replace(/(scenario-[a-f])-/g, '$1 ')}`;
const known = new Map();
/** The value appears as a whole word made of path characters, or as the tail of an ID. */
const isValue = (v) => {
  if (!known.has(v)) known.set(v, v.length > 0 && new RegExp(`(^|[^A-Za-z0-9])${v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^A-Za-z0-9_-]|$)`, 'm').test(values));
  return known.get(v);
};

const used = new Map();
const mark = (path, why) => assetSet.has(path) && !used.has(path) && used.set(path, why);
const markDir = (dir, why) => assets.forEach((a) => a.startsWith(`${dir}/`) && !a.slice(dir.length + 1).includes('/') && mark(a, why));

const literals = new Set();
/** Templates as their fixed parts: `icon-${id}.svg` becomes ['icon-', '.svg']. */
const templates = new Map();
for (const file of sources.filter((f) => !f.endsWith('.css'))) {
  const visit = (node) => {
    if (ts.isStringLiteralLike(node)) literals.add(node.text.replace(/^\//, ''));
    else if (ts.isTemplateExpression(node)) {
      const parts = [node.head.text.replace(/^\//, ''), ...node.templateSpans.map((span) => span.literal.text)];
      templates.set(parts.join('\0'), parts);
    }
    ts.forEachChild(node, visit);
  };
  visit(ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, false, file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS));
}

for (const text of literals) {
  const deep = text.endsWith('/**') ? text.slice(0, -3) : null;
  if (assetSet.has(text)) mark(text, 'literal');
  else if (dirs.has(text)) markDir(text, 'gallery');
  else if (deep && deep !== 'textures' && dirs.has(deep)) dirs.forEach((d) => (d === deep || d.startsWith(`${deep}/`)) && markDir(d, 'gallery'));
  else if (text.includes('/')) for (const ext of ['webm', 'gif', 'png', 'svg']) mark(`${text}.${ext}`, 'literal');
}

// Stylesheets: `url('/fonts/…')`, and the local KaTeX sheet, whose paths are relative to it.
for (const [, url] of code.matchAll(/url\('?\/([^')]+)/g)) mark(url, 'stylesheet');
for (const sheet of assets.filter((a) => a.endsWith('.css') && literals.has(a)))
  for (const [, url] of read(join(web, 'public', sheet)).matchAll(/url\(['"]?([^'")]+)/g)) mark(join(sheet, '..', url), 'stylesheet');

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (const parts of templates.values()) {
  if (!parts[0].includes('/')) continue;
  const re = new RegExp(`^${parts.map(escape).join('(.+?)')}(?:\\.(?:webm|gif|png))?$`);
  const greedy = new RegExp(re.source.replaceAll('(.+?)', '(.+)'));
  for (const a of assets) {
    if ([re, greedy].some((r) => r.exec(a)?.slice(1).every((v) => isValue(v)))) mark(a, 'template');
  }
  for (const d of dirs) {
    const m = re.exec(d);
    if (m && m.slice(1).every((v) => isValue(v))) markDir(d, 'gallery');
  }
}
// The material library lists every directory that holds an albedo map.
if (code.includes("useAssetList('textures/**')")) assets.filter((a) => a.endsWith('/albedo.png')).forEach((a) => markDir(a.slice(0, -'/albedo.png'.length), 'material library'));
for (const a of assets) {
  const name = a.split('/').pop();
  if (docs.includes(a.replace(/^media\//, 'docs/media/')) || docs.includes(a) || docs.includes(name)) mark(a, 'docs or tests');
  if (packs.includes(a)) mark(a, 'data pack');
}

const unused = assets.filter((a) => !used.has(a));
const bytes = assets.reduce((n, a) => n + statSync(a.startsWith('media/') ? join(root, 'docs', a) : join(web, 'public', a)).size, 0);
const by = [...used.values()].reduce((o, w) => ({ ...o, [w]: (o[w] ?? 0) + 1 }), {});
console.log(`${used.size} of ${assets.length} files are used (${(bytes / 1e6).toFixed(0)} MB):`, by);
if (unused.length) {
  console.error(`\nNo place found for ${unused.length} files:\n  ${unused.join('\n  ')}`);
  process.exit(1);
}
