// Sample-based + hybrid fallback Web Audio F1 sound engine:
// Loads 17 real 44.1 kHz stereo WAV files from /audio/:
//   idle.wav, gear_1.wav .. gear_8.wav (distinct V6 combustion, gearbox whine & turbo per gear!)
//   upshift_pop.wav, downshift_blip.wav, drs_open.wav, drs_close.wav
//   tyre_screech.wav, gravel_rumble.wav, wind_rush.wav, crowd_ambience.wav
// Crossfades seamlessly between adjacent gear buffers with live RPM playbackRate tracking!
export class EngineAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.8;
    this.ready = false;
    this.samplesLoaded = false;
    this.samplesLoading = false;
    this.masterGain = null;

    // Fallback lightweight oscillator synth (active while WAVs load/decode)
    this.osc1 = null;
    this.osc2 = null;
    this.oscWhine = null;
    this.engineFilter = null;
    this.engineGain = null;
    this.whineGain = null;
    this.screechFilter = null;
    this.screechGain = null;
    this.windFilter = null;
    this.windGain = null;
    this.noiseBuffer = null;

    // Sample-based per-gear nodes
    this.buffers = {};
    this.gearNodes = []; // [0]=idle, [1..8]=gear_1..gear_8
    this.sampleEngineBus = null;
    this.sampleEngineFilter = null;
    this.screechLoop = null;
    this.screechLoopGain = null;
    this.gravelLoop = null;
    this.gravelLoopGain = null;
    this.windLoop = null;
    this.windLoopGain = null;
    this.crowdLoop = null;
    this.crowdLoopGain = null;

    this.lastGear = 'N';
    this.shiftBlipTimer = 0;
  }

  unlock() {
    if (this.ready || typeof window === 'undefined') return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? this.volume : 0;
      this.masterGain.connect(this.ctx.destination);

      // Fallback synth (muted seamlessly the instant WAV sample buffers finish decoding)
      this.osc1 = this.ctx.createOscillator();
      this.osc2 = this.ctx.createOscillator();
      this.oscWhine = this.ctx.createOscillator();
      this.engineFilter = this.ctx.createBiquadFilter();
      this.engineGain = this.ctx.createGain();
      this.whineGain = this.ctx.createGain();
      this.osc1.type = 'sawtooth';
      this.osc2.type = 'triangle';
      this.oscWhine.type = 'sine';
      this.engineFilter.type = 'lowpass';
      this.engineFilter.frequency.value = 600;
      this.engineGain.gain.value = 0.0;
      this.whineGain.gain.value = 0.0;
      this.osc1.connect(this.engineFilter);
      this.osc2.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain);
      this.engineGain.connect(this.masterGain);
      this.oscWhine.connect(this.whineGain);
      this.whineGain.connect(this.masterGain);
      this.osc1.start();
      this.osc2.start();
      this.oscWhine.start();

      // Shared white noise buffer for fallback screech/wind
      const sr = this.ctx.sampleRate;
      const len = sr * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, len, sr);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

      const screechSrc = this.ctx.createBufferSource();
      screechSrc.buffer = this.noiseBuffer;
      screechSrc.loop = true;
      this.screechFilter = this.ctx.createBiquadFilter();
      this.screechFilter.type = 'bandpass';
      this.screechFilter.frequency.value = 1320;
      this.screechFilter.Q.value = 4.2;
      this.screechGain = this.ctx.createGain();
      this.screechGain.gain.value = 0.0;
      screechSrc.connect(this.screechFilter);
      this.screechFilter.connect(this.screechGain);
      this.screechGain.connect(this.masterGain);
      screechSrc.start();

      const windSrc = this.ctx.createBufferSource();
      windSrc.buffer = this.noiseBuffer;
      windSrc.loop = true;
      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.value = 340;
      this.windFilter.Q.value = 0.85;
      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0.0;
      windSrc.connect(this.windFilter);
      this.windFilter.connect(this.windGain);
      this.windGain.connect(this.masterGain);
      windSrc.start();

      this.ready = true;
      this.loadSamplePack();
    } catch {
      this.ready = false;
    }
  }

  async loadSamplePack() {
    if (this.samplesLoading || this.samplesLoaded || !this.ctx) return;
    this.samplesLoading = true;
    const names = [
      'idle',
      'gear_1', 'gear_2', 'gear_3', 'gear_4', 'gear_5', 'gear_6', 'gear_7', 'gear_8',
      'upshift_pop', 'downshift_blip', 'drs_open', 'drs_close',
      'tyre_screech', 'gravel_rumble', 'wind_rush', 'crowd_ambience',
    ];
    try {
      await Promise.all(names.map(async (name) => {
        const res = await fetch(`./audio/${name}.wav`);
        if (!res.ok) throw new Error(`audio ${name} ${res.status}`);
        const arr = await res.arrayBuffer();
        this.buffers[name] = await this.ctx.decodeAudioData(arr);
      }));

      // Shared dynamic lowpass bus lets throttle open up exhaust roar realistically
      this.sampleEngineFilter = this.ctx.createBiquadFilter();
      this.sampleEngineFilter.type = 'lowpass';
      this.sampleEngineFilter.frequency.value = 2800;
      this.sampleEngineBus = this.ctx.createGain();
      this.sampleEngineBus.gain.value = 0.0;
      this.sampleEngineFilter.connect(this.sampleEngineBus);
      this.sampleEngineBus.connect(this.masterGain);

      // Start seamless looping sources for idle + all 8 gears simultaneously (zero drop/click crossfading!)
      const loopNames = ['idle', 'gear_1', 'gear_2', 'gear_3', 'gear_4', 'gear_5', 'gear_6', 'gear_7', 'gear_8'];
      this.gearNodes = loopNames.map((name) => {
        const src = this.ctx.createBufferSource();
        src.buffer = this.buffers[name];
        src.loop = true;
        const g = this.ctx.createGain();
        g.gain.value = 0.0;
        src.connect(g);
        g.connect(this.sampleEngineFilter);
        src.start();
        return { name, src, gain: g };
      });

      const makeLoop = (name) => {
        const src = this.ctx.createBufferSource();
        src.buffer = this.buffers[name];
        src.loop = true;
        const g = this.ctx.createGain();
        g.gain.value = 0.0;
        src.connect(g);
        g.connect(this.masterGain);
        src.start();
        return { src, gain: g };
      };
      const sc = makeLoop('tyre_screech');
      this.screechLoop = sc.src; this.screechLoopGain = sc.gain;
      const gv = makeLoop('gravel_rumble');
      this.gravelLoop = gv.src; this.gravelLoopGain = gv.gain;
      const wd = makeLoop('wind_rush');
      this.windLoop = wd.src; this.windLoopGain = wd.gain;
      const cr = makeLoop('crowd_ambience');
      this.crowdLoop = cr.src; this.crowdLoopGain = cr.gain;

      // Silence oscillator fallback once real stereo WAV pack is live
      const now = this.ctx.currentTime;
      this.engineGain.gain.setTargetAtTime(0, now, 0.04);
      this.whineGain.gain.setTargetAtTime(0, now, 0.04);
      this.screechGain.gain.setTargetAtTime(0, now, 0.04);
      this.windGain.gain.setTargetAtTime(0, now, 0.04);
      this.samplesLoaded = true;
    } catch {
      this.samplesLoaded = false;
    } finally {
      this.samplesLoading = false;
    }
  }

  playOneShot(name, gainVal = 0.25, rate = 1.0) {
    if (!this.samplesLoaded || !this.enabled || this.volume <= 0.01 || !this.ctx || !this.buffers[name]) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = this.buffers[name];
      src.playbackRate.value = rate;
      const g = this.ctx.createGain();
      g.gain.value = gainVal;
      src.connect(g);
      g.connect(this.masterGain);
      src.start();
    } catch {}
  }

  setEnabled(on) {
    this.enabled = on;
    if (!this.ready || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(on ? this.volume : 0, now, 0.03);
    if (!on) this.muteAll(now);
  }

  muteAll(now) {
    this.engineGain.gain.setTargetAtTime(0, now, 0.04);
    this.whineGain.gain.setTargetAtTime(0, now, 0.04);
    this.screechGain.gain.setTargetAtTime(0, now, 0.04);
    this.windGain.gain.setTargetAtTime(0, now, 0.04);
    if (this.samplesLoaded) {
      this.sampleEngineBus.gain.setTargetAtTime(0, now, 0.04);
      this.screechLoopGain.gain.setTargetAtTime(0, now, 0.04);
      this.gravelLoopGain.gain.setTargetAtTime(0, now, 0.04);
      this.windLoopGain.gain.setTargetAtTime(0, now, 0.04);
      this.crowdLoopGain.gain.setTargetAtTime(0, now, 0.05);
    }
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, Number(vol) || 0));
    if (!this.ready || !this.ctx || !this.masterGain) return;
    this.masterGain.gain.setTargetAtTime(this.enabled ? this.volume : 0, this.ctx.currentTime, 0.03);
  }

  playBeep(isGo = false) {
    if (!this.enabled || this.volume <= 0.01) return;
    if (!this.ready) this.unlock();
    if (!this.ready || !this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = isGo ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(isGo ? 880 : 440, now);
      if (isGo) osc.frequency.exponentialRampToValueAtTime(1046, now + 0.22);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(isGo ? 0.14 : 0.09, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0008, now + (isGo ? 0.38 : 0.16));
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + (isGo ? 0.40 : 0.18));
    } catch {}
  }

  playDrsBeep(opening = true) {
    if (!this.enabled || this.volume <= 0.01) return;
    if (!this.ready) this.unlock();
    if (!this.ready || !this.ctx) return;
    if (this.samplesLoaded) {
      this.playOneShot(opening ? 'drs_open' : 'drs_close', 0.24, 1.0);
      return;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      if (opening) {
        osc.frequency.setValueAtTime(1120, now);
        osc.frequency.setValueAtTime(1560, now + 0.075);
      } else {
        osc.frequency.setValueAtTime(840, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.14);
      }
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, now + (opening ? 0.19 : 0.16));
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.21);
    } catch {}
  }

  update(speedMs, throttle, active, yawRateRad = 0, surface = 'asphalt', isWet = false, gearLabel = 'N', drsActive = false, nearGrandstand = false, liveRpm = 0, slipstream = 0, cameraMode = 'chase') {
    if (!this.ready || !this.ctx) return;
    if (this.ctx.state === 'suspended' && active && this.enabled) {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime;
    if (!active || !this.enabled || this.volume <= 0.005) {
      this.muteAll(now);
      return;
    }

    const absSpd = Math.abs(speedMs);
    const kmh = absSpd * 3.6;

    // Real gear-shift detection: upshift ignition-cut pop & downshift rev-match blip!
    if (gearLabel !== this.lastGear) {
      const prevN = parseInt(this.lastGear, 10);
      const curN = parseInt(gearLabel, 10);
      if (Number.isFinite(prevN) && Number.isFinite(curN)) {
        if (curN > prevN) {
          this.shiftBlipTimer = 0.068;
          if (this.samplesLoaded && kmh > 35) this.playOneShot('upshift_pop', 0.28 + throttle * 0.16, 0.94 + curN * 0.025);
        } else if (curN < prevN) {
          if (this.samplesLoaded && kmh > 45) this.playOneShot('downshift_blip', 0.24 + (curN <= 3 ? 0.10 : 0.0), 0.92 + curN * 0.03);
        }
      }
      this.lastGear = gearLabel;
    }
    if (this.shiftBlipTimer > 0) this.shiftBlipTimer = Math.max(0, this.shiftBlipTimer - 0.016);
    const shiftCut = this.shiftBlipTimer > 0 ? 0.36 : 1.0;

    // Exact 8-speed RPM fraction driven directly by physics RPM when provided!
    const gearBounds = [0, 68, 108, 146, 182, 218, 252, 284, 340];
    const gNum = parseInt(gearLabel, 10);
    let activeGearIdx = 0; // 0 = idle
    let rpmFrac = 0.18;
    if (Number.isFinite(gNum) && gNum >= 1 && gNum <= 8) {
      activeGearIdx = gNum;
      if (liveRpm > 3500) {
        rpmFrac = Math.max(0.14, Math.min(1.0, (liveRpm - 4200) / 9000));
      } else {
        const lo = gearBounds[gNum - 1];
        const hi = gearBounds[gNum];
        rpmFrac = Math.max(0.16, Math.min(1.0, (kmh - lo * 0.72) / Math.max(20, hi - lo * 0.72)));
      }
    } else if (gearLabel === 'R') {
      activeGearIdx = 1;
      rpmFrac = Math.min(0.85, kmh / 65);
    }

    const latG = Math.abs(yawRateRad * absSpd);
    const slip = Math.max(0, Math.min(1, (latG - 16.5) / 25.0)) * (absSpd > 8 ? 1 : 0);
    const offTrack = surface === 'grass' || surface === 'gravel';
    const onKerb = surface === 'kerb' && absSpd > 6;
    const isCockpit = cameraMode === 'cockpit';
    const windRatio = Math.max(0, Math.min(1, (kmh - 70) / 260));
    const towBoost = Math.max(0, Math.min(1, slipstream || 0));

    if (this.samplesLoaded && this.gearNodes.length === 9) {
      // Crossfade seamlessly into the exact active gear WAV buffer (with tiny neighbor overlap during shift feel!)
      for (let gi = 0; gi < 9; gi++) {
        const isCur = gi === activeGearIdx;
        let targetG = isCur ? 1.0 : 0.0;
        let rate = 1.0;
        if (gi === 0) {
          rate = 0.94 + throttle * 0.22;
          if (activeGearIdx === 1 && rpmFrac < 0.28) targetG = Math.max(targetG, (0.28 - rpmFrac) * 1.6);
        } else {
          // Each gear sweeps pitch naturally across its real combustion band
          rate = 0.78 + rpmFrac * 0.44 + (drsActive && gi >= 6 ? 0.055 : 0.0) + towBoost * 0.025;
          if (activeGearIdx > 0 && Math.abs(gi - activeGearIdx) === 1 && gi === activeGearIdx - 1 && rpmFrac < 0.24) {
            targetG = (0.24 - rpmFrac) * 1.3;
          }
        }
        this.gearNodes[gi].gain.gain.setTargetAtTime(targetG, now, isCur ? 0.035 : 0.055);
        this.gearNodes[gi].src.playbackRate.setTargetAtTime(rate, now, 0.03);
      }

      const eqScale = isCockpit ? 0.84 : 1.0;
      const filterHz = (950 + throttle * 3200 + rpmFrac * 2400 + (drsActive ? 900 : 0)) * eqScale;
      this.sampleEngineFilter.frequency.setTargetAtTime(filterHz, now, 0.035);
      const busVol = (activeGearIdx === 0 ? 0.14 : (0.16 + throttle * 0.22 + rpmFrac * 0.10)) * shiftCut;
      this.sampleEngineBus.gain.setTargetAtTime(busVol, now, 0.025);

      // Stereo tyre screech, off-track gravel rumble & pulsing kerb chatter
      this.screechLoop.playbackRate.setTargetAtTime((isWet ? 0.78 : 0.94) + slip * 0.24, now, 0.04);
      this.screechLoopGain.gain.setTargetAtTime(offTrack ? 0 : slip * (isWet ? 0.12 : 0.22), now, 0.04);
      if (onKerb) {
        const pulse = 0.65 + 0.35 * Math.sin(now * 238);
        this.gravelLoop.playbackRate.setTargetAtTime(0.46 + Math.min(0.28, (absSpd / 75) * 0.28), now, 0.025);
        this.gravelLoopGain.gain.setTargetAtTime(Math.min(0.22, (absSpd / 45) * 0.18) * pulse, now, 0.02);
      } else {
        this.gravelLoop.playbackRate.setTargetAtTime(surface === 'gravel' ? 0.95 + (absSpd / 55) * 0.35 : 0.72 + (absSpd / 55) * 0.25, now, 0.05);
        this.gravelLoopGain.gain.setTargetAtTime(offTrack && absSpd > 5 ? Math.min(0.28, (absSpd / 40) * 0.28) : 0, now, 0.05);
      }

      // Stereo aero wind & grandstand crowd ambience (+ cockpit helmet wind & slipstream rush!)
      const windMult = isCockpit ? 1.15 : 1.0;
      this.windLoop.playbackRate.setTargetAtTime(0.75 + windRatio * (drsActive ? 0.65 : 0.45) + towBoost * 0.22, now, 0.06);
      this.windLoopGain.gain.setTargetAtTime((windRatio * windRatio * (drsActive ? 0.26 : 0.18) + towBoost * 0.09) * windMult, now, 0.05);
      this.crowdLoopGain.gain.setTargetAtTime(nearGrandstand ? (isCockpit ? 0.08 : 0.125) : 0.025, now, 0.35);
      return;
    }

    // Oscillator fallback (while WAVs decode on first click)
    const baseHz = 95 + rpmFrac * 225 + (drsActive ? 22 : 0);
    this.osc1.frequency.setTargetAtTime(baseHz, now, 0.025);
    this.osc2.frequency.setTargetAtTime(baseHz * 1.98, now, 0.025);
    this.oscWhine.frequency.setTargetAtTime(baseHz * 4.2 + rpmFrac * 380, now, 0.04);
    this.engineFilter.frequency.setTargetAtTime(480 + throttle * 1150 + rpmFrac * 820, now, 0.035);
    this.engineGain.gain.setTargetAtTime((0.028 + throttle * 0.068 + rpmFrac * 0.032) * shiftCut, now, 0.025);
    this.whineGain.gain.setTargetAtTime(throttle * rpmFrac * (drsActive ? 0.022 : 0.013) * shiftCut, now, 0.04);
    if (offTrack && absSpd > 5) {
      this.screechFilter.frequency.setTargetAtTime(surface === 'gravel' ? 520 : 340, now, 0.05);
      this.screechGain.gain.setTargetAtTime(Math.min(0.09, (absSpd / 42) * 0.09), now, 0.05);
    } else {
      this.screechFilter.frequency.setTargetAtTime((isWet ? 960 : 1290) + slip * 280, now, 0.04);
      this.screechGain.gain.setTargetAtTime(slip * (isWet ? 0.034 : 0.062), now, 0.04);
    }
    this.windFilter.frequency.setTargetAtTime(300 + windRatio * (drsActive ? 860 : 700), now, 0.05);
    this.windGain.gain.setTargetAtTime(windRatio * windRatio * (drsActive ? 0.075 : 0.058), now, 0.05);
  }
}
