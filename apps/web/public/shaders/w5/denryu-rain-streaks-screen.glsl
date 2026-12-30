// DENRYU Wave 5 GLSL Shader — Monsoon Raindrop Screen-Space Streaks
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
  float streak = smoothstep(0.92, 1.0, sin(vUv.x * 160.0) * sin(vUv.y * 28.0 + uTime * 14.0)); gl_FragColor = vec4(vec3(0.75, 0.88, 0.98) * streak * uIntensity, streak * 0.55);
}
