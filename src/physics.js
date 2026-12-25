import { CAR_SPEC, RACE_LAPS } from './config.js';

const _qsPre = { sample: null, idx: 0, y: 0, lateral: 0, absLat: 0, dist: 0, surface: 'asphalt', maxBarrierOffset: 15.85 };
const _qsPost = { sample: null, idx: 0, y: 0, lateral: 0, absLat: 0, dist: 0, surface: 'asphalt', maxBarrierOffset: 15.85 };

export function createCarState(driverCfg, gridSlot) {
  return {
    id: driverCfg.id,
    name: driverCfg.name,
    short: driverCfg.short,
    number: driverCfg.number,
    tier: driverCfg.tier || 'Player',
    isPlayer: driverCfg.isPlayer,
    x: gridSlot.x,
    y: 0,
    z: gridSlot.z,
    vx: 0,
    vz: 0,
    yaw: gridSlot.yaw,          // 0 = pointing along +Z
    speed: 0,                   // signed forward speed (m/s)
    steer: 0,                   // -1 = LEFT, +1 = RIGHT
    steerTarget: 0,
    throttle: 0,                // 0..1
    brake: 0,                   // 0..1
    currentSteerLock: CAR_SPEC.maxSteerRad,
    frontWheelAngle: 0,
    wheelSpin: 0,
    visualRoll: 0,
    visualPitch: 0,
    suspBounce: 0,
    suspVel: 0,
    suspRoll: 0,
    suspPitch: 0,
    suspPhase: 0,
    surface: 'asphalt',
    trackIdx: 0,
    lateralOffset: 0,
    progress: 0,                // continuous lap progress (0..RACE_LAPS+)
    lastS: 0,
    lap: 1,
    sectorPassed: 0,            // bitmask for clean lap validation (0b111 = all 3 sectors)
    lapStartTime: 0,
    lastLapTime: null,
    bestLapTime: null,
    finished: false,
    finishTime: null,
    wrongWay: false,
    // Fair AI telemetry (logged for Phase 1 verification!)
    topSpeedKmh: 0,
    avgSpeedAccum: 0,
    avgSpeedSamples: 0,
    mistakeCount: 0,
    aiState: null,
    // Fair DRS state (identical rules for player & AI)
    drsActive: false,
    drsTimer: 0,
    drsCooldownTimer: 0,
    inDrsZone: false,
    drsReady: false,
    // Smooth ghost fade opacity for AI cars when overlapped by player
    ghostOpacity: 1.0,
  };
}

export function resetCarToGrid(state, gridSlot, track) {
  state.x = gridSlot.x;
  state.z = gridSlot.z;
  state.yaw = gridSlot.yaw;
  const info = track.querySurface(state.x, state.z, -1);
  state.y = info.y;
  state.trackIdx = info.idx;
  state.lastS = info.sample.s;
  state.lateralOffset = info.lateral;
  state.vx = 0;
  state.vz = 0;
  state.speed = 0;
  state.steer = 0;
  state.steerTarget = 0;
  state.throttle = 0;
  state.brake = 0;
  state.wheelSpin = 0;
  state.visualRoll = 0;
  state.visualPitch = 0;
  state.suspBounce = 0;
  state.suspVel = 0;
  state.suspRoll = 0;
  state.suspPitch = 0;
  state.suspPhase = 0;
  state.surface = 'asphalt';
  state.lap = 1;
  state.sectorPassed = 0;
  state.progress = -((track.totalLength - info.sample.s) % track.totalLength) / track.totalLength;
  if (info.sample.s < track.totalLength * 0.5) {
    // Grid slots sit slightly behind z=0, i.e. near end of track spline
    state.progress = (info.sample.s - track.totalLength) / track.totalLength;
    if (info.sample.s < 50) state.progress = info.sample.s / track.totalLength;
  }
  state.lapStartTime = 0;
  state.lastLapTime = null;
  state.bestLapTime = null;
  state.finished = false;
  state.finishTime = null;
  state.wrongWay = false;
  state.topSpeedKmh = 0;
  state.avgSpeedAccum = 0;
  state.avgSpeedSamples = 0;
  state.mistakeCount = 0;
  state.drsActive = false;
  state.drsTimer = 0;
  state.drsCooldownTimer = 0;
  state.inDrsZone = false;
  state.drsReady = false;
  state.ghostOpacity = 1.0;
}

