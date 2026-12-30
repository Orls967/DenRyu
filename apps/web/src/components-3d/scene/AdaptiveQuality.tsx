import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { WebGLRenderer } from 'three';
import { useSceneStore } from '@/stores/sceneStore';

const WARM_UP_MS = 800;
const SAMPLES = 10;
/** Slower than about 18 frames per second. */
const SLOW_FRAME_MS = 55;

const REDUCED = { qualityChecked: true, qualityReduced: true, texturedMaterials: false };

/** Browsers without a usable GPU draw WebGL on the CPU; start those in the light setting. */
export function reduceForSoftwareRenderer(gl: WebGLRenderer): void {
  const ctx = gl.getContext();
  const info = ctx.getExtension('WEBGL_debug_renderer_info');
  const name = info ? String(ctx.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
  const { qualityChecked, patch } = useSceneStore.getState();
  if (!qualityChecked && /swiftshader|llvmpipe|softpipe|basic render/i.test(name)) patch(REDUCED);
}

/** Turns surface textures and reflections off once per visit when the device cannot keep up. The user can turn them back on. */
export function AdaptiveQuality() {
  const start = useRef(0);
  const last = useRef(0);
  const frames = useRef<number[]>([]);

  useFrame(() => {
    const scene = useSceneStore.getState();
    if (scene.qualityChecked) return;
    const now = performance.now();
    start.current ||= now;
    const gap = now - last.current;
    last.current = now;
    if (now - start.current < WARM_UP_MS || document.hidden) return;
    frames.current.push(gap);
    if (frames.current.length < SAMPLES) return;
    const median = frames.current.sort((a, b) => a - b)[SAMPLES / 2];
    // Judge only a scene that is already drawing textures and has finished loading them.
    if (now - start.current < 4000 && median <= SLOW_FRAME_MS) {
      frames.current = [];
      return;
    }
    scene.patch(median > SLOW_FRAME_MS ? REDUCED : { qualityChecked: true });
  });
  return null;
}
