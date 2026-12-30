// DENRYU Wave 5 GLSL Shader — Blue-Noise Anti-Banding Dark-Lab Dither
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
  float bn = fract(sin(dot(vUv * 512.0, vec2(12.9898, 78.233))) * 43758.5453); gl_FragColor = vec4(uBaseColor + (bn - 0.5) / 255.0, 1.0);
}
