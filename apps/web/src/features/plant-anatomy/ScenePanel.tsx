import { useEffect, useState, type ReactNode } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { assetUrl } from '@/assets/registry';
import {
  BACKDROPS,
  COLOR_GRADES,
  DIAGNOSTICS,
  ENVIRONMENTS,
  MATCAPS,
  RENDER_MODES,
  SEASONS,
  SURFACE_SHADERS,
  VISUAL_PRESETS,
  WEATHERS,
  type Option,
} from '@/components-3d/scene/visualCatalog';
import { PLANT_STATES } from '@/components-3d/scene/layerCatalog';
import { fetchAssetJson } from '@/components/assets/useAssets';
import { useAnatomyStore } from '@/stores/anatomyStore';
import { DEFAULT_SCENE, useSceneStore, type LayerId, type SceneSettings } from '@/stores/sceneStore';

const LAYERS: { id: LayerId; label: string }[] = [
  { id: 'environment', label: 'Surroundings' },
  { id: 'signage', label: 'Signs and plates' },
  { id: 'props', label: 'Hall furnishings' },
  { id: 'hardware', label: 'Detailed hardware' },
  { id: 'auxiliary', label: 'Auxiliary systems' },
  { id: 'piping', label: 'Pipework' },
  { id: 'sensors', label: 'Sensors' },
  { id: 'protection', label: 'Protection' },
  { id: 'tooling', label: 'Maintenance tools' },
  { id: 'siteContext', label: 'Site context' },
  { id: 'markers', label: 'Datums and markers' },
  { id: 'effects', label: 'Flow and field effects' },
];

const selectClass = 'w-full rounded border border-subtle bg-canvas px-2 py-1.5 text-xs text-text-primary focus:border-cyan-accent focus:outline-none';

