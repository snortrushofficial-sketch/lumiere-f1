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
  baseLateralGrip: 50.0,   // m/s^2 (~5.1 G) crisp agile F1 mechanical grip for sharp rotation
  aeroLateralGrip: 42.0,   // m/s^2 (+4.3 G downforce for sharp 200+ km/h turn-in)
  maxSteerRad: 0.74,       // 42.4 deg front-tyre full lock at low speed (ultra-tight hairpin turn-in)
  steerInitialBite: 0.32,  // instant zero-dead-zone bite on frame 1
  steerRampFast: 24.0,     // /s -> snappy 0.32 -> 0.55 in ~10 ms
  steerRampIn: 16.5,       // /s -> full lock in ~50-67 ms (strictly < 100 ms!)
  steerRampReturn: 24.0,   // /s -> silky fast return to centre (~42 ms)
  steerCrossRate: 32.0,    // /s -> instant crisp LEFT <-> RIGHT chicane flip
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
  // Real F1 physics telemetry & aero parameters (shared identically by player & AI!)
  idleRpm: 4200,
  redlineRpm: 13200,
  shiftRpm: 12450,
  slipstreamMaxDist: 30.0, // meters behind another car to catch aero tow
  slipstreamMinDist: 4.5,
  slipstreamMaxLat: 2.9,
  slipstreamDragCut: 0.21, // up to 21% aero drag reduction in full tow (+12-16 km/h closing!)
  weightTransferLong: 0.0055, // front/rear load shift per m/s^2 of longitudinal accel
  staticFrontWeight: 0.46,    // authentic F1 46/54 front/rear static weight split
  groundEffectMm: 36.0,       // static ride height (mm), compresses down to ~6mm at 315 km/h
  optimalTyreTempLo: 90.0,    // °C peak soft-compound grip window
  optimalTyreTempHi: 110.0,
};

export const RACE_LAPS = 3;
export const LAP_OPTIONS = [1, 3, 5, 10];
export const TRACK_WIDTH = 14.5;
export const KERB_WIDTH = 1.6;
export const RUNOFF_WIDTH = 7.0;

export { TRACKS } from './tracksData.js';

