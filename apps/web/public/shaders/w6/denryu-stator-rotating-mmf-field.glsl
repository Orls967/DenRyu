// DENRYU Wave 6 GLSL Shader: 24-Pole Rotating Stator MMF Wave
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float theta = atan(vWorldPos.z, vWorldPos.x); float wave = sin(12.0 * theta - uTime * 26.18); vec3 posC = vec3(0.96,0.72,0.26); vec3 negC = vec3(0.21,0.77,0.85); gl_FragColor = vec4(mix(negC, posC, 0.5 + 0.5 * wave), 0.88);
}
