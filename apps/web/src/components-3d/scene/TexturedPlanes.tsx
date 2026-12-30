import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { loadTexture } from '@/components-3d/materials/textureCache';
import { useUiStore } from '@/stores/uiStore';

type V3 = [number, number, number];
const FLAT: V3 = [-Math.PI / 2, 0, 0];
const FACE_X: V3 = [0, Math.PI / 2, 0];
const PIPE_TILT = -1.419;
const noRaycast = () => null;

export function useTexture2D(path: string | null, opts?: { srgb?: boolean; repeat?: boolean }): THREE.Texture | null {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const srgb = opts?.srgb ?? true;
  const repeat = opts?.repeat ?? false;
  useEffect(() => {
    if (!path) {
      setTex(null);
      return;
    }
    let live = true;
    loadTexture(path, { srgb, repeat }).then((t) => live && setTex(t), () => undefined);
    return () => {
      live = false;
    };
  }, [path, srgb, repeat]);
  return tex;
}

interface PlaneDef {
  tex: string;
  at: V3;
  size: [number, number];
  rot?: V3;
}

function Sign({ tex, at, size, rot }: PlaneDef) {
  const map = useTexture2D(`textures/${tex}.png`);
  if (!map) return null;
  return (
    <mesh position={at} rotation={rot} raycast={noRaycast}>
      <planeGeometry args={size} />
      <meshStandardMaterial map={map} transparent alphaTest={0.05} roughness={0.55} metalness={0.1} polygonOffset polygonOffsetFactor={-2} emissive="#ffffff" emissiveMap={map} emissiveIntensity={0.18} />
    </mesh>
  );
}

/** Renders children only while the camera is close enough to read them. */
function NearGroup({ center, range, children }: { center: V3; range: number; children: React.ReactNode }) {
  const [near, setNear] = useState(false);
  const target = useMemo(() => new THREE.Vector3(...center), [center]);
  useFrame(({ camera }) => {
    const now = camera.position.distanceTo(target) < range;
    if (now !== near) setNear(now);
  });
  return near ? <group userData={{ isDecorative: true }}>{children}</group> : null;
}

const WALL = -9.55;
const wall = (tex: string, x: number, y: number, w = 1.8, h = 0.9): PlaneDef => ({ tex, at: [x, y, WALL], size: [w, h] });