// 5 Weather Modes — real photographic cloud/night sky domes + Poly Haven CC0 HDRI reflections!
export const WEATHERS = [
  {
    id: 'sunny',
    label: 'Sunny',
    hdriUrl: '/hdris/sunny_race.hdr',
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
    envInt: 1.25,
    gripMult: 1.0,
    isWet: false,
    hasRain: false,
    isNight: false,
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
    envInt: 1.05,
    gripMult: 0.98,
    isWet: false,
    hasRain: false,
    isNight: false,
  },
  {
    id: 'sunset',
    label: 'Sunset',
    hdriUrl: '/hdris/sunset_race.hdr',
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
    envInt: 1.25,
    gripMult: 1.0,
    isWet: false,
    hasRain: false,
    isNight: false,
  },
  {
    id: 'night',
    label: 'Night',
    hdriUrl: '/hdris/rain.hdr',
    skyTex: '/textures/sky_dome_night.jpg',
    bgHex: 0x0b1220,
    fogHex: 0x10192b,
    fogDensity: 0.00155,
    hemiSky: 0x8eaad4,
    hemiGround: 0x262d38,
    hemiInt: 1.05,
    sunColor: 0xeaf3ff,
    sunInt: 2.35,
    sunPos: [70, 150, 95],
    exposure: 1.02,
    envInt: 0.72,
    gripMult: 1.0,
    isWet: false,
    hasRain: false,
    isNight: true,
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
    exposure: 1.14,
    envInt: 1.15,
    gripMult: 0.84,
    isWet: true,
    hasRain: true,
    isNight: false,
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

// 12 Selectable Authentic Player Liveries (default: LUMIERE Carbon black + crimson line)
export const PLAYER_LIVERIES = [
  { id: 'lumiere', name: 'LUMIERE Carbon', paint: 0x161a22, accent: 0xe62b2d, wing: 0xe62b2d, secondary: 0xf1f5f9, suit: 0x11161d, glove: 0xe62b2d },
  { id: 'rosso', name: 'Scuderia Rosso', paint: 0xc81e1e, accent: 0xf8fafc, wing: 0x111827, secondary: 0xfacc15, suit: 0x991b1b, glove: 0xfacc15 },
  { id: 'papaya', name: 'Papaya Speed', paint: 0xea580c, accent: 0x0f172a, wing: 0x1e293b, secondary: 0x38bdf8, suit: 0xc2410c, glove: 0x0f172a },
  { id: 'silver', name: 'Silver Arrow', paint: 0xcbd5e1, accent: 0x06b6d4, wing: 0x0f172a, secondary: 0x111827, suit: 0x334155, glove: 0x06b6d4 },
  { id: 'navy', name: 'Racing Navy', paint: 0x1d4ed8, accent: 0xfacc15, wing: 0x0f172a, secondary: 0xef4444, suit: 0x1e3a8a, glove: 0xfacc15 },
  { id: 'emerald', name: 'Emerald Works', paint: 0x065f46, accent: 0xa3e635, wing: 0x0f172a, secondary: 0xe2e8f0, suit: 0x064e3b, glove: 0xa3e635 },
  { id: 'gulf', name: 'Gulf Heritage', paint: 0x38bdf8, accent: 0xf97316, wing: 0x0f172a, secondary: 0xf8fafc, suit: 0x0369a1, glove: 0xf97316 },
  { id: 'rising', name: 'Rising Sun', paint: 0xf1f5f9, accent: 0xdc2626, wing: 0x1e293b, secondary: 0x0f172a, suit: 0xe2e8f0, glove: 0xdc2626 },
  { id: 'stealth_gold', name: 'Stealth Gold', paint: 0x0f1216, accent: 0xeab308, wing: 0x1c1917, secondary: 0xfef3c7, suit: 0x111827, glove: 0xeab308 },
  { id: 'alpine', name: 'Alpine Cobalt', paint: 0x0284c7, accent: 0xec4899, wing: 0x0f172a, secondary: 0xf8fafc, suit: 0x075985, glove: 0xec4899 },
  { id: 'azzurro', name: 'Monza Azzurro', paint: 0x2563eb, accent: 0xf8fafc, wing: 0x1e3a8a, secondary: 0x22c55e, suit: 0x1e40af, glove: 0xf8fafc },
  { id: 'amethyst', name: 'Midnight Amethyst', paint: 0x4c1d95, accent: 0x22d3ee, wing: 0x0f172a, secondary: 0xf8fafc, suit: 0x3b0764, glove: 0x22d3ee },
];

export const DRIVERS = [
  {
    id: 'player', name: 'YOU (LUMIERE)', short: 'YOU', number: '4', isPlayer: true,
    paint: 0x161a22, accent: 0xe62b2d, wing: 0xe62b2d, secondary: 0xf1f5f9, suit: 0x11161d, glove: 0xe62b2d, gridSlot: 15,
  },
  {
    id: 'ai_1', name: 'L. Moreau', short: 'MOR', number: '1', isPlayer: false, tier: 'Pro',
    paint: 0xc81e1e, accent: 0xf8fafc, wing: 0x111827, secondary: 0xfacc15, gridSlot: 0,
    ai: aiProfile(0.0, 0.96, 0.94, 0.98, 0.012, 0.08, 11.2),
  },
  {
    id: 'ai_2', name: 'A. Chen', short: 'CHE', number: '4', isPlayer: false, tier: 'Pro',
    paint: 0xea580c, accent: 0x0f172a, wing: 0x1e293b, secondary: 0x38bdf8, gridSlot: 1,
    ai: aiProfile(0.25, 0.955, 0.935, 0.975, 0.014, 0.085, 11.1),
  },
  {
    id: 'ai_3', name: 'M. Lindqvist', short: 'LIN', number: '63', isPlayer: false, tier: 'Pro',
    paint: 0xd1d5db, accent: 0x06b6d4, wing: 0x0f172a, secondary: 0x111827, gridSlot: 2,
    ai: aiProfile(-0.3, 0.95, 0.93, 0.97, 0.016, 0.09, 11.0),
  },
  {
    id: 'ai_4', name: 'D. Silva', short: 'SIL', number: '11', isPlayer: false, tier: 'Midfield',
    paint: 0x1d4ed8, accent: 0xfacc15, wing: 0x0f172a, secondary: 0xef4444, gridSlot: 3,
    ai: aiProfile(0.55, 0.945, 0.92, 0.965, 0.018, 0.095, 10.9),
  },
  {
    id: 'ai_5', name: 'M. Rossi', short: 'ROS', number: '14', isPlayer: false, tier: 'Midfield',
    paint: 0x065f46, accent: 0xa3e635, wing: 0x0f172a, secondary: 0xe2e8f0, gridSlot: 4,
    ai: aiProfile(-0.65, 0.94, 0.915, 0.96, 0.020, 0.10, 10.8),
  },
  {
    id: 'ai_6', name: 'E. Navarro', short: 'NAV', number: '10', isPlayer: false, tier: 'Midfield',
    paint: 0x0369a1, accent: 0xf8fafc, wing: 0x0f172a, secondary: 0xe62b2d, gridSlot: 5,
    ai: aiProfile(0.75, 0.935, 0.91, 0.955, 0.022, 0.105, 10.7),
  },
  {
    id: 'ai_7', name: 'J. Becker', short: 'BEC', number: '23', isPlayer: false, tier: 'Club',
    paint: 0x1e3a5f, accent: 0x38bdf8, wing: 0x0f172a, secondary: 0xf8fafc, gridSlot: 6,
    ai: aiProfile(-0.9, 0.93, 0.905, 0.95, 0.025, 0.11, 10.6),
  },
  {
    id: 'ai_8', name: 'R. Takahashi', short: 'TAK', number: '22', isPlayer: false, tier: 'Club',
    paint: 0xf1f5f9, accent: 0xdc2626, wing: 0x1e293b, secondary: 0x0f172a, gridSlot: 7,
    ai: aiProfile(1.05, 0.922, 0.898, 0.945, 0.028, 0.115, 10.6),
  },
  {
    id: 'ai_9', name: 'N. Petrov', short: 'PET', number: '27', isPlayer: false, tier: 'Club',
    paint: 0x047857, accent: 0x34d399, wing: 0x0f172a, secondary: 0xf8fafc, gridSlot: 8,
    ai: aiProfile(-1.15, 0.915, 0.89, 0.938, 0.030, 0.12, 10.5),
  },
  {
    id: 'ai_10', name: 'T. Okafor', short: 'OKA', number: '77', isPlayer: false, tier: 'Rookie',
    paint: 0x334155, accent: 0xf59e0b, wing: 0x0f172a, secondary: 0xf8fafc, gridSlot: 9,
    ai: aiProfile(1.3, 0.905, 0.88, 0.928, 0.034, 0.125, 10.4),
  },
  {
    id: 'ai_11', name: 'K. Sato', short: 'SAT', number: '88', isPlayer: false, tier: 'Rookie',
    paint: 0x38bdf8, accent: 0xf97316, wing: 0x0f172a, secondary: 0xf8fafc, gridSlot: 10,
    ai: aiProfile(-1.4, 0.89, 0.87, 0.915, 0.040, 0.135, 10.3),
  },
  {
    id: 'ai_12', name: 'V. Kovacs', short: 'KOV', number: '16', isPlayer: false, tier: 'Midfield',
    // Alpine Cobalt / Neon Pink
    paint: 0x0284c7, accent: 0xec4899, wing: 0x0f172a, secondary: 0xf8fafc, gridSlot: 11,
    ai: aiProfile(0.4, 0.938, 0.912, 0.958, 0.022, 0.105, 10.7),
  },
  {
    id: 'ai_13', name: 'F. Bellini', short: 'BEL', number: '55', isPlayer: false, tier: 'Club',
    // Stealth Obsidian / Gold
    paint: 0x18181b, accent: 0xeab308, wing: 0x27272a, secondary: 0xfef08a, gridSlot: 12,
    ai: aiProfile(-0.5, 0.925, 0.90, 0.946, 0.026, 0.112, 10.6),
  },
  {
    id: 'ai_14', name: 'S. Al-Mansoor', short: 'MAN', number: '31', isPlayer: false, tier: 'Rookie',
    // Desert Sand / Burgundy
    paint: 0xd6bfa0, accent: 0x881337, wing: 0x1c1917, secondary: 0xf8fafc, gridSlot: 13,
    ai: aiProfile(0.85, 0.908, 0.884, 0.932, 0.032, 0.122, 10.4),
  },
  {
    id: 'ai_15', name: 'H. Lindholm', short: 'LND', number: '99', isPlayer: false, tier: 'Rookie',
    // Midnight Amethyst / Cyan (sits beside player!)
    paint: 0x4c1d95, accent: 0x22d3ee, wing: 0x0f172a, secondary: 0xf8fafc, gridSlot: 14,
    ai: aiProfile(-0.95, 0.896, 0.874, 0.922, 0.036, 0.130, 10.4),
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
