import { useEffect, useRef, useState } from 'react';
import { Images } from 'lucide-react';
import { cameraAssets } from '@/assets/registry';
import { ANATOMY_CAMERA_MENU } from '@/components-3d/presets';
import { AssetIcon } from '@/components/assets/AssetIcon';
import { AssetImage } from '@/components/assets/AssetImage';
import { uiSound } from '@/services/audio';
import { useAnatomyStore } from '@/stores/anatomyStore';

/** Camera preset select plus a visual gallery of all twelve viewpoints. */
export function CameraPicker() {
  const active = useAnatomyStore((s) => s.activeCameraPreset);
  const setCameraPreset = useAnatomyStore((s) => s.setCameraPreset);
  const [open, setOpen] = useState(false);
  const [plan, setPlan] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      const t = e.target as Element;
      if (!root.current?.contains(t) && !t.closest('[role="dialog"]')) setOpen(false);
    };
    const key = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('pointerdown', close);
      window.removeEventListener('keydown', key);
    };
  }, [open]);
  const go = (key: string) => {
    uiSound('camera-fly-swoosh');
    setCameraPreset(key);
  };
  return (
    <div ref={root} className="relative flex items-center gap-1.5">
      <AssetIcon src={cameraAssets(active).icon} className="h-4 w-4 text-cyan-accent" />
      <label htmlFor="anatomy-camera-preset" className="sr-only">Camera preset</label>
      <select
        id="anatomy-camera-preset"
        value={active}
        onChange={(e) => go(e.target.value)}
        className="rounded border border-subtle bg-canvas px-2 py-1 text-xs text-text-primary focus:border-cyan-accent focus:outline-none"
      >
        {ANATOMY_CAMERA_MENU.map((preset) => (
          <option key={preset.key} value={preset.key}>{preset.label}</option>
        ))}
      </select>
      <button type="button" aria-label="Browse camera views" aria-expanded={open} title="Browse camera views" onClick={() => setOpen((v) => !v)} className="rounded border border-subtle bg-canvas p-1.5 text-text-secondary hover:border-cyan-accent hover:text-text-primary">
        <Images className="h-3.5 w-3.5" />
      </button>
      {open ? (
        <div className="absolute left-0 top-9 z-40 w-[min(560px,calc(100vw-2rem))] rounded-md border border-subtle bg-surface p-3 shadow-xl">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold">Camera views</span>
            <label className="flex items-center gap-1.5 text-[11px] text-text-secondary">
              <input type="checkbox" checked={plan} onChange={(e) => setPlan(e.target.checked)} className="accent-[#36C5D9]" />
              Show camera position diagrams
            </label>
          </div>
          <div className="grid max-h-[60vh] grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
            {ANATOMY_CAMERA_MENU.map((p) => {
              const art = cameraAssets(p.key);
              return (
                <div key={p.key} className={`overflow-hidden rounded border ${p.key === active ? 'border-cyan-accent' : 'border-subtle'}`}>
                  {plan ? (
                    <AssetImage src={art.diagram} alt={`Camera position for ${p.label}`} zoom />
                  ) : (
                    <button type="button" aria-label={`Go to ${p.label}`} onClick={() => go(p.key)} className="block w-full">
                      <AssetImage src={art.preview} alt="" imgClassName="aspect-video w-full object-cover" />
                    </button>
                  )}
                  <button type="button" onClick={() => go(p.key)} className="flex w-full items-center gap-1.5 px-2 py-1.5 text-left text-[11px] text-text-primary hover:text-cyan-accent">
                    <AssetIcon src={art.icon} className="h-3.5 w-3.5" />
                    <span className="truncate">{p.label}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
