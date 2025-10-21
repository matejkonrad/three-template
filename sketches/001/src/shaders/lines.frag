precision mediump float;

varying vec2 vTexCoord;
uniform float u_time;

float map(float value, float min, float max) {
  return (value - min) / (max - min);
}

void main() {
  vec2 uv = vTexCoord;
  float wave = (sin(uv.x * 0.5 + u_time) * 1.0);
  // float wave = 1.0;

  float xRepeated = fract((uv.y) * 40.0);

  // float thicknessValue = map(sin(u_time) * 0.5 + 0.5);
  float thickness = uv.x * 0.4;

  // Define 4 control points across the width
  // float t1 = 0.1; // thickness at x=0.0
  // float t2 = 0.4; // thickness at x=0.33
  // float t3 = 0.2; // thickness at x=0.66
  // float t4 = 0.05; // thickness at x=1.0

  // float thickness;
  // if (uv.x < 0.33) {
  //   thickness = mix(t1, t2, uv.x / 0.33);
  // } else if (uv.x < 0.66) {
  //   thickness = mix(t2, t3, (uv.x - 0.33) / 0.33);
  // } else {
  //   thickness = mix(t3, t4, (uv.x - 0.66) / 0.34);
  // }
  // float lineStep = 1.0 - step(0.5, xRepeated);
  float edgeWidth = 0.3;
  float lineStep = smoothstep(0.5 - thickness - edgeWidth, 0.5 - thickness, xRepeated) *
      smoothstep(0.5 + thickness + edgeWidth, 0.5 + thickness, xRepeated);
  float color = clamp(lineStep, 0.0, 1.0);

  gl_FragColor = vec4(color, color, color, 1.0);
}
