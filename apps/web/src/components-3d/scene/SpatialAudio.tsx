import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { assetUrl } from '@/assets/registry';
import { COMPONENT_BOUNDS } from '@/components-3d/scene/componentBounds';
import { usePrefsStore } from '@/stores/prefsStore';
import type { ComponentId } from '@/types/domain';

/** [sound, component it comes from, distance in metres at which it plays at full level] */
const SOURCES: [string, ComponentId, number][] = [
  ['intake-submerged-suction', 'comp-water-intake', 9],
  ['spillway-crest-splash', 'comp-spillway', 12],
  ['penstock-steel-vibration', 'comp-penstock', 8],
  ['spiral-casing-hum', 'comp-spiral-casing', 6],
  ['bearing-oil-film-swish', 'comp-bearings', 3],
  ['slip-ring-brush-whine', 'comp-excitation-system', 3],
  ['radiator-cooling-airflow', 'comp-cooling-system', 4],
  ['gsu-100hz-magnetostriction', 'comp-step-up-transformer', 6],
  ['switchyard-132kv-corona', 'comp-switchyard', 9],
  ['tailrace-river-exit', 'comp-tailrace', 9],
];

/** Machine sounds placed in the scene: they get louder as the camera comes closer. */
export function SpatialAudio() {
  const { camera, scene } = useThree();
  const enabled = usePrefsStore((s) => s.audioEnabled);
  const volume = usePrefsStore((s) => s.volume);

  useEffect(() => {
    if (!enabled) return;
    const listener = new THREE.AudioListener();
    listener.setMasterVolume(volume);
    camera.add(listener);
    const group = new THREE.Group();
    group.userData.isDecorative = true;
    scene.add(group);
    const loader = new THREE.AudioLoader();
    let live = true;
    const sounds = SOURCES.map(([name, id, near]) => {
      const sound = new THREE.PositionalAudio(listener);
      const [min, max] = COMPONENT_BOUNDS[id];
      sound.position.set((min[0] + max[0]) / 2, (min[1] + max[1]) / 2, (min[2] + max[2]) / 2);
      sound.setRefDistance(near);
      sound.setRolloffFactor(1.6);
      sound.setLoop(true);
      sound.setVolume(0.6);
      group.add(sound);
      loader.load(assetUrl(`audio/spatial-3d/pos-${name}.ogg`), (buffer) => {
        if (!live) return;
        sound.setBuffer(buffer);
        sound.play();
      }, undefined, () => undefined);
      return sound;
    });
    // Browsers hold audio until the first gesture on the page.
    const resume = () => void listener.context.resume();
    window.addEventListener('pointerdown', resume);
    return () => {
      live = false;
      window.removeEventListener('pointerdown', resume);
      sounds.forEach((s) => {
        if (s.isPlaying) s.stop();
        s.disconnect();
      });
      scene.remove(group);
      camera.remove(listener);
    };
  }, [enabled, volume, camera, scene]);
  return null;
}
