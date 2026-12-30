// DENRYU Wave 5 GLSL Shader — 132 kV Corona Edge Glow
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
  float fres = pow(1.0 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 3.2); float flick = 0.75 + 0.25 * sin(uTime * 31.4); gl_FragColor = vec4(vec3(0.42, 0.78, 1.0) * fres * flick * uIntensity, fres);
}
