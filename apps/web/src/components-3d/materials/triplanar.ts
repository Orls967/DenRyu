import * as THREE from 'three';
import { loadTexture } from '@/components-3d/materials/textureCache';
import type { SurfaceSpec } from '@/components-3d/materials/surfaceRules';

export type SurfaceDetail = 'standard' | 'high';

const VERTEX_PARS = /* glsl */ `
varying vec3 vSurfP;
varying vec3 vSurfN;
#include <common>`;

const VERTEX_MAIN = /* glsl */ `
#include <begin_vertex>
vec3 surfScale = vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));
#ifdef USE_INSTANCING
surfScale *= vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
#endif
vSurfP = position * surfScale;
vSurfN = normal;`;

const FRAGMENT_PARS = /* glsl */ `
uniform sampler2D uSurfAlbedo;
uniform sampler2D uSurfNormal;
uniform float uSurfScale;
uniform float uSurfStrength;
uniform float uSurfTrue;
uniform mat3 normalMatrix;
#ifdef SURF_ORM
uniform sampler2D uSurfOrm;
#endif
#ifdef SURF_EXTRA
uniform sampler2D uSurfExtra;
#endif
varying vec3 vSurfP;
varying vec3 vSurfN;
vec4 surfSample(sampler2D tex, vec3 p, vec3 w) {
  return texture2D(tex, p.zy) * w.x + texture2D(tex, p.xz) * w.y + texture2D(tex, p.xy) * w.z;
}
#include <common>`;

const FRAGMENT_COLOR = /* glsl */ `
#include <map_fragment>
vec3 surfW = pow(abs(normalize(vSurfN)) + 1e-4, vec3(5.0));
surfW /= surfW.x + surfW.y + surfW.z;
vec3 surfUv = vSurfP * uSurfScale;
#ifdef SURF_ALPHA
if (surfSample(uSurfExtra, surfUv, surfW).r < 0.35) discard;
#endif
vec3 surfTexel = surfSample(uSurfAlbedo, surfUv, surfW).rgb;
vec3 surfMean = textureLod(uSurfAlbedo, vec2(0.5), 12.0).rgb;
// The texture modulates the design-token colour, so the palette stays recognisable.
diffuseColor.rgb *= mix(vec3(1.0), clamp(surfTexel / max(surfMean, vec3(0.002)), 0.0, 2.2), uSurfStrength);
diffuseColor.rgb = mix(diffuseColor.rgb, surfTexel, uSurfTrue);
#ifdef SURF_MASK
float surfWear = surfSample(uSurfExtra, surfUv, surfW).r;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.23, 0.16, 0.12), surfWear * 0.75);
#endif`;

const FRAGMENT_ROUGHNESS = /* glsl */ `
#include <roughnessmap_fragment>
#ifdef SURF_ORM
vec3 surfOrm = surfSample(uSurfOrm, surfUv, surfW).rgb;
vec3 surfOrmMean = textureLod(uSurfOrm, vec2(0.5), 12.0).rgb;
roughnessFactor = clamp(roughnessFactor * surfOrm.g / max(surfOrmMean.g, 0.05), 0.05, 1.0);
diffuseColor.rgb *= mix(1.0, surfOrm.r, 0.7);
#endif
#ifdef SURF_ANISO
roughnessFactor = clamp(roughnessFactor * (0.7 + 0.6 * surfSample(uSurfExtra, surfUv, surfW).r), 0.05, 1.0);
#endif`;

const FRAGMENT_NORMAL = /* glsl */ `
#include <normal_fragment_maps>
vec3 surfNx = texture2D(uSurfNormal, surfUv.zy).xyz * 2.0 - 1.0;
vec3 surfNy = texture2D(uSurfNormal, surfUv.xz).xyz * 2.0 - 1.0;
vec3 surfNz = texture2D(uSurfNormal, surfUv.xy).xyz * 2.0 - 1.0;
vec3 surfDelta = vec3(0.0, surfNx.y, surfNx.x) * surfW.x + vec3(surfNy.x, 0.0, surfNy.y) * surfW.y + vec3(surfNz.x, surfNz.y, 0.0) * surfW.z;
normal = normalize(normal + normalMatrix * surfDelta * 0.7 * uSurfStrength);`;

