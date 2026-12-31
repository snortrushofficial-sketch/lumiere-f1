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
    // Real F1 physics telemetry & FX state (zero per-frame allocations!)
    rpm: CAR_SPEC.idleRpm,
    gear: 'N',
    prevGearNum: 0,
    gearShiftTimer: 0,
    exhaustFlame: 0,
    slipstream: 0,          // 0..1 aero tow factor from car directly ahead
    frontLoadFrac: CAR_SPEC.staticFrontWeight,
    slipAngleDeg: 0,
    latG: 0,
    longG: 0,
    downforceG: 0,
    rideHeightMm: CAR_SPEC.groundEffectMm,
    brakeTemp: 190,         // °C carbon-ceramic disc temp (180..1050)
    tyreTemp: 82,           // °C soft slick temp (68..128; peak 90..110)
    sparkIntensity: 0,      // 0..1 underbody titanium skid-block / wall sparks
    tyreSmoke: 0,           // 0..1 braking lockup / high-slip rubber smoke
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
  state.rpm = CAR_SPEC.idleRpm;
  state.gear = 'N';
  state.prevGearNum = 0;
  state.gearShiftTimer = 0;
  state.exhaustFlame = 0;
  state.slipstream = 0;
  state.frontLoadFrac = CAR_SPEC.staticFrontWeight;
  state.slipAngleDeg = 0;
  state.latG = 0;
  state.longG = 0;
  state.downforceG = 0;
  state.rideHeightMm = CAR_SPEC.groundEffectMm;
  state.brakeTemp = 190;
  state.tyreTemp = 82;
  state.sparkIntensity = 0;
  state.tyreSmoke = 0;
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

  const tow = THREE_clamp(state.slipstream || 0, 0, 1);
  // Subtle fair slipstream bonus: cutting aero drag lets cars draft + close in at +12-16 km/h!
  // Base top-speed cap stays strictly identical (315 km/h normal, 337 km/h DRS) for player & ALL AI!
  const curMaxSpeed = state.drsActive ? CAR_SPEC.drsMaxSpeed : (CAR_SPEC.maxSpeed + tow * 4.2);

  // Longitudinal weight transfer estimate from previous acceleration
  const prevLongA = THREE_clamp((state.longG || 0) * 9.81, -42, 26);
  const targetFrontLoad = THREE_clamp(CAR_SPEC.staticFrontWeight - prevLongA * CAR_SPEC.weightTransferLong, 0.34, 0.65);
  state.frontLoadFrac = (state.frontLoadFrac || CAR_SPEC.staticFrontWeight) + (targetFrontLoad - (state.frontLoadFrac || CAR_SPEC.staticFrontWeight)) * Math.min(1, 16 * dt);

  // Tyre thermal window modifier (peak soft-compound bite between 90°C and 110°C!)
  const tTemp = state.tyreTemp || 82;
  let thermalGrip = 1.0;
  if (tTemp < CAR_SPEC.optimalTyreTempLo) {
    thermalGrip = 0.96 + 0.04 * THREE_clamp((tTemp - 65) / (CAR_SPEC.optimalTyreTempLo - 65), 0, 1);
  } else if (tTemp <= CAR_SPEC.optimalTyreTempHi) {
    thermalGrip = 1.035; // sweet-spot sticky slick window!
  } else {
    thermalGrip = 1.035 - 0.065 * THREE_clamp((tTemp - CAR_SPEC.optimalTyreTempHi) / 22, 0, 1);
  }
  const effGripMult = gripMult * thermalGrip;

  // Longitudinal forces (authentic 8-speed engine torque curve, brakes, reverse, aero drag, slipstream tow!)
  let aFwd = 0;
  if (raceActive) {
    if (state.throttle > 0.01) {
      if (vFwd < -0.5) {
        aFwd += state.throttle * CAR_SPEC.brakeDecel;
      } else {
        const speedRatio = Math.min(1, absSpeed / curMaxSpeed);
        const engineCurve = 1.0 - (state.drsActive ? 0.27 : 0.35) * speedRatio;
        const rpmBoost = 0.94 + 0.10 * Math.sin(THREE_clamp(((state.rpm || 8000) - 4200) / 9000, 0, 1) * Math.PI);
        aFwd += state.throttle * CAR_SPEC.engineAccel * (state.drsActive ? 1.12 : 1.0) * (1.0 + tow * 0.04) * engineCurve * rpmBoost;
      }
    }
    if (state.brake > 0.01) {
      if (vFwd > 0.5) {
        // Real F1 carbon-ceramic brake bite peaks strongest with aero downforce & warm discs!
        const brakeDfBonus = 1.0 + 0.16 * Math.min(1, absSpeed / 70);
        aFwd -= state.brake * CAR_SPEC.brakeDecel * brakeDfBonus;
      } else {
        const revFactor = Math.max(0, 1 - Math.abs(vFwd) / CAR_SPEC.reverseMaxSpeed);
        aFwd -= state.brake * 10.5 * revFactor;
      }
    }
  } else {
    aFwd = -vFwd * 12;
  }

  // Aero drag cut from DRS AND slipstream tow (identical for player & ALL AI!)
  const drsMult = state.drsActive ? CAR_SPEC.drsDragMult : 1.0;
  const towDragMult = 1.0 - tow * CAR_SPEC.slipstreamDragCut;
  const aeroDragCoeff = CAR_SPEC.aeroDrag * drsMult * towDragMult;
  const drag =
    CAR_SPEC.rollingDrag +
    aeroDragCoeff * vFwd * absSpeed +
    surfaceDrag * (absSpeed > 0.2 ? 1 : 0);
  if (vFwd > 0.01) aFwd -= drag;
  else if (vFwd < -0.01) aFwd += drag;

  let newVFwd = vFwd + aFwd * dt;
  newVFwd = Math.max(-CAR_SPEC.reverseMaxSpeed, Math.min(curMaxSpeed, newVFwd));
  if (Math.abs(newVFwd) < 0.06 && state.throttle < 0.02 && state.brake < 0.02) {
    newVFwd = 0;
  }

  // Ground-effect downforce & ride height compression (36mm static -> ~6mm at 315 km/h!)
  const speedFrac = Math.min(1, Math.abs(newVFwd) / CAR_SPEC.maxSpeed);
  const dfFactor = speedFrac * speedFrac;
  state.downforceG = +(dfFactor * 4.35).toFixed(2);
  const targetRideMm = CAR_SPEC.groundEffectMm - dfFactor * 26.5 + ((state.suspBounce || 0) * 420);
  state.rideHeightMm = THREE_clamp(targetRideMm, 2.0, 44.0);

  // Speed-sensitive steering lock (unchanged snappy 42.4° low-speed, sharp at 200+ km/h!)
  const sens = state.isPlayer ? Math.max(0.6, Math.min(2.0, steerSensitivity)) : 1.0;
  const baseLock = CAR_SPEC.maxSteerRad * (1.0 - 0.58 * Math.pow(speedFrac, 0.70));
  const steerLock = Math.min(0.78, baseLock * sens);
  state.currentSteerLock = steerLock;

  const shapedSteer = Math.sign(state.steer) * Math.pow(Math.abs(state.steer), 1.12);
  const frontWheelAngle = -shapedSteer * steerLock;
  state.frontWheelAngle = frontWheelAngle;

  // Pacejka-inspired slip angle + combined friction ellipse (rewards smooth trail-braking turn-in!)
  const trailBrakeFrontBonus = state.brake > 0.08 && Math.abs(newVFwd) > 10 ? 1.0 + 0.08 * Math.min(1, state.brake) * (1.0 - 0.35 * Math.abs(shapedSteer)) : 1.0;
  // Slight lateral grip trim under maximum simultaneous brake lockup (feels alive, never turns icy!)
  const combinedLoadTrim = 1.0 - 0.08 * (state.brake * state.brake * Math.abs(shapedSteer));
  const loadBalanceBonus = 0.96 + 0.08 * state.frontLoadFrac;

  let yawRate = (newVFwd / CAR_SPEC.wheelbase) * Math.tan(frontWheelAngle) * trailBrakeFrontBonus * loadBalanceBonus;
  const maxLatAccel = (CAR_SPEC.baseLateralGrip + CAR_SPEC.aeroLateralGrip * dfFactor) * effGripMult * combinedLoadTrim;
  if (Math.abs(newVFwd) > 1.0) {
    const maxYawRate = maxLatAccel / Math.abs(newVFwd);
    yawRate = Math.max(-maxYawRate, Math.min(maxYawRate, yawRate));
  }
  state.yaw += yawRate * dt;
  state.yawRate = yawRate;

  const sinY = Math.sin(state.yaw);
  const cosY = Math.cos(state.yaw);
  // Real chassis slip angle (progressive slide feel under heavy load, still super planted!)
  const slipRatio = Math.abs(newVFwd) > 4 ? Math.atan2(vLat, Math.abs(newVFwd)) : 0;
  state.slipAngleDeg = +((slipRatio * 180) / Math.PI).toFixed(1);
  const latGripDecay = effGripMult * (15.5 + 6.0 * speedFrac) * (state.throttle > 0.9 && Math.abs(state.steer) > 0.7 ? 0.92 : 1.0);
  const newVLat = vLat * Math.exp(-latGripDecay * dt);

  state.vx = sinY * newVFwd + cosY * newVLat;
  state.vz = cosY * newVFwd - sinY * newVLat;
  state.speed = newVFwd;

  // Live G-force telemetry
  const rawLatG = (yawRate * newVFwd) / 9.81;
  const rawLongG = ((newVFwd - vFwd) / Math.max(0.008, dt)) / 9.81;
  state.latG = (state.latG || 0) + (THREE_clamp(rawLatG, -6.5, 6.5) - (state.latG || 0)) * Math.min(1, 14 * dt);
  state.longG = (state.longG || 0) + (THREE_clamp(rawLongG, -6.5, 4.5) - (state.longG || 0)) * Math.min(1, 14 * dt);

  state.x += state.vx * dt;
  state.z += state.vz * dt;

  // Track barrier containment & smooth tangential wall slide + scrape sparks!
  let postInfo = track.querySurface(state.x, state.z, state.trackIdx, state.y, _qsPost);
  const maxLat = postInfo.maxBarrierOffset - 1.30;
  let wallScrapeSpark = 0;
  if (Math.abs(postInfo.lateral) > maxLat) {
    const side = Math.sign(postInfo.lateral);
    const excess = Math.abs(postInfo.lateral) - maxLat;
    const nx = postInfo.sample.left.x * side;
    const nz = postInfo.sample.left.z * side;
    state.x -= nx * excess;
    state.z -= nz * excess;
    if (Math.abs(newVFwd) > 10) wallScrapeSpark = Math.min(1, Math.abs(newVFwd) / 45);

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

  // Real 8-speed gearbox RPM + upshift/downshift exhaust backfire flash!
  const absSpd = Math.abs(newVFwd);
  const kmhNow = absSpd * 3.6;
  const gearBounds = [0, 68, 108, 146, 182, 218, 252, 284, 340];
  let gNum = 0;
  let gLabel = 'N';
  if (newVFwd < -0.5) { gLabel = 'R'; gNum = -1; }
  else if (kmhNow >= 4) {
    gNum = 8;
    for (let gi = 1; gi <= 8; gi++) {
      if (kmhNow < gearBounds[gi]) { gNum = gi; break; }
    }
    gLabel = String(gNum);
  }
  if (gNum > 0) {
    const lo = gearBounds[gNum - 1];
    const hi = gearBounds[gNum];
    const fracR = THREE_clamp((kmhNow - lo * 0.72) / Math.max(20, hi - lo * 0.72), 0.14, 1.0);
    const targetRpm = CAR_SPEC.idleRpm + fracR * (CAR_SPEC.redlineRpm - CAR_SPEC.idleRpm);
    state.rpm = (state.rpm || CAR_SPEC.idleRpm) + (targetRpm - (state.rpm || CAR_SPEC.idleRpm)) * Math.min(1, 24 * dt);
  } else {
    const revRpm = CAR_SPEC.idleRpm + (raceActive ? state.throttle * 4200 : 0);
    state.rpm = (state.rpm || CAR_SPEC.idleRpm) + (revRpm - (state.rpm || CAR_SPEC.idleRpm)) * Math.min(1, 14 * dt);
  }
  if (gNum !== state.prevGearNum && state.prevGearNum > 0 && gNum > 0 && kmhNow > 45) {
    state.exhaustFlame = gNum > state.prevGearNum ? 1.0 : 0.78;
    state.gearShiftTimer = 0.085;
  }
  state.prevGearNum = gNum;
  state.gear = gLabel;
  if (state.gearShiftTimer > 0) state.gearShiftTimer = Math.max(0, state.gearShiftTimer - dt);
  if (state.exhaustFlame > 0) state.exhaustFlame = Math.max(0, state.exhaustFlame - dt * 10.5);

  // Brake disc thermal model (glows bright cherry-orange under heavy braking!)
  const brakeHeatIn = state.brake * absSpd * 9.5;
  const brakeCool = (0.45 + 0.025 * absSpd) * (state.brakeTemp - 185);
  state.brakeTemp = THREE_clamp((state.brakeTemp || 190) + (brakeHeatIn - brakeCool * 0.12) * dt, 180, 1050);

  // Tyre thermal model (warms smoothly under lateral G & braking, cools slightly on straights)
  const tyreHeatIn = (Math.abs(state.latG) * 0.65 + state.brake * 1.4 + (postInfo.surface === 'kerb' ? 0.5 : 0)) * (absSpd > 8 ? 1 : 0);
  const tyreCool = (0.042 + 0.0005 * absSpd) * (state.tyreTemp - 74);
  state.tyreTemp = THREE_clamp((state.tyreTemp || 82) + (tyreHeatIn - tyreCool) * dt, 68, 128);

  // Visual wheel spin (+X rotation rolls top of tyre toward +Z)
  state.wheelSpin += (newVFwd / CAR_SPEC.wheelRadius) * dt;

  // Visual weight transfer (roll on cornering, pitch dive on braking / squat on throttle)
  const targetRoll = THREE_clamp(yawRate * newVFwd * 0.00135, -0.052, 0.052);
  const targetPitch = THREE_clamp(-aFwd * 0.00145, -0.038, 0.032);
  state.visualRoll += (targetRoll - state.visualRoll) * Math.min(1, 10.5 * dt);
  state.visualPitch += (targetPitch - state.visualPitch) * Math.min(1, 10.5 * dt);

  // Subtle damped-spring suspension movement over kerbs, grass/gravel, and road micro-bumps
  state.suspPhase += absSpd * dt * 1.45;
  let bumpTarget = 0;
  let rollRipple = 0;
  let pitchRipple = 0;
  if (absSpd > 2) {
    const sf = Math.min(1, absSpd / CAR_SPEC.maxSpeed);
    bumpTarget += Math.sin(state.suspPhase * 1.15) * 0.004 * sf;
    if (info.surface === 'kerb') {
      bumpTarget += Math.sin(state.suspPhase * 5.8) * 0.017 * (0.45 + 0.55 * sf);
      rollRipple = Math.sign(info.lateral || 1) * (0.008 + 0.007 * Math.sin(state.suspPhase * 5.8));
      pitchRipple = Math.cos(state.suspPhase * 5.8) * 0.004;
    } else if (info.surface === 'gravel' || info.surface === 'grass') {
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

  // Underbody titanium skid-block sparks (high-speed bottoming + bumps + barrier scrape!)
  let floorSpark = 0;
  if (kmhNow > 215 && state.rideHeightMm < 16.5) {
    const bumpPulse = (Math.sin(state.suspPhase * 2.1) > 0.68 || postInfo.surface === 'kerb') ? 1.0 : 0.25;
    floorSpark = THREE_clamp((kmhNow - 215) / 95, 0, 1) * bumpPulse;
  }
  state.sparkIntensity = Math.max(wallScrapeSpark, floorSpark);

  // Tyre smoke (heavy braking lockup, hard cornering slip, or off-track gravel/grass dust!)
  const lockup = state.brake > 0.72 && absSpd > 14 ? THREE_clamp((state.brake - 0.65) * 2.2, 0, 1) : 0;
  const slideSmoke = Math.abs(state.latG) > 3.6 && absSpd > 18 ? THREE_clamp((Math.abs(state.latG) - 3.6) / 2.2, 0, 0.9) : 0;
  const offDust = (postInfo.surface === 'gravel' || postInfo.surface === 'grass') && absSpd > 8 ? THREE_clamp(absSpd / 35, 0, 1) : 0;
  state.tyreSmoke = Math.max(lockup, slideSmoke, offDust);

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

// Fair F1 slipstream / aero tow simulation — IDENTICAL rules for Player and ALL 15 AI cars!
// Tucking 4.5..30m behind another car at >100 km/h cuts aero drag by up to 21%.
export function updateSlipstream(cars, dt) {
  const rate = Math.min(1, dt * 6.5);
  const minD = CAR_SPEC.slipstreamMinDist;
  const maxD = CAR_SPEC.slipstreamMaxDist;
  const maxLat = CAR_SPEC.slipstreamMaxLat;
  for (let i = 0; i < cars.length; i++) {
    const c = cars[i];
    let targetTow = 0;
    if (c.speed > 26) {
      const fx = Math.sin(c.yaw);
      const fz = Math.cos(c.yaw);
      const lx = fz;
      const lz = -fx;
      for (let j = 0; j < cars.length; j++) {
        if (i === j) continue;
        const ahead = cars[j];
        const dx = ahead.x - c.x;
        const dz = ahead.z - c.z;
        const fwd = dx * fx + dz * fz;
        if (fwd < minD || fwd > maxD) continue;
        const lat = Math.abs(dx * lx + dz * lz);
        if (lat > maxLat) continue;
        // Alignment + distance falloff gives authentic sweet spot around 8..18m behind!
        const distScore = 1.0 - (fwd - minD) / (maxD - minD);
        const latScore = 1.0 - lat / maxLat;
        const score = Math.min(1, distScore * 1.15) * latScore;
        if (score > targetTow) targetTow = score;
      }
    }
    const cur = c.slipstream || 0;
    const next = cur + (targetTow - cur) * rate;
    c.slipstream = next < 0.01 ? 0 : next;
  }
}

