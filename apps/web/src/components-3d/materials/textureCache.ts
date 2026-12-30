import * as THREE from 'three';
import { assetUrl } from '@/assets/registry';

const cache = new Map<string, Promise<THREE.Texture>>();
const cubeLike = new THREE.TextureLoader();

/** Loads a texture once, optionally downscaled off the main thread to keep GPU memory in check. */
export function loadTexture(path: string, { srgb = false, size = 0, repeat = true } = {}): Promise<THREE.Texture> {
  const key = `${path}|${srgb}|${size}|${repeat}`;
  let p = cache.get(key);
  if (!p) {
    p = (async () => {
      let tex: THREE.Texture;
      if (path.endsWith('.svg') || typeof createImageBitmap === 'undefined') {
        tex = await cubeLike.loadAsync(assetUrl(path));
      } else {
        const res = await fetch(assetUrl(path));
        if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
        const bitmap = await createImageBitmap(await res.blob(), {
          imageOrientation: 'flipY',
          premultiplyAlpha: 'none',
          colorSpaceConversion: 'none',
          ...(size ? { resizeWidth: size, resizeHeight: size, resizeQuality: 'high' as const } : {}),
        });
        tex = new THREE.Texture(bitmap);
        tex.flipY = false;
      }
      if (repeat) tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
      tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      tex.anisotropy = 4;
      tex.needsUpdate = true;
      return tex;
    })();
    p.catch(() => cache.delete(key));
    cache.set(key, p);
  }
  return p;
}
