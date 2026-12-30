// DENRYU Wave 2 Custom Shader — Stencil Section-Cut Hatch & Rim Cap (W2-SHD-006)
// Target: PlantScene.tsx (AnatomyToolbar Section Cut X/Y/Z cap plane)
// Uniforms: uRimColor (vec3), uHatchScale (float), uLineWidth (float)

// === VERTEX SHADER ===
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}

// === FRAGMENT SHADER ===
uniform vec3 uRimColor;
uniform float uHatchScale;
uniform float uLineWidth;
varying vec3 vWorldPos;

void main() {
  float diag = fract((vWorldPos.x + vWorldPos.y + vWorldPos.z) * uHatchScale);
  float stripe = 1.0 - smoothstep(uLineWidth, uLineWidth + 0.04, abs(diag - 0.5));
  vec3 fillCol = vec3(0.08, 0.12, 0.16);
  vec3 col = mix(fillCol, uRimColor, stripe * 0.85);
  gl_FragColor = vec4(col, 0.96);
}
