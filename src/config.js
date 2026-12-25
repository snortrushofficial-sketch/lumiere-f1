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

// 4 Weather Modes — real Poly Haven CC0 HDRIs for sky & car paint reflections!
export const WEATHERS = [
  {
    id: 'sunny',
    label: 'Sunny',
    hdriUrl: '/hdris/sunny.hdr',
    skyTex: '/textures/sky_sunny.jpg',
    bgHex: 0x9fc2e4,
    fogHex: 0x9cb3cb,
    fogDensity: 0.00105,
    hemiSky: 0xd8ebff,
    hemiGround: 0xa68d6d,
    hemiInt: 1.38,
    sunColor: 0xfff1d6,
    sunInt: 2.55,
    sunPos: [140, 125, 110],
    exposure: 1.06,
    envInt: 1.25,
    gripMult: 1.0,
    isWet: false,
    hasRain: false,
  },
  {
    id: 'cloudy',
    label: 'Cloudy',
    hdriUrl: '/hdris/cloudy.hdr',
    skyTex: '/textures/sky_cloudy.jpg',
    bgHex: 0xb5c0ca,
    fogHex: 0xb8c3cd,
    fogDensity: 0.00128,
    hemiSky: 0xdce6f0,
    hemiGround: 0x869085,
    hemiInt: 1.48,
    sunColor: 0xeef2f7,
    sunInt: 1.25,
    sunPos: [60, 195, 90],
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
    skyTex: '/textures/sky_sunset.jpg',
    bgHex: 0xc99177,
    fogHex: 0xc99a83,
    fogDensity: 0.00122,
    hemiSky: 0xf6c5a0,
    hemiGround: 0x7d6b56,
    hemiInt: 1.22,
    sunColor: 0xffab62,
    sunInt: 2.75,
    sunPos: [220, 62, 165],
    exposure: 1.08,
    envInt: 1.3,
    gripMult: 1.0,
    isWet: false,
    hasRain: false,
  },
  {
    id: 'rain',
    label: 'Rain',
    hdriUrl: '/hdris/rain.hdr',
    skyTex: '/textures/sky_rain.jpg',
    bgHex: 0x7f8c99,
    fogHex: 0x8795a3,
    fogDensity: 0.00185,
    hemiSky: 0xc2d0dc,
    hemiGround: 0x627070,
    hemiInt: 1.45,
    sunColor: 0xdce6f0,
    sunInt: 1.25,
    sunPos: [80, 160, 100],
    exposure: 1.18,
    envInt: 1.45,
    gripMult: 0.84,
    isWet: true,
    hasRain: true,
  },
];

// 12 Cars Total: 1 Player (black + red LUMIERE livery) + 11 Fair AI Cars
// ALL share CAR_SPEC.maxSpeed (315 km/h). Difficulty strictly via driving mistakes & line skill!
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
    paint: 0x0c0f14, accent: 0xe62b2d, wing: 0xe62b2d, suit: 0x11161d, glove: 0xe62b2d, gridSlot: 11,
  },
  {
    id: 'ai_1', name: 'L. Moreau', short: 'MOR', number: '1', isPlayer: false, tier: 'Pro',
    paint: 0xdc2626, accent: 0xfef3c7, wing: 0x111827, gridSlot: 0,
    ai: aiProfile(0.0, 0.95, 0.93, 0.98, 0.012, 0.12, 11.2),
  },
  {
    id: 'ai_2', name: 'A. Chen', short: 'CHE', number: '4', isPlayer: false, tier: 'Pro',
    paint: 0xf08c2b, accent: 0x1e293b, wing: 0x1e293b, gridSlot: 1,
    ai: aiProfile(0.25, 0.93, 0.91, 0.96, 0.018, 0.14, 11.0),
  },
  {
    id: 'ai_3', name: 'M. Lindqvist', short: 'LIN', number: '16', isPlayer: false, tier: 'Pro',
    paint: 0xcbd5e1, accent: 0x0ea5e9, wing: 0x0f172a, gridSlot: 2,
    ai: aiProfile(-0.3, 0.91, 0.89, 0.94, 0.024, 0.16, 10.9),
  },
  {
    id: 'ai_4', name: 'D. Silva', short: 'SIL', number: '11', isPlayer: false, tier: 'Midfield',
    paint: 0x1e3a8a, accent: 0xfacc15, wing: 0x1e293b, gridSlot: 3,
    ai: aiProfile(0.55, 0.89, 0.86, 0.92, 0.032, 0.19, 10.7),
  },
  {
    id: 'ai_5', name: 'M. Rossi', short: 'ROS', number: '22', isPlayer: false, tier: 'Midfield',
    paint: 0x0d9488, accent: 0xe2e8f0, wing: 0x0f172a, gridSlot: 4,
    ai: aiProfile(-0.65, 0.87, 0.84, 0.90, 0.038, 0.21, 10.6),
  },
  {
    id: 'ai_6', name: 'E. Navarro', short: 'NAV', number: '55', isPlayer: false, tier: 'Midfield',
    paint: 0x2563eb, accent: 0xec4899, wing: 0x0f172a, gridSlot: 5,
    ai: aiProfile(0.75, 0.85, 0.82, 0.88, 0.045, 0.22, 10.5),
  },
  {
    id: 'ai_7', name: 'J. Becker', short: 'BEC', number: '27', isPlayer: false, tier: 'Club',
    paint: 0x65a30d, accent: 0x0f172a, wing: 0x0f172a, gridSlot: 6,
    ai: aiProfile(-0.9, 0.83, 0.80, 0.86, 0.052, 0.25, 10.4),
  },
  {
    id: 'ai_8', name: 'R. Takahashi', short: 'TAK', number: '10', isPlayer: false, tier: 'Club',
    paint: 0xf1f5f9, accent: 0xdc2626, wing: 0x1e293b, gridSlot: 7,
    ai: aiProfile(1.05, 0.81, 0.78, 0.84, 0.058, 0.26, 10.3),
  },
  {
    id: 'ai_9', name: 'N. Petrov', short: 'PET', number: '31', isPlayer: false, tier: 'Club',
    paint: 0x0284c7, accent: 0xf8fafc, wing: 0x0f172a, gridSlot: 8,
    ai: aiProfile(-1.15, 0.79, 0.75, 0.82, 0.068, 0.28, 10.2),
  },
  {
    id: 'ai_10', name: 'T. Okafor', short: 'OKA', number: '77', isPlayer: false, tier: 'Rookie',
    paint: 0xb45309, accent: 0x1e293b, wing: 0x0f172a, gridSlot: 9,
    ai: aiProfile(1.3, 0.76, 0.72, 0.79, 0.082, 0.30, 10.0),
  },
  {
    id: 'ai_11', name: 'K. Sato', short: 'SAT', number: '88', isPlayer: false, tier: 'Rookie',
    paint: 0xbe185d, accent: 0xf8fafc, wing: 0x1e293b, gridSlot: 10,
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
