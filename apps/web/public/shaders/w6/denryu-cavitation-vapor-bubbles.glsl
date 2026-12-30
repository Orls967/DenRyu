// DENRYU Wave 6 GLSL Shader: Runner Trailing-Edge Cavitation Bubbles
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float b = fract(sin(dot(floor(vUv * 48.0), vec2(12.9898, 78.233))) * 43758.5453); float spark = step(0.86, fract(b + uTime * 1.6)) * uIntensity; gl_FragColor = vec4(vec3(0.86,0.96,1.0), spark);
}
