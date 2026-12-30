// DENRYU Wave 6 GLSL Shader: Concrete Dam Damp Seepage Band
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float wet = smoothstep(0.75, 0.15, vUv.y); vec3 dry = vec3(0.48,0.52,0.56); vec3 damp = vec3(0.24,0.29,0.34); gl_FragColor = vec4(mix(dry, damp, wet), 1.0);
}
