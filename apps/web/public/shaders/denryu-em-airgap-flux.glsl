// DENRYU Wave 2 Custom Shader — 24-Pole Rotating Electromagnetic Air-Gap Flux (W2-SHD-005)
// Target: FlowVisualizers.tsx + SubDGenerator.tsx (synced to angularSpeedRadS)
// Uniforms: uTime (float), uOmegaRadS (float), uPolePairs (float), uExcitation (float)

// === VERTEX SHADER ===
varying vec3 vLocalPos;
varying vec2 vUv;

void main() {
  vLocalPos = position;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}

// === FRAGMENT SHADER ===
uniform float uTime;
uniform float uOmegaRadS;
uniform float uPolePairs;
uniform float uExcitation;
varying vec3 vLocalPos;
varying vec2 vUv;

void main() {
  float theta = atan(vLocalPos.z, vLocalPos.x);
  float wave = sin(uPolePairs * (theta - uOmegaRadS * uTime));
  vec3 northCol = vec3(0.96, 0.73, 0.26); // warm amber energy flux
  vec3 southCol = vec3(0.21, 0.77, 0.85); // cyan return flux
  vec3 col = mix(southCol, northCol, wave * 0.5 + 0.5);
  float mag = abs(wave) * clamp(uExcitation, 0.0, 1.2);
  float edgeFade = sin(clamp(vUv.y, 0.0, 1.0) * 3.14159);
  gl_FragColor = vec4(col, clamp(mag * edgeFade * 0.78, 0.0, 0.85));
}
