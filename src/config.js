// Shared physics spec — IDENTICAL for Player and ALL 11 AI cars (12 cars total).
// Zero rubber-banding, zero hidden AI speed boost.
export const CAR_SPEC = {
  maxSpeed: 87.5,          // 315 km/h (87.5 m/s)
  maxSpeedKmh: 315,
  reverseMaxSpeed: 18.0,   // ~65 km/h
  engineAccel: 19.5,       // m/s^2 launch acceleration
  aeroDrag: 0.00215,       // drag deceleration coefficient * v^2
  rollingDrag: 0.55,       // m/s^2 base rolling resistance
  brakeDecel: 34.0,        // m/s^2 F1 carbon brakes
  baseLateralGrip: 48.0,   // m/s^2 (~4.9 G) crisp agile F1 mechanical grip for sharp rotation
  aeroLateralGrip: 36.0,   // m/s^2 (+3.7 G downforce at 315 km/h)
  maxSteerRad: 0.72,       // 41.3 deg front-tyre full lock at low speed (tight 3.88 m circle!)
  steerInitialBite: 0.28,  // instant zero-dead-zone bite on frame 1
  steerRampFast: 22.0,     // /s -> snappy 0.28 -> 0.55 in ~12 ms
  steerRampIn: 14.5,       // /s -> full lock in ~67-83 ms (strictly < 100 ms!)
  steerRampReturn: 22.0,   // /s -> silky fast return to centre (~45 ms)
  steerCrossRate: 30.0,    // /s -> instant crisp LEFT <-> RIGHT chicane flip
  wheelbase: 3.402,        // matches rb22.glb FL(+1.701) to RL(-1.701)
  wheelRadius: 0.354,      // matches rb22.glb tyre radius
  carRadius: 1.15,         // collision footprint half-width
  carHalfLength: 2.45,     // collision footprint half-length
  steeringWheelVisualMaxRad: 1.25,
  // Fair DRS spec — IDENTICAL for Player and ALL 11 AI cars!
  drsMaxSpeed: 93.61,      // 337 km/h (+22 km/h when DRS open in a DRS zone!)
  drsMaxSpeedKmh: 337,
  drsDuration: 4.5,        // seconds active
  drsCooldown: 6.0,        // seconds cooldown after closing
  drsMinSpeedMs: 25.0,     // 90 km/h minimum speed to activate
  drsDragMult: 0.72,       // reduced drag with rear wing flap open
};

export const RACE_LAPS = 3;
export const TRACK_WIDTH = 14.5;
export const KERB_WIDTH = 1.6;
export const RUNOFF_WIDTH = 7.0;

