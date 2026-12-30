import { useState } from 'react';
import { assetUrl, humanize } from '@/assets/registry';
import { ModelViewer } from '@/components/assets/ModelViewer';
import { useAssetJson } from '@/components/assets/useAssets';

const MODELS = ['full-plant', 'dam-spillway', 'francis-cutaway', 'generator-24pole', 'gsu-transformer', 'turbine-trio'];

interface ArManifest {
  modelUrl: string;
  title: string;
  tabletopScale: string;
  maxSpanMeters: number;
  hotspots: { slot: string; pos: [number, number, number]; label: string }[];
}

/** Android opens the model in the phone's own AR viewer; other devices keep the 3D view. */
function arLink(model: string, title: string): string | null {
  if (!/Android/i.test(navigator.userAgent) || window.location.protocol !== 'https:') return null;
  const file = new URL(assetUrl(model), window.location.href).href;
  return `intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(file)}&mode=ar_preferred&title=${encodeURIComponent(title)}#Intent;scheme=https;package=com.google.android.googlequicksearchbox;action=android.intent.action.VIEW;end;`;
}

export function ArViewer() {
  const [id, setId] = useState(MODELS[0]);
  const { data, error } = useAssetJson<ArManifest>(`data-packs/ar/ar-manifest-${id}.json`);
  const link = data ? arLink(data.modelUrl, data.title) : null;
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-xs text-text-secondary">
        Tabletop model
        <select value={id} onChange={(e) => setId(e.target.value)} className="min-w-0 flex-1 rounded border border-subtle bg-canvas px-2 py-1.5 text-xs text-text-primary">
          {MODELS.map((m) => <option key={m} value={m}>{humanize(m)}</option>)}
        </select>
      </label>
      {error ? <p className="text-xs text-status-warning">This model could not be loaded ({error}).</p> : null}
      {data ? (
        <>
          <ModelViewer key={data.modelUrl} file={data.modelUrl} title={data.title} hotspots={data.hotspots} height={360} />
          <p className="text-xs text-text-secondary">Scale {data.tabletopScale}, up to {data.maxSpanMeters} m wide on a table.</p>
          {link ? <a href={link} className="inline-block rounded border border-cyan-accent px-3 py-1.5 text-xs text-cyan-accent">View in your room</a> : <p className="text-xs text-text-secondary">To place it in your room, open this page on an Android phone.</p>}
        </>
      ) : null}
    </div>
  );
}
