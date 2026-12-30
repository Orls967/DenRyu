// DENRYU Wave 5 GLSL Shader — Atmospheric Valley Distance Depth Fog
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
  float f = clamp(length(vWorldPos) / 480.0, 0.0, 1.0); gl_FragColor = vec4(mix(uBaseColor, vec3(0.043, 0.063, 0.086), f * uIntensity), 1.0);
}
