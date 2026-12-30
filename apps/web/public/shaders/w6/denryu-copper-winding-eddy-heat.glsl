// DENRYU Wave 6 GLSL Shader: Stator Copper Winding Thermal Map
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float hot = clamp(0.45 + 0.45 * sin(vUv.y * 9.0 + uTime * 0.8) * uIntensity, 0.0, 1.0); vec3 col = mix(vec3(0.68,0.38,0.18), vec3(0.98,0.42,0.12), hot); gl_FragColor = vec4(col, 1.0);
}
