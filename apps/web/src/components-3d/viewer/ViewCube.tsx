import { useEffect, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { assetUrl } from '@/assets/registry';

type V3 = [number, number, number];

/** Shared between the in-canvas tracker and the DOM cube. */
export const viewCubeBridge: { element: HTMLDivElement | null; goTo: ((dir: V3) => void) | null } = { element: null, goTo: null };

const inverse = new THREE.Matrix4();

/** Mirrors the camera rotation onto the DOM cube. */
export function ViewCubeTracker() {
  useFrame(({ camera }) => {
    const el = viewCubeBridge.element;
    if (!el) return;
    const e = inverse.copy(camera.matrixWorld).invert().elements;
    el.style.transform = `matrix3d(${e[0]},${-e[1]},${e[2]},0,${-e[4]},${e[5]},${-e[6]},0,${e[8]},${-e[9]},${e[10]},0,0,0,0,1)`;
  });
  return null;
}

const HALF = 32;
const FACES: { img: string; label: string; dir: V3; css: string }[] = [
  { img: 'viewcube-face-right-south', label: 'View from the yard side, +Z', dir: [0, 0.001, 1], css: `translateZ(${HALF}px)` },
  { img: 'viewcube-face-left-north', label: 'View from the gallery side, -Z', dir: [0, 0.001, -1], css: `rotateY(180deg) translateZ(${HALF}px)` },
  { img: 'viewcube-face-back-downstream', label: 'View from downstream, +X', dir: [1, 0.001, 0], css: `rotateY(90deg) translateZ(${HALF}px)` },
  { img: 'viewcube-face-front-upstream', label: 'View from upstream, -X', dir: [-1, 0.001, 0], css: `rotateY(-90deg) translateZ(${HALF}px)` },
  { img: 'viewcube-face-top-plan', label: 'View from above', dir: [0.0001, 1, 0.001], css: `rotateX(90deg) translateZ(${HALF}px)` },
  { img: 'viewcube-face-bottom-sub', label: 'View from below', dir: [0.0001, -0.05, 1], css: `rotateX(-90deg) translateZ(${HALF}px)` },
];

export function ViewCube({ className = '' }: { className?: string }) {
  const ref: MutableRefObject<HTMLDivElement | null> = useRef(null);
  useEffect(() => {
    viewCubeBridge.element = ref.current;
    return () => {
      viewCubeBridge.element = null;
    };
  }, []);
  return (
    <div className={`h-[92px] w-[92px] ${className}`} style={{ perspective: '360px' }} role="group" aria-label="View direction">
      <div ref={ref} className="relative left-[14px] top-[14px] h-16 w-16" style={{ transformStyle: 'preserve-3d' }}>
        {FACES.map((f) => (
          <button
            key={f.img}
            type="button"
            aria-label={f.label}
            title={f.label}
            onClick={() => viewCubeBridge.goTo?.(f.dir)}
            className="absolute inset-0 overflow-hidden opacity-90 hover:opacity-100 focus-visible:outline-offset-0"
            style={{ transform: f.css, backfaceVisibility: 'hidden' }}
          >
            <img src={assetUrl(`textures/gizmo/${f.img}.png`)} alt="" className="h-full w-full" draggable={false} />
          </button>
        ))}
      </div>
    </div>
  );
}
