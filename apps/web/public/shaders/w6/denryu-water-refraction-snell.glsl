// DENRYU Wave 6 GLSL Shader: Snell Underwater Refraction Tint
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float w = sin(vUv.x * 26.0 + uTime * 2.4) * cos(vUv.y * 22.0 - uTime * 1.9); vec3 col = mix(vec3(0.08,0.32,0.58), vec3(0.24,0.78,0.88), 0.5 + 0.5 * w); gl_FragColor = vec4(col, 0.76);
}