// 3 Distinct Circuits — each with its own shape, elevation profile, corners & scenery
export const TRACKS = [
  {
    id: 'soleil',
    name: 'Circuit du Soleil',
    subtitle: 'Alpine Valley · Flowing & Technical',
    lengthLabel: '1.96 km',
    elevLabel: '17 m',
    cornersLabel: '8',
    grassTex: '/textures/pbr/grass_diff.jpg',
    hillPalette: { lush: 0x9c8258, meadow: 0xb09369, moss: 0x6b6c4a, rock: 0x9e6346 },
    treeTex: '/textures/pbr/tree_pine.png',
    treeScale: 1.08,
    bannerColor: '#0f172a',
    bannerAccent: '#e62b2d',
    controlPoints: [
      [0, 0.0, 0],
      [0, 0.0, 120],
      [0, 0.5, 225],
      [-42, 3.2, 325],
      [-152, 7.8, 355],
      [-262, 12.2, 285],
      [-295, 14.5, 165],
      [-398, 13.0, 98],
      [-476, 6.5, -25],
      [-452, -0.5, -172],
      [-368, -2.5, -278],
      [-248, -1.8, -245],
      [-172, -0.5, -328],
      [-64, 0.0, -308],
      [-6, 0.0, -240],
      [0, 0.0, -140],
    ],
  },
  {
    id: 'verde',
    name: 'Autodromo Verde',
    subtitle: 'Italian Parkland · High-Speed Power',
    lengthLabel: '2.28 km',
    elevLabel: '9 m',
    cornersLabel: '6',
    grassTex: '/textures/grass_tuscan.jpg',
    hillPalette: { lush: 0x6f873f, meadow: 0x99a259, moss: 0x546831, rock: 0xb1a892 },
    treeTex: '/textures/tree_cypress.png',
    treeScale: 1.15,
    bannerColor: '#1b3a24',
    bannerAccent: '#e62b2d',
    controlPoints: [
      [0, 0.0, 0],
      [0, 0.0, 160],
      [0, 0.0, 310],
      [-36, 1.5, 395],
      [-105, 3.2, 385],
      [-155, 5.0, 445],
      [-290, 7.5, 455],
      [-420, 8.5, 340],
      [-445, 5.5, 150],
      [-410, 2.5, -40],
      [-395, 0.5, -230],
      [-295, -0.5, -355],
      [-145, -0.2, -345],
      [-25, 0.0, -260],
      [0, 0.0, -165],
    ],
  },
  {
    id: 'silvercrest',
    name: 'Silvercrest',
    subtitle: 'Coastal Moorland · Fast S-Curves',
    lengthLabel: '2.36 km',
    elevLabel: '15 m',
    cornersLabel: '10',
    grassTex: '/textures/grass_coastal.jpg',
    hillPalette: { lush: 0x4f7846, meadow: 0x6f9860, moss: 0x3b5f35, rock: 0x8f989e },
    treeTex: '/textures/tree_oak.png',
    treeScale: 0.94,
    bannerColor: '#0f2338',
    bannerAccent: '#f8fafc',
    controlPoints: [
      [0, 0.0, 0],
      [0, 0.0, 130],
      [0, 0.2, 235],
      [-65, 2.8, 315],
      [-170, 5.2, 300],
      [-235, 8.5, 390],
      [-355, 11.0, 390],
      [-425, 9.0, 275],
      [-375, 5.5, 165],
      [-470, 3.0, 70],
      [-465, -1.0, -85],
      [-365, -3.5, -205],
      [-405, -4.0, -325],
      [-270, -2.0, -385],
      [-135, -0.4, -320],
      [-20, 0.0, -245],
      [0, 0.0, -145],
    ],
  },
];

// 4 Weather Modes — real photographic cloud sky domes + Poly Haven CC0 HDRI reflections!
export const WEATHERS = [
  {
    id: 'sunny',
    label: 'Sunny',
    hdriUrl: '/hdris/sunny.hdr',
    skyTex: '/textures/sky_dome_sunny.jpg',
    bgHex: 0x6ea8e0,
    fogHex: 0xaecbe6,
    fogDensity: 0.00088,
    hemiSky: 0xdcf0ff,
    hemiGround: 0x9b896a,
    hemiInt: 1.42,
    sunColor: 0xfff3d6,
    sunInt: 2.85,
    sunPos: [145, 130, 135],
    exposure: 1.06,
    envInt: 1.35,
    gripMult: 1.0,
    isWet: false,
    hasRain: false,
  },
  {
    id: 'cloudy',
    label: 'Cloudy',
    hdriUrl: '/hdris/cloudy.hdr',
    skyTex: '/textures/sky_dome_cloudy.jpg',
    bgHex: 0x9aa6b3,
    fogHex: 0xb2bcc7,
    fogDensity: 0.00138,
    hemiSky: 0xd5dfe8,
    hemiGround: 0x7c847d,
    hemiInt: 1.55,
    sunColor: 0xe6ecf2,
    sunInt: 1.08,
    sunPos: [55, 200, 95],
    exposure: 1.12,
    envInt: 1.15,
    gripMult: 0.98,
    isWet: false,
    hasRain: false,
  },
  {
    id: 'sunset',
    label: 'Sunset',
    hdriUrl: '/hdris/sunset.hdr',
    skyTex: '/textures/sky_dome_sunset.jpg',
    bgHex: 0xd88252,
    fogHex: 0xd6966e,
    fogDensity: 0.00112,
    hemiSky: 0xffc08c,
    hemiGround: 0x7a5c44,
    hemiInt: 1.25,
    sunColor: 0xff9844,
    sunInt: 3.15,
    sunPos: [-95, 42, 240],
    exposure: 1.10,
    envInt: 1.4,
    gripMult: 1.0,
    isWet: false,
    hasRain: false,
  },
  {
    id: 'rain',
    label: 'Rain',
    hdriUrl: '/hdris/rain.hdr',
    skyTex: '/textures/sky_dome_rain.jpg',
    bgHex: 0x52606d,
    fogHex: 0x677582,
    fogDensity: 0.00205,
    hemiSky: 0xaab9c7,
    hemiGround: 0x4e595e,
    hemiInt: 1.38,
    sunColor: 0xcbd8e6,
    sunInt: 1.15,
    sunPos: [80, 165, 110],
    exposure: 1.18,
    envInt: 1.95,
    gripMult: 0.84,
    isWet: true,
    hasRain: true,
  },
];

