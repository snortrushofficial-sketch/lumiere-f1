import { CAR_SPEC } from './config.js';
import { getCarVectors } from './physics.js';

// Fair AI driver controller — feeds standard { throttle, brake, steer } inputs
// into the exact same stepCarPhysics() function as the player.
// NO top speed boost, NO rubber-banding. Difficulty comes strictly from:
//  - racing line precision (lineOffset)
//  - braking margin (brakeEarlyFactor)
//  - corner speed confidence (cornerConfidence)
//  - throttle application smoothness (throttleRate)
//  - occasional human-like mistakes (mistakeChance / mistakeStrength)
export function computeAIInput(state, aiCfg, allCars, track, dt) {
  if (!state.aiState) {
    state.aiState = {
      mistakeTimer: 0,
      mistakeSteerBias: 0,
      mistakeThrottleCut: 0,
      lastCornerIdx: -100,
      passOffset: 0,
    };
  }
  const mem = state.aiState;
  const N = track.numSamples;
  const curIdx = state.trackIdx;
  const curSample = track.samples[curIdx];

  // Occasional realistic mistake when entering a corner zone
  if (mem.mistakeTimer > 0) {
    mem.mistakeTimer = Math.max(0, mem.mistakeTimer - dt);
  } else if (curSample.isCorner && Math.abs(curIdx - mem.lastCornerIdx) > 40) {
    mem.lastCornerIdx = curIdx;
    if (Math.random() < aiCfg.mistakeChance) {
      mem.mistakeTimer = 0.55 + Math.random() * 0.45;
      mem.mistakeSteerBias = (Math.random() < 0.5 ? -1 : 1) * aiCfg.mistakeStrength * 0.45;
      mem.mistakeThrottleCut = aiCfg.mistakeStrength;
      state.mistakeCount += 1;
    }
  }

  // Overtaking awareness: smoothly side-step around a slower car close ahead
  let targetPassOffset = 0;
  const myV = getCarVectors(state.yaw);
  for (const other of allCars) {
    if (other.id === state.id) continue;
    const dx = other.x - state.x;
    const dz = other.z - state.z;
    const forwardDist = dx * myV.fx + dz * myV.fz;
    const lateralDist = dx * myV.lx + dz * myV.lz;
    if (forwardDist > 1.5 && forwardDist < 19 && Math.abs(lateralDist) < 3.4) {
      // Shift cleanly to the open side of the 14m road
      targetPassOffset = other.lateralOffset > 0 ? -3.0 : 3.0;
      break;
    }
  }
  mem.passOffset += (targetPassOffset - mem.passOffset) * Math.min(1, 3.2 * dt);

  // Pure pursuit lookahead point shifted by driver skill's line offset
  const lookMeters = aiCfg.lookaheadBase + state.speed * aiCfg.lookaheadGain;
  const lookSteps = Math.max(3, Math.round(lookMeters / track.ds));
  const targetSample = track.samples[(curIdx + lookSteps) % N];

  const desiredLatOffset = Math.max(
    -5.0,
    Math.min(5.0, targetSample.racingOffset + aiCfg.lineOffset + mem.passOffset)
  );
  const tx = targetSample.pos.x + targetSample.left.x * desiredLatOffset;
  const tz = targetSample.pos.z + targetSample.left.z * desiredLatOffset;

  // Compute angle to target using unified right-handed convention:
  // positive cross/left dot => target is to our LEFT => steer NEGATIVE (-1)
  // negative left dot       => target is to our RIGHT => steer POSITIVE (+1)
  const dxT = tx - state.x;
  const dzT = tz - state.z;
  const localFwd = dxT * myV.fx + dzT * myV.fz;
  const localLeft = dxT * myV.lx + dzT * myV.lz;
  const angleToTarget = Math.atan2(localLeft, Math.max(0.5, localFwd));

  // Remember: steer = -1 => LEFT, steer = +1 => RIGHT
  let steer = -angleToTarget / Math.max(0.16, state.currentSteerLock * 1.18);
  if (mem.mistakeTimer > 0) steer += mem.mistakeSteerBias;
  steer = Math.max(-1, Math.min(1, steer));

  // Look ahead for upcoming braking zones using identical physics spec
  let targetSpeed = aiCfg.maxSpeedCap;
  const scanMax = Math.round(135 / track.ds);
  const brakeAbility = CAR_SPEC.brakeDecel * aiCfg.brakeEarlyFactor;
  for (let k = 1; k <= scanMax; k++) {
    const s = track.samples[(curIdx + k) % N];
    const cornerSpeed = Math.min(CAR_SPEC.maxSpeed, s.safeSpeed * aiCfg.cornerConfidence);
    const dist = k * track.ds;
    const maxEntry = Math.sqrt(cornerSpeed * cornerSpeed + 2 * brakeAbility * dist);
    if (maxEntry < targetSpeed) targetSpeed = maxEntry;
  }

  // Throttle & brake control based strictly on current speed vs targetSpeed
  let throttle = 0;
  let brake = 0;
  const speedErr = state.speed - targetSpeed;
  if (speedErr > 1.8) {
    brake = Math.min(1, (speedErr / 9.5) * (0.75 + 0.25 * aiCfg.brakeEarlyFactor));
    throttle = 0;
  } else if (speedErr > -0.8) {
    throttle = 0.45 * aiCfg.throttleRate;
    brake = 0;
  } else {
    throttle = Math.min(1, aiCfg.throttleRate);
    // Reduce throttle slightly while turning hard (realistic traction management)
    if (Math.abs(steer) > 0.72) throttle *= 0.84;
  }

  if (mem.mistakeTimer > 0) {
    throttle *= 1 - mem.mistakeThrottleCut;
  }

  return { throttle, brake, steer };
}
