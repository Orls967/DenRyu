import * as THREE from 'three';
import { assetUrl } from '@/assets/registry';
import { loadTexture } from '@/components-3d/materials/textureCache';

/** Supplies every varying the GLSL library reads, plus instancing and clipping support. */
const VERTEX = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vNormalView;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec3 vLocalPos;
varying vec3 vViewDir;
varying float vDepth;
#include <clipping_planes_pars_vertex>
void main() {
  mat4 im = mat4(1.0);
  #ifdef USE_INSTANCING
  im = instanceMatrix;
  #endif
  vUv = uv;
  vLocalPos = position;
  vec4 worldPosition = modelMatrix * im * vec4(position, 1.0);
  vec4 mvPosition = viewMatrix * worldPosition;
  vWorldPos = worldPosition.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * mat3(im) * normal);
  vNormal = normalize(mat3(viewMatrix) * vWorldNormal);
  vNormalView = vNormal;
  vViewDir = normalize(-mvPosition.xyz);
  vDepth = clamp((86.0 - vWorldPos.y) / 86.0, 0.0, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <clipping_planes_vertex>
}`;

const sources = new Map<string, Promise<string>>();
export function loadGlsl(path: string): Promise<string> {
  let p = sources.get(path);
  if (!p) {
    p = fetch(assetUrl(path)).then((r) => {
      if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
      return r.text();
    });
    sources.set(path, p);
  }
  return p;
}

/** The core files bundle both stages; the wave files hold a fragment stage only. */
export function fragmentOf(source: string): string {
  const marker = source.indexOf('// === FRAGMENT SHADER ===');
  let frag = marker >= 0 ? source.slice(marker) : source;
  if (!frag.includes('clipping_planes_pars_fragment')) {
    frag = frag.replace(/void main\(\)\s*\{/, '#include <clipping_planes_pars_fragment>\nvoid main() {\n#include <clipping_planes_fragment>');
  }
  // Back faces need flipped normals, as three's own double-sided materials do.
  const lines = frag.split('\n');
  const last = lines.reduce((acc, line, i) => (/^\s*varying\b/.test(line) ? i : acc), -1);
  if (last < 0) return frag;
  return [
    ...lines.slice(0, last + 1),
    'vec3 faceOut(vec3 n) { return gl_FrontFacing ? n : -n; }',
    ...lines.slice(last + 1).map((line) => line.replace(/\b(vNormal|vWorldNormal|vNormalView)\b/g, 'faceOut($1)')),
  ].join('\n');
}

export interface GlslOptions {
  color?: THREE.ColorRepresentation;
  intensity?: number;
  transparent?: boolean;
  additive?: boolean;
  clippingPlanes?: THREE.Plane[];
  uniforms?: Record<string, unknown>;
}

export async function createGlslMaterial(path: string, options: GlslOptions = {}): Promise<THREE.ShaderMaterial> {
  const [source, caustics, waterNormal, ribbon] = await Promise.all([
    loadGlsl(path),
    path.includes('caustics') ? loadTexture('textures/caustics/caustics-frame-01.png', { srgb: true }) : null,
    path.includes('water-surface') ? loadTexture('textures/vfx/water-reservoir-normal.png') : null,
    path.includes('streamline.glsl') ? loadTexture('textures/vfx/streamline-chevron-ribbon.png', { srgb: true }) : null,
  ]);
  const values: Record<string, unknown> = {
    uTime: 0,
    uIntensity: options.intensity ?? 1,
    uFlowScale: 1,
    uBaseColor: new THREE.Color(options.color ?? '#5E6E7E').convertLinearToSRGB(),
    uCausticsTex: caustics,
    uFlowRatioBep: 0.4,
    uOmegaRadS: 1.2,
    uPolePairs: 12,
    uExcitation: 1,
    uSpeedScale: 1,
    uReducedMotion: 0,
    uPrimaryColor: new THREE.Color('#2589D8').convertLinearToSRGB(),
    uRibbonTex: ribbon,
    uRimColor: new THREE.Color('#36C5D9').convertLinearToSRGB(),
    uHatchScale: 1.6,
    uLineWidth: 0.12,
    uRimIntensity: 0.9,
    uGhostMode: 1,
    uGhostOpacity: 0.28,
    uLossMW: 3,
    uMaxMW: 4,
    uFlowSpeed: 1,
    uOpacity: 0.9,
    uDeepColor: new THREE.Color('#1F6FB8').convertLinearToSRGB(),
    uShallowColor: new THREE.Color('#2F8FD0').convertLinearToSRGB(),
    uHighlightColor: new THREE.Color('#36C5D9').convertLinearToSRGB(),
    uNormalMap: waterNormal,
    uGridScale: 1,
    uStripeFreq: 9,
    uAxis: new THREE.Vector3(0, 1, 0),
    ...options.uniforms,
  };
  return new THREE.ShaderMaterial({
    uniforms: Object.fromEntries(Object.entries(values).map(([k, v]) => [k, { value: v }])),
    vertexShader: VERTEX,
    fragmentShader: fragmentOf(source),
    transparent: options.transparent ?? true,
    blending: options.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    side: THREE.DoubleSide,
    clipping: true,
    clippingPlanes: options.clippingPlanes ?? [],
    toneMapped: false,
  });
}

/* ---------------------------------------------------------------- */
/* Diagnostic maps: ramps, masks, overlays and flow maps              */
/* ---------------------------------------------------------------- */

export type DiagnosticKind = 'ramp' | 'mask' | 'overlay' | 'flow';
export type RampField = 'pressure' | 'velocity' | 'elevation' | 'thermal' | 'flux' | 'cavitation' | 'stress' | 'radial';
const FIELD_INDEX: Record<RampField, number> = { pressure: 0, velocity: 1, elevation: 2, thermal: 3, flux: 4, cavitation: 5, stress: 6, radial: 7 };

const DIAGNOSTIC_FRAGMENT = /* glsl */ `
uniform sampler2D uMap;
uniform sampler2D uNoise;
uniform float uTime;
uniform float uScale;
uniform float uIntensity;
uniform vec3 uBaseColor;
uniform vec3 uTint;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
#include <clipping_planes_pars_fragment>
vec4 tri(sampler2D tex, float s) {
  vec3 w = pow(abs(vWorldNormal) + 1e-4, vec3(4.0)); w /= w.x + w.y + w.z;
  return texture2D(tex, vWorldPos.zy * s) * w.x + texture2D(tex, vWorldPos.xz * s) * w.y + texture2D(tex, vWorldPos.xy * s) * w.z;
}
float field() {
  float r = length(vWorldPos.xz);
  float th = atan(vWorldPos.z, vWorldPos.x);
  #if FIELD == 0
  return clamp((86.0 - vWorldPos.y) / 92.0, 0.0, 1.0);
  #elif FIELD == 1
  return vWorldPos.x > 10.0 ? 0.2 : clamp(0.25 + (66.0 - vWorldPos.y) / 100.0, 0.0, 1.0);
  #elif FIELD == 2
  return clamp((vWorldPos.y + 8.0) / 104.0, 0.0, 1.0);
  #elif FIELD == 3
  return clamp(1.0 - abs(r - 2.7) / 2.4 + 0.12 * sin(vWorldPos.y * 5.0), 0.0, 1.0);
  #elif FIELD == 4
  return 0.5 + 0.5 * sin(12.0 * th - uTime * 1.5);
  #elif FIELD == 5
  return clamp(0.55 - (r - 0.9) * 0.5 + vWorldPos.y * 0.6, 0.0, 1.0);
  #elif FIELD == 6
  return clamp(abs(fract(th * 2.069) - 0.5) + 0.35 * abs(vWorldPos.y), 0.0, 1.0);
  #else
  return clamp(r / 5.0, 0.0, 1.0);
  #endif
}
void main() {
  #include <clipping_planes_fragment>
  float shade = 0.45 + 0.55 * clamp(dot(normalize(gl_FrontFacing ? vNormal : -vNormal), normalize(vec3(0.3, 0.6, 0.75))), 0.0, 1.0);
  vec3 col;
  #if KIND == 0
  col = texture2D(uMap, vec2(mix(0.01, 0.99, field()), 0.5)).rgb * shade;
  #elif KIND == 1
  float m = tri(uMap, uScale).r;
  col = mix(uBaseColor * shade, uTint, clamp(m * uIntensity, 0.0, 1.0));
  #elif KIND == 2
  vec4 o = tri(uMap, uScale);
  col = mix(uBaseColor * shade, o.rgb, clamp(o.a * uIntensity, 0.0, 1.0));
  #else
  vec2 dir = tri(uMap, uScale).rg * 2.0 - 1.0;
  float a = fract(uTime * 0.35);
  float b = fract(uTime * 0.35 + 0.5);
  vec2 p = vWorldPos.xz * uScale * 3.0 + vWorldPos.y * uScale * vec2(1.7, 2.3);
  float n = mix(texture2D(uNoise, p - dir * a * 0.35).r, texture2D(uNoise, p - dir * b * 0.35).r, abs(1.0 - 2.0 * a));
  col = mix(vec3(0.08, 0.3, 0.55), vec3(0.5, 0.92, 1.0), smoothstep(0.35, 0.75, n)) * (0.6 + 0.4 * shade);
  #endif
  gl_FragColor = vec4(col, 1.0);
}`;

export interface DiagnosticSpec {
  kind: DiagnosticKind;
  texture: string;
  field?: RampField;
  noise?: string;
  scale?: number;
  tint?: string;
}

export async function createDiagnosticMaterial(spec: DiagnosticSpec, clippingPlanes?: THREE.Plane[]): Promise<THREE.ShaderMaterial> {
  const [map, noise] = await Promise.all([loadTexture(spec.texture, { repeat: spec.kind !== 'ramp' }), spec.noise ? loadTexture(spec.noise) : null]);
  return new THREE.ShaderMaterial({
    defines: { KIND: { ramp: 0, mask: 1, overlay: 2, flow: 3 }[spec.kind], FIELD: FIELD_INDEX[spec.field ?? 'pressure'] },
    uniforms: {
      uMap: { value: map },
      uNoise: { value: noise },
      uTime: { value: 0 },
      uScale: { value: spec.scale ?? 0.2 },
      uIntensity: { value: 1 },
      uBaseColor: { value: new THREE.Color('#6E7E8E').convertLinearToSRGB() },
      uTint: { value: new THREE.Color(spec.tint ?? '#F5B942').convertLinearToSRGB() },
    },
    vertexShader: VERTEX,
    fragmentShader: DIAGNOSTIC_FRAGMENT,
    side: THREE.DoubleSide,
    clipping: true,
    clippingPlanes: clippingPlanes ?? [],
    toneMapped: false,
  });
}