const SIGN_GROUPS: { center: V3; range: number; signs: PlaneDef[] }[] = [
  {
    center: [2, 10, 0],
    range: 34,
    signs: [
      wall('decals/decal-generator-nameplate', -6.6, 11.2, 2, 1.25),
      wall('decals/decal-governor-oil-pressure-gauge', -4.4, 11.2),
      wall('decals/decal-co2-fire-warning-plate', -2.4, 11.2),
      wall('decals/decal-powerhouse-safety-signs', -0.3, 11.2, 1.8, 1.8),
      wall('nameplates/plate-unit01-50mw-francis', 1.8, 11.2),
      wall('nameplates/plate-generator-11kv-24pole', 3.8, 11.2),
      wall('nameplates/plate-gsu-60mva-11-132kv', 5.8, 11.2),
      wall('nameplates/plate-governor-hpu-63bar', 7.8, 11.2),
      wall('nameplates/plate-crane-swl-120t', 9.8, 11.2),
      { tex: 'decals/decal-avr-cubicle-front', at: [0, 9.2, -4.3], size: [2.4, 1.9] },
      { tex: 'decals/decal-bearing-oil-sightglass', at: [0, 6.9, 1.75], size: [0.45, 0.45] },
      { tex: 'decals/decal-cooling-pipe-markers', at: [3.95, 9.2, 0], size: [0.9, 0.45], rot: FACE_X },
      { tex: 'decals/decal-terminal-phase-sign', at: [4.4, 9.4, -0.92], size: [1, 0.5] },
      { tex: 'decals/decal-breaker-status-flags', at: [8.6, 9.4, -4.4], size: [1.6, 0.8] },
      { tex: 'decals/decal-crane-swl-stencil', at: [4.07, 17.3, 0], size: [8, 1], rot: FACE_X },
    ],
  },
  {
    center: [0, 1, 0],
    range: 26,
    signs: [
      wall('decals/decal-turbine-data-plate', -6, 5.2, 2.2, 1.4),
      wall('nameplates/plate-penstock-128m-design', -3.6, 5.2),
      wall('nameplates/pipe-iso-cooling-water-green', -7, 3.4, 1.5, 0.75),
      wall('nameplates/pipe-iso-lubrication-oil-amber', -5.2, 3.4, 1.5, 0.75),
      wall('nameplates/pipe-iso-hydraulic-ctrl-orange', -3.4, 3.4, 1.5, 0.75),
      wall('nameplates/pipe-iso-compressed-air-blue', -1.6, 3.4, 1.5, 0.75),
      wall('nameplates/pipe-iso-fire-co2-red', 0.2, 3.4, 1.5, 0.75),
      wall('nameplates/pipe-iso-drainage-dewatering-grey', 2, 3.4, 1.5, 0.75),
      { tex: 'decals/decal-miv-position-dial', at: [-4.8, 0, 2.95], size: [1.4, 1.4] },
    ],
  },
  {
    center: [20, 8, -10],
    range: 42,
    signs: [
      { tex: 'decals/decal-gsu-rating-plate', at: [14.5, 9.6, -8.05], size: [1.7, 1.05] },
      { tex: 'decals/decal-hv-danger-132kv', at: [25.5, 7.6, -7], size: [1.2, 1.2] },
      { tex: 'decals/decal-switchyard-bay-mimic-id', at: [22, 7.6, -7], size: [2.4, 1.2] },
      { tex: 'decals/decal-switchyard-relay-kiosk', at: [29, 7.6, -7], size: [1.2, 1.2] },
    ],
  },
  {
    center: [18, -3, 2],
    range: 45,
    signs: [
      { tex: 'decals/decal-stoplog-bay-numbering', at: [15.1, -1.9, 0], size: [3, 1.5], rot: FACE_X },
      { tex: 'decals/decal-tailrace-twl-staff', at: [24, -2.6, 11.4], size: [2.4, 4.8] },
    ],
  },
  {
    center: [-26, 72, 0],
    range: 70,
    signs: [
      { tex: 'decals/decal-dam-survey-benchmark', at: [-29.5, 92.35, 4], size: [2.4, 2.4], rot: FLAT },
      { tex: 'decals/decal-surge-tank-level-staff', at: [-15, 80, 4.4], size: [4, 8] },
      { tex: 'decals/decal-trash-rack-depth-markers', at: [-36.1, 71, -6], size: [3.4, 6.8], rot: [0, -Math.PI / 2, 0] },
      { tex: 'decals/decal-penstock-flow-stencil', at: [-10.1, 30, 2.3], size: [8, 2], rot: [0, 0, PIPE_TILT] },
    ],
  },
];

interface ReliefDef extends PlaneDef {
  color: string;
  metal?: number;
}
const relief = (tex: string, at: V3, size: [number, number], color: string, rot?: V3, metal = 0.1): ReliefDef => ({ tex: `normal-decals/ndec-${tex}`, at, size, color, rot, metal });

