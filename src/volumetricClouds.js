import * as THREE from 'three';

// Lightweight 1-draw-call GLSL Volumetric-Style 3D Cloud Shell (mobile Adreno 619 safe!)
// Projects dual drifting FBM cloud decks onto a dome with directional sun scattering,
// silver-lining rim glow, and soft underside self-shadowing.
// Skipped automatically in Low GFX mode so FPS always wins.

const PRESETS = {
  sunny: {
    coverage: 0.44,
    softness: 0.24,
    density: 0.90,
    speed: 0.012,
    litColor: new THREE.Color(1.0, 0.99, 0.96),
    shadeColor: new THREE.Color(0.56, 0.66, 0.78),
    scatterColor: new THREE.Color(1.0, 0.94, 0.80),
    opacity: 0.94,
  },
  cloudy: {
    coverage: 0.68,
    softness: 0.28,
    density: 0.95,
    speed: 0.014,
    litColor: new THREE.Color(0.84, 0.87, 0.91),
    shadeColor: new THREE.Color(0.45, 0.50, 0.56),
    scatterColor: new THREE.Color(0.92, 0.94, 0.97),
    opacity: 0.92,
  },
  sunset: {
    coverage: 0.52,
    softness: 0.26,
    density: 0.92,
    speed: 0.010,
    litColor: new THREE.Color(1.0, 0.68, 0.40),
    shadeColor: new THREE.Color(0.32, 0.22, 0.36),
    scatterColor: new THREE.Color(1.0, 0.52, 0.22),
    opacity: 0.95,
  },
  rain: {
    coverage: 0.78,
    softness: 0.26,
    density: 0.98,
    speed: 0.024,
    litColor: new THREE.Color(0.50, 0.56, 0.63),
    shadeColor: new THREE.Color(0.22, 0.26, 0.32),
    scatterColor: new THREE.Color(0.66, 0.74, 0.82),
    opacity: 0.96,
  },
  night: {
    coverage: 0.36,
    softness: 0.32,
    density: 0.65,
    speed: 0.008,
    litColor: new THREE.Color(0.22, 0.28, 0.42),
    shadeColor: new THREE.Color(0.06, 0.08, 0.14),
    scatterColor: new THREE.Color(0.35, 0.46, 0.68),
    opacity: 0.62,
  },
};

const VERT = /* glsl */ `
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform float uCoverage;
  uniform float uSoftness;
  uniform float uDensity;
  uniform vec3 uLitColor;
  uniform vec3 uShadeColor;
  uniform vec3 uScatterColor;
  uniform float uOpacity;
  varying vec3 vWorldDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // 4-octave fast mobile FBM (no heavy 3D raymarch loop = Adreno 619 friendly!)
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + vec2(17.1, 31.7);
      a *= 0.48;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    if (dir.y <= 0.01) discard;

    // 3D curved cloud-deck projection (perspective flattens toward horizon!)
    float elev = max(dir.y, 0.045);
    vec2 uvLow = (dir.xz / (elev + 0.14)) * 1.15 + vec2(uTime * 1.0, uTime * 0.35);
    vec2 uvHigh = (dir.xz / (elev + 0.24)) * 0.58 + vec2(uTime * 0.42, -uTime * 0.20);

    float nLow = fbm(uvLow);
    float nHigh = fbm(uvHigh + 4.3);
    float raw = nLow * 0.72 + nHigh * 0.28;

    float threshold = 1.0 - uCoverage;
    float cloud = smoothstep(threshold, threshold + uSoftness, raw);
    if (cloud < 0.01) discard;

    // Volumetric self-shadowing: sample shifted slightly toward sun direction!
    vec2 sunStep = normalize(uSunDir.xz + vec2(0.0001)) * 0.22;
    float nSun = fbm(uvLow + sunStep);
    float light = clamp(1.0 - (nSun - nLow) * 2.8, 0.12, 1.0);
    light = mix(light, 1.0, smoothstep(0.0, 0.45, nHigh - 0.35) * 0.35);

    // Sun forward-scattering / glowing silver lining near sun disc
    float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
    float silver = pow(sunDot, 5.5) * (1.0 - cloud * 0.55) * 0.78;
    float warmRim = pow(sunDot, 2.2) * 0.24;

    vec3 col = mix(uShadeColor, uLitColor, light);
    col += uScatterColor * (silver + warmRim);

    // Smoothly fade cloud layer into atmospheric horizon haze
    float horizonFade = smoothstep(0.02, 0.22, dir.y);
    float alpha = cloud * uDensity * horizonFade * uOpacity;
    gl_FragColor = vec4(col, alpha);
  }
`;

export function buildVolumetricClouds(weatherDef, cx, cz) {
  const preset = PRESETS[weatherDef.id] || PRESETS.sunny;
  const sp = weatherDef.sunPos || [145, 130, 135];
  const sunDir = new THREE.Vector3(sp[0], sp[1], sp[2]).normalize();

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 4.2 },
      uSunDir: { value: sunDir },
      uCoverage: { value: preset.coverage },
      uSoftness: { value: preset.softness },
      uDensity: { value: preset.density },
      uLitColor: { value: preset.litColor.clone() },
      uShadeColor: { value: preset.shadeColor.clone() },
      uScatterColor: { value: preset.scatterColor.clone() },
      uOpacity: { value: preset.opacity },
    },
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
    side: THREE.BackSide,
    fog: false,
  });

  // Upper hemisphere shell sitting cleanly inside the photo sky dome (radius 1420 < 1580)
  const geo = new THREE.SphereGeometry(1420, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(cx, -38, cz);
  mesh.renderOrder = -1;
  mesh.name = 'volumetric_clouds';

  const speed = preset.speed;
  return {
    mesh,
    update: (dt) => {
      mat.uniforms.uTime.value += dt * speed;
    },
  };
}