function Select({ id, label, value, options, none, onChange }: { id: string; label: string; value: string | null; options: Option[]; none?: string; onChange: (v: string | null) => void }) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="text-[11px] text-text-secondary">{label}</label>
      <select id={id} value={value ?? ''} onChange={(e) => onChange(e.target.value || null)} className={selectClass}>
        {none ? <option value="">{none}</option> : null}
        {options.map((o) => (
          <option key={o.id} value={o.id}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2.5 border-t border-subtle pt-3 first:border-0 first:pt-0">
      <h3 className="text-xs font-semibold text-text-primary">{title}</h3>
      {children}
    </section>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-xs text-text-primary">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-3.5 w-3.5 accent-[#36C5D9]" />
      {label}
    </label>
  );
}

interface PresetPack {
  uniforms: { env?: string; exposure?: number };
}

/** Everything about how the plant is drawn: models, layers, light, condition and analysis styles. */
export function ScenePanel() {
  const [open, setOpen] = useState(false);
  const scene = useSceneStore();
  const { patch, toggleLayer, resetScene } = scene;
  const selectComponent = useAnatomyStore((s) => s.selectComponent);
  const setCameraPreset = useAnatomyStore((s) => s.setCameraPreset);
  const setRunnerMode = useAnatomyStore((s) => s.setRunnerMode);
  // Analysis styles and failure states belong to this page; other pages show the healthy plant.
  useEffect(
    () => () =>
      useSceneStore.getState().patch({ matcap: null, surfaceShader: null, diagnostic: null, postEffect: null, plantState: null }),
    [],
  );

  const diagnostic = DIAGNOSTICS.find((d) => d.id === scene.diagnostic);
  const shader = SURFACE_SHADERS.find((s) => s.id === scene.surfaceShader || s.id === scene.postEffect);

  const only = (partial: Partial<SceneSettings>) => patch({ matcap: null, surfaceShader: null, diagnostic: null, postEffect: null, ...partial });

  const applyPreset = async (file: string | null) => {
    const preset = VISUAL_PRESETS.find((p) => p.file === file);
    resetScene();
    if (!preset) return;
    const { effects, ...rest } = preset.patch as Partial<SceneSettings> & { effects?: boolean };
    const pack = await fetchAssetJson<PresetPack>(preset.file).catch(() => null);
    patch({
      ...rest,
      shaderPreset: preset.file,
      ...(pack?.uniforms.env ? { environment: pack.uniforms.env } : {}),
      ...(effects ? { layers: { ...DEFAULT_SCENE.layers, effects: true } } : {}),
    });
    const target = DIAGNOSTICS.find((d) => d.id === rest.diagnostic)?.targets[0];
    if (target) selectComponent(target, { focusCamera: true });
  };

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="absolute right-2.5 top-2.5 z-20 inline-flex items-center gap-1.5 rounded border border-subtle bg-surface/95 px-2.5 py-1.5 text-xs text-text-primary hover:border-cyan-accent"
      >
        <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-accent" />
        View settings
      </button>
      {open ? (
        <div role="dialog" aria-label="View settings" className="absolute bottom-2.5 right-2.5 top-2.5 z-30 w-72 max-w-[calc(100%-1.25rem)] space-y-4 overflow-y-auto rounded-md border border-subtle bg-surface p-3.5 shadow-xl">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold">View settings</h2>
            <button type="button" aria-label="Close view settings" onClick={() => setOpen(false)} className="rounded border border-subtle p-1 hover:border-cyan-accent"><X className="h-3.5 w-3.5" /></button>
          </div>

          <Section title="Quick looks">
            <Select id="vs-preset" label="Preset" value={scene.shaderPreset} none="Custom" options={VISUAL_PRESETS.map((p) => ({ id: p.file, label: p.label }))} onChange={(v) => void applyPreset(v)} />
          </Section>

          <Section title="Model">
            <Select id="vs-mode" label="Geometry" value={scene.renderMode} options={RENDER_MODES} onChange={(v) => patch({ renderMode: (v ?? 'standard') as SceneSettings['renderMode'] })} />
            <Select id="vs-state" label="Plant condition" value={scene.plantState} none="Normal operation" options={PLANT_STATES} onChange={(v) => {
              patch({ plantState: v });
              const st = PLANT_STATES.find((p) => p.id === v);
              if (st) setCameraPreset(st.camera);
            }} />
            <Check label="Open up shells in section cut" checked={scene.cutawayModels} onChange={(v) => patch({ cutawayModels: v })} />
          </Section>

          <Section title="Layers">
            <div className="grid grid-cols-1 gap-1.5">
              {LAYERS.map((l) => (
                <Check key={l.id} label={l.label} checked={scene.layers[l.id]} onChange={() => toggleLayer(l.id)} />
              ))}
            </div>
          </Section>

          <Section title="Light and weather">
            <Select id="vs-env" label="Reflections" value={scene.environment} options={ENVIRONMENTS} onChange={(v) => v && patch({ environment: v })} />
            <Select id="vs-sky" label="Backdrop" value={scene.backdrop} none="Plain dark" options={BACKDROPS} onChange={(v) => {
              patch({ backdrop: v });
              if (v) setCameraPreset('cam-preset-dam-overview'); // The horizon is in frame from here.
            }} />
            <Select id="vs-season" label="Surface season" value={scene.season} options={SEASONS} onChange={(v) => patch({ season: (v ?? 'standard') as SceneSettings['season'] })} />
            <Select id="vs-weather" label="Weather sound" value={scene.weather} options={WEATHERS} onChange={(v) => patch({ weather: (v ?? 'clear') as SceneSettings['weather'] })} />
            <Check label="Night lighting" checked={scene.nightLights} onChange={(v) => patch({ nightLights: v })} />
          </Section>

          <Section title="Materials">
            <Check label="Surface textures" checked={scene.texturedMaterials} onChange={(v) => patch({ texturedMaterials: v, qualityChecked: true, qualityReduced: false })} />
            {scene.qualityReduced ? <p className="text-[11px] text-text-secondary">Textures and reflections are off to keep the 3D view smooth on this device.</p> : null}
            <Check label="High texture detail" checked={scene.materialDetail === 'high'} onChange={(v) => patch({ materialDetail: v ? 'high' : 'standard' })} />
            <Select id="vs-matcap" label="Inspection finish" value={scene.matcap} none="Off" options={MATCAPS} onChange={(v) => only({ matcap: v })} />
          </Section>

          <Section title="Analysis">
            <div className="space-y-1">
              <label htmlFor="vs-diag" className="text-[11px] text-text-secondary">Overlay</label>
              <select
                id="vs-diag"
                value={scene.diagnostic ?? ''}
                className={selectClass}
                onChange={(e) => {
                  const next = DIAGNOSTICS.find((d) => d.id === e.target.value);
                  only({ diagnostic: next?.id ?? null });
                  if (next) {
                    setRunnerMode('normal');
                    selectComponent(next.targets[0], { focusCamera: true });
                  }
                }}
              >
                <option value="">Off</option>
                {[...new Set(DIAGNOSTICS.map((d) => d.group))].map((g) => (
                  <optgroup key={g} label={g}>
                    {DIAGNOSTICS.filter((d) => d.group === g).map((d) => (
                      <option key={d.id} value={d.id}>{d.label}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <Select id="vs-shader" label="Effect on selected part" value={shader?.id ?? null} none="Off" options={SURFACE_SHADERS} onChange={(v) => {
              const next = SURFACE_SHADERS.find((s) => s.id === v);
              only(next?.screen ? { postEffect: next.id } : { surfaceShader: next?.id ?? null });
              if (next && !next.screen) {
                setRunnerMode('normal');
                selectComponent(next.target, { focusCamera: true });
              }
            }} />
            <Select id="vs-grade" label="Colour grade" value={scene.colorGrade} none="Off" options={COLOR_GRADES} onChange={(v) => patch({ colorGrade: v })} />
          </Section>

          <button type="button" onClick={resetScene} className="w-full rounded border border-subtle bg-elevated px-3 py-1.5 text-xs text-text-primary hover:border-cyan-accent">Restore default view</button>
        </div>
      ) : null}
      {diagnostic ? (
        <div className="absolute bottom-2.5 left-2.5 z-10 max-w-[260px] rounded border border-subtle bg-surface/95 p-2.5 text-[11px] text-text-secondary">
          <div className="text-xs font-medium text-text-primary">{diagnostic.label}</div>
          {diagnostic.scaleImage ? (
            <>
              <img src={assetUrl(diagnostic.scaleImage)} alt="" className="mt-1.5 h-2.5 w-full rounded-sm" />
              <div className="mt-0.5 flex justify-between"><span>{diagnostic.scaleEnds?.[0] ?? 'Low'}</span><span>{diagnostic.scaleEnds?.[1] ?? 'High'}</span></div>
            </>
          ) : null}
          <p className="mt-1">Teaching illustration, not a computed field.</p>
        </div>
      ) : null}
    </>
  );
}
