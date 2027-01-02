import { CAR_SPEC } from './config.js';

// Fair AI driver controller — feeds standard { throttle, brake, steer } inputs
// into the exact same stepCarPhysics() function as the player.
// NO top speed boost, NO rubber-banding. Difficulty comes strictly from:
//  - racing line precision (lineOffset)
//  - braking margin (brakeEarlyFactor)
//  - corner speed confidence (cornerConfidence)
//  - throttle application smoothness (throttleRate)
//  - occasional human-like mistakes (mistakeChance / mistakeStrength)
// Zero per-frame allocations!
export function computeAIInput(state, aiCfg, allCars, track, dt) {
  if (!state.aiState) {
    state.aiState = {
      mistakeTimer: 0,
      mistakeSteerBias: 0,
      mistakeThrottleCut: 0,
      lastCornerIdx: -100,
      passOffset: 0,
      defendOffset: 0,
    };
  }
  const mem = state.aiState;
  const N = track.numSamples;
  const curIdx = state.trackIdx;
  const curSample = track.samples[curIdx];

  // Occasional realistic mistake when entering a corner zone
  if (mem.mistakeTimer > 0) {
    mem.mistakeTimer = Math.max(0, mem.mistakeTimer - dt);
  } else if (curSample.isCorner && Math.abs(curIdx - mem.lastCornerIdx) > 42) {
    mem.lastCornerIdx = curIdx;
    if (Math.random() < aiCfg.mistakeChance) {
      mem.mistakeTimer = 0.50 + Math.random() * 0.45;
      mem.mistakeSteerBias = (Math.random() < 0.5 ? -1 : 1) * aiCfg.mistakeStrength * 0.42;
      mem.mistakeThrottleCut = aiCfg.mistakeStrength;
      state.mistakeCount += 1;
    }
  }

  // Inline forward/left vectors (zero object allocation!)
  const fx = Math.sin(state.yaw);
  const fz = Math.cos(state.yaw);
  const lx = fz;
  const lz = -fx;

  // Smart two-sided overtaking & fair defending (never rams player, never swerves into a third car!)
  let targetPassOffset = 0;
  let targetDefendOffset = 0;
  let blockedLeft = false;
  let blockedRight = false;
  let carAhead = null;
  let closestAheadDist = 24;
  let closingBehind = false;

  for (let i = 0; i < allCars.length; i++) {
    const other = allCars[i];
    if (other.id === state.id) continue;
    const dx = other.x - state.x;
    const dz = other.z - state.z;
    const fwdDist = dx * fx + dz * fz;
    const latDist = dx * lx + dz * lz;

    if (fwdDist > -4.5 && fwdDist < 5.5) {
      if (latDist > 0.6 && latDist < 4.5) blockedLeft = true;
      if (latDist < -0.6 && latDist > -4.5) blockedRight = true;
    }
    if (fwdDist > 1.8 && fwdDist < closestAheadDist && Math.abs(latDist) < 3.4) {
      closestAheadDist = fwdDist;
      carAhead = other;
    }
    if (
      !curSample.isCorner &&
      fwdDist < -5.0 && fwdDist > -18.0 &&
      Math.abs(latDist) < 3.8 &&
      other.speed > state.speed + 1.5
    ) {
      closingBehind = true;
    }
  }

  if (carAhead) {
    if (!curSample.isCorner && closestAheadDist > 14.5 && Math.abs(state.lateralOffset - carAhead.lateralOffset) < 3.6) {
      // Hunt the slipstream tow on straights before pulling out at high closing speed!
      targetPassOffset = (carAhead.lateralOffset - targetSampleOffsetFallback(curSample)) * 0.45;
    } else {
      // Pick the wider open side that isn't blocked by a car alongside
      const preferLeft = carAhead.lateralOffset <= 0;
      if (preferLeft && !blockedLeft) targetPassOffset = 3.2;
      else if (!preferLeft && !blockedRight) targetPassOffset = -3.2;
      else if (!blockedLeft) targetPassOffset = 3.2;
      else if (!blockedRight) targetPassOffset = -3.2;
    }
  } else if (closingBehind && aiCfg.cornerConfidence > 0.87) {
    // Gentle single-move defensive shift toward inside line (only higher-tier bots)
    const insideSign = state.lateralOffset >= 0 ? 1 : -1;
    if ((insideSign > 0 && !blockedLeft) || (insideSign < 0 && !blockedRight)) {
      targetDefendOffset = insideSign * 2.2;
    }
  }

  function targetSampleOffsetFallback(s) {
    return s && s.racingOffset ? s.racingOffset : 0;
  }

  mem.passOffset += (targetPassOffset - mem.passOffset) * Math.min(1, 3.6 * dt);
  mem.defendOffset += (targetDefendOffset - mem.defendOffset) * Math.min(1, 1.8 * dt);

  // Pure pursuit lookahead point shifted by driver skill's line offset
  const lookMeters = aiCfg.lookaheadBase + state.speed * aiCfg.lookaheadGain;
  const lookSteps = Math.max(3, Math.round(lookMeters / track.ds));
  const targetSample = track.samples[(curIdx + lookSteps) % N];

  const desiredLatOffset = Math.max(
    -3.6,
    Math.min(3.6, targetSample.racingOffset + aiCfg.lineOffset + mem.passOffset + mem.defendOffset)
  );
  // If an AI drifts close to kerb/edge, cancel passing move & recover smoothly onto asphalt!
  const absLatNow = Math.abs(state.lateralOffset || 0);
  const clampedTargetLat = absLatNow > 4.2 ? (state.lateralOffset > 0 ? 1.2 : -1.2) : desiredLatOffset;
  if (absLatNow > 4.0) mem.passOffset *= 0.65;
  const tx = targetSample.pos.x + targetSample.left.x * clampedTargetLat;
  const tz = targetSample.pos.z + targetSample.left.z * clampedTargetLat;

  // Unified right-handed sign convention: steer = -1 => LEFT, steer = +1 => RIGHT
  const dxT = tx - state.x;
  const dzT = tz - state.z;
  const localFwd = dxT * fx + dzT * fz;
  const localLeft = dxT * lx + dzT * lz;
  const angleToTarget = Math.atan2(localLeft, localFwd > 0.5 ? localFwd : 0.5);

  const steerDenom = Math.max(0.14, state.currentSteerLock * (absLatNow > 4.2 ? 0.92 : 1.12));
  let steer = -angleToTarget / steerDenom;
  if (mem.mistakeTimer > 0 && absLatNow < 3.6) steer += mem.mistakeSteerBias;
  if (steer > 1) steer = 1;
  else if (steer < -1) steer = -1;

  // Look ahead for upcoming braking zones using identical physics spec (longer 165m scan for tight hairpins!)
  let targetSpeed = aiCfg.maxSpeedCap;
  const scanMax = Math.round(165 / track.ds);
  const brakeAbility = CAR_SPEC.brakeDecel * aiCfg.brakeEarlyFactor;
  for (let k = 1; k <= scanMax; k++) {
    const s = track.samples[(curIdx + k) % N];
    // Cap corner confidence strictly on tight bends/hairpins so fast AI never washes off track!
    const bendConf = s.isHairpin
      ? Math.min(aiCfg.cornerConfidence, 0.80)
      : s.absCurvature > 0.011
        ? Math.min(aiCfg.cornerConfidence, 0.85)
        : s.absCurvature > 0.006
          ? Math.min(aiCfg.cornerConfidence, 0.90)
          : aiCfg.cornerConfidence;
    const cornerSpeed = Math.min(CAR_SPEC.maxSpeed, s.safeSpeed * bendConf);
    const dist = k * track.ds;
    const maxEntry = Math.sqrt(cornerSpeed * cornerSpeed + 2 * brakeAbility * dist);
    if (maxEntry < targetSpeed) targetSpeed = maxEntry;
  }
  if (absLatNow > 4.6) targetSpeed = Math.min(targetSpeed, 42.0); // calm recovery lift off-line

  // Throttle & brake control based strictly on current speed vs targetSpeed
  let throttle = 0;
  let brake = 0;
  const speedErr = state.speed - targetSpeed;
  if (speedErr > 1.2) {
    brake = Math.min(1, (speedErr / 7.5) * (0.82 + 0.18 * aiCfg.brakeEarlyFactor));
    throttle = 0;
  } else if (speedErr > -0.8) {
    throttle = 0.42 * aiCfg.throttleRate;
    brake = 0;
  } else {
    throttle = Math.min(1, aiCfg.throttleRate);
    if (Math.abs(steer) > 0.65) throttle *= 0.78;
  }

  if (mem.mistakeTimer > 0 && absLatNow < 3.6) {
    throttle *= 1 - mem.mistakeThrottleCut;
  }

  // Fair AI DRS usage: identical zone, speed, duration & cooldown rules as player!
  const wantDrs =
    Boolean(curSample.isDrsZone) &&
    throttle > 0.85 &&
    brake < 0.05 &&
    Math.abs(steer) < 0.35 &&
    state.speed >= CAR_SPEC.drsMinSpeedMs &&
    !state.drsActive &&
    (state.drsCooldownTimer || 0) <= 0;

  return { throttle, brake, steer, drs: wantDrs };
}
