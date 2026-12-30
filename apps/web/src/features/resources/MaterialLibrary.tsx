import { useMemo, useState } from 'react';
import { baseName, humanize } from '@/assets/registry';
import { AssetGallery } from '@/components/assets/AssetGallery';
import { ModelViewer } from '@/components/assets/ModelViewer';
import { useAssetList } from '@/components/assets/useAssets';
import type { SurfaceSpec } from '@/components-3d/materials/surfaceRules';

const MAPS: [string, string][] = [
  ['decals', 'Labels and signs'],
  ['nameplates', 'Nameplates and pipe markers'],
  ['normal-decals', 'Relief details'],
  ['masks', 'Wear and dirt masks'],
  ['overlays', 'Analysis overlays'],
  ['caustics', 'Water light patterns'],
  ['flow-normals', 'Flow maps'],
  ['cookies', 'Light patterns'],
  ['lightmaps', 'Baked light'],
  ['shadows', 'Contact shadows'],
  ['matcaps', 'Studio shading'],
  ['ramps', 'Colour scales'],
  ['luts', 'Colour grades'],
  ['procedural', 'Noise'],
  ['vfx', 'Effects'],
  ['hud-3d', 'Scene markers'],
  ['gizmo', 'View cube faces'],
];

const select = 'min-w-0 rounded border border-subtle bg-canvas px-2 py-1.5 text-xs text-text-primary';

/** Every texture set on a 3D sample, with its raw maps, plus the other map folders. */
export function MaterialLibrary() {
  const files = useAssetList('textures/**');
  const sets = useMemo(() => [...new Set(files.filter((f) => f.endsWith('/albedo.png')).map((f) => f.slice('textures/'.length, -'/albedo.png'.length)))].sort((a, b) => baseName(a).localeCompare(baseName(b))), [files]);
  const [picked, setPicked] = useState<string | null>(null);
  const [folder, setFolder] = useState(MAPS[0][0]);
  const set = picked ?? sets[0];
  const maps = useMemo(() => files.filter((f) => f.startsWith(`textures/${set}/`)), [files, set]);
  if (!set) return null;
  const extra = (['alpha', 'anisotropy', 'mask'] as const).find((x) => maps.some((m) => m.endsWith(`/${x}.png`)));
  const spec: SurfaceSpec = { set, scale: 0.6, strength: 1, trueColor: 1, extra };
  return (
    <div className="space-y-8">
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="space-y-3">
          <label className="flex items-center gap-2 text-xs text-text-secondary">
            Material ({sets.length})
            <select value={set} onChange={(e) => setPicked(e.target.value)} className={`flex-1 ${select}`}>
              {sets.map((x) => <option key={x} value={x}>{humanize(x)}</option>)}
            </select>
          </label>
          <ModelViewer key={set} material={spec} title={humanize(set)} height={320} />
        </div>
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-text-primary">Maps in this set</h3>
          <AssetGallery files={maps} columns="grid-cols-2" />
        </div>
      </section>
      <section className="space-y-3">
        <label className="flex items-center gap-2 text-xs text-text-secondary">
          Other textures
          <select value={folder} onChange={(e) => setFolder(e.target.value)} className={select}>
            {MAPS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <AssetGallery key={folder} dirs={`textures/${folder}`} dropPrefixes={1} columns="sm:grid-cols-3 xl:grid-cols-4" />
      </section>
    </div>
  );
}
