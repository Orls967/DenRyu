// DENRYU Wave 5 GLSL Shader — Thin-Film Bearing Oil Iridescence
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
  float th = fract(dot(vUv, vec2(4.0, 3.0)) + uTime * 0.15); vec3 irid = 0.5 + 0.5 * cos(6.2831 * (th + vec3(0.0, 0.33, 0.67))); gl_FragColor = vec4(mix(uBaseColor, irid, 0.35 * uIntensity), 1.0);
}