const RELIEFS: { center: V3; range: number; items: ReliefDef[] }[] = [
  {
    center: [2, 9, 0],
    range: 30,
    items: [
      relief('cable-gland-plate', [2.6, 9.1, -4.32], [0.9, 0.9], '#344456', undefined, 0.5),
      relief('ventilation-louver-grill', [-2.6, 9.1, -4.32], [1.1, 1.1], '#2A3644', undefined, 0.5),
      relief('drainage-floor-grate', [8, 8.09, 0], [2, 2], '#3A4652', FLAT, 0.6),
      relief('oil-stain-drip-subtle', [6.4, 8.09, 2.6], [1.6, 1.6], '#33404C', FLAT),
      relief('hex-bolt-circle-12', [0, 5.78, 0], [1.5, 1.5], '#7E8F9F', FLAT, 0.85),
      relief('expansion-joint-gap', [11, 11.4, -9.54], [1, 3], '#3A4652'),
    ],
  },
  {
    center: [-6, 4, 0],
    range: 30,
    items: [
      relief('inspection-manhole-hatch', [-5.6, 2, 2], [1.1, 1.1], '#3D4E5E', [0, 0, PIPE_TILT], 0.6),
      relief('weld-seam-bead', [-7.35, 12, 2.25], [3.4, 0.7], '#3D4E5E', undefined, 0.6),
      relief('cavitation-pitting-cluster', [0, -1.35, 1.4], [0.8, 0.8], '#8593A0', undefined, 0.8),
    ],
  },
  {
    center: [-24, 50, 20],
    range: 90,
    items: [
      relief('concrete-form-tie-holes', [-13.4, 74, 4.35], [3, 3], '#5B6773'),
      relief('rust-streak-weeping', [-16.8, 70, 4.3], [2, 4], '#5B6773'),
      relief('waterline-mineral-tide', [-37, 84.5, 26.4], [6, 3], '#8A939C', [0, -Math.PI / 2, 0]),
    ],
  },
];

function Relief({ tex, at, size, rot, color, metal }: ReliefDef) {
  const normal = useTexture2D(`textures/${tex}.png`, { srgb: false });
  if (!normal) return null;
  return (
    <mesh position={at} rotation={rot} raycast={noRaycast}>
      <planeGeometry args={size} />
      <meshStandardMaterial color={color} normalMap={normal} roughness={0.55} metalness={metal} polygonOffset polygonOffsetFactor={-1} />
    </mesh>
  );
}

export function Signage() {
  return (
    <>
      {SIGN_GROUPS.map((g) => (
        <NearGroup key={g.signs[0].tex} center={g.center} range={g.range}>
          {g.signs.map((s) => (
            <Sign key={s.tex} {...s} />
          ))}
        </NearGroup>
      ))}
      {RELIEFS.map((g) => (
        <NearGroup key={g.items[0].tex} center={g.center} range={g.range}>
          {g.items.map((r) => (
            <Relief key={r.tex} {...r} />
          ))}
        </NearGroup>
      ))}
    </>
  );
}

const CONTACT: PlaneDef[] = [
  { tex: 'textures/shadows/ao-ground-dam-toe-spillway.png', at: [-10, -7.88, 0], size: [70, 150], rot: FLAT },
  { tex: 'textures/shadows/ao-ground-powerhouse-footprint.png', at: [2, -7.87, 0], size: [32, 30], rot: FLAT },
  { tex: 'textures/shadows/ao-ground-switchyard-yard.png', at: [25.5, 6.46, -12], size: [16, 12], rot: FLAT },
  { tex: 'textures/shadows/ao-ground-gsu-transformer-bund.png', at: [14.5, 6.14, -11.5], size: [11, 10], rot: FLAT },
  { tex: 'textures/shadows/ao-ground-transmission-towers.png', at: [46.5, 6.14, -12], size: [36, 12], rot: FLAT },
  { tex: 'textures/shadows/ao-pit-generator-floor-ring.png', at: [0, 8.08, 0], size: [13, 13], rot: FLAT },
  { tex: 'env/plinth-contact-ao-shadow.png', at: [-10, -10.5, 0], size: [290, 220], rot: FLAT },
];

function ContactShadow({ tex, at, size, rot }: PlaneDef) {
  const map = useTexture2D(tex);
  if (!map) return null;
  return (
    <mesh position={at} rotation={rot} raycast={noRaycast} renderOrder={1}>
      <planeGeometry args={size} />
      <meshBasicMaterial
        map={map}
        transparent
        blending={tex.startsWith('env/') ? THREE.MultiplyBlending : THREE.NormalBlending}
        depthWrite={false}
        polygonOffset
        polygonOffsetFactor={-1}
        toneMapped={false}
        fog={false}
      />
    </mesh>
  );
}