// 12 Cars Total: 1 Player (black + crimson LUMIERE livery) + 11 Authentic-Livery Fair AI Cars
// ALL share CAR_SPEC.maxSpeed (315 km/h) and CAR_SPEC.drsMaxSpeed (337 km/h with DRS open).
// Difficulty comes strictly from driving mistakes & line skill!
function aiProfile(lineOffset, cornerConfidence, brakeEarlyFactor, throttleRate, mistakeChance, mistakeStrength, lookBase = 10.5) {
  return {
    lineOffset,
    cornerConfidence,
    brakeEarlyFactor,
    throttleRate,
    lookaheadBase: lookBase,
    lookaheadGain: 0.24,
    mistakeChance,
    mistakeStrength,
    maxSpeedCap: CAR_SPEC.maxSpeed, // IDENTICAL to player!
  };
}

export const DRIVERS = [
  {
    id: 'player', name: 'YOU (LUMIERE)', short: 'YOU', number: '4', isPlayer: true,
    paint: 0x161a22, accent: 0xe62b2d, wing: 0xe62b2d, secondary: 0xf1f5f9, suit: 0x11161d, glove: 0xe62b2d, gridSlot: 11,
  },
  {
    id: 'ai_1', name: 'L. Moreau', short: 'MOR', number: '1', isPlayer: false, tier: 'Pro',
    // Scuderia Rosso — Crimson Red / Black / White
    paint: 0xc81e1e, accent: 0xf8fafc, wing: 0x111827, secondary: 0xfacc15, gridSlot: 0,
    ai: aiProfile(0.0, 0.95, 0.93, 0.98, 0.012, 0.12, 11.2),
  },
  {
    id: 'ai_2', name: 'A. Chen', short: 'CHE', number: '4', isPlayer: false, tier: 'Pro',
    // Papaya & Carbon
    paint: 0xea580c, accent: 0x0f172a, wing: 0x1e293b, secondary: 0x38bdf8, gridSlot: 1,
    ai: aiProfile(0.25, 0.93, 0.91, 0.96, 0.018, 0.14, 11.0),
  },
  {
    id: 'ai_3', name: 'M. Lindqvist', short: 'LIN', number: '63', isPlayer: false, tier: 'Pro',
    // Silver Arrow — Metallic Silver / Petronas Teal
    paint: 0xd1d5db, accent: 0x06b6d4, wing: 0x0f172a, secondary: 0x111827, gridSlot: 2,
    ai: aiProfile(-0.3, 0.91, 0.89, 0.94, 0.024, 0.16, 10.9),
  },
  {
    id: 'ai_4', name: 'D. Silva', short: 'SIL', number: '11', isPlayer: false, tier: 'Midfield',
    // Racing Navy / Solar Yellow
    paint: 0x1d4ed8, accent: 0xfacc15, wing: 0x0f172a, secondary: 0xef4444, gridSlot: 3,
    ai: aiProfile(0.55, 0.89, 0.86, 0.92, 0.032, 0.19, 10.7),
  },
  {
    id: 'ai_5', name: 'M. Rossi', short: 'ROS', number: '14', isPlayer: false, tier: 'Midfield',
    // British Racing Green / Lime
    paint: 0x065f46, accent: 0xa3e635, wing: 0x0f172a, secondary: 0xe2e8f0, gridSlot: 4,
    ai: aiProfile(-0.65, 0.87, 0.84, 0.90, 0.038, 0.21, 10.6),
  },
  {
    id: 'ai_6', name: 'E. Navarro', short: 'NAV', number: '10', isPlayer: false, tier: 'Midfield',
    // Cobalt Blue / crisp White
    paint: 0x0369a1, accent: 0xf8fafc, wing: 0x0f172a, secondary: 0xe62b2d, gridSlot: 5,
    ai: aiProfile(0.75, 0.85, 0.82, 0.88, 0.045, 0.22, 10.5),
  },
  {
    id: 'ai_7', name: 'J. Becker', short: 'BEC', number: '23', isPlayer: false, tier: 'Club',
    // Midnight Navy / Cyan
    paint: 0x1e3a5f, accent: 0x38bdf8, wing: 0x0f172a, secondary: 0xf8fafc, gridSlot: 6,
    ai: aiProfile(-0.9, 0.83, 0.80, 0.86, 0.052, 0.25, 10.4),
  },
  {
    id: 'ai_8', name: 'R. Takahashi', short: 'TAK', number: '22', isPlayer: false, tier: 'Club',
    // Championship White / Red
    paint: 0xf1f5f9, accent: 0xdc2626, wing: 0x1e293b, secondary: 0x0f172a, gridSlot: 7,
    ai: aiProfile(1.05, 0.81, 0.78, 0.84, 0.058, 0.26, 10.3),
  },
  {
    id: 'ai_9', name: 'N. Petrov', short: 'PET', number: '27', isPlayer: false, tier: 'Club',
    // Emerald Carbon / Bright Mint
    paint: 0x047857, accent: 0x34d399, wing: 0x0f172a, secondary: 0xf8fafc, gridSlot: 8,
    ai: aiProfile(-1.15, 0.79, 0.75, 0.82, 0.068, 0.28, 10.2),
  },
  {
    id: 'ai_10', name: 'T. Okafor', short: 'OKA', number: '77', isPlayer: false, tier: 'Rookie',
    // Gunmetal Slate / Gold
    paint: 0x334155, accent: 0xf59e0b, wing: 0x0f172a, secondary: 0xf8fafc, gridSlot: 9,
    ai: aiProfile(1.3, 0.76, 0.72, 0.79, 0.082, 0.30, 10.0),
  },
  {
    id: 'ai_11', name: 'K. Sato', short: 'SAT', number: '88', isPlayer: false, tier: 'Rookie',
    // Gulf Racing Heritage — Powder Blue / Racing Orange (sits right next to player on grid!)
    paint: 0x38bdf8, accent: 0xf97316, wing: 0x0f172a, secondary: 0xf8fafc, gridSlot: 10,
    ai: aiProfile(-1.4, 0.73, 0.69, 0.76, 0.095, 0.33, 9.8),
  },
];

// Realistic 8-speed F1 gear display derived strictly from speed
export function speedToGear(speedMs) {
  const kmh = Math.abs(speedMs) * 3.6;
  if (speedMs < -0.5) return 'R';
  if (kmh < 4) return 'N';
  if (kmh < 68) return '1';
  if (kmh < 108) return '2';
  if (kmh < 146) return '3';
  if (kmh < 182) return '4';
  if (kmh < 218) return '5';
  if (kmh < 252) return '6';
  if (kmh < 284) return '7';
  return '8';
}
