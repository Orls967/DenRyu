// DENRYU — Water Surface Shader (Reservoir, Tailrace, Downstream Channel)
// Supports dual-scrolling normal ripples, Fresnel specular sky bounce, reducedMotion freeze, and clipping planes.
// Mount target: SubAReservoirDam.tsx (comp-reservoir), SubFDischarge.tsx (comp-tailrace, comp-downstream-channel)

// === VERTEX SHADER ===
/*
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
#include <clipping_planes_pars_vertex>

void main() {
  vUv = uv;
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPosition.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  vec4 mvPosition = viewMatrix * worldPosition;
  gl_Position = projectionMatrix * mvPosition;
  #include <clipping_planes_vertex>
}
*/

// === FRAGMENT SHADER ===
uniform float uTime;
uniform float uFlowSpeed;
uniform float uReducedMotion;
uniform float uOpacity;
uniform vec3 uDeepColor;      // #1F6FB8
uniform vec3 uShallowColor;   // #2F8FD0
uniform vec3 uHighlightColor; // #36C5D9
uniform sampler2D uNormalMap; // /textures/vfx/water-reservoir-normal.png

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
#include <clipping_planes_pars_fragment>

void main() {
  #include <clipping_planes_fragment>
  float t = mix(uTime * max(0.15, uFlowSpeed), 0.0, uReducedMotion);
  vec2 uv1 = vUv * 4.5 + vec2(t * 0.045, t * 0.018);
  vec2 uv2 = vUv * 7.2 + vec2(-t * 0.032, t * 0.041);

  vec3 n1 = texture2D(uNormalMap, uv1).rgb * 2.0 - 1.0;
  vec3 n2 = texture2D(uNormalMap, uv2).rgb * 2.0 - 1.0;
  vec3 ripple = normalize(vec3((n1.xy + n2.xy) * 0.35, 1.0));
  vec3 N = normalize(vWorldNormal + vec3(ripple.x, 0.0, ripple.y) * 0.25);

  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(vec3(55.0, 95.0, 65.0));
  vec3 H = normalize(L + V);

  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);
  float spec = pow(max(dot(N, H), 0.0), 64.0) * 0.65;
  vec3 col = mix(uDeepColor, uShallowColor, 0.35 + 0.65 * fresnel);
  col += uHighlightColor * (fresnel * 0.35 + spec);

  gl_FragColor = vec4(col, uOpacity);
}
