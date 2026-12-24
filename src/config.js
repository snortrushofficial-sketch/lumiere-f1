// Shared physics spec — IDENTICAL for Player and ALL 3 AI cars.
// Zero rubber-banding, zero hidden AI speed boost.
export const CAR_SPEC = {
  maxSpeed: 87.5,          // 315 km/h (87.5 m/s)
  maxSpeedKmh: 315,
  reverseMaxSpeed: 18.0,   // ~65 km/h
  engineAccel: 19.5,       // m/s^2 launch acceleration
  aeroDrag: 0.00215,       // drag deceleration coefficient * v^2
  rollingDrag: 0.55,       // m/s^2 base rolling resistance
  brakeDecel: 34.0,        // m/s^2 F1 carbon brakes
  baseLateralGrip: 33.0,   // m/s^2 (~3.36 G) planted mechanical slick-tyre grip
  aeroLateralGrip: 28.0,   // m/s^2 (+2.85 G downforce at 315 km/h -> ~6.2 G total)
  maxSteerRad: 0.50,       // 28.6 deg front-tyre full lock at low speed (smooth & strong)
  steerInitialBite: 0.14,  // crisp subtle bite (no twitchy jerk, zero dead zone!)
  steerRampFast: 14.0,     // /s -> snappy initial response (0.14 -> 0.45 in ~22 ms)
  steerRampIn: 7.5,        // /s -> smooth controllable build to full lock (~73 ms)
  steerRampReturn: 14.5,   // /s -> silky smooth return to centre (~69 ms)
  steerCrossRate: 18.0,    // /s -> controlled chicane transitions (zero spin/snap)
  wheelbase: 3.402,        // matches rb22.glb FL(+1.701) to RL(-1.701)
  wheelRadius: 0.354,      // matches rb22.glb tyre radius (0.708 / 2)
  carRadius: 1.15,         // collision footprint half-width
  carHalfLength: 2.45,     // collision footprint half-length
  // Visual steering wheel rotation (radians) at full lock (~64 deg each way)
  steeringWheelVisualMaxRad: 1.12,
};

export const RACE_LAPS = 3;
export const TRACK_WIDTH = 14.0;      // generous 14m tarmac width
export const KERB_WIDTH = 1.6;
export const RUNOFF_WIDTH = 7.0;      // grass/gravel border before barrier

// Distinct crisp daylight liveries (no dark cartoon look, no Red Bull branding)
export const DRIVERS = [
  {
    id: 'player',
    name: 'YOU (LUMIERE)',
    short: 'YOU',
    number: '17',
    isPlayer: true,
    paint: 0x0f1318,      // glossy obsidian black
    accent: 0xe62b2d,     // LUMIERE crimson red
    wing: 0xe62b2d,       // red endplate accent
    suit: 0x11161d,       // black racing suit
    glove: 0xe62b2d,      // red racing gloves
    gridSlot: 3,          // starts P4 so player races past the 3 AI cars
  },
  {
    id: 'ai_pro',
    name: 'A. Chen',
    short: 'CHE',
    number: '04',
    isPlayer: false,
    tier: 'Pro',
    paint: 0xf08c2b,      // papaya amber
    accent: 0x1e293b,     // slate
    wing: 0x1e293b,
    suit: 0xf08c2b,
    glove: 0x1e293b,
    gridSlot: 0,          // Pole position
    // AI difficulty strictly via driving quality (NOT top speed!)
    ai: {
      lineOffset: 0.0,         // hugs optimal apex line (meters from racing line)
      cornerConfidence: 0.94,  // how close to grip limit AI carries speed
      brakeEarlyFactor: 0.92,  // uses 92% of braking capacity (slightly cautious)
      throttleRate: 0.98,      // crisp corner exit pickup
      lookaheadBase: 11,
      lookaheadGain: 0.25,
      mistakeChance: 0.015,    // rare tiny lift/wobble per corner zone
      mistakeStrength: 0.14,
      maxSpeedCap: CAR_SPEC.maxSpeed, // IDENTICAL to player
    },
  },
  {
    id: 'ai_club',
    name: 'M. Rossi',
    short: 'ROS',
    number: '22',
    isPlayer: false,
    tier: 'Club',
    paint: 0x14918c,      // emerald teal
    accent: 0xe2e8f0,     // brushed silver
    wing: 0x0f172a,
    suit: 0x14918c,
    glove: 0x0f172a,
    gridSlot: 1,
    ai: {
      lineOffset: 0.95,        // slightly wider off the ideal apex
      cornerConfidence: 0.85,  // leaves more grip margin in corners
      brakeEarlyFactor: 0.82,  // brakes earlier than Pro
      throttleRate: 0.88,      // slightly gentler exit throttle
      lookaheadBase: 10.5,
      lookaheadGain: 0.24,
      mistakeChance: 0.045,    // occasional wide exit / slight hesitation
      mistakeStrength: 0.22,
      maxSpeedCap: CAR_SPEC.maxSpeed, // IDENTICAL to player
    },
  },
  {
    id: 'ai_rookie',
    name: 'K. Sato',
    short: 'SAT',
    number: '88',
    isPlayer: false,
    tier: 'Rookie',
    paint: 0xd9383a,      // crimson red
    accent: 0xf8fafc,     // ivory
    wing: 0x1f2937,
    suit: 0xd9383a,
    glove: 0xf8fafc,
    gridSlot: 2,
    ai: {
      lineOffset: -1.45,       // conservative off-apex line
      cornerConfidence: 0.77,  // noticeably slower through tight corners
      brakeEarlyFactor: 0.72,  // brakes conservatively early
      throttleRate: 0.78,      // cautious exit acceleration
      lookaheadBase: 10,
      lookaheadGain: 0.23,
      mistakeChance: 0.085,    // occasional brief lift or steering wobble
      mistakeStrength: 0.30,
      maxSpeedCap: CAR_SPEC.maxSpeed, // IDENTICAL to player
    },
  },
];

// Gears mapped purely for realistic F1 tachometer feel & sound
export const GEAR_THRESHOLDS_KMH = [0, 88, 128, 168, 204, 238, 268, 294];

export function speedToGear(speedMs) {
  if (speedMs < -0.8) return 'R';
  const kmh = Math.max(0, speedMs * 3.6);
  if (kmh < 2) return 'N';
  let g = 1;
  for (let i = 1; i < GEAR_THRESHOLDS_KMH.length; i++) {
    if (kmh >= GEAR_THRESHOLDS_KMH[i]) g = i + 1;
  }
  return String(g);
}
