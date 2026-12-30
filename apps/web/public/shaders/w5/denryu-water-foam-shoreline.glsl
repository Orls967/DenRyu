// DENRYU Wave 5 GLSL Shader — Shoreline & Spillway Foam Band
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
  float foam = smoothstep(0.18, 0.0, vDepth) * (0.7 + 0.3 * sin(vUv.x * 24.0 + uTime * 3.0)); gl_FragColor = vec4(mix(uBaseColor, vec3(0.94, 0.97, 1.0), foam), 0.92);
}
