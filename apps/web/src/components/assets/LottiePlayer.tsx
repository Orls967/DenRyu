import { useEffect, useRef } from 'react';
import { fetchAssetJson } from '@/components/assets/useAssets';
import { useUiStore } from '@/stores/uiStore';

export type LottieName =
  | 'ac-3phase-sine-wave'
  | 'cavitation-bubble-alert'
  | 'energy-cascade-meter'
  | 'francis-runner-loader'
  | 'grid-tower-spark'
  | 'journey-complete-burst'
  | 'magnetic-flux-orbit'
  | 'parity-verified-check'
  | 'synchroscope-lock'
  | 'wasm-engine-boot'
  | 'water-flow-pulse'
  | 'wicket-gate-aperture';

/** Small vector animation. The player loads on demand; reduced motion shows a still frame. */
export function LottiePlayer({ name, className = 'h-10 w-10', loop = true, label }: { name: LottieName; className?: string; loop?: boolean; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useUiStore((s) => s.reducedMotion);
  useEffect(() => {
    if (import.meta.env.VITEST) return;
    let live = true;
    let stop: (() => void) | undefined;
    void Promise.all([import('lottie-web/build/player/lottie_light'), fetchAssetJson<object>(`animations/lottie/lottie-${name}.json`)]).then(
      ([mod, data]) => {
        if (!live || !ref.current) return;
        const anim = mod.default.loadAnimation({ container: ref.current, renderer: 'svg', loop, autoplay: !reducedMotion, animationData: structuredClone(data) });
        if (reducedMotion) anim.goToAndStop(anim.totalFrames / 2, true);
        stop = () => anim.destroy();
      },
      () => undefined, // Decorative: a failed load leaves the space empty.
    );
    return () => {
      live = false;
      stop?.();
    };
  }, [name, loop, reducedMotion]);
  return <div ref={ref} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} className={`shrink-0 ${className}`} />;
}
