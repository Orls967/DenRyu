// DENRYU Wave 2 Custom Shader — Zebra Reflection Curvature Analysis (W2-SHD-004)
// Target: SubCTurbine.tsx (comp-runner-blades G2 continuity inspection)
// Uniforms: uStripeFreq (float), uAxis (vec3)

// === VERTEX SHADER ===
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}

// === FRAGMENT SHADER ===
uniform float uStripeFreq;
uniform vec3 uAxis;
varying vec3 vWorldNormal;
varying vec3 vWorldPos;

void main() {
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 N = normalize(vWorldNormal);
  vec3 R = reflect(-V, N);
  float proj = dot(R, normalize(uAxis));
  float s = sin(proj * uStripeFreq * 3.14159);
  float band = smoothstep(-0.08, 0.08, s);
  vec3 col = mix(vec3(0.06, 0.09, 0.13), vec3(0.92, 0.96, 0.99), band);
  gl_FragColor = vec4(col, 1.0);
}
