// DENRYU — Physics-Coupled Energy Streamline Shader (Hydraulic, Torque, Electrical Pulses)
// Modulates UV scroll velocity directly from actualFlowRateM3s / electricalPowerW; freezes cleanly under reducedMotion.
// Mount target: FlowVisualizers.tsx

uniform float uTime;
uniform float uSpeedScale;     // flowRateM3s / 60.0 or electricalPowerW / 44.55e6
uniform float uReducedMotion;  // 1.0 freezes animation into static directional chevrons
uniform vec3 uPrimaryColor;    // #2589D8 (water) | #36C5D9 (magnetic/mech) | #F5B942 (electrical/torque)
uniform float uIntensity;
uniform sampler2D uRibbonTex;  // /textures/vfx/streamline-chevron-ribbon.png or torque-vector-arrow-strip.png

varying vec2 vUv;

void main() {
  float scroll = mix(uTime * 0.45 * clamp(uSpeedScale, 0.0, 2.0), 0.0, uReducedMotion);
  vec2 flowUv = vec2(fract(vUv.x * 3.0 - scroll), vUv.y);
  vec4 tex = texture2D(uRibbonTex, flowUv);
  float edgeFade = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
  float alpha = tex.a * edgeFade * clamp(uSpeedScale + 0.15, 0.0, 1.0);
  if (alpha < 0.02) discard;
  vec3 col = mix(uPrimaryColor, tex.rgb, 0.45) * uIntensity;
  gl_FragColor = vec4(col, alpha);
}