export function tryActivateDrs(state) {
  if (state.drsActive || state.drsCooldownTimer > 0) return false;
  if (!state.inDrsZone || state.speed < CAR_SPEC.drsMinSpeedMs) return false;
  state.drsActive = true;
  state.drsTimer = CAR_SPEC.drsDuration;
  return true;
}

// Compute forward & left unit vectors from yaw (right-handed: +Z forward, +X left, -X right)
export function getCarVectors(yaw) {
  const sinY = Math.sin(yaw);
  const cosY = Math.cos(yaw);
  return {
    fx: sinY,  // forward X: sin(0)=0, sin(+pi/2)=+1 (+X = LEFT)
    fz: cosY,  // forward Z: cos(0)=+1 (+Z = FORWARD)
    lx: cosY,  // left X: cos(0)=+1 (+X = LEFT)
    lz: -sinY, // left Z
  };
}

// Fixed-timestep physics step — EXACT SAME function & CAR_SPEC for Player and AI!
export function stepCarPhysics(state, input, dt, track, raceTime, raceActive, steerSensitivity = 1.0, weatherGripMult = 1.0, totalLaps = RACE_LAPS) {
  // Smooth two-stage progressive steering (under 120ms to full lock, zero dead zone, silky return!)
  state.steerTarget = Math.max(-1, Math.min(1, input.steer));
  const diff = state.steerTarget - state.steer;
  const crossingSign =
    state.steerTarget !== 0 && state.steer !== 0 && Math.sign(state.steerTarget) !== Math.sign(state.steer);
  const turningIn = Math.abs(state.steerTarget) > Math.abs(state.steer);

  if (state.isPlayer && Math.abs(state.steerTarget) > 0.01 && Math.abs(state.steer) < 0.02) {
    state.steer = Math.sign(state.steerTarget) * Math.min(Math.abs(state.steerTarget), CAR_SPEC.steerInitialBite);
  } else {
    const steerSpeed = crossingSign
      ? CAR_SPEC.steerCrossRate
      : turningIn
      ? Math.abs(state.steer) < 0.45
        ? CAR_SPEC.steerRampFast
        : CAR_SPEC.steerRampIn
      : CAR_SPEC.steerRampReturn;
    const maxStep = steerSpeed * dt;
    if (Math.abs(diff) <= maxStep) state.steer = state.steerTarget;
    else state.steer += Math.sign(diff) * maxStep;
  }

  // Responsive pedals
  state.throttle = raceActive ? Math.max(0, Math.min(1, input.throttle)) : 0;
  state.brake = raceActive ? Math.max(0, Math.min(1, input.brake)) : 1;

  // Surface detection (with vertical reference for bridge/overpass tracks like Suzuka)
  const info = track.querySurface(state.x, state.z, state.trackIdx, state.y, _qsPre);
  state.trackIdx = info.idx;
  state.surface = info.surface;
  state.lateralOffset = info.lateral;

  // Fair DRS zone / timer / cooldown update (identical for player & ALL 11 AI!)
  state.inDrsZone = Boolean(info.sample.isDrsZone);
  if (state.drsCooldownTimer > 0) state.drsCooldownTimer = Math.max(0, state.drsCooldownTimer - dt);
  if (raceActive) {
    if (state.drsActive) {
      state.drsTimer -= dt;
      // Close flap automatically when braking hard or timer expires
      if (state.drsTimer <= 0 || state.brake > 0.25) {
        state.drsActive = false;
        state.drsTimer = 0;
        state.drsCooldownTimer = CAR_SPEC.drsCooldown;
      }
    } else if (input.drs) {
      tryActivateDrs(state);
    }
  } else {
    state.drsActive = false;
    state.drsTimer = 0;
  }
  state.drsReady = raceActive && state.inDrsZone && !state.drsActive && state.drsCooldownTimer <= 0 && state.speed >= CAR_SPEC.drsMinSpeedMs;

  let gripMult = weatherGripMult;
  let surfaceDrag = 0.0;
  if (info.surface === 'kerb') {
    gripMult *= 0.94;
    surfaceDrag = 0.4;
  } else if (info.surface === 'grass') {
    gripMult *= 0.56;
    surfaceDrag = 5.5;
  } else if (info.surface === 'gravel') {
    gripMult *= 0.42;
    surfaceDrag = 11.5;
  }

  const { fx, fz, lx, lz } = getCarVectors(state.yaw);
  const vFwd = state.vx * fx + state.vz * fz;
  const vLat = state.vx * lx + state.vz * lz;
  const absSpeed = Math.abs(vFwd);

  const curMaxSpeed = state.drsActive ? CAR_SPEC.drsMaxSpeed : CAR_SPEC.maxSpeed;

  // Longitudinal forces (engine, brakes, reverse, aero drag, rolling resistance)
  let aFwd = 0;
  if (raceActive) {
    if (state.throttle > 0.01) {
      if (vFwd < -0.5) {
        aFwd += state.throttle * CAR_SPEC.brakeDecel;
      } else {
        // Authentic power curve taper near top speed (+ slight straight-line gain when DRS flap opens)
        const speedRatio = Math.min(1, absSpeed / curMaxSpeed);
        const engineCurve = 1.0 - (state.drsActive ? 0.28 : 0.36) * speedRatio;
        aFwd += state.throttle * CAR_SPEC.engineAccel * (state.drsActive ? 1.12 : 1.0) * engineCurve;
      }
    }
    if (state.brake > 0.01) {
      if (vFwd > 0.5) {
        aFwd -= state.brake * CAR_SPEC.brakeDecel;
      } else {
        // Hold brake while stopped => gentle reverse gear
        const revFactor = Math.max(0, 1 - Math.abs(vFwd) / CAR_SPEC.reverseMaxSpeed);
        aFwd -= state.brake * 10.5 * revFactor;
      }
    }
  } else {
    // Hold car steady on grid before lights out
    aFwd = -vFwd * 12;
  }

  // Aero + rolling + surface drag (identical for all cars!)
  const aeroDragCoeff = state.drsActive ? CAR_SPEC.aeroDrag * CAR_SPEC.drsDragMult : CAR_SPEC.aeroDrag;
  const drag =
    CAR_SPEC.rollingDrag +
    aeroDragCoeff * vFwd * absSpeed +
    surfaceDrag * (absSpeed > 0.2 ? 1 : 0);
  if (vFwd > 0.01) aFwd -= drag;
  else if (vFwd < -0.01) aFwd += drag;

  let newVFwd = vFwd + aFwd * dt;
  // Clamp top speed strictly to shared cap (315 km/h normal, 337 km/h with DRS open!)
  newVFwd = Math.max(-CAR_SPEC.reverseMaxSpeed, Math.min(curMaxSpeed, newVFwd));
  if (Math.abs(newVFwd) < 0.06 && state.throttle < 0.02 && state.brake < 0.02) {
    newVFwd = 0;
  }

  // Speed-sensitive steering lock:
  // ultra-tight low-speed hairpin agility (41.3° @ 0 -> 29.5° @ 100 -> 22.2° @ 200),
  // sharp & visibly responsive at high speed too (17.3° @ 315 km/h).
  const speedFrac = Math.min(1, Math.abs(newVFwd) / CAR_SPEC.maxSpeed);
  const sens = state.isPlayer ? Math.max(0.6, Math.min(2.0, steerSensitivity)) : 1.0;
  const baseLock = CAR_SPEC.maxSteerRad * (1.0 - 0.58 * Math.pow(speedFrac, 0.70));
  const steerLock = Math.min(0.78, baseLock * sens);
  state.currentSteerLock = steerLock;

  // Responsive curve: small tap = small crisp turn, full hold = sharp full lock (ZERO dead zone!)
  const shapedSteer = Math.sign(state.steer) * Math.pow(Math.abs(state.steer), 1.12);

  // UNIFIED SIGN CONVENTION:
  // steer = -1 (LEFT)  => frontWheelYaw = +steerLock => yaw INCREASES (CCW from above, turns LEFT!)
  // steer = +1 (RIGHT) => frontWheelYaw = -steerLock => yaw DECREASES (CW from above, turns RIGHT!)
  const frontWheelAngle = -shapedSteer * steerLock;
  state.frontWheelAngle = frontWheelAngle;

  // Crisp bicycle-model turn-in, clamped by high-agility F1 tyre + aero downforce grip!
  let yawRate = (newVFwd / CAR_SPEC.wheelbase) * Math.tan(frontWheelAngle);
  const maxLatAccel = (CAR_SPEC.baseLateralGrip + CAR_SPEC.aeroLateralGrip * speedFrac * speedFrac) * gripMult;
  if (Math.abs(newVFwd) > 1.0) {
    const maxYawRate = maxLatAccel / Math.abs(newVFwd);
    yawRate = Math.max(-maxYawRate, Math.min(maxYawRate, yawRate));
  }
  state.yaw += yawRate * dt;
  state.yawRate = yawRate;

  // Compute new basis after yaw update (zero heap allocation!)
  const sinY = Math.sin(state.yaw);
  const cosY = Math.cos(state.yaw);
  // Crisp high-grip lateral damping so the car rotates sharply into apexes with zero lag
  const latGripDecay = gripMult * (16.5 + 5.5 * speedFrac);
  const newVLat = vLat * Math.exp(-latGripDecay * dt);

  state.vx = sinY * newVFwd + cosY * newVLat;
  state.vz = cosY * newVFwd - sinY * newVLat;
  state.speed = newVFwd;

  state.x += state.vx * dt;
  state.z += state.vz * dt;

  // Track barrier containment & smooth tangential wall slide (car half-width 1.15m + 0.15m = 1.30m clearance)
  let postInfo = track.querySurface(state.x, state.z, state.trackIdx, state.y, _qsPost);
  const maxLat = postInfo.maxBarrierOffset - 1.30;
  if (Math.abs(postInfo.lateral) > maxLat) {
    const side = Math.sign(postInfo.lateral);
    const excess = Math.abs(postInfo.lateral) - maxLat;
    const nx = postInfo.sample.left.x * side;
    const nz = postInfo.sample.left.z * side;
    state.x -= nx * excess;
    state.z -= nz * excess;

    // Strip outward velocity & gently align car nose along wall tangent so car slides instead of sticking!
    const vIntoWall = state.vx * nx + state.vz * nz;
    if (vIntoWall > 0) {
      state.vx -= nx * vIntoWall * 1.10;
      state.vz -= nz * vIntoWall * 1.10;
      state.vx *= 0.992;
      state.vz *= 0.992;
    }
    const wallYaw = Math.atan2(postInfo.sample.flatTan.x, postInfo.sample.flatTan.z);
    let dyaw = wallYaw - state.yaw;
    while (dyaw > Math.PI) dyaw -= Math.PI * 2;
    while (dyaw < -Math.PI) dyaw += Math.PI * 2;
    // Gently turn nose back parallel to the wall whenever angled into it
    const noseIntoWall = Math.sin(state.yaw) * nx + Math.cos(state.yaw) * nz;
    if (noseIntoWall > 0.01) {
      state.yaw += dyaw * Math.min(1, 22.0 * dt);
      const ns = Math.sin(state.yaw), nc = Math.cos(state.yaw);
      const tanSpeed = state.vx * postInfo.sample.flatTan.x + state.vz * postInfo.sample.flatTan.z;
      if (tanSpeed > 0) {
        state.vx = ns * tanSpeed * 0.994;
        state.vz = nc * tanSpeed * 0.994;
      }
      state.speed = state.vx * ns + state.vz * nc;
    } else {
      state.speed = state.vx * sinY + state.vz * cosY;
    }
    postInfo = track.querySurface(state.x, state.z, postInfo.idx, state.y, _qsPost);
  }

  // Ground car strictly AFTER position update & barrier clamp (exact chord + kerb/verge height!)
  state.trackIdx = postInfo.idx;
  state.surface = postInfo.surface;
  state.lateralOffset = postInfo.lateral;
  state.y = postInfo.y;
  const fSin = Math.sin(state.yaw), fCos = Math.cos(state.yaw);
  const slopeFwd = fSin * postInfo.sample.tangent.x + fCos * postInfo.sample.tangent.z;
  const rawRoadPitch = -Math.asin(Math.max(-0.28, Math.min(0.28, postInfo.sample.tangent.y))) * slopeFwd;
  state.roadPitch = (state.roadPitch || 0) + (rawRoadPitch - (state.roadPitch || 0)) * Math.min(1, 24 * dt);

  // Visual wheel spin (+X rotation rolls top of tyre toward +Z)
  state.wheelSpin += (newVFwd / CAR_SPEC.wheelRadius) * dt;

  // Visual weight transfer (roll on cornering, pitch dive on braking / squat on throttle)
  const targetRoll = THREE_clamp(yawRate * newVFwd * 0.00125, -0.045, 0.045);
  const targetPitch = THREE_clamp(-aFwd * 0.0013, -0.034, 0.028);
  state.visualRoll += (targetRoll - state.visualRoll) * Math.min(1, 10 * dt);
  state.visualPitch += (targetPitch - state.visualPitch) * Math.min(1, 10 * dt);

  // Subtle damped-spring suspension movement over kerbs, grass/gravel, and road micro-bumps
  const absSpd = Math.abs(newVFwd);
  state.suspPhase += absSpd * dt * 1.45;
  let bumpTarget = 0;
  let rollRipple = 0;
  let pitchRipple = 0;
  if (absSpd > 2) {
    const sf = Math.min(1, absSpd / CAR_SPEC.maxSpeed);
    // Subtle asphalt road undulation
    bumpTarget += Math.sin(state.suspPhase * 1.15) * 0.004 * sf;
    if (info.surface === 'kerb') {
      // Crisp periodic kerb rumble
      bumpTarget += Math.sin(state.suspPhase * 5.8) * 0.017 * (0.45 + 0.55 * sf);
      rollRipple = Math.sign(info.lateral || 1) * (0.008 + 0.007 * Math.sin(state.suspPhase * 5.8));
      pitchRipple = Math.cos(state.suspPhase * 5.8) * 0.004;
    } else if (info.surface === 'gravel' || info.surface === 'grass') {
      // Heavier uneven off-track rumble
      bumpTarget +=
        (Math.sin(state.suspPhase * 4.2) * 0.6 + Math.sin(state.suspPhase * 7.3) * 0.4) * 0.026 * (0.4 + 0.6 * sf);
      rollRipple = Math.sin(state.suspPhase * 3.7) * 0.015;
    }
  }
  const kSpring = 180.0;
  const cDamp = 15.0;
  const fSpring = kSpring * (bumpTarget - (state.suspBounce || 0)) - cDamp * (state.suspVel || 0);
  state.suspVel = (state.suspVel || 0) + fSpring * dt;
  state.suspBounce = THREE_clamp((state.suspBounce || 0) + state.suspVel * dt, -0.04, 0.045);
  state.suspRoll = (state.suspRoll || 0) + (rollRipple - (state.suspRoll || 0)) * Math.min(1, 14 * dt);
  state.suspPitch = (state.suspPitch || 0) + (pitchRipple - (state.suspPitch || 0)) * Math.min(1, 14 * dt);

  // Wrong-way check
  const forwardDot = sinY * postInfo.sample.tangent.x + cosY * postInfo.sample.tangent.z;
  state.wrongWay = raceActive && newVFwd > 4 && forwardDot < -0.35;

  // Lap & sector progress tracking
  const curS = postInfo.sample.s;
  const frac = curS / track.totalLength;
  if (frac > 0.2 && frac < 0.45) state.sectorPassed |= 1;
  if (frac > 0.48 && frac < 0.72) state.sectorPassed |= 2;
  if (frac > 0.75 && frac < 0.95) state.sectorPassed |= 4;

  // Crossed start/finish line forward (from >85% of lap to <15%)
  if (raceActive && state.lastS > track.totalLength * 0.85 && curS < track.totalLength * 0.15) {
    if (state.sectorPassed === 7) {
      const lapTime = raceTime - state.lapStartTime;
      if (lapTime > 8) {
        state.lastLapTime = lapTime;
        if (state.bestLapTime === null || lapTime < state.bestLapTime) {
          state.bestLapTime = lapTime;
        }
        state.lapStartTime = raceTime;
        state.sectorPassed = 0;
        if (state.lap >= totalLaps && !state.finished) {
          state.finished = true;
          state.finishTime = raceTime;
        } else {
          state.lap += 1;
        }
      }
    }
  }
  state.lastS = curS;

  // Continuous progress for accurate P1-P4 race ranking
  let lapFrac = curS / track.totalLength;
  if (state.lap === 1 && state.sectorPassed === 0 && lapFrac > 0.85) {
    lapFrac -= 1.0; // grid slot sits slightly behind start line
  }
  state.progress = (state.lap - 1) + lapFrac;

  // Record speed telemetry (for honest AI reporting!)
  if (raceActive) {
    const kmh = Math.max(0, state.speed * 3.6);
    if (kmh > state.topSpeedKmh) state.topSpeedKmh = kmh;
    state.avgSpeedAccum += kmh;
    state.avgSpeedSamples += 1;
  }
}

