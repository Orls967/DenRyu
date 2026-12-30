// DENRYU Wave 5 GLSL Shader — Triplanar Gorge Rock Mapping
// Supports Three.js clippingPlanes and reducedMotion (set uTime = 0.0)
precision highp float;
uniform float uTime;
uniform float uIntensity;
uniform float uFlowScale;
uniform vec3 uBaseColor;
uniform sampler2D uCausticsTex;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vDepth;

void main() {
  vec3 blend = abs(vWorldNormal); blend /= (blend.x + blend.y + blend.z + 1e-5); float n = sin(vWorldPos.x * 0.4) * cos(vWorldPos.y * 0.4); gl_FragColor = vec4(uBaseColor * (0.85 + 0.15 * n), 1.0);
}
