// DENRYU Wave 6 GLSL Shader: Cavity Contact Ambient Occlusion
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float occ = clamp(dot(normalize(vNormal), vec3(0.0, 1.0, 0.0)) * 0.5 + 0.5, 0.25, 1.0); gl_FragColor = vec4(vec3(occ), 1.0);
}
