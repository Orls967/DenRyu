// DENRYU Wave 6 GLSL Shader: CAD Section-Cut Diagonal Hatch Cap
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float d = fract((vWorldPos.x + vWorldPos.y) * 4.5); float stripe = smoothstep(0.42, 0.48, d) - smoothstep(0.52, 0.58, d); vec3 col = mix(vec3(0.11,0.18,0.26), vec3(0.21,0.77,0.85), stripe * 0.85); gl_FragColor = vec4(col, 1.0);
}