function THREE_clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

// Resolve AI-to-AI collisions ONLY. Player-vs-AI collision is REMOVED completely (ghost overtake!).
// Track barriers remain solid for all cars.
export function resolveCarCollisions(cars) {
  const minDist = CAR_SPEC.carRadius * 2.05;
  for (let i = 0; i < cars.length; i++) {
    const a = cars[i];
    if (a.isPlayer) continue;
    for (let j = i + 1; j < cars.length; j++) {
      const b = cars[j];
      if (b.isPlayer) continue;
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const distSq = dx * dx + dz * dz;
      if (distSq < minDist * minDist && distSq > 1e-6) {
        const dist = Math.sqrt(distSq);
        const nx = dx / dist;
        const nz = dz / dist;
        const overlap = (minDist - dist) * 0.52;
        a.x -= nx * overlap;
        a.z -= nz * overlap;
        b.x += nx * overlap;
        b.z += nz * overlap;

        const rvx = b.vx - a.vx;
        const rvz = b.vz - a.vz;
        const velAlongNormal = rvx * nx + rvz * nz;
        if (velAlongNormal < 0) {
          const restitution = 0.28;
          const jImp = -(1 + restitution) * velAlongNormal * 0.5;
          a.vx -= jImp * nx;
          a.vz -= jImp * nz;
          b.vx += jImp * nx;
          b.vz += jImp * nz;
          a.vx *= 0.96; a.vz *= 0.96;
          b.vx *= 0.96; b.vz *= 0.96;
        }
      }
    }
  }
}

