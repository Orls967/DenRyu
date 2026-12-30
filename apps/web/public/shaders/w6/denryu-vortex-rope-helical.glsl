// DENRYU Wave 6 GLSL Shader: Draft Tube Part-Load Helical Vortex Rope
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float helix = sin(vUv.y * 28.0 - vUv.x * 6.28318 + uTime * 7.5); float core = smoothstep(0.2, 0.92, helix); vec3 col = mix(vec3(0.14,0.54,0.85), vec3(0.92,0.97,1.0), core); gl_FragColor = vec4(col, 0.25 + 0.65 * core);
}
