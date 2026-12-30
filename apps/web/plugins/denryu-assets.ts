import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

/**
 * Asset plumbing for DENRYU.
 *
 * 1. `virtual:denryu-assets` — directory index of every installed asset
 *    (`apps/web/public/**` plus `docs/media/**`, exposed under `media/`).
 * 2. Serves `docs/media` at `<base>media/` in dev and copies it into `dist/media`
 *    at build time, so the repository keeps a single copy of those files.
 */
const VIRTUAL_ID = 'virtual:denryu-assets';
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

const MIME: Record<string, string> = {
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json',
  '.csv': 'text/csv; charset=utf-8',
  '.xml': 'application/xml',
  '.stl': 'model/stl',
  '.ipynb': 'application/x-ipynb+json',
  '.gift': 'text/plain; charset=utf-8',
};

export function indexDirectory(root: string, prefix = ''): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  const walk = (dir: string, rel: string) => {
    const files: string[] = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue;
      if (entry.isDirectory()) walk(path.join(dir, entry.name), rel ? `${rel}/${entry.name}` : entry.name);
      else files.push(entry.name);
    }
    if (files.length > 0) out[rel] = files.sort();
  };
  if (fs.existsSync(root)) walk(root, prefix);
  return out;
}

export function denryuAssets({ publicDir, mediaDir }: { publicDir: string; mediaDir: string }): Plugin {
  let outDir = 'dist';
  let base = '/';
  return {
    name: 'denryu-assets',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
      base = config.base;
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) return undefined;
      const index = { ...indexDirectory(publicDir), ...indexDirectory(mediaDir, 'media') };
      return `export default ${JSON.stringify(index)};`;
    },
    configureServer(server) {
      const prefix = `${base}media/`;
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url ?? '').split('?')[0]);
        if (!url.startsWith(prefix)) return next();
        const file = path.normalize(path.join(mediaDir, url.slice(prefix.length)));
        if (!file.startsWith(mediaDir + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
          return next();
        }
        const size = fs.statSync(file).size;
        res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream');
        res.setHeader('Accept-Ranges', 'bytes');
        const range = /bytes=(\d+)-(\d*)/.exec(req.headers.range ?? '');
        if (range) {
          const start = Number(range[1]);
          const end = range[2] ? Number(range[2]) : size - 1;
          res.statusCode = 206;
          res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`);
          res.setHeader('Content-Length', String(end - start + 1));
          fs.createReadStream(file, { start, end }).pipe(res);
          return undefined;
        }
        res.setHeader('Content-Length', String(size));
        fs.createReadStream(file).pipe(res);
        return undefined;
      });
    },
    closeBundle() {
      if (fs.existsSync(outDir) && fs.existsSync(mediaDir)) {
        fs.cpSync(mediaDir, path.join(outDir, 'media'), { recursive: true });
      }
    },
  };
}
