// DENRYU Wave 6 GLSL Shader: 132 kV Energy Transmission Pulse Glow
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float pulse = pow(0.5 + 0.5 * sin(vUv.x * 18.0 - uTime * 6.0), 4.0); vec3 col = mix(vec3(0.12,0.16,0.22), vec3(0.96,0.73,0.26), pulse * uIntensity); gl_FragColor = vec4(col, 1.0);
}