export function ContactShadows() {
  return (
    <group userData={{ isDecorative: true }}>
      {CONTACT.map((c) => (
        <ContactShadow key={c.tex} {...c} />
      ))}
    </group>
  );
}

interface GlowDef extends PlaneDef {
  opacity: number;
  spin?: number;
}
const glow = (tex: string, at: V3, size: [number, number], opacity: number, rot: V3 = FLAT, spin = 0): GlowDef => ({ tex: `textures/${tex}.png`, at, size, opacity, rot, spin });

const NIGHT_GLOWS: GlowDef[] = [
  glow('lightmaps/lm-powerhouse-hall', [2, 13.4, -9.5], [20, 11], 0.75, [0, 0, 0]),
  glow('lightmaps/lm-dam-crest-lamps', [-29.5, 92.5, 0], [130, 16], 0.8, [-Math.PI / 2, 0, Math.PI / 2]),
  glow('lightmaps/lm-control-gallery-glow', [-7.5, 4, -18], [16, 12], 0.6, FACE_X),
  glow('lightmaps/lm-generator-stator-bore', [0, 11.1, 0], [6, 6], 0.5),
  glow('lightmaps/lm-turbine-pit-interior', [0, -1.45, 0], [9, 9], 0.55),
  glow('lightmaps/lm-switchyard-night-flood', [25.5, 6.5, -12], [15, 11], 0.6),
  glow('lightmaps/lm-transformer-bay-night', [14.5, 6.3, -11.5], [10, 9], 0.7),
  glow('lightmaps/lm-tailrace-water-bounce', [26, -3.4, 2], [26, 17], 0.55),
  glow('cookies/cookie-highbay-led-cone', [8.5, 8.12, 5], [7, 7], 0.35),
  glow('cookies/cookie-grating-floor-shadow', [7.6, 0.75, -4], [8, 8], 0.18),
  glow('cookies/cookie-turbine-blade-gobo', [0, -2, 0], [5, 5], 0.3, FLAT, 0.4),
  glow('cookies/cookie-warning-beacon-sweep', [58.5, 20.9, -12], [16, 16], 0.5, FLAT, 1.6),
  glow('cookies/cookie-caustic-water-spot', [46, -4.4, 2], [18, 18], 0.3, FLAT, 0.05),
];

function Glow({ tex, at, size, rot, opacity, spin }: GlowDef) {
  const map = useTexture2D(tex);
  const ref = useRef<THREE.Mesh>(null);
  const reduced = useUiStore((s) => s.reducedMotion);
  useFrame((_, dt) => {
    if (spin && !reduced && ref.current) ref.current.rotateZ(spin * dt);
  });
  if (!map) return null;
  return (
    <mesh ref={ref} position={at} rotation={rot} raycast={noRaycast} renderOrder={4}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={map} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
}

export function NightLights() {
  return (
    <group userData={{ isDecorative: true }}>
      {NIGHT_GLOWS.map((g) => (
        <Glow key={g.tex} {...g} />
      ))}
    </group>
  );
}

/** Drifting cloud shadow over the reservoir and dam. */
export function CloudShadow() {
  const mask = useTexture2D('textures/cookies/cookie-cloud-valley-shadow.png', { srgb: false });
  const ref = useRef<THREE.Mesh>(null);
  const reduced = useUiStore((s) => s.reducedMotion);
  useFrame(({ clock }) => {
    if (ref.current && !reduced) ref.current.position.x = -62 + Math.sin(clock.elapsedTime * 0.05) * 14;
  });
  if (!mask) return null;
  return (
    <mesh ref={ref} position={[-62, 86.4, 0]} rotation={FLAT} raycast={noRaycast} renderOrder={3}>
      <planeGeometry args={[56, 130]} />
      <meshBasicMaterial color="#04080c" alphaMap={mask} transparent opacity={0.4} depthWrite={false} />
    </mesh>
  );
}
