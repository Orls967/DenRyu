import { useEffect, useState } from 'react';
import { assetUrl, listAssets } from '@/assets/registry';

/** Lists the files of one or more asset directories (loads the index on demand). */
export function useAssetList(dirs: string | string[]): string[] {
  const key = Array.isArray(dirs) ? dirs.join('|') : dirs;
  const [files, setFiles] = useState<string[]>([]);
  useEffect(() => {
    let live = true;
    void listAssets(key.split('|')).then((f) => {
      if (live) setFiles(f);
    });
    return () => {
      live = false;
    };
  }, [key]);
  return files;
}

const jsonCache = new Map<string, Promise<unknown>>();

export function fetchAssetJson<T>(path: string): Promise<T> {
  let p = jsonCache.get(path);
  if (!p) {
    p = fetch(assetUrl(path)).then((r) => {
      if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
      return r.json() as Promise<unknown>;
    });
    p.catch(() => jsonCache.delete(path));
    jsonCache.set(path, p);
  }
  return p as Promise<T>;
}

export function useAssetJson<T>(path: string | null): { data: T | null; error: string | null } {
  const [state, setState] = useState<{ path: string | null; data: T | null; error: string | null }>({ path: null, data: null, error: null });
  useEffect(() => {
    if (!path) return;
    let live = true;
    fetchAssetJson<T>(path).then(
      (data) => live && setState({ path, data, error: null }),
      (e: Error) => live && setState({ path, data: null, error: e.message }),
    );
    return () => {
      live = false;
    };
  }, [path]);
  return state.path === path ? { data: state.data, error: state.error } : { data: null, error: null };
}
