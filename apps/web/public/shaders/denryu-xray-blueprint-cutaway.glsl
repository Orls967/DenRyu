// DENRYU Wave 2 Custom Shader — X-Ray Blueprint Cutaway Ghost Shell (W2-SHD-002)
// Target: ComponentGroup.tsx (transparentIds shells)
// Uniforms: uRimColor (vec3), uOpacity (float), uGridScale (float)

// === VERTEX SHADER ===
varying vec3 vWorldPos;
varying vec3 vNormalView;
varying vec3 vViewDir;

void main() {
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vWorldPos = worldPos.xyz;
  vec4 mvPos = viewMatrix * worldPos;
  vNormalView = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}

// === FRAGMENT SHADER ===
uniform vec3 uRimColor;
uniform float uOpacity;
uniform float uGridScale;
varying vec3 vWorldPos;
varying vec3 vNormalView;
varying vec3 vViewDir;

void main() {
  float ndotv = abs(dot(normalize(vNormalView), normalize(vViewDir)));
  float fresnel = pow(1.0 - ndotv, 2.4);
  float scan = smoothstep(0.94, 1.0, abs(sin(vWorldPos.y * uGridScale * 3.14159)));
  vec3 baseCol = vec3(0.06, 0.11, 0.17);
  vec3 col = mix(baseCol, uRimColor, clamp(fresnel * 0.9 + scan * 0.25, 0.0, 1.0));
  float alpha = clamp((0.12 + 0.68 * fresnel + 0.12 * scan) * uOpacity, 0.04, 0.85);
  gl_FragColor = vec4(col, alpha);
}
