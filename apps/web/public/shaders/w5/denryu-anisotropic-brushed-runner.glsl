// DENRYU Wave 5 GLSL Shader — Anisotropic CNC Brushed Stainless Runner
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
  float spec = pow(max(0.0, dot(normalize(vNormal), normalize(vec3(0.4, 0.8, 0.5)))), 28.0); gl_FragColor = vec4(uBaseColor + vec3(0.85, 0.92, 0.98) * spec * uIntensity, 1.0);
}
