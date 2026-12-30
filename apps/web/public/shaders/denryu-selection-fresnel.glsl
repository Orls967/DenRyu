// DENRYU — Component Selection Rim Highlight & Isolate Ghost Blueprint Shader
// Calibrated to DESIGN.md Section 4.1 (Hover 0.25, Selected 0.55, Isolated Ghost 0.08 opacity)
// Mount target: ComponentGroup.tsx

uniform vec3 uRimColor;       // #36C5D9 (Selected/Hover) or #F5B942 (Journey Highlight)
uniform float uRimIntensity;  // 0.0 normal | 0.25 hover | 0.55 selected
uniform float uGhostMode;     // 1.0 when unrelated component dimmed during Isolate
uniform float uGhostOpacity;  // 0.08 default

varying vec3 vWorldPos;
varying vec3 vWorldNormal;

void main() {
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 N = normalize(vWorldNormal);
  float fresnel = pow(1.0 - abs(dot(N, V)), 2.6);

  if (uGhostMode > 0.5) {
    float alpha = mix(uGhostOpacity, uGhostOpacity * 3.2, fresnel);
    gl_FragColor = vec4(mix(vec3(0.18, 0.26, 0.34), uRimColor, fresnel), alpha);
    return;
  }

  vec3 rim = uRimColor * fresnel * uRimIntensity;
  gl_FragColor = vec4(rim, clamp(fresnel * uRimIntensity, 0.0, 0.85));
}
