// DENRYU Wave 2 Custom Shader — Cavitation Vortex Rope (W2-SHD-001)
// Target: FlowVisualizers.tsx + aux-cavitation-vortex-rope.glb
// Uniforms: uTime (float), uFlowRatioBep (float), uIntensity (float)

// === VERTEX SHADER ===
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormalView;
varying vec3 vViewDir;

void main() {
  vUv = uv;
  vec3 pos = position;
  float swirl = sin(pos.y * 5.0 - uTime * 8.0) * 0.045 * uIntensity;
  pos.x += swirl;
  pos.z += cos(pos.y * 5.0 - uTime * 8.0) * 0.045 * uIntensity;
  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vNormalView = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}

// === FRAGMENT SHADER ===
uniform float uTime;
uniform float uFlowRatioBep;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormalView;
varying vec3 vViewDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

void main() {
  float fresnel = pow(1.0 - max(dot(normalize(vNormalView), normalize(vViewDir)), 0.0), 2.2);
  float spiral = 0.5 + 0.5 * sin(vUv.x * 24.0 - uTime * 9.5 + vUv.y * 12.0);
  float bubbles = hash21(floor(vec2(vUv.x * 40.0, vUv.y * 18.0 - uTime * 6.0)));
  float severity = clamp((0.60 - uFlowRatioBep) / 0.35, 0.0, 1.0) * uIntensity;
  vec3 coreCol = mix(vec3(0.21, 0.77, 0.85), vec3(0.88, 0.96, 1.0), fresnel * 0.7 + spiral * 0.3);
  coreCol = mix(coreCol, vec3(0.96, 0.62, 0.04), severity * 0.35);
  float alpha = clamp((0.28 + 0.55 * fresnel + 0.18 * step(0.84, bubbles)) * severity, 0.0, 0.88);
  gl_FragColor = vec4(coreCol, alpha);
}
