// DENRYU Wave 6 GLSL Shader: Blueprint Edge Contour Overlay
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float edge = abs(sin(vUv.x * 120.0)) * abs(sin(vUv.y * 120.0)); vec3 col = mix(vec3(0.05,0.10,0.17), vec3(0.21,0.77,0.85), smoothstep(0.85, 0.98, edge)); gl_FragColor = vec4(col, 1.0);
}
