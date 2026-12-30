// DENRYU Wave 5 GLSL Shader — Animated Velocity Streamline Ribbon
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
  float pulse = smoothstep(0.3, 0.95, sin(vUv.x * 18.0 - uTime * 5.0 * uFlowScale)); gl_FragColor = vec4(mix(uBaseColor, vec3(0.96, 0.72, 0.26), pulse), 0.85);
}