type SurfaceUniforms = Record<string, { value: unknown }>;
type Patched = THREE.MeshStandardMaterial & { userData: { surfaceKey?: string } };

/**
 * One uniform set per material for its whole life. Three reuses a compiled program when the
 * cache key matches and then skips `onBeforeCompile`, so new textures must land in the same objects.
 */
const uniformSets = new WeakMap<THREE.Material, SurfaceUniforms>();

export function clearSurface(material: THREE.MeshStandardMaterial): void {
  const m = material as Patched;
  if (!m.userData.surfaceKey) return;
  delete m.userData.surfaceKey;
  const uniforms = uniformSets.get(m);
  m.onBeforeCompile = (shader) => void Object.assign(shader.uniforms, uniforms);
  m.customProgramCacheKey = () => '';
  m.needsUpdate = true;
}

/** Adds world-scaled triplanar detail to a standard material without needing UVs. */
export async function applySurface(material: THREE.MeshStandardMaterial, spec: SurfaceSpec, detail: SurfaceDetail): Promise<void> {
  const m = material as Patched;
  const key = `${spec.set}|${spec.scale}|${spec.strength}|${spec.trueColor}|${detail}`;
  if (m.userData.surfaceKey === key) return;
  m.userData.surfaceKey = key;
  const size = detail === 'high' ? 1024 : 512;
  // Normal detail uses the light copies written by scripts/build-light-textures.mjs.
  const map = (name: string) => (detail === 'high' ? `textures/${spec.set}/${name}.png` : `textures-512/${spec.set}/${name}.webp`);
  try {
    const [albedo, normal, orm, extra] = await Promise.all([
      loadTexture(map('albedo'), { srgb: true, size }),
      loadTexture(map('normal'), { size }),
      detail === 'high' ? loadTexture(map('orm'), { size }) : null,
      spec.extra && (detail === 'high' || spec.extra !== 'anisotropy') ? loadTexture(map(spec.extra), { size }) : null,
    ]);
    if (m.userData.surfaceKey !== key) return;
    const defines = [
      orm ? '#define SURF_ORM' : '',
      extra ? '#define SURF_EXTRA' : '',
      extra ? { alpha: '#define SURF_ALPHA', anisotropy: '#define SURF_ANISO', mask: '#define SURF_MASK' }[spec.extra!] : '',
    ].join('\n');
    const uniforms = uniformSets.get(m) ?? {};
    uniformSets.set(m, uniforms);
    const values: Record<string, unknown> = {
      uSurfAlbedo: albedo,
      uSurfNormal: normal,
      uSurfOrm: orm,
      uSurfExtra: extra,
      uSurfScale: spec.scale,
      uSurfStrength: spec.strength ?? 1,
      uSurfTrue: spec.trueColor ?? 0,
    };
    for (const [name, value] of Object.entries(values)) {
      if (uniforms[name]) uniforms[name].value = value;
      else uniforms[name] = { value };
    }
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader.replace('#include <common>', VERTEX_PARS).replace('#include <begin_vertex>', VERTEX_MAIN);
      shader.fragmentShader = `${defines}\n${shader.fragmentShader}`
        .replace('#include <common>', FRAGMENT_PARS)
        .replace('#include <map_fragment>', FRAGMENT_COLOR)
        .replace('#include <roughnessmap_fragment>', FRAGMENT_ROUGHNESS)
        .replace('#include <normal_fragment_maps>', FRAGMENT_NORMAL);
    };
    m.customProgramCacheKey = () => `surf|${defines}`;
    m.needsUpdate = true;
  } catch {
    // A missing texture leaves the flat design-token colour in place.
  }
}
