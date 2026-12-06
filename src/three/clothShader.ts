// Hanging cloth: pinned at the top edge, free at the hem. uSway = smoothed scroll velocity (-1..1).
export const clothVert = /* glsl */ `
uniform float uTime;
uniform float uSway;
uniform float uSeed;
varying vec2 vUv;
varying float vShade;

void main() {
  vUv = uv;
  vec3 p = position;
  float hang = 1.0 - uv.y;          // 0 at the pin, 1 at the hem
  float h = hang * hang;
  float ripple = sin(uv.y * 5.0 - uTime * 1.4 + uSeed) * 0.6 + sin(uv.x * 3.2 + uTime * 0.9 + uSeed) * 0.4;
  float drift = sin(uTime * 0.6 + uSeed) * 5.0;

  p.x += (drift + uSway * 22.0) * h;  // hem swings with scroll
  p.y += abs(uSway) * 6.0 * h;         // and lifts a little when it swings hard
  p.z += (ripple * 10.0 + uSway * 40.0) * h;

  // Fake light: slope of the ripple along the cloth, folds darken.
  float slope = cos(uv.y * 5.0 - uTime * 1.4 + uSeed) * h;
  vShade = 1.0 - clamp(slope * 0.16 + uSway * h * 0.18, -0.12, 0.22);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`

export const clothFrag = /* glsl */ `
uniform sampler2D uBase;
uniform sampler2D uLabel;
uniform vec2 uSize;
varying vec2 vUv;
varying float vShade;

float roundedMask(vec2 px, vec2 size, float r) {
  vec2 q = abs(px - size * 0.5) - (size * 0.5 - r);
  return 1.0 - smoothstep(0.0, 1.0, length(max(q, 0.0)) - r);
}

void main() {
  vec3 base = texture2D(uBase, vUv).rgb;
  vec4 label = texture2D(uLabel, vUv);
  vec3 c = mix(base, label.rgb, label.a) * vShade;
  float a = roundedMask(vUv * uSize, uSize, 6.0);
  if (a <= 0.0) discard;
  gl_FragColor = vec4(c, a);
}
`