// Smoothly fade AI cars to ~0.35 opacity when player overlaps / passes right through them,
// and fade smoothly back to 1.0 when clear (zero sudden pop!).
export function updateGhostOpacity(playerState, aiStates, dt) {
  if (!playerState) return;
  const sinY = Math.sin(playerState.yaw);
  const cosY = Math.cos(playerState.yaw);
  const fadeRate = Math.min(1, dt * 8.5);
  for (let i = 0; i < aiStates.length; i++) {
    const ai = aiStates[i];
    const dx = ai.x - playerState.x;
    const dz = ai.z - playerState.z;
    // Transform into player's local car frame (+fwd, +left)
    const fwd = dx * sinY + dz * cosY;
    const lat = dx * cosY - dz * sinY;
    const absFwd = Math.abs(fwd);
    const absLat = Math.abs(lat);
    let target = 1.0;
    // Actual F1 car overlap footprint: ~5.2m long x ~2.2m wide (+ soft 1.4m fade halo!)
    if (absFwd < 6.4 && absLat < 3.1) {
      if (absFwd < 4.9 && absLat < 2.15) {
        target = 0.35;
      } else {
        const tf = Math.max(0, Math.min(1, (absFwd - 4.9) / 1.5));
        const tl = Math.max(0, Math.min(1, (absLat - 2.15) / 0.95));
        const edge = Math.max(tf, tl);
        target = 0.35 + edge * 0.65;
      }
    }
    const cur = ai.ghostOpacity === undefined ? 1.0 : ai.ghostOpacity;
    const next = cur + (target - cur) * fadeRate;
    ai.ghostOpacity = next > 0.992 ? 1.0 : next;
  }
}
