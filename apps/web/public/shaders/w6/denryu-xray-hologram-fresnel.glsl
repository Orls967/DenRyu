// DENRYU Wave 6 GLSL Shader: X-Ray Hologram Fresnel Shell
precision highp float;
uniform float uTime;
uniform float uIntensity;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vWorldPos;
varying vec3 vViewDir;

void main() {
  float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 2.2); vec3 col = mix(vec3(0.06,0.22,0.34), vec3(0.21,0.77,0.85), rim); float scan = 0.85 + 0.15 * sin(vWorldPos.y * 18.0 - uTime * 3.0); gl_FragColor = vec4(col * scan, clamp(0.18 + rim * 0.72, 0.0, 0.95));
}
