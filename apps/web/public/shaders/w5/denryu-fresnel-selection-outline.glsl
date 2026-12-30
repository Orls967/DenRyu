// DENRYU Wave 5 GLSL Shader — Selected Component Fresnel Rim Highlight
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
  float rim = pow(1.0 - max(0.0, dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 2.4); gl_FragColor = vec4(mix(uBaseColor, vec3(0.21, 0.77, 0.85), rim * uIntensity), 1.0);
}
