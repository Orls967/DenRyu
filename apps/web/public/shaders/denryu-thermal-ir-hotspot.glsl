// DENRYU Wave 2 Custom Shader — Thermal IR Diagnostic Hotspot (W2-SHD-003)
// Target: SubDGenerator.tsx & SubEElectrical.tsx (driven by generatorLossW / turbineLossW)
// Uniforms: uLossMW (float), uMaxMW (float), uTime (float)

// === VERTEX SHADER ===
varying vec2 vUv;
varying vec3 vLocalPos;
varying vec3 vNormal;

void main() {
  vUv = uv;
  vLocalPos = position;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}

// === FRAGMENT SHADER ===
uniform float uLossMW;
uniform float uMaxMW;
uniform float uTime;
varying vec2 vUv;
varying vec3 vLocalPos;
varying vec3 vNormal;

vec3 infernoRamp(float t) {
  vec3 c0 = vec3(0.05, 0.07, 0.22);
  vec3 c1 = vec3(0.49, 0.13, 0.48);
  vec3 c2 = vec3(0.94, 0.42, 0.14);
  vec3 c3 = vec3(0.99, 0.86, 0.28);
  if (t < 0.33) return mix(c0, c1, t / 0.33);
  if (t < 0.66) return mix(c1, c2, (t - 0.33) / 0.33);
  return mix(c2, c3, (t - 0.66) / 0.34);
}

void main() {
  float loadFactor = clamp(uLossMW / max(uMaxMW, 0.1), 0.0, 1.0);
  float verticalHeat = clamp(0.45 + 0.25 * sin(vLocalPos.y * 0.6), 0.0, 1.0);
  float pulse = 0.03 * sin(uTime * 2.5);
  float temp = clamp((0.18 + 0.78 * loadFactor * verticalHeat) + pulse, 0.0, 1.0);
  float shade = 0.75 + 0.25 * max(vNormal.y, 0.0);
  gl_FragColor = vec4(infernoRamp(temp) * shade, 1.0);
}
