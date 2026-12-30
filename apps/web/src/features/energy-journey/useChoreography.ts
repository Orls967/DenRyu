import { useEffect, useMemo, useState } from 'react';
import { useAssetJson } from '@/components/assets/useAssets';
import { useUiStore } from '@/stores/uiStore';
import type { ComponentId } from '@/types/domain';

export interface Choreography {
  id: string;
  title: string;
  cameraPresetKey: string;
  durationSeconds: number;
  highlightedComponentIds: ComponentId[];
  transparentShellIds: ComponentId[];
  keyframes: { t: number; explodeFactor: number; orbitOffsetDeg: number; flowMode: string }[];
}

export interface CameraTour {
  assetId: string;
  name: string;
  loop: boolean;
  durationSec: number;
  keyframes: { t: number; pos: [number, number, number]; target: [number, number, number]; label: string }[];
}

const lerpAt = (frames: Choreography['keyframes'], t: number) => {
  const i = Math.max(1, frames.findIndex((f) => f.t >= t));
  const a = frames[i - 1];
  const b = frames[i] ?? a;
  const k = b.t === a.t ? 0 : (t - a.t) / (b.t - a.t);
  return a.explodeFactor + (b.explodeFactor - a.explodeFactor) * Math.min(1, Math.max(0, k));
};

/** Plays a choreography pack: slow orbit sweep for the camera plus a brief exploded view. */
export function useChoreography(path: string | null, active: boolean, restartKey: string | number) {
  const { data: pack } = useAssetJson<Choreography>(path);
  const reducedMotion = useUiStore((s) => s.reducedMotion);
  const [explode, setExplode] = useState(0);
  const running = Boolean(pack && active && !reducedMotion);

  useEffect(() => {
    setExplode(0);
    if (!pack || !running) return;
    const started = performance.now();
    const id = window.setInterval(() => {
      const t = (performance.now() - started) / (pack.durationSeconds * 1000);
      setExplode(Number(lerpAt(pack.keyframes, Math.min(1, t)).toFixed(3)));
      if (t >= 1) window.clearInterval(id);
    }, 90);
    return () => window.clearInterval(id);
  }, [pack, running, restartKey]);

  const sweep = useMemo(
    () => (running && pack ? { id: `${pack.id}:${restartKey}`, durationSeconds: pack.durationSeconds, keyframes: pack.keyframes } : null),
    [running, pack, restartKey],
  );
  return { pack, explode, sweep };
}
