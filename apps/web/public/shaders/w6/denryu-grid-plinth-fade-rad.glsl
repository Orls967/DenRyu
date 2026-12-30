// DENRYU Wave 6 GLSL Shader: Museum Plinth Radial Grid Fade
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float dist = length(vWorldPos.xz) / 110.0; float fade = 1.0 - smoothstep(0.55, 1.0, dist); vec2 g = abs(fract(vWorldPos.xz * 0.2) - 0.5); float line = 1.0 - smoothstep(0.45, 0.49, max(g.x, g.y)); gl_FragColor = vec4(vec3(0.16,0.34,0.46), line * fade * 0.7);
}
