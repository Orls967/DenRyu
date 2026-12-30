// DENRYU Wave 5 GLSL Shader — Conduit Static Pressure Colormap Heatmap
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
  float p = clamp(1.0 - (vWorldPos.y + 10.0) / 96.0, 0.0, 1.0); vec3 col = mix(vec3(0.14, 0.54, 0.85), vec3(0.94, 0.26, 0.22), p); gl_FragColor = vec4(col, 1.0);
}
